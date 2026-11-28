'use strict';
/* 3A Hijyen dijital katalog */
const CONFIG = {
  email: 'info@3ahijyen.com',
  whatsapp: '905442350549', // teklifler bu WhatsApp numarasına gider
  phone: '0544 235 05 49',
  address: 'Gürselpaşa Mah. A. Yaşar Bayboğan Cd. Akgül 15 Sitesi E Blok, 01200 Seyhan / Adana',
  site: '3achijyen.github.io/Catalog',
  dataVersion: '41'
};

const GROUPS = {
  'Kimyasal Ürünler': ['Mutfak Hijyeni', 'Kişisel Hijyen', 'Genel Alan Hijyeni', 'Tekstil Hijyeni', 'Genel Temizlik'],
  'Kağıt ve WC Sarf': ['Kağıt Havlular', 'Tuvalet Kağıtları', 'Peçeteler', 'WC Sarf', 'Endüstriyel Havlular', 'Temizlik Bezleri', 'Sabunlar'],
  'Dispenser ve Dozaj': ['Dispenserler', 'Dozaj Sistemleri'],
  'Temizlik Ekipmanları': ['Temizlik Ekipmanları', 'Kat Arabaları', 'Çöp ve Atık Kovaları'],
  'Otel ve Buklet': ['Buklet Ürünleri']
};

const SLIDES = [
  { name: 'Tork Peakserve™ Havlu Dispenseri', art: 'TORK_07_TORK_PEAKSERVETM_HAVLU_DISPENSERI', kicker: 'Havlu dispenseri', title: 'Yoğun saatlerde bile <em>kesintisiz havlu.</em>' },
  { name: 'Tork SmartOne Dispenseri', art: 'TORK_12_TORK_SMARTONE_DISPENSERI', kicker: 'Tuvalet kağıdı dispenseri', title: 'Her çekişte <em>tek yaprak.</em>' },
  { name: 'Tork Matic® Hareketli Havlu Dispenseri', art: 'TORK_06_TORK_MATIC_HAREKETLI_HAVLU_DISPENSERI', kicker: 'Rulo havlu dispenseri', title: 'Dokunduğunuz kadar <em>havlu.</em>' },
  { name: 'Tork Sabun Dispenseri S4', art: 'TORK_13_TORK_SABUN_VE_DEZENFEKTAN_DISPENSERI_S4', kicker: 'Sabun dispenseri', title: 'Hijyenik, kapalı <em>sabun sistemi.</em>' },
  { name: 'Tork Klozet Kapak Örtüsü Dispenseri', art: 'TORK_23_TORK_KLOZET_KAPAK_ORTUSU_DISPENSERI', kicker: 'Klozet kapak örtüsü dispenseri', title: 'Her kullanımda <em>temiz oturum.</em>' },
  { name: 'Tork Xpress® Z Katlı Havlu Dispenseri', art: 'TORK_08_TORK_XPRESS_Z_KATLI_HAVLU_DISPENSERI', kicker: 'Z katlı havlu dispenseri', title: 'Şık tasarım, <em>kolay dolum.</em>' }
];

const TOP10 = ['Tork Peakserve™ Havlu Dispenseri', 'FIX POWER', 'Tork Xpress® Z Katlı Havlu', 'HANDY FOAM', 'GREEN MIX 10', 'ULTRA MATİK', 'Tork SmartOne İçten Çekmeli Tuvalet Kağıdı', 'PROCART 65', 'Otel Misafir Bakım Seti', 'Nilco Kartuşlu Sensörlü Dispenser'];

const BUNDLES = [
  { title: 'Ofis WC paketi', text: 'Havlu, tuvalet kağıdı, sabun ve klozet örtüsü sistemleri tek listede.', items: ['Tork Peakserve™ Havlu Dispenseri', 'Tork Peakserve™ Havlu Sistemi', 'Tork SmartOne Dispenseri', 'Tork SmartOne İçten Çekmeli Tuvalet Kağıdı', 'Tork Sabun Dispenseri S4', 'Tork Mild Köpük Sabun', 'Tork Klozet Kapak Örtüsü Dispenseri', 'Tork Klozet Kapak Örtüsü', 'WC CLEANER'] },
  { title: 'Restoran mutfak paketi', text: 'Bulaşık makinesi, yağ çözücü, dezenfektan ve peçete sistemi.', items: ['FIX POWER', 'FIX MATİK', 'RINSE ULTRA', 'GREASE POWER', 'DESQUART 620', 'Tork Xpressnap Fit® Masaüstü Peçete Dispenseri N14', 'Tork Xpressnap Fit Beyaz Peçete'] },
  { title: 'Otel açılış paketi', text: 'Oda buklet ürünleri, kat arabası ve çamaşırhane deterjanı.', items: ['Otel Kettle', 'Otel Servis Tepsisi', 'Otel Şampuanı', 'Otel Misafir Sabunu', 'Otel Terliği', 'Otel Misafir Bakım Seti', 'PROCART 65', 'ULTRA MATİK'] },
  { title: 'Çamaşırhane paketi', text: 'Ana yıkama, ağartma, yumuşatma ve otomatik dozaj.', items: ['LS N-POWER', 'LS 505', 'LS 600', 'OXY', 'SOFT KONSANTRE', 'Nilco Sıvı Sistem Dozaj Üniteleri (Çamaşırhane)'] },
  { title: 'Atölye ve sanayi paketi', text: 'Ağır kir için silme kağıtları, dispenserler ve el temizleyici.', items: ['Tork Reflex Dispenseri', 'Tork Reflex Havlu', 'Tork Endüstriyel Havlu Dispenseri – Seyyar W1', 'Tork Endüstriyel Ağır Kirler Silme Kağıdı', 'Tork Yağ ve Kir Sökücü Sabun', 'Tork Çöp Kovası 50 Litre'] }
];

