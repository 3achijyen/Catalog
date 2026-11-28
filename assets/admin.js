'use strict';
/* 3A Hijyen — yönetici paneli */
const API = (window.API_URL || '').replace(/\/$/, '');
const TKEY = '3a-admin-token';
const ST = { yeni: 'Yeni', fiyatlandi: 'Fiyatlandı', gonderildi: 'Gönderildi', iptal: 'İptal' };
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let token = sessionStorage.getItem(TKEY) || '';
let quotes = [], filter = 'all', current = null;

let toastT;
function toast(m) { const t = $('toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 3000); }
function fmtDate(iso) { return QuotePDF.stamp(iso); }
const money = QuotePDF.money;

async function api(path, opts) {
  opts = opts || {};
  const r = await fetch(API + path, { method: opts.method || 'GET', headers: { 'content-type': 'application/json', ...(token ? { authorization: 'Bearer ' + token } : {}) }, body: opts.body ? JSON.stringify(opts.body) : undefined });
  const j = await r.json().catch(() => ({}));
  if (r.status === 401 && path !== '/api/login') { logout('Oturum süresi doldu, tekrar giriş yapın'); throw new Error('auth'); }
  if (!r.ok) throw new Error(j.error || ('Hata ' + r.status));
  return j;
}

/* ---------- giriş ---------- */
function showLogin(msg) { $('appView').hidden = true; $('loginView').hidden = false; $('lErr').textContent = msg || ''; setTimeout(() => $('lUser').focus(), 50); }
function logout(msg) { token = ''; sessionStorage.removeItem(TKEY); showLogin(msg); }
$('loginForm').addEventListener('submit', async e => {
  e.preventDefault();
  if (!API) { $('lErr').textContent = 'Teklif sunucusu henüz bağlanmadı (assets/config.js).'; return; }
  $('lBtn').disabled = true; $('lErr').textContent = '';
  try {
    const j = await api('/api/login', { method: 'POST', body: { user: $('lUser').value.trim(), pass: $('lPass').value.trim() } });
    token = j.token; sessionStorage.setItem(TKEY, token); $('lPass').value = '';
    start();
  } catch (err) { $('lErr').textContent = err.message === 'Failed to fetch' ? 'Sunucuya ulaşılamadı.' : err.message; }
  finally { $('lBtn').disabled = false; }
});
$('logout').addEventListener('click', () => logout());

/* ---------- liste ---------- */
async function start() {
  $('loginView').hidden = true; $('appView').hidden = false;
  await loadList();
  route();
}
async function loadList() {
  try { quotes = (await api('/api/quotes')).quotes || []; renderList(); }
  catch (e) { if (e.message !== 'auth') toast(e.message); }
}
function renderList() {
  const counts = { all: quotes.length }; quotes.forEach(q => { counts[q.status] = (counts[q.status] || 0) + 1; });
  $('chips').innerHTML = [['all', 'Tümü']].concat(Object.entries(ST)).map(([k, v]) =>
    '<button class="chip' + (filter === k ? ' on' : '') + '" role="tab" aria-selected="' + (filter === k) + '" data-f="' + k + '">' + esc(v) + '<b>' + (counts[k] || 0) + '</b></button>').join('');
  const s = $('search').value.trim().toLocaleLowerCase('tr');
  const list = quotes.filter(q => (filter === 'all' || q.status === filter) && (!s || [q.id, q.name, q.contact].join(' ').toLocaleLowerCase('tr').includes(s)));
  $('rows').innerHTML = list.map(q => '<tr data-id="' + esc(q.id) + '"><td class="id"><button class="open-btn" data-id="' + esc(q.id) + '">' + esc(q.id) + '</button></td><td>' + esc(fmtDate(q.createdAt)) + '</td><td><b>' + esc(q.name || '—') + '</b></td><td>' + esc(q.contact || '—') + '</td><td class="r">' + q.count + ' / ' + q.qty + ' adet</td><td class="r">' + (q.total ? money(q.total) : '—') + '</td><td><span class="badge st-' + esc(q.status) + '">' + esc(ST[q.status] || q.status) + '</span></td></tr>').join('');
  $('empty').hidden = !!list.length;
  $('empty').textContent = quotes.length ? 'Bu filtreye uyan talep yok.' : 'Henüz gelen teklif talebi yok. Müşteriler katalogdan talep gönderdiğinde burada görünecek.';
}
$('chips').addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (b) { filter = b.dataset.f; renderList(); } });
$('search').addEventListener('input', renderList);
$('rows').addEventListener('click', e => { const tr = e.target.closest('[data-id]'); if (tr) location.hash = tr.dataset.id; });
$('refresh').addEventListener('click', async () => { await loadList(); if (current) openQuote(current.id); toast('Liste güncellendi'); });
$('backList').addEventListener('click', () => { location.hash = ''; });

