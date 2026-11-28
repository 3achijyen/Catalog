/**
 * 3A Hijyen — teklif sunucusu (Cloudflare Worker)
 *
 * Müşteri talepleri gizli bir GitHub deposuna (varsayılan 3achijyen/teklifler) JSON dosyası olarak yazılır.
 * Yönetici paneli (admin.html) bu sunucu üzerinden giriş yapar, talepleri listeler ve fiyatlandırır.
 *
 * Cloudflare'de tanımlanacak GİZLİ değişkenler (Settings › Variables and Secrets › Secret):
 *   GITHUB_TOKEN  – yalnızca teklifler deposuna "Contents: Read and write" yetkili fine-grained token
 *   ADMIN_USER    – yönetici kullanıcı adı
 *   ADMIN_PASS    – yönetici şifresi
 * İsteğe bağlı düz değişkenler: REPO (ör. 3achijyen/teklifler), ALLOWED_ORIGIN (ör. https://3achijyen.github.io)
 */

const DEFAULT_REPO = '3achijyen/teklifler';
const DEFAULT_ORIGIN = 'https://3achijyen.github.io';
const SESSION_HOURS = 12;
const STATUSES = ['yeni', 'fiyatlandi', 'gonderildi', 'iptal'];

/* --- basit hız sınırı (her Worker örneği için bellek içi, en iyi çaba) --- */
const hits = new Map();
function limited(key, max, windowMs) {
  const now = Date.now(), arr = (hits.get(key) || []).filter(t => now - t < windowMs);
  if (arr.length >= max) { hits.set(key, arr); return true; }
  arr.push(now); hits.set(key, arr);
  if (hits.size > 5000) hits.clear();
  return false;
}