const ROWS = [
  { title: 'Mutfak hijyeni', cat: 'Mutfak Hijyeni' },
  { title: 'Genel alan hijyeni', cat: 'Genel Alan Hijyeni' },
  { title: 'Dispenserler', cat: 'Dispenserler' },
  { title: 'Kağıt havlu, tuvalet kağıdı ve peçete', cats: ['Kağıt Havlular', 'Tuvalet Kağıtları', 'Peçeteler', 'Endüstriyel Havlular', 'Temizlik Bezleri', 'WC Sarf'], group: 'Kağıt ve WC Sarf' },
  { title: 'Çamaşırhane ve tekstil', cat: 'Tekstil Hijyeni' },
  { title: 'El sabunu ve kişisel hijyen', cats: ['Kişisel Hijyen', 'Sabunlar'] },
  { title: 'Dozaj sistemleri', cat: 'Dozaj Sistemleri' },
  { title: 'Otel ve buklet', cat: 'Buklet Ürünleri', group: 'Otel ve Buklet' },
  { title: 'Temizlik ekipmanları', group: 'Temizlik Ekipmanları' },
  { title: 'Kiehl ve genel temizlik', cat: 'Genel Temizlik' }
];

const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => String(s || '').toLocaleLowerCase('tr-TR');
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* depolama yok */ } }
};

let products = [], byName = new Map(), basket = [], visible = 24, filter = { q: '', brand: 'all', cat: 'all', chip: 'all' };

function groupOf(cat) { return Object.keys(GROUPS).find(g => GROUPS[g].includes(cat)) || 'Diğer'; }
function imgSrc(p) { const s = String(p.imageUrl || ''); return /^assets\//i.test(s) ? s + '?v=' + CONFIG.dataVersion : ''; }
function shortMeta(p) {
  const m = String(p.meta || '').split('·').map(x => x.trim()).filter(Boolean);
  return m.slice(0, 2).join(' · ');
}
function photo(p, cls) {
  const s = imgSrc(p);
  return s ? '<img class="' + (cls || '') + '" src="' + esc(s) + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async">'
           : '<div class="noimg">' + esc(p.brand) + '</div>';
}

/* ---------- veri ---------- */
const base = new URL('.', document.currentScript.src);
Promise.all([
  fetch(new URL('data/products.json?v=' + CONFIG.dataVersion, base), { cache: 'no-store' }).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }),
  fetch(new URL('data/catalog-expansion.json?v=' + CONFIG.dataVersion, base), { cache: 'no-store' }).then(r => r.ok ? r.json() : [])
]).then(([a, b]) => {
  products = [...a, ...b];
  products.forEach((p, i) => { p._i = i; p._group = groupOf(p.cat); byName.set(p.name, i); });
  basket = store.get('3a-quote', []).map(x => ({ i: byName.get(x.n), q: x.q })).filter(x => x.i !== undefined);
  $('statProducts').textContent = products.length;
  buildBillboard(); buildRows(); buildFilters(); renderGrid(); updateCount();
}).catch(err => {
  console.error('3A katalog yükleme hatası:', err);
  $('resultCount').textContent = 'Ürün verisi yüklenemedi. Sayfayı yenileyin.';
});

/* ---------- vitrin ---------- */
let bbIndex = 0, bbTimer = null, bbPaused = false;
const BB_MS = 7000;
function buildBillboard() {
  const slides = SLIDES.map(s => ({ ...s, p: products[byName.get(s.name)] })).filter(s => s.p);
  $('bbSlides').innerHTML = slides.map((s, k) => {
    const p = s.p, facts = (p.specs || []).filter(x => /pH|Ambalaj|Ürün kodu|Ebat|Kapasite|Renk/i.test(x.Özellik)).slice(0, 3);
    return '<article class="bb-slide' + (k ? '' : ' on') + '" aria-hidden="' + (k ? 'true' : 'false') + '">' +
      '<div class="bb-art"><div class="bb-glow"></div><img src="assets/hero/' + esc(s.art) + '.webp" alt="' + esc(p.name) + '"' + (k ? ' loading="lazy"' : '') + '></div>' +
      '<div class="wrap bb-copy"><span class="kicker">' + esc(s.kicker) + ' · ' + esc(p.brand) + '</span>' +
      '<h1>' + s.title + '</h1><h3>' + esc(p.name) + '</h3><p>' + esc(p.desc) + '</p>' +
      (facts.length ? '<div class="bb-facts">' + facts.map(f => '<span><small>' + esc(f.Özellik) + '</small>' + esc(f.Değer) + '</span>').join('') + '</div>' : '') +
      '<div class="bb-actions"><button class="btn light" data-detail="' + p._i + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5v14l12-7z"/></svg>Ürünü incele</button>' +
      '<button class="btn glass" data-add="' + p._i + '">+ Teklife ekle</button></div></div></article>';
  }).join('');
  $('bbDots').innerHTML = slides.map((s, k) => '<button role="tab" aria-label="' + esc(s.p.name) + '" aria-selected="' + (k ? 'false' : 'true') + '" class="' + (k ? '' : 'on') + '"><i></i></button>').join('');
  $('bbDots').querySelectorAll('button').forEach((b, k) => b.addEventListener('click', () => goSlide(k, true)));
  const bb = document.querySelector('.billboard');
  bb.addEventListener('mouseenter', () => { bbPaused = true; bb.classList.add('paused'); });
  bb.addEventListener('mouseleave', () => { bbPaused = false; bb.classList.remove('paused'); });
  let x0 = null;
  bb.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  bb.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) goSlide(bbIndex + (dx < 0 ? 1 : -1), true); x0 = null; });
  restartTimer();
}
function goSlide(k, user) {
  const s = document.querySelectorAll('.bb-slide'), d = $('bbDots').querySelectorAll('button');
  if (!s.length) return;
  bbIndex = (k + s.length) % s.length;
  s.forEach((el, n) => { el.classList.toggle('on', n === bbIndex); el.setAttribute('aria-hidden', n === bbIndex ? 'false' : 'true'); });
  d.forEach((el, n) => { el.classList.toggle('on', n === bbIndex); el.setAttribute('aria-selected', n === bbIndex ? 'true' : 'false'); });
  if (user) restartTimer();
}
function restartTimer() {
  clearInterval(bbTimer);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  bbTimer = setInterval(() => { if (!bbPaused && !document.hidden) goSlide(bbIndex + 1); }, BB_MS);
}

