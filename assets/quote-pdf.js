/* 3A Hijyen — teklif PDF'i (müşteri talebi ve fiyatlı teklif). Site ve yönetici paneli ortak kullanır. */
(function () {
  'use strict';
  const FIRM = {
    title: '3A Endüstriyel Hijyen Pazarlama Sanayi ve Ticaret A.Ş.',
    phone: '0544 235 05 49',
    email: 'info@3ahijyen.com',
    site: '3achijyen.github.io/Catalog',
    address: 'Gürselpaşa Mah. A. Yaşar Bayboğan Cd. Akgül 15 Sitesi E Blok, 01200 Seyhan / Adana'
  };
  let kit = null;

  function loadScript(src) {
    return new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('script')); document.head.appendChild(s); });
  }
  async function fontB64(url) {
    const b = new Uint8Array(await (await fetch(url)).arrayBuffer());
    let bin = ''; for (let k = 0; k < b.length; k += 0x8000) bin += String.fromCharCode.apply(null, b.subarray(k, k + 0x8000));
    return btoa(bin);
  }
  async function getKit(base) {
    if (kit) return kit;
    if (!window.jspdf) await loadScript(base + 'assets/vendor/jspdf.umd.min.js');
    const [reg, bold] = await Promise.all([fontB64(base + 'assets/fonts/DMSans-Regular.ttf'), fontB64(base + 'assets/fonts/DMSans-Bold.ttf')]);
    kit = { jsPDF: window.jspdf.jsPDF, reg, bold };
    return kit;
  }
  function thumb(src) {
    return new Promise(res => {
      if (!src) return res(null);
      const im = new Image();
      im.onload = () => { try { const c = document.createElement('canvas'); c.width = c.height = 160; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 160, 160); const r = Math.min(160 / im.naturalWidth, 160 / im.naturalHeight), w = im.naturalWidth * r, h = im.naturalHeight * r; g.drawImage(im, (160 - w) / 2, (160 - h) / 2, w, h); res(c.toDataURL('image/jpeg', 0.82)); } catch (e) { res(null); } };
      im.onerror = () => res(null); im.src = src;
    });
  }
  const z = n => String(n).padStart(2, '0');
  function stamp(d) { d = d ? new Date(d) : new Date(); return z(d.getDate()) + '.' + z(d.getMonth() + 1) + '.' + d.getFullYear() + ' ' + z(d.getHours()) + ':' + z(d.getMinutes()); }
  function newId(d) { d = d || new Date(); return 'T' + d.getFullYear() + z(d.getMonth() + 1) + z(d.getDate()) + '-' + z(d.getHours()) + z(d.getMinutes()) + z(d.getSeconds()); }
  function money(v) { return (Math.round((+v || 0) * 100) / 100).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ₺'; }
  function slug(s) {
    const tr = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u' };
    return String(s || 'katalog').toLocaleLowerCase('tr').replace(/[çğıöşü]/g, c => tr[c]).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30) || 'katalog';
  }
  /* Fiyat hesabı: satır tutarları, iskonto, KDV, genel toplam */
  function totals(quote) {
    const pr = quote.pricing || {}, prices = pr.prices || {};
    const lines = quote.items.map((it, k) => { const u = +prices[k] || 0; return { unit: u, sum: u * (+it.q || 0) }; });
    const sub = lines.reduce((a, b) => a + b.sum, 0);
    const disc = sub * ((+pr.discount || 0) / 100);
    const net = sub - disc;
    const vat = net * ((pr.vat == null ? 20 : +pr.vat) / 100);
    return { lines, sub, disc, net, vat, total: net + vat, vatRate: pr.vat == null ? 20 : +pr.vat, discRate: +pr.discount || 0 };
  }

  /* quote: {id, createdAt, customer:{name,contact,note}, items:[{name,brand,cat,code,q,img}], pricing?}
     opts: {priced:boolean, base:'' (site kökü), imgBase:''} */
  async function build(quote, opts) {
    opts = opts || {};
    const base = opts.base || '';
    const { jsPDF, reg, bold } = await getKit(base);
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    doc.addFileToVFS('DMSans-Regular.ttf', reg); doc.addFont('DMSans-Regular.ttf', 'DM', 'normal');
    doc.addFileToVFS('DMSans-Bold.ttf', bold); doc.addFont('DMSans-Bold.ttf', 'DM', 'bold');
    const W = 210, H = 297, M = 16, ink = [10, 14, 19], orange = [244, 122, 11], muted = [96, 106, 115], line = [222, 226, 230];
    const priced = !!opts.priced, cust = quote.customer || {}, items = quote.items || [];
    const t = priced ? totals(quote) : null;
    const thumbs = await Promise.all(items.map(it => thumb(it.img ? (opts.imgBase || base) + it.img : '')));
    const font = (w, sz, c) => { doc.setFont('DM', w); doc.setFontSize(sz); doc.setTextColor(...(c || ink)); };
    const title = priced ? 'FİYAT TEKLİFİ' : 'TEKLİF TALEP FORMU';
    const dateTxt = stamp(priced ? (quote.pricing && quote.pricing.pricedAt) || Date.now() : quote.createdAt);

    function header() {
      doc.setFillColor(...ink); doc.rect(0, 0, W, 30, 'F');
      doc.setFillColor(...orange); doc.rect(0, 30, W, 1.4, 'F');
      font('bold', 26, orange); doc.text('3A', M, 19.5);
      doc.setDrawColor(...orange); doc.setLineWidth(0.6); doc.line(M + 15.5, 12, M + 15.5, 21);
      font('bold', 6.8, [219, 226, 232]); doc.text('ENDÜSTRİYEL HİJYEN', M + 18.5, 15.6); doc.text('PAZARLAMA SAN. VE TİC. A.Ş.', M + 18.5, 19.4);
      font('bold', 13, [255, 255, 255]); doc.text(title, W - M, 15.5, { align: 'right' });
      font('normal', 8, [190, 199, 206]); doc.text('No: ' + quote.id + '   ·   ' + dateTxt, W - M, 21, { align: 'right' });
    }
    function footer(n, total) {
      doc.setDrawColor(...line); doc.setLineWidth(0.3); doc.line(M, H - 18, W - M, H - 18);
      font('bold', 8, ink); doc.text(FIRM.title, M, H - 12.5);
      font('normal', 7.5, muted); doc.text('WhatsApp / Tel: ' + FIRM.phone + '   ·   ' + FIRM.email + '   ·   E-katalog: ' + FIRM.site, M, H - 8.5);
      doc.text(FIRM.address, M, H - 5);
      doc.text('Sayfa ' + n + ' / ' + total, W - M, H - 12.5, { align: 'right' });
    }

    header();
    let y = 42;
    font('bold', 8, muted); doc.text(priced ? 'SAYIN' : 'TEKLİF İSTEYEN', M, y); doc.text('İLETİŞİM', 110, y);
    font('bold', 11, ink); doc.text(doc.splitTextToSize(cust.name || '—', 88)[0], M, y + 6); doc.text(doc.splitTextToSize(cust.contact || '—', 84)[0], 110, y + 6);
    y += 12;
    const note = priced ? '' : (cust.note || '');
    if (note) { font('bold', 8, muted); doc.text('NOT', M, y + 2); font('normal', 9.5, ink); const nl = doc.splitTextToSize(note, W - 2 * M).slice(0, 4); doc.text(nl, M, y + 7); y += 7 + nl.length * 4.4; }
    y += 4;
    font('normal', 9.5, muted);
    doc.text(priced ? 'Talebiniz doğrultusunda hazırlanan fiyat teklifimiz aşağıdadır.' : items.length + ' kalem ürün için fiyat ve teslimat bilgisi rica ediyorum.', M, y); y += 7;

    const c = priced
      ? { no: M, img: M + 8, txt: M + 25, qty: 132, unit: 162, sum: W - M }
      : { no: M, img: M + 9, txt: M + 27, qty: W - M };
    function tableHead() {
      doc.setFillColor(244, 246, 248); doc.rect(M, y, W - 2 * M, 8, 'F');
      font('bold', 7.5, muted); doc.text('#', c.no + 2, y + 5.3); doc.text('ÜRÜN', c.txt, y + 5.3); doc.text('ADET', c.qty - 2, y + 5.3, { align: 'right' });
      if (priced) { doc.text('BİRİM FİYAT', c.unit - 1, y + 5.3, { align: 'right' }); doc.text('TUTAR', c.sum - 2, y + 5.3, { align: 'right' }); }
      y += 8;
    }
    tableHead();
    const rowH = 17, bottom = H - 22;
    items.forEach((it, k) => {
      if (y + rowH > bottom) { doc.addPage(); header(); y = 40; tableHead(); }
      font('bold', 9, muted); doc.text(String(k + 1), c.no + 2, y + rowH / 2 + 1.2);
      if (thumbs[k]) doc.addImage(thumbs[k], 'JPEG', c.img, y + 2, 13, 13); else { doc.setDrawColor(...line); doc.rect(c.img, y + 2, 13, 13); }
      const tw = (priced ? c.qty - 16 : c.qty - 24) - c.txt;
      font('bold', priced ? 9 : 10, ink); const nm = doc.splitTextToSize(it.name, tw).slice(0, 2); doc.text(nm, c.txt, y + 6);
      const sub = [it.brand, it.cat, it.code ? 'Kod: ' + it.code : ''].filter(Boolean).join('  ·  ');
      font('normal', 7.5, muted); doc.text(doc.splitTextToSize(sub, tw)[0] || '', c.txt, y + 6 + nm.length * 4.1);
      font('bold', priced ? 10 : 12, ink); doc.text(String(it.q), c.qty - 2, y + rowH / 2 + 1.4, { align: 'right' });
      font('normal', 7, muted); doc.text('adet', c.qty - 2, y + rowH / 2 + 5, { align: 'right' });
      if (priced) {
        font('normal', 9, ink); doc.text(t.lines[k].unit ? money(t.lines[k].unit) : '—', c.unit - 1, y + rowH / 2 + 1.4, { align: 'right' });
        font('bold', 9.5, ink); doc.text(t.lines[k].unit ? money(t.lines[k].sum) : '—', c.sum - 2, y + rowH / 2 + 1.4, { align: 'right' });
      }
      y += rowH; doc.setDrawColor(...line); doc.setLineWidth(0.3); doc.line(M, y, W - M, y);
    });

    if (priced) {
      const rows = [['Ara toplam', money(t.sub)]];
      if (t.discRate) rows.push(['İskonto (%' + t.discRate + ')', '− ' + money(t.disc)], ['Net tutar', money(t.net)]);
      rows.push(['KDV (%' + t.vatRate + ')', money(t.vat)]);
      const pr = quote.pricing || {};
      const terms = [pr.validity ? 'Teklif geçerlilik süresi: ' + pr.validity : '', pr.delivery ? 'Teslimat: ' + pr.delivery : '', pr.payment ? 'Ödeme: ' + pr.payment : ''].filter(Boolean);
      const noteL = pr.note ? doc.splitTextToSize(pr.note, 92).slice(0, 6) : [];
      const need = rows.length * 6.5 + 16 + Math.max(terms.length * 5 + (noteL.length ? noteL.length * 4.2 + 6 : 0), 0);
      if (y + need > bottom) { doc.addPage(); header(); y = 40; }
      y += 6;
      const bx = 120, top = y;
      rows.forEach(r => { font('normal', 9, muted); doc.text(r[0], bx, y + 4); font('bold', 9.5, ink); doc.text(r[1], W - M - 2, y + 4, { align: 'right' }); y += 6.5; });
      doc.setFillColor(...ink); doc.roundedRect(bx - 3, y + 1, W - M - bx + 3, 11, 1.5, 1.5, 'F');
      font('bold', 10, [255, 255, 255]); doc.text('GENEL TOPLAM', bx, y + 8.2);
      font('bold', 12, orange); doc.text(money(t.total), W - M - 2, y + 8.4, { align: 'right' });
      let ly = top + 4;
      terms.forEach(s => { font('normal', 8.5, ink); doc.text(s, M, ly); ly += 5; });
      if (noteL.length) { font('bold', 8, muted); doc.text('NOT', M, ly + 2); font('normal', 8.5, ink); doc.text(noteL, M, ly + 7); }
      y += 16;
    } else {
      if (y + 21 > bottom) { doc.addPage(); header(); y = 40; }
      y += 6;
      doc.setFillColor(255, 244, 233); doc.roundedRect(M, y, W - 2 * M, 15, 2, 2, 'F');
      font('bold', 9, ink); doc.text('Toplam ' + items.length + ' kalem · ' + items.reduce((a, b) => a + (+b.q || 0), 0) + ' adet', M + 5, y + 6.2);
      font('normal', 8, muted); doc.text('Bu form 3A Hijyen dijital kataloğu üzerinden oluşturulmuştur. Fiyat ve teslimat bilgisi tarafınıza iletilecektir.', M + 5, y + 11);
    }
    const pages = doc.getNumberOfPages();
    for (let n = 1; n <= pages; n++) { doc.setPage(n); footer(n, pages); }
    return { blob: doc.output('blob'), name: '3A-' + (priced ? 'Fiyat-Teklifi' : 'Teklif') + '-' + quote.id + '-' + slug(cust.name) + '.pdf' };
  }
  function download(blob, name) {
    const u = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 60000);
  }
  window.QuotePDF = { build, download, totals, money, newId, stamp, FIRM };
})();