/* --- yardımcılar --- */
const enc = new TextEncoder();
function b64utf8(str) { const b = enc.encode(str); let s = ''; for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000)); return btoa(s); }
function utf8b64(b64) { const s = atob(b64.replace(/\n/g, '')); const b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return new TextDecoder().decode(b); }
function b64url(buf) { let s = ''; new Uint8Array(buf).forEach(c => { s += String.fromCharCode(c); }); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
async function hmac(keyStr, msg) {
  const key = await crypto.subtle.importKey('raw', enc.encode(keyStr), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64url(await crypto.subtle.sign('HMAC', key, enc.encode(msg)));
}
async function safeEqual(a, b) { const k = 'cmp-' + Math.random(); return (await hmac(k, String(a))) === (await hmac(k, String(b))); }
function str(v, max) { return String(v == null ? '' : v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, max); }
function num(v, min, max) { const n = Number(v); return Number.isFinite(n) ? Math.min(max, Math.max(min, Math.round(n * 100) / 100)) : 0; }
function newId() {
  const d = new Date(Date.now() + 3 * 3600e3), z = n => String(n).padStart(2, '0');
  const rnd = Array.from(crypto.getRandomValues(new Uint8Array(2)), x => (x % 36).toString(36)).join('').toUpperCase();
  return 'T' + d.getUTCFullYear() + z(d.getUTCMonth() + 1) + z(d.getUTCDate()) + '-' + z(d.getUTCHours()) + z(d.getUTCMinutes()) + z(d.getUTCSeconds()) + rnd;
}
const ID_RE = /^T\d{8}-\d{6}[0-9A-Z]{2}$/;

/* --- GitHub depo erişimi --- */
function gh(env) {
  const repo = env.REPO || DEFAULT_REPO;
  const base = 'https://api.github.com/repos/' + repo + '/contents/';
  const headers = { Authorization: 'Bearer ' + env.GITHUB_TOKEN, 'User-Agent': '3a-teklif-worker', Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' };
  return {
    async get(path) {
      const r = await fetch(base + path, { headers });
      if (r.status === 404) return null;
      if (!r.ok) throw new Error('github get ' + r.status);
      const j = await r.json();
      return { sha: j.sha, data: JSON.parse(utf8b64(j.content)) };
    },
    async put(path, data, sha, message) {
      const body = { message, content: b64utf8(JSON.stringify(data, null, 2)) };
      if (sha) body.sha = sha;
      const r = await fetch(base + path, { method: 'PUT', headers: { ...headers, 'content-type': 'application/json' }, body: JSON.stringify(body) });
      if (r.status === 409 || r.status === 422) return { conflict: true };
      if (!r.ok) throw new Error('github put ' + r.status);
      return { ok: true };
    },
    async del(path, sha, message) {
      const r = await fetch(base + path, { method: 'DELETE', headers: { ...headers, 'content-type': 'application/json' }, body: JSON.stringify({ message, sha }) });
      if (r.status === 409 || r.status === 422) return { conflict: true };
      if (r.status === 404) return { ok: true };
      if (!r.ok) throw new Error('github delete ' + r.status);
      return { ok: true };
    }
  };
}
function summary(q) {
  const pr = q.pricing || {}, prices = pr.prices || {};
  const sub = q.items.reduce((a, it, k) => a + (Number(prices[k]) || 0) * it.q, 0);
  const net = sub * (1 - (Number(pr.discount) || 0) / 100);
  const total = net * (1 + (pr.vat == null ? 20 : Number(pr.vat)) / 100);
  return { id: q.id, createdAt: q.createdAt, status: q.status, name: q.customer.name, contact: q.customer.contact, count: q.items.length, qty: q.items.reduce((a, b) => a + b.q, 0), total: Math.round(total * 100) / 100 };
}
/* index.json: tüm taleplerin özeti — liste tek istekle gelir. Çakışmada yeniden dener. */
async function updateIndex(repo, entry, removeId) {
  for (let i = 0; i < 4; i++) {
    const cur = await repo.get('index.json');
    const list = (cur ? cur.data : []).filter(x => x.id !== (removeId || entry.id));
    if (!removeId) list.unshift(entry);
    list.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
    const r = await repo.put('index.json', list.slice(0, 2000), cur && cur.sha, (removeId ? 'Liste: silindi ' + removeId : 'Liste: ' + entry.id));
    if (!r.conflict) return;
  }
  throw new Error('index conflict');
}

/* --- oturum --- */
function sessionKey(env) { return 'sess|' + env.ADMIN_USER + '|' + env.ADMIN_PASS; }
async function makeToken(env) {
  const payload = b64url(enc.encode(JSON.stringify({ u: env.ADMIN_USER, exp: Date.now() + SESSION_HOURS * 3600e3 })));
  return payload + '.' + (await hmac(sessionKey(env), payload));
}
async function checkToken(env, req) {
  const t = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  const [p, sig] = t.split('.');
  if (!p || !sig) return false;
  if (!(await safeEqual(sig, await hmac(sessionKey(env), p)))) return false;
  try { const j = JSON.parse(atob(p.replace(/-/g, '+').replace(/_/g, '/'))); return j.exp > Date.now(); } catch (e) { return false; }
}

/* --- doğrulama --- */
function cleanItems(items) {
  if (!Array.isArray(items) || !items.length || items.length > 150) return null;
  const out = items.map(it => ({ name: str(it && it.name, 160), brand: str(it && it.brand, 40), cat: str(it && it.cat, 60), code: str(it && it.code, 120), q: Math.max(1, Math.min(1000000, Math.round(Number(it && it.q) || 1))), img: /^assets\/[\w./-]{1,160}$/.test(String(it && it.img)) ? String(it.img) : '' }));
  return out.every(x => x.name) ? out : null;
}
function cleanPricing(p, count) {
  p = p || {};
  const prices = {};
  Object.keys(p.prices || {}).forEach(k => { const i = Number(k); if (Number.isInteger(i) && i >= 0 && i < count) { const v = num(p.prices[k], 0, 1e9); if (v) prices[i] = v; } });
  return { prices, vat: p.vat == null ? 20 : num(p.vat, 0, 100), discount: num(p.discount, 0, 100), validity: str(p.validity, 80), delivery: str(p.delivery, 120), payment: str(p.payment, 120), note: str(p.note, 1200) };
}

/* --- yanıt --- */
function cors(env, req) {
  const origin = req.headers.get('origin') || '';
  const allowed = [env.ALLOWED_ORIGIN || DEFAULT_ORIGIN].concat(env.EXTRA_ORIGIN ? [env.EXTRA_ORIGIN] : []);
  return { ok: allowed.includes(origin), headers: allowed.includes(origin) ? { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS', 'Access-Control-Allow-Headers': 'content-type,authorization', 'Access-Control-Max-Age': '86400', Vary: 'Origin' } : { Vary: 'Origin' } };
}
function json(data, status, h) { return new Response(JSON.stringify(data), { status: status || 200, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...(h || {}) } }); }
const sleep = ms => new Promise(r => setTimeout(r, ms));

export default {
  async fetch(req, env) {
    const url = new URL(req.url), c = cors(env, req), ip = req.headers.get('cf-connecting-ip') || 'x';
    if (req.method === 'OPTIONS') return new Response(null, { status: c.ok ? 204 : 403, headers: c.headers });
    if (url.pathname === '/' || url.pathname === '/api/health') return json({ ok: true, service: '3A teklif' }, 200, c.headers);
    if (!c.ok) return json({ error: 'origin' }, 403, c.headers);
    if (!env.GITHUB_TOKEN || !env.ADMIN_USER || !env.ADMIN_PASS) return json({ error: 'Sunucu ayarları eksik' }, 500, c.headers);
    const repo = gh(env);
    let body = null;
    if (req.method === 'POST' || req.method === 'PUT') {
      const raw = await req.text();
      if (raw.length > 100000) return json({ error: 'Çok büyük' }, 413, c.headers);
      try { body = JSON.parse(raw || '{}'); } catch (e) { return json({ error: 'Geçersiz veri' }, 400, c.headers); }
    }
    try {
      /* müşteri talebi */
      if (url.pathname === '/api/quote' && req.method === 'POST') {
        if (limited('q:' + ip, 12, 3600e3)) return json({ error: 'Çok fazla talep, lütfen daha sonra deneyin' }, 429, c.headers);
        if (body.website) return json({ ok: true, id: newId() }, 200, c.headers); // bot tuzağı
        const items = cleanItems(body.items);
        if (!items) return json({ error: 'Ürün listesi geçersiz' }, 400, c.headers);
        const cu = body.customer || {};
        const q = { id: newId(), createdAt: new Date().toISOString(), status: 'yeni', customer: { name: str(cu.name, 120), contact: str(cu.contact, 120), note: str(cu.note, 1500) }, items, pricing: null, history: [{ at: new Date().toISOString(), status: 'yeni' }] };
        const r = await repo.put('quotes/' + q.id + '.json', q, null, 'Yeni talep ' + q.id);
        if (r.conflict) return json({ error: 'Tekrar deneyin' }, 409, c.headers);
        await updateIndex(repo, summary(q));
        return json({ ok: true, id: q.id }, 200, c.headers);
      }
      /* yönetici girişi */
      if (url.pathname === '/api/login' && req.method === 'POST') {
        if (limited('l:' + ip, 6, 15 * 60e3)) return json({ error: 'Çok fazla deneme. 15 dakika sonra tekrar deneyin.' }, 429, c.headers);
        const okU = await safeEqual(str(body.user, 100).toLowerCase(), String(env.ADMIN_USER).trim().toLowerCase()), okP = await safeEqual(String(body.pass || '').trim().slice(0, 200), String(env.ADMIN_PASS).trim());
        if (!(okU && okP)) { await sleep(900); return json({ error: 'Kullanıcı adı veya şifre hatalı' }, 401, c.headers); }
        return json({ ok: true, token: await makeToken(env), hours: SESSION_HOURS }, 200, c.headers);
      }
      /* buradan sonrası yalnız yönetici */
      if (!url.pathname.startsWith('/api/quotes')) return json({ error: 'Bulunamadı' }, 404, c.headers);
      if (!(await checkToken(env, req))) return json({ error: 'Oturum gerekli' }, 401, c.headers);
      if (url.pathname === '/api/quotes' && req.method === 'GET') {
        const cur = await repo.get('index.json');
        return json({ quotes: cur ? cur.data : [] }, 200, c.headers);
      }
      const m = url.pathname.match(/^\/api\/quotes\/([^/]+)$/);
      if (m && ID_RE.test(m[1])) {
        const path = 'quotes/' + m[1] + '.json';
        if (req.method === 'GET') {
          const cur = await repo.get(path);
          return cur ? json({ quote: cur.data }, 200, c.headers) : json({ error: 'Talep bulunamadı' }, 404, c.headers);
        }
        if (req.method === 'PUT') {
          for (let i = 0; i < 3; i++) {
            const cur = await repo.get(path);
            if (!cur) return json({ error: 'Talep bulunamadı' }, 404, c.headers);
            const q = cur.data;
            if (body.pricing) { q.pricing = cleanPricing(body.pricing, q.items.length); q.pricing.pricedAt = new Date().toISOString(); }
            if (body.status && STATUSES.includes(body.status) && body.status !== q.status) { q.status = body.status; (q.history = q.history || []).push({ at: new Date().toISOString(), status: q.status }); }
            const r = await repo.put(path, q, cur.sha, 'Güncelleme ' + q.id + ' (' + q.status + ')');
            if (r.conflict) continue;
            await updateIndex(repo, summary(q));
            return json({ ok: true, quote: q }, 200, c.headers);
          }
          return json({ error: 'Kayıt çakıştı, tekrar deneyin' }, 409, c.headers);
        }
        if (req.method === 'DELETE') {
          for (let i = 0; i < 3; i++) {
            const cur = await repo.get(path);
            if (!cur) { await updateIndex(repo, null, m[1]); return json({ ok: true }, 200, c.headers); }
            if (cur.data.status !== 'iptal') return json({ error: 'Yalnızca iptal edilmiş talepler silinebilir' }, 409, c.headers);
            const r = await repo.del(path, cur.sha, 'Silindi ' + m[1]);
            if (r.conflict) continue;
            await updateIndex(repo, null, m[1]);
            return json({ ok: true }, 200, c.headers);
          }
          return json({ error: 'Silme çakıştı, tekrar deneyin' }, 409, c.headers);
        }
      }
      return json({ error: 'Bulunamadı' }, 404, c.headers);
    } catch (e) {
      return json({ error: 'Sunucu hatası', detail: String(e.message || e).slice(0, 120) }, 502, c.headers);
    }
  }
};