/* ---------- kartlar ---------- */
function card(p, opts) {
  opts = opts || {};
  const inQuote = basket.some(x => x.i === p._i);
  return '<article class="card' + (opts.rank ? ' ranked' : '') + '" data-i="' + p._i + '">' +
    (opts.rank ? '<span class="rank" aria-hidden="true">' + opts.rank + '</span>' : '') +
    '<div class="card-box"><button class="card-hit" data-detail="' + p._i + '" aria-label="' + esc(p.name) + ' detayı">' +
      '<div class="card-img">' + photo(p) + '<span class="tag">' + esc(p.brand) + '</span>' + (p.addedFrom ? '<span class="tag new">Yeni</span>' : '') + '</div>' +
      '<div class="card-txt"><b>' + esc(p.name) + '</b><small>' + esc(p.cat) + '</small></div></button>' +
      '<div class="card-more"><p>' + esc(shortMeta(p) || p.desc) + '</p><div class="card-acts">' +
        '<button class="round add' + (inQuote ? ' done' : '') + '" data-add="' + p._i + '" aria-label="Teklife ekle">' + (inQuote ? '✓' : '+') + '</button>' +
        '<button class="round" data-detail="' + p._i + '" aria-label="Detay"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>' +
      '</div></div></div></article>';
}

function row(title, items, opts) {
  opts = opts || {};
  if (!items.length) return '';
  const id = 'r' + Math.random().toString(36).slice(2, 8);
  return '<section class="row' + (opts.cls ? ' ' + opts.cls : '') + '" aria-label="' + esc(title.replace(/<[^>]+>/g, '')) + '">' +
    '<div class="row-head"><h2>' + title + '</h2>' + (opts.all ? '<button class="see-all" ' + opts.all + '>Tümünü gör ›</button>' : '') + '</div>' +
    '<div class="row-body"><button class="arrow l" data-scroll="' + id + '" data-dir="-1" aria-label="Geri">‹</button>' +
    '<div class="track" id="' + id + '">' + items.join('') + '</div>' +
    '<button class="arrow r" data-scroll="' + id + '" data-dir="1" aria-label="İleri">›</button></div></section>';
}

function bundleCard(b, k) {
  const ps = b.items.map(n => products[byName.get(n)]).filter(Boolean);
  return '<article class="bundle" data-bundle="' + k + '"><button class="bundle-hit" data-bundle="' + k + '">' +
    '<div class="bundle-imgs">' + ps.slice(0, 4).map(p => '<span>' + photo(p) + '</span>').join('') + '</div>' +
    '<div class="bundle-txt"><span class="kicker">Hazır paket · ' + ps.length + ' ürün</span><b>' + esc(b.title) + '</b><small>' + esc(b.text) + '</small></div></button></article>';
}

function buildRows() {
  const pick = names => names.map(n => products[byName.get(n)]).filter(Boolean);
  let html = '';
  html += row('<span class="t10">TOP 10</span> 3A’nın öne çıkan ürünleri', pick(TOP10).map((p, k) => card(p, { rank: k + 1 })), { cls: 'row-top' });
  const fresh = products.filter(p => p.addedFrom);
  html += row('Yeni eklenenler', fresh.map(p => card(p)), { all: 'data-chip="new"' });
  html += row('Hazır paketler', BUNDLES.map(bundleCard), { cls: 'row-bundles' });
  ROWS.forEach(r => {
    const list = products.filter(p => r.cats ? r.cats.includes(p.cat) : r.cat ? p.cat === r.cat : p._group === r.group);
    const all = r.group && !r.cat ? 'data-group="' + esc(r.group) + '"' : r.cat ? 'data-cat="' + esc(r.cat) + '"' : 'data-group="' + esc(r.group || groupOf(r.cats[0])) + '"';
    html += row(esc(r.title) + ' <small>' + list.length + '</small>', list.map(p => card(p)), { all });
  });
  $('rowsWrap').innerHTML = html;
  updateArrows();
}