/* ---------- detay ---------- */
function route() {
  const id = decodeURIComponent(location.hash.slice(1));
  if (id) openQuote(id); else { current = null; $('detailView').hidden = true; $('listView').hidden = false; }
}
window.addEventListener('hashchange', () => { if (token) route(); });

async function openQuote(id) {
  $('listView').hidden = true; $('detailView').hidden = false;
  $('detail').innerHTML = '<p class="empty">Yükleniyor…</p>';
  try { current = (await api('/api/quotes/' + encodeURIComponent(id))).quote; renderDetail(); window.scrollTo(0, 0); }
  catch (e) { if (e.message !== 'auth') $('detail').innerHTML = '<p class="empty">' + esc(e.message) + '</p>'; }
}
function pricingFromForm() {
  const prices = {};
  document.querySelectorAll('[data-price]').forEach(inp => { const v = parseNum(inp.value); if (v > 0) prices[inp.dataset.price] = v; });
  return { prices, vat: +$('fVat').value, discount: Math.max(0, Math.min(100, parseNum($('fDisc').value))), validity: $('fValid').value.trim(), delivery: $('fDeliv').value.trim(), payment: $('fPay').value.trim(), note: $('fNote').value.trim() };
}
/* 1.250,50 / 1250,5 / 1250.5 hepsi doğru okunur */
function parseNum(v) { let s = String(v || '').trim().replace(/\s|₺/g, ''); if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.'); const n = parseFloat(s); return Number.isFinite(n) ? n : 0; }
function numTxt(v) { return v ? String(v).replace('.', ',') : ''; }
function renderDetail() {
  const q = current, pr = q.pricing || {}, prices = pr.prices || {};
  const vat = pr.vat == null ? 20 : pr.vat;
  $('detail').innerHTML =
    '<div class="d-head"><div><span class="kicker">Talep ' + esc(q.id) + '</span><h1>' + esc(q.customer.name || 'İsimsiz müşteri') + '</h1><div class="meta">' + esc(fmtDate(q.createdAt)) + ' · ' + q.items.length + ' kalem</div></div>' +
    '<label style="min-width:180px">Durum<select id="fStatus">' + Object.entries(ST).map(([k, v]) => '<option value="' + k + '"' + (q.status === k ? ' selected' : '') + '>' + esc(v) + '</option>').join('') + '</select></label></div>' +
    '<div class="d-grid"><div class="panel">' +
      '<div class="cust"><div><span>Müşteri</span><b>' + esc(q.customer.name || '—') + '</b></div><div><span>İletişim</span><b>' + esc(q.customer.contact || '—') + '</b></div>' +
      (q.customer.note ? '<div class="note"><span>Müşteri notu</span><b>' + esc(q.customer.note) + '</b></div>' : '') + '</div>' +
      '<h2>Ürünler ve birim fiyatlar (KDV hariç)</h2><div style="overflow-x:auto"><table class="items"><thead><tr><th class="ix">#</th><th></th><th>Ürün</th><th class="r">Adet</th><th class="r">Birim fiyat (₺)</th><th class="r">Tutar</th></tr></thead><tbody>' +
      q.items.map((it, k) => '<tr><td class="ix">' + (k + 1) + '</td><td class="im">' + (it.img ? '<img src="' + esc(it.img) + '" alt="" loading="lazy">' : '') + '</td><td class="nm"><b>' + esc(it.name) + '</b><small>' + esc([it.brand, it.code].filter(Boolean).join(' · ')) + '</small></td><td class="r q">' + it.q + '</td>' +
        '<td class="r"><input inputmode="decimal" data-price="' + k + '" value="' + esc(numTxt(prices[k])) + '" placeholder="0,00" aria-label="' + esc(it.name) + ' birim fiyatı"></td><td class="r sum" id="sum' + k + '">—</td></tr>').join('') +
      '</tbody></table></div></div>' +
      '<div class="panel"><h2>Teklif koşulları</h2><div class="form-grid">' +
        '<label>İskonto (%)<input id="fDisc" inputmode="decimal" value="' + esc(numTxt(pr.discount)) + '" placeholder="0"></label>' +
        '<label>KDV<select id="fVat">' + [20, 10, 1, 0].map(v => '<option value="' + v + '"' + (vat === v ? ' selected' : '') + '>%' + v + '</option>').join('') + '</select></label>' +
        '<label class="full">Geçerlilik<input id="fValid" value="' + esc(pr.validity || '7 gün') + '"></label>' +
        '<label class="full">Teslimat<input id="fDeliv" value="' + esc(pr.delivery || '') + '" placeholder="ör. Siparişten sonra 2 iş günü, Adana içi ücretsiz"></label>' +
        '<label class="full">Ödeme<input id="fPay" value="' + esc(pr.payment || '') + '" placeholder="ör. Peşin / havale"></label>' +
        '<label class="full">Teklif notu<textarea id="fNote" placeholder="Müşteriye iletilecek not">' + esc(pr.note || '') + '</textarea></label></div>' +
        '<div class="tot" id="tot"></div>' +
        '<div class="actions"><button class="btn primary" id="aSave">Fiyatları kaydet</button>' +
        '<button class="btn wa" id="aWa">WhatsApp ile müşteriye gönder</button>' +
        '<button class="btn ghost" id="aMail">E-posta ile gönder</button>' +
        '<button class="btn ghost" id="aPdf">Fiyatlı PDF indir</button>' +
        '<button class="btn ghost sm" id="aReq">Müşteri talep PDF\'i</button>' +
        '<p class="hint" id="aHint"></p>' +
        (q.status === 'iptal' ? '<div class="danger"><button class="btn danger-btn" id="aDel">Talebi kalıcı olarak sil</button><p class="hint">Silinen talep geri getirilemez.</p></div>' : '<p class="hint">Kalıcı silmek için önce durumu “İptal” yapın.</p>') +
        '</div></div></div>';
  document.querySelectorAll('[data-price],#fDisc,#fVat').forEach(el => el.addEventListener('input', recalc));
  $('fStatus').addEventListener('change', async () => { await save({ status: $('fStatus').value }, 'Durum güncellendi'); });
  $('aSave').addEventListener('click', () => save({ pricing: pricingFromForm(), status: current.status === 'yeni' ? 'fiyatlandi' : current.status }, 'Fiyatlar kaydedildi'));
  $('aPdf').addEventListener('click', () => busy($('aPdf'), async () => { const p = await pricedPdf(); QuotePDF.download(p.blob, p.name); }));
  $('aReq').addEventListener('click', () => busy($('aReq'), async () => { const p = await QuotePDF.build(current, { priced: false }); QuotePDF.download(p.blob, p.name); }));
  if ($('aDel')) $('aDel').addEventListener('click', delQuote);
  $('aWa').addEventListener('click', sendWa);
  $('aMail').addEventListener('click', sendMail);
  const phone = waNumber(q.customer.contact), mail = emailOf(q.customer.contact);
  $('aWa').disabled = !phone; $('aMail').disabled = !mail;
  $('aHint').textContent = phone ? 'WhatsApp: fiyatlı PDF indirilir, müşterinin sohbeti mesaj hazır açılır; PDF\'i ataçla ekleyip gönderin.' : 'Müşterinin iletişim bilgisinde telefon numarası yok; PDF indirip başka yolla iletebilirsiniz.';
  recalc();
}
function recalc() {
  const t = QuotePDF.totals({ ...current, pricing: pricingFromForm() });
  t.lines.forEach((l, k) => { const el = $('sum' + k); if (el) el.textContent = l.unit ? money(l.sum) : '—'; });
  const priced = t.lines.filter(l => l.unit).length;
  $('tot').innerHTML = '<div><span>Fiyatlanan kalem</span><b>' + priced + ' / ' + t.lines.length + '</b></div><div><span>Ara toplam</span><b>' + money(t.sub) + '</b></div>' +
    (t.discRate ? '<div><span>İskonto (%' + t.discRate + ')</span><b>− ' + money(t.disc) + '</b></div>' : '') +
    '<div><span>KDV (%' + t.vatRate + ')</span><b>' + money(t.vat) + '</b></div><div class="grand"><span>Genel toplam</span><b>' + money(t.total) + '</b></div>';
}
let delArmed = 0;
async function delQuote() {
  const b = $('aDel');
  if (Date.now() - delArmed > 5000) { delArmed = Date.now(); b.textContent = 'Emin misiniz? Silmek için tekrar tıklayın'; b.classList.add('armed'); setTimeout(() => { if (b.isConnected && Date.now() - delArmed >= 5000) { b.textContent = 'Talebi kalıcı olarak sil'; b.classList.remove('armed'); } }, 5100); return; }
  delArmed = 0; b.disabled = true; b.textContent = 'Siliniyor…';
  try { await api('/api/quotes/' + encodeURIComponent(current.id), { method: 'DELETE' }); toast('Talep silindi'); current = null; location.hash = ''; loadList(); }
  catch (e) { if (e.message !== 'auth') toast(e.message); b.disabled = false; b.textContent = 'Talebi kalıcı olarak sil'; b.classList.remove('armed'); }
}
async function save(body, msg) {
  try { current = (await api('/api/quotes/' + encodeURIComponent(current.id), { method: 'PUT', body })).quote; renderDetail(); toast(msg); loadList(); return true; }
  catch (e) { if (e.message !== 'auth') toast(e.message); return false; }
}
async function busy(btn, fn) {
  const t = btn.textContent; btn.disabled = true; btn.textContent = 'Hazırlanıyor…';
  try { await fn(); } catch (e) { toast('İşlem tamamlanamadı'); } finally { btn.disabled = false; btn.textContent = t; }
}
async function pricedPdf() { return QuotePDF.build({ ...current, pricing: { ...pricingFromForm(), pricedAt: new Date().toISOString() } }, { priced: true }); }
function waNumber(c) {
  const d = String(c || '').replace(/\D/g, '');
  if (/^905\d{9}$/.test(d)) return d;
  if (/^05\d{9}$/.test(d)) return '9' + d;
  if (/^5\d{9}$/.test(d)) return '90' + d;
  return null;
}
function emailOf(c) { const m = String(c || '').match(/[^\s@]+@[^\s@]+\.[^\s@]+/); return m ? m[0] : null; }
function offerText() {
  const q = current, t = QuotePDF.totals({ ...q, pricing: pricingFromForm() }), pr = pricingFromForm();
  return ['Merhaba' + (q.customer.name ? ' ' + q.customer.name : '') + ',', '', q.id + ' numaralı talebiniz için fiyat teklifimiz ekteki PDF\'tedir.', '',
    ...q.items.map((it, k) => (k + 1) + '. ' + it.name + ' — ' + it.q + ' adet' + (t.lines[k].unit ? ' × ' + money(t.lines[k].unit) + ' = ' + money(t.lines[k].sum) : '')),
    '', 'Ara toplam: ' + money(t.sub) + (t.discRate ? ' · İskonto %' + t.discRate : '') + ' · KDV %' + t.vatRate, 'Genel toplam (KDV dahil): ' + money(t.total),
    pr.validity ? 'Geçerlilik: ' + pr.validity : '', pr.delivery ? 'Teslimat: ' + pr.delivery : '', pr.payment ? 'Ödeme: ' + pr.payment : '', '', '3A Endüstriyel Hijyen · ' + QuotePDF.FIRM.phone].filter((l, k, a) => !(l === '' && a[k - 1] === '')).join('\n');
}
async function finishSend() {
  await save({ pricing: pricingFromForm(), status: 'gonderildi' }, 'Teklif gönderildi olarak işaretlendi');
}
function sendWa() {
  const phone = waNumber(current.customer.contact); if (!phone) return;
  const win = window.open('', '_blank');
  busy($('aWa'), async () => {
    const p = await pricedPdf(); QuotePDF.download(p.blob, p.name);
    const url = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(offerText());
    if (win) { win.opener = null; win.location.href = url; } else window.open(url, '_blank');
    await finishSend();
  }).then(() => { if (win && win.location.href === 'about:blank') win.close(); }).catch(() => {});
}
function sendMail() {
  const mail = emailOf(current.customer.contact); if (!mail) return;
  busy($('aMail'), async () => {
    const p = await pricedPdf(); QuotePDF.download(p.blob, p.name);
    location.href = 'mailto:' + mail + '?subject=' + encodeURIComponent('3A Hijyen fiyat teklifi · ' + current.id) + '&body=' + encodeURIComponent(offerText() + '\n\n(Fiyat teklifi PDF olarak ektedir.)');
    await finishSend();
  });
}

/* ---------- açılış ---------- */
if (!API) showLogin('Teklif sunucusu henüz bağlanmadı. Kurulum tamamlanınca giriş açılacak.');
else if (token) start(); else showLogin();