function updateArrows() {
  document.querySelectorAll('.track').forEach(t => {
    const body = t.parentElement;
    body.classList.toggle('at-start', t.scrollLeft < 8);
    body.classList.toggle('at-end', t.scrollLeft + t.clientWidth > t.scrollWidth - 8);
  });
}
document.addEventListener('scroll', e => { if (e.target.classList && e.target.classList.contains('track')) updateArrows(); }, true);
window.addEventListener('resize', updateArrows);

/* ---------- katalog ızgarası ---------- */
function buildFilters() {
  const brands = [...new Set(products.map(p => p.brand))].sort((a, b) => a.localeCompare(b, 'tr'));
  $('brandFilter').innerHTML = '<option value="all">Tüm markalar</option>' + brands.map(b => '<option value="' + esc(b) + '">' + esc(b) + '</option>').join('');
  $('categoryFilter').innerHTML = '<option value="all">Tüm kategoriler</option>' + Object.keys(GROUPS).map(g =>
    '<optgroup label="' + esc(g) + '"><option value="g:' + esc(g) + '">' + esc(g) + ' (tümü)</option>' +
    GROUPS[g].filter(c => products.some(p => p.cat === c)).map(c => '<option value="' + esc(c) + '">' + esc(c) + '</option>').join('') + '</optgroup>').join('');
  $('chips').innerHTML = '<button class="chip on" data-chip="all">Tümü</button>' + Object.keys(GROUPS).map(g => '<button class="chip" data-chip="g:' + esc(g) + '">' + esc(g) + '</button>').join('') + '<button class="chip" data-chip="new">Yeni eklenenler</button>';
  $('chips').querySelectorAll('.chip').forEach(c => c.addEventListener('click', () => setChip(c.dataset.chip)));
  $('searchInput').addEventListener('input', () => { filter.q = $('searchInput').value; visible = 24; renderGrid(); });
  $('brandFilter').addEventListener('change', () => { filter.brand = $('brandFilter').value; visible = 24; renderGrid(); });
  $('categoryFilter').addEventListener('change', () => { filter.cat = $('categoryFilter').value; filter.chip = 'all'; syncChips(); visible = 24; renderGrid(); });
  $('loadMore').addEventListener('click', () => { visible += 24; renderGrid(); });
}
function syncChips() {
  const active = filter.chip !== 'all' ? filter.chip : (filter.cat.startsWith('g:') ? filter.cat : (filter.cat === 'all' ? 'all' : ''));
  $('chips').querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c.dataset.chip === active));
}
function setChip(ch) {
  filter.chip = ch === 'new' ? 'new' : 'all';
  filter.cat = ch.startsWith('g:') ? ch : 'all';
  $('categoryFilter').value = filter.cat;
  syncChips(); visible = 24; renderGrid();
}
function matches(p) {
  if (filter.brand !== 'all' && p.brand !== filter.brand) return false;
  if (filter.chip === 'new' && !p.addedFrom) return false;
  if (filter.cat.startsWith('g:')) { if (p._group !== filter.cat.slice(2)) return false; }
  else if (filter.cat !== 'all' && p.cat !== filter.cat) return false;
  const q = norm(filter.q).trim();
  if (!q) return true;
  const hay = norm([p.name, p.brand, p.cat, p._group, p.desc, p.meta, p.code, (p.productCodes || []).join(' '), (p.features || []).join(' ')].join(' '));
  return q.split(/\s+/).every(w => hay.includes(w));
}
/* "Tümü" görünümünde grupları sırayla karıştırarak çeşitliliği öne çıkar */
function mixGroups(list) {
  const buckets = Object.keys(GROUPS).concat('Diğer').map(g => list.filter(p => p._group === g)).filter(b => b.length);
  const out = [];
  for (let k = 0; out.length < list.length; k++) buckets.forEach(b => { if (b[k]) out.push(b[k]); });
  return out;
}
function renderGrid() {
  if (!products.length) return;
  let list = products.filter(matches);
  if (filter.cat === 'all' && filter.brand === 'all' && filter.chip === 'all' && !filter.q.trim()) list = mixGroups(list);
  $('resultCount').textContent = list.length + ' ürün' + (list.length !== products.length ? ' · toplam ' + products.length : '');
  $('productGrid').innerHTML = list.slice(0, visible).map(p => card(p)).join('') || '<div class="empty">Aramanızla eşleşen ürün bulunamadı. Farklı bir kelime ya da ürün kodu deneyin.</div>';
  $('loadMore').hidden = list.length <= visible;
}
function showInCatalog(opt) {
  filter = { q: '', brand: 'all', cat: 'all', chip: 'all' };
  if (opt.group) filter.cat = 'g:' + opt.group;
  if (opt.cat) filter.cat = opt.cat;
  if (opt.chip === 'new') filter.chip = 'new';
  $('searchInput').value = ''; $('brandFilter').value = 'all'; $('categoryFilter').value = filter.cat;
  syncChips(); visible = 24; renderGrid();
  $('catalog').scrollIntoView({ behavior: 'smooth' });
}

/* ---------- detay ---------- */
function detail(i) {
  const p = products[i];
  if (!p) return;
  const specs = (p.specs || []).filter(x => x.Değer && !/kontrol|belirtilmemiş/i.test(x.Değer));
  const feats = (p.features || []).filter(Boolean);
  const similar = products.filter(x => x.cat === p.cat && x._i !== i).slice(0, 14);
  const inQ = basket.find(x => x.i === i);
  $('productDetail').innerHTML =
    '<div class="d-top"><div class="d-img">' + photo(p) + '</div><div class="d-info">' +
      '<span class="kicker">' + esc(p.brand) + ' · ' + esc(p.cat) + '</span><h2>' + esc(p.name) + '</h2>' +
      (p.code ? '<div class="d-code"><small>Ürün kodu</small><b>' + esc(p.code) + '</b></div>' : '') +
      '<p class="d-desc">' + esc(p.desc) + '</p>' +
      '<div class="d-stock"><i></i>Stokta, satışa hazır</div>' +
      '<div class="d-buy"><div class="qty" aria-label="Adet"><button data-q="-1" aria-label="Azalt">−</button><input id="dQty" type="number" min="1" value="' + (inQ ? inQ.q : 1) + '" aria-label="Adet"><button data-q="1" aria-label="Artır">+</button></div>' +
      '<button class="btn primary" id="dAdd" data-i="' + i + '">' + (inQ ? 'Listede · adedi güncelle' : 'Teklif listesine ekle') + '</button></div>' +
    '</div></div>' +
    '<div class="d-body">' +
      (specs.length ? '<div class="d-specs"><h3>Teknik bilgiler</h3><table>' + specs.map(s => '<tr><th>' + esc(s.Özellik) + '</th><td>' + esc(s.Değer) + '</td></tr>').join('') + '</table></div>' : '') +
      (feats.length ? '<div class="d-feats"><h3>Öne çıkan özellikler</h3><ul>' + feats.map(f => '<li>' + esc(f) + '</li>').join('') + '</ul></div>' : '') +
    '</div>' +
    (similar.length ? '<div class="d-similar">' + row('Benzer ürünler', similar.map(x => card(x)), { cls: 'row-in-modal' }) + '</div>' : '');
  const sheet = document.querySelector('#productModal .sheet');
  sheet.scrollTop = 0;
  openModal('productModal');
  updateArrows();
  $('productDetail').querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', () => { const el = $('dQty'); el.value = Math.max(1, (+el.value || 1) + (+b.dataset.q)); }));
  $('dAdd').addEventListener('click', () => { add(i, Math.max(1, +$('dQty').value || 1), true); $('dAdd').textContent = 'Listede · adedi güncelle'; });
}

function bundle(k) {
  const b = BUNDLES[k], ps = b.items.map(n => products[byName.get(n)]).filter(Boolean);
  $('bundleDetail').innerHTML = '<span class="kicker">Hazır paket · ' + ps.length + ' ürün</span><h2 class="sheet-title">' + esc(b.title) + '</h2><p class="muted">' + esc(b.text) + '</p>' +
    '<div class="b-list">' + ps.map(p => '<div class="b-item"><button class="b-img" data-detail="' + p._i + '">' + photo(p) + '</button><div><b>' + esc(p.name) + '</b><small>' + esc(p.brand) + ' · ' + esc(p.cat) + '</small></div></div>').join('') + '</div>' +
    '<button class="btn primary full" id="bAddAll">Paketin tamamını teklife ekle</button>';
  $('bAddAll').addEventListener('click', () => { ps.forEach(p => add(p._i, null, false)); toast(b.title + ': ' + ps.length + ' ürün teklif listenize eklendi'); closeModal('bundleModal'); });
  openModal('bundleModal');
}

/* ---------- teklif listesi ---------- */
function save() { store.set('3a-quote', basket.map(x => ({ n: products[x.i].name, q: x.q }))); }
function add(i, q, notify) {
  const ex = basket.find(x => x.i === i);
  if (ex) { if (q) ex.q = q; } else basket.push({ i, q: q || 1 });
  save(); updateCount(); refreshAddButtons();
  if (notify !== false) toast(products[i].name + ' teklif listenize eklendi');
}
function removeItem(i) { basket = basket.filter(x => x.i !== i); save(); updateCount(); refreshAddButtons(); renderBasket(); }
function updateCount() {
  const n = basket.length;
  $('basketCount').textContent = n; $('quoteBarCount').textContent = n;
  $('quoteBar').hidden = n === 0;
}
function refreshAddButtons() {
  document.querySelectorAll('.round.add').forEach(b => { const on = basket.some(x => x.i === +b.dataset.add); b.classList.toggle('done', on); b.textContent = on ? '✓' : '+'; });
}
function renderBasket() {
  const el = $('basketItems');
  $('basketForm').hidden = !basket.length;
  if (!basket.length) { el.innerHTML = '<div class="empty">Teklif listeniz boş. Ürün kartlarındaki <b>+</b> düğmesiyle ürün ekleyebilirsiniz.</div>'; return; }
  el.innerHTML = basket.map(x => { const p = products[x.i]; return '<div class="q-row"><div class="q-img">' + photo(p) + '</div><div class="q-txt"><b>' + esc(p.name) + '</b><small>' + esc(p.brand) + (p.code ? ' · ' + esc(p.code) : '') + '</small></div>' +
    '<input class="q-qty" type="number" min="1" value="' + x.q + '" data-qi="' + x.i + '" aria-label="' + esc(p.name) + ' adedi"><button class="q-del" data-del="' + x.i + '" aria-label="Kaldır">×</button></div>'; }).join('');
  el.querySelectorAll('.q-qty').forEach(inp => inp.addEventListener('change', () => { const it = basket.find(x => x.i === +inp.dataset.qi); if (it) { it.q = Math.max(1, +inp.value || 1); inp.value = it.q; save(); } }));
  el.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', () => removeItem(+b.dataset.del)));
}
function quoteText() {
  const name = $('customerName').value.trim(), contact = $('customerContact').value.trim(), note = $('customerNote').value.trim();
  return ['Merhaba, aşağıdaki ürünler için fiyat ve teslimat bilgisi rica ediyorum.', '',
    ...basket.map((x, n) => { const p = products[x.i]; return (n + 1) + '. ' + p.name + ' (' + p.brand + (p.code ? ', kod ' + p.code : '') + ') — ' + x.q + ' adet'; }),
    '', 'Firma / ad soyad: ' + (name || '-'), 'İletişim: ' + (contact || '-'), note ? 'Not: ' + note : '', '', '3A Hijyen dijital katalog üzerinden gönderilmiştir.'].filter((l, k, a) => !(l === '' && a[k - 1] === '')).join('\n');
}
$('sendMail').addEventListener('click', () => {
  if (!basket.length) return;
  location.href = 'mailto:' + CONFIG.email + '?subject=' + encodeURIComponent('Teklif talebi - ' + ($('customerName').value.trim() || 'dijital katalog')) + '&body=' + encodeURIComponent(quoteText());
});
/* ---------- teklif PDF ---------- */
let pdfLib = null;
function loadScript(src) {
  return new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = src; sc.onload = res; sc.onerror = () => rej(new Error('script')); document.head.appendChild(sc); });
}
async function fontB64(url) {
  const buf = await (await fetch(url)).arrayBuffer(), b = new Uint8Array(buf);
  let bin = ''; for (let k = 0; k < b.length; k += 0x8000) bin += String.fromCharCode.apply(null, b.subarray(k, k + 0x8000));
  return btoa(bin);
}
async function pdfKit() {
  if (pdfLib) return pdfLib;
  if (!window.jspdf) await loadScript('assets/vendor/jspdf.umd.min.js');
  const [reg, bold] = await Promise.all([fontB64('assets/fonts/DMSans-Regular.ttf'), fontB64('assets/fonts/DMSans-Bold.ttf')]);
  pdfLib = { jsPDF: window.jspdf.jsPDF, reg, bold };
  return pdfLib;
}
function thumb(p) {
  return new Promise(res => {
    const src = imgSrc(p); if (!src) return res(null);
    const im = new Image();
    im.onload = () => { try { const c = document.createElement('canvas'); c.width = c.height = 160; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 160, 160); const r = Math.min(160 / im.naturalWidth, 160 / im.naturalHeight); const w = im.naturalWidth * r, h = im.naturalHeight * r; g.drawImage(im, (160 - w) / 2, (160 - h) / 2, w, h); res(c.toDataURL('image/jpeg', 0.82)); } catch (e) { res(null); } };
    im.onerror = () => res(null); im.src = src;
  });
}
function quoteStamp() {
  const d = new Date(), z = n => String(n).padStart(2, '0');
  return { date: z(d.getDate()) + '.' + z(d.getMonth() + 1) + '.' + d.getFullYear() + ' ' + z(d.getHours()) + ':' + z(d.getMinutes()), id: 'T' + d.getFullYear() + z(d.getMonth() + 1) + z(d.getDate()) + '-' + z(d.getHours()) + z(d.getMinutes()) };
}
async function buildQuotePdf() {
  const { jsPDF, reg, bold } = await pdfKit();
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  doc.addFileToVFS('DMSans-Regular.ttf', reg); doc.addFont('DMSans-Regular.ttf', 'DM', 'normal');
  doc.addFileToVFS('DMSans-Bold.ttf', bold); doc.addFont('DMSans-Bold.ttf', 'DM', 'bold');
  const W = 210, H = 297, M = 16, ink = [10, 14, 19], orange = [244, 122, 11], muted = [96, 106, 115], line = [222, 226, 230];
  const st = quoteStamp(), items = basket.map(x => ({ p: products[x.i], q: x.q }));
  const thumbs = await Promise.all(items.map(it => thumb(it.p)));
  const name = $('customerName').value.trim(), contact = $('customerContact').value.trim(), note = $('customerNote').value.trim();
  const font = (w, sz, c) => { doc.setFont('DM', w); doc.setFontSize(sz); doc.setTextColor(...(c || ink)); };

  function header() {
    doc.setFillColor(...ink); doc.rect(0, 0, W, 30, 'F');
    doc.setFillColor(...orange); doc.rect(0, 30, W, 1.4, 'F');
    font('bold', 26, orange); doc.text('3A', M, 19.5);
    doc.setDrawColor(...orange); doc.setLineWidth(0.6); doc.line(M + 15.5, 12, M + 15.5, 21);
    font('bold', 6.8, [219, 226, 232]); doc.text('ENDÜSTRİYEL HİJYEN', M + 18.5, 15.6); doc.text('PAZARLAMA SAN. VE TİC. A.Ş.', M + 18.5, 19.4);
    font('bold', 13, [255, 255, 255]); doc.text('TEKLİF TALEP FORMU', W - M, 15.5, { align: 'right' });
    font('normal', 8, [190, 199, 206]); doc.text('No: ' + st.id + '   ·   ' + st.date, W - M, 21, { align: 'right' });
  }
  function footer(n, total) {
    doc.setDrawColor(...line); doc.setLineWidth(0.3); doc.line(M, H - 18, W - M, H - 18);
    font('bold', 8, ink); doc.text('3A Endüstriyel Hijyen Pazarlama Sanayi ve Ticaret A.Ş.', M, H - 12.5);
    font('normal', 7.5, muted); doc.text('WhatsApp / Tel: ' + CONFIG.phone + '   ·   ' + CONFIG.email + '   ·   E-katalog: ' + CONFIG.site, M, H - 8.5);
    doc.text(CONFIG.address, M, H - 5);
    doc.text('Sayfa ' + n + ' / ' + total, W - M, H - 12.5, { align: 'right' });
  }

  header();
  let y = 42;
  font('bold', 8, muted); doc.text('TEKLİF İSTEYEN', M, y); doc.text('İLETİŞİM', 110, y);
  font('bold', 11, ink); doc.text(doc.splitTextToSize(name || '—', 88)[0], M, y + 6); doc.text(doc.splitTextToSize(contact || '—', 84)[0], 110, y + 6);
  y += 12;
  if (note) { font('bold', 8, muted); doc.text('NOT', M, y + 2); font('normal', 9.5, ink); const nl = doc.splitTextToSize(note, W - 2 * M).slice(0, 4); doc.text(nl, M, y + 7); y += 7 + nl.length * 4.4; }
  y += 4;
  font('normal', 9.5, muted); doc.text(items.length + ' kalem ürün için fiyat ve teslimat bilgisi rica ediyorum.', M, y); y += 7;

  const cols = { no: M, img: M + 9, txt: M + 27, qty: W - M };
  function tableHead() {
    doc.setFillColor(244, 246, 248); doc.rect(M, y, W - 2 * M, 8, 'F');
    font('bold', 7.5, muted); doc.text('#', cols.no + 2, y + 5.3); doc.text('ÜRÜN', cols.txt, y + 5.3); doc.text('ADET', cols.qty - 2, y + 5.3, { align: 'right' });
    y += 8;
  }
  tableHead();
  const rowH = 17, bottom = H - 22;
  items.forEach((it, k) => {
    if (y + rowH > bottom) { doc.addPage(); header(); y = 40; tableHead(); }
    const p = it.p;
    font('bold', 9, muted); doc.text(String(k + 1), cols.no + 2, y + rowH / 2 + 1.2);
    if (thumbs[k]) doc.addImage(thumbs[k], 'JPEG', cols.img, y + 2, 13, 13); else { doc.setDrawColor(...line); doc.rect(cols.img, y + 2, 13, 13); }
    const tw = cols.qty - 24 - cols.txt;
    font('bold', 10, ink); const nm = doc.splitTextToSize(p.name, tw).slice(0, 2); doc.text(nm, cols.txt, y + 6);
    const sub = [p.brand, p.cat, p.code ? 'Kod: ' + p.code : ''].filter(Boolean).join('  ·  ');
    font('normal', 8, muted); doc.text(doc.splitTextToSize(sub, tw)[0], cols.txt, y + 6 + nm.length * 4.2);
    font('bold', 12, ink); doc.text(String(it.q), cols.qty - 2, y + rowH / 2 + 1.6, { align: 'right' });
    font('normal', 7, muted); doc.text('adet', cols.qty - 2, y + rowH / 2 + 5.2, { align: 'right' });
    y += rowH; doc.setDrawColor(...line); doc.setLineWidth(0.3); doc.line(M, y, W - M, y);
  });
  if (y + 21 > bottom) { doc.addPage(); header(); y = 40; }
  y += 6;
  doc.setFillColor(255, 244, 233); doc.roundedRect(M, y, W - 2 * M, 15, 2, 2, 'F');
  font('bold', 9, ink); doc.text('Toplam ' + items.length + ' kalem · ' + items.reduce((a, b) => a + b.q, 0) + ' adet', M + 5, y + 6.2);
  font('normal', 8, muted); doc.text('Bu form 3A Hijyen dijital kataloğu üzerinden oluşturulmuştur. Fiyat ve teslimat bilgisi tarafınıza iletilecektir.', M + 5, y + 11);
  const total = doc.getNumberOfPages();
  for (let n = 1; n <= total; n++) { doc.setPage(n); footer(n, total); }
  const tr = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u' };
  const slug = (name || 'katalog').toLocaleLowerCase('tr').replace(/[çğıöşü]/g, c => tr[c]).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30);
  return { blob: doc.output('blob'), name: '3A-Teklif-' + st.id + '-' + slug + '.pdf' };
}
function downloadBlob(blob, name) {
  const u = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(u), 60000);
}
function waText() {
  return quoteText().replace('Merhaba, aşağıdaki ürünler için fiyat ve teslimat bilgisi rica ediyorum.', 'Merhaba, teklif listemi PDF olarak ekliyorum. Aşağıdaki ürünler için fiyat ve teslimat bilgisi rica ediyorum.');
}
let busy = false;
async function withBusy(btn, label, fn) {
  if (busy || !basket.length) return; busy = true;
  const old = btn.textContent; btn.textContent = label; btn.disabled = true;
  try { await fn(); } catch (e) { toast('PDF oluşturulamadı, lütfen tekrar deneyin'); } finally { btn.textContent = old; btn.disabled = false; busy = false; }
}
$('sendWa').hidden = !CONFIG.whatsapp;
$('sendWa').addEventListener('click', () => {
  if (!basket.length) return;
  const waUrl = 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(waText());
  const win = window.open('', '_blank');
  let ok = false;
  withBusy($('sendWa'), 'PDF hazırlanıyor…', async () => {
    const pdf = await buildQuotePdf();
    downloadBlob(pdf.blob, pdf.name);
    if (win) { win.opener = null; win.location.href = waUrl; } else location.href = waUrl;
    ok = true;
    toast('Teklif PDF\'i indirildi. WhatsApp\'ta ataç simgesiyle ekleyip gönderin.');
  }).then(() => { if (!ok && win) win.close(); });
});
$('pdfQuote').addEventListener('click', () => withBusy($('pdfQuote'), 'PDF hazırlanıyor…', async () => {
  const pdf = await buildQuotePdf();
  const file = new File([pdf.blob], pdf.name, { type: 'application/pdf' });
  if (navigator.canShare && navigator.canShare({ files: [file] }) && matchMedia('(pointer:coarse)').matches) {
    try { await navigator.share({ files: [file], title: '3A Hijyen teklif talebi', text: '3A Hijyen teklif talebi' }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
  }
  downloadBlob(pdf.blob, pdf.name); toast('Teklif PDF\'i indirildi');
}));
$('copyQuote').addEventListener('click', () => {
  const t = quoteText();
  const done = () => toast('Teklif metni kopyalandı');
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(done, fallback); else fallback();
  function fallback() { const ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) { toast('Kopyalanamadı, metni elle seçin'); } ta.remove(); }
});

/* ---------- pencereler ---------- */
let lastFocus = null;
function openModal(id) {
  if (!document.querySelector('.modal.open')) lastFocus = document.activeElement;
  $(id).classList.add('open'); document.body.classList.add('lock');
  const c = $(id).querySelector('.sheet'); if (c) c.focus({ preventScroll: true });
}
function closeModal(id) {
  $(id).classList.remove('open');
  if (!document.querySelector('.modal.open')) { document.body.classList.remove('lock'); if (lastFocus) lastFocus.focus({ preventScroll: true }); }
}
function openBasket() { renderBasket(); openModal('basketModal'); }
let toastT = null;
function toast(msg) { const t = $('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2600); }

/* ---------- olay yönlendirme ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-detail],[data-add],[data-bundle],[data-scroll],[data-group],[data-cat],[data-chip],[data-open-group],[data-close]');
  if (!t) return;
  if (t.matches('.modal')) return;
  if (t.dataset.close) { closeModal(t.dataset.close); return; }
  if (t.dataset.add !== undefined) { e.preventDefault(); const i = +t.dataset.add; if (basket.some(x => x.i === i)) { removeItem(i); toast(products[i].name + ' listeden çıkarıldı'); } else add(i); return; }
  if (t.dataset.detail !== undefined) { e.preventDefault(); if ($('bundleModal').classList.contains('open')) closeModal('bundleModal'); detail(+t.dataset.detail); return; }
  if (t.dataset.bundle !== undefined) { bundle(+t.dataset.bundle); return; }
  if (t.dataset.scroll) { const tr = $(t.dataset.scroll); tr.scrollBy({ left: +t.dataset.dir * tr.clientWidth * 0.85, behavior: 'smooth' }); return; }
  if (t.closest('.chips')) return;
  if (t.dataset.openGroup) { showInCatalog({ group: t.dataset.openGroup }); return; }
  if (t.dataset.group) { e.preventDefault(); closeMenu(); showInCatalog({ group: t.dataset.group }); return; }
  if (t.dataset.cat) { showInCatalog({ cat: t.dataset.cat }); return; }
  if (t.dataset.chip === 'new') { showInCatalog({ chip: 'new' }); }
});
document.querySelectorAll('.modal').forEach(m => m.addEventListener('click', e => { if (e.target === m) closeModal(m.id); }));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { const open = [...document.querySelectorAll('.modal.open')].pop(); if (open) closeModal(open.id); closeMenu(); }
  if (document.querySelector('.billboard') && !document.querySelector('.modal.open') && document.activeElement.tagName !== 'INPUT') {
    if (e.key === 'ArrowRight' && window.scrollY < innerHeight * 0.6) goSlide(bbIndex + 1, true);
    if (e.key === 'ArrowLeft' && window.scrollY < innerHeight * 0.6) goSlide(bbIndex - 1, true);
  }
});
$('openBasket').addEventListener('click', openBasket);
$('contactQuote').addEventListener('click', openBasket);
$('quoteBar').addEventListener('click', openBasket);
$('navSearch').addEventListener('click', () => { $('catalog').scrollIntoView({ behavior: 'smooth' }); setTimeout(() => $('searchInput').focus({ preventScroll: true }), 450); });
function closeMenu() { $('navLinks').classList.remove('open'); $('mobileMenu').setAttribute('aria-expanded', 'false'); }
$('mobileMenu').addEventListener('click', () => { const o = $('navLinks').classList.toggle('open'); $('mobileMenu').setAttribute('aria-expanded', String(o)); });
$('navLinks').querySelectorAll('a:not([data-group])').forEach(a => a.addEventListener('click', closeMenu));
const nav = $('nav');
const onScroll = () => nav.classList.toggle('solid', window.scrollY > 30);
window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
$('year').textContent = new Date().getFullYear();
