// Tercih robotu: 2026 başarı sırasına göre programları üç gruba ayırır. Liste yalnız bu tarayıcıda durur.
import { programlar, grupla, say } from './program.js';
import { $, $$, el, sade, illeriDoldur, TUR } from './ortak.js';
const form = $('[data-suz]'), kap = $('[data-gruplar]'), ILK = 6, AD = 'nuvera-tercih', EN_COK = 24;
const adres = new URLSearchParams(location.search);
if (TUR[adres.get('puan')]) form.puan.value = adres.get('puan');
if (+adres.get('sira') > 0) form.sira.value = say(Math.min(3e6, Math.round(+adres.get('sira'))));
let hepsi = [], yuklu = '', acik = {}, listem = [];
try { const l = JSON.parse(localStorage.getItem(AD)); if (Array.isArray(l)) listem = l.filter((x) => x && x.kod && typeof x.uni === 'string' && typeof x.ad === 'string').slice(0, EN_COK); } catch { /* saklama kapalıysa liste yalnız sayfa açıkken durur */ }
const sakla = () => { try { localStorage.setItem(AD, JSON.stringify(listem)); } catch { /* üstteki gibi */ } };
const sira = () => { const n = +form.sira.value.replace(/[.\s]/g, ''); return Number.isInteger(n) && n >= 1 && n <= 3e6 ? n : null; };

function satir(p) {
  const var_ = listem.some((x) => x.kod === p.kod);
  const d = el('button', { class: 'ekle', type: 'button', 'data-kod': p.kod, 'aria-pressed': String(var_), 'aria-label': `${p.uni} ${p.bolum.ad} ${var_ ? 'listeden çıkar' : 'listeye ekle'}` }, var_ ? 'Eklendi' : 'Ekle');
  return el('li', {}, el('div', {}, el('a', { href: `bolum.html?b=${p.bolum.id}` }, p.bolum.ad), el('span', {}, `${p.uni}, ${p.il}`), p.ek ? el('span', { class: 'muted' }, p.ek) : null), el('p', { class: 'gsira' }, el('b', {}, say(p.s26)), el('span', {}, p.s25 ? `2025’te ${say(p.s25)}` : '2025 verisi yok')), d);
}
function ciz() {
  const n = sira(), hatali = n == null;
  $('#sira-hata').hidden = !hatali; form.sira.toggleAttribute('aria-invalid', false); if (hatali) { form.sira.setAttribute('aria-invalid', 'true'); return; }
  const kelime = sade(form.ara.value).split(/\s+/).filter(Boolean);
  const l = hepsi.filter((p) => (!form.il.value || p.il === form.il.value) && (!form.uni.value || p.tur === form.uni.value) && (!form.alan.value || p.bolum.alan.includes(form.alan.value)) && kelime.every((k) => p.ara.includes(k)));
  const g = grupla(l, n), top = g.reduce((t, x) => t + x.l.length, 0);
  $('[data-say]').textContent = top ? `${TUR[yuklu]} puan türünde ${say(n)}. sıra için ${say(top)} program bulundu.` : `${TUR[yuklu]} puan türünde bu sıra ve seçimler için program bulunamadı. Bir seçimi kaldırıp yeniden deneyin.`;
  kap.replaceChildren(...g.map((x) => { const a = acik[x.id] ?? ILK; return el('section', { class: `grup grup--${x.id}`, 'aria-labelledby': `g-${x.id}` }, el('h2', { id: `g-${x.id}` }, x.ad), el('p', {}, x.soz), x.l.length ? el('ul', {}, x.l.slice(0, a).map(satir)) : el('p', { class: 'grup__bos' }, 'Bu grupta program yok.'), x.l.length > a ? el('button', { class: 'btn btn--secondary', type: 'button', 'data-daha': x.id }, `${say(x.l.length - a)} program daha var, devamını göster`) : null); }));
}
function listemCiz() {
  const bos = !listem.length;
  $('[data-listem-soz]').textContent = bos ? 'Listeniz şimdilik boş. Bir programın yanındaki Ekle düğmesine basın.' : `Listenizde ${listem.length} program var. Sırayı oklarla değiştirebilirsiniz.`;
  $('[data-listem-dugme]').hidden = bos;
  $('[data-listem]').replaceChildren(...listem.map((x, i) => el('li', {}, el('div', {}, el('strong', {}, x.ad), el('span', {}, `${x.uni}, ${x.il}${x.ek ? `, ${x.ek}` : ''}`), el('span', { class: 'muted' }, `ÖSYM kodu ${x.kod}, 2026 sırası ${say(x.s26)}`)), el('div', { class: 'oklar' },
    el('button', { type: 'button', 'data-tasi': -1, 'data-i': i, disabled: i === 0, 'aria-label': `${x.ad} yukarı taşı` }, '↑'), el('button', { type: 'button', 'data-tasi': 1, 'data-i': i, disabled: i === listem.length - 1, 'aria-label': `${x.ad} aşağı taşı` }, '↓'), el('button', { type: 'button', 'data-cikar': i, 'aria-label': `${x.ad} listeden çıkar` }, 'Çıkar')))));
}
async function yukle() {
  const t = form.puan.value; $('[data-say]').textContent = 'Programlar yükleniyor.';
  try {
    const l = (await programlar(t)).filter((p) => p.s26 && !p.ayri).sort((x, y) => x.s26 - y.s26);
    if (t !== form.puan.value) return;
    l.forEach((p) => { p.ara = sade(`${p.bolum.ad} ${p.uni} ${p.il}`); });
    hepsi = l; yuklu = t; illeriDoldur(form.il, l.map((p) => p.il)); ciz();
  } catch { $('[data-say]').textContent = 'Program listesi yüklenemedi. Bağlantınızı kontrol edip sayfayı yenileyin.'; }
}
form.addEventListener('submit', (e) => e.preventDefault());
form.addEventListener('input', (e) => { acik = {}; if (e.target.name === 'puan') yukle(); else if (yuklu) ciz(); });
form.sira.addEventListener('change', () => { const n = sira(); if (n) form.sira.value = say(n); });
document.addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.daha) { const k = b.dataset.daha, ilk = acik[k] ?? ILK; acik[k] = ilk + 12; ciz(); $$(`.grup--${k} li a`)[ilk]?.focus({ preventScroll: true }); }
  if (b.dataset.kod) {
    const kod = +b.dataset.kod, i = listem.findIndex((x) => x.kod === kod);
    if (i >= 0) listem.splice(i, 1);
    else if (listem.length >= EN_COK) { $('[data-say]').textContent = `Listenizde ${EN_COK} program var. Yenisini eklemek için birini çıkarın.`; return; }
    else { const p = hepsi.find((x) => x.kod === kod); listem.push({ kod, ad: p.bolum.ad, uni: p.uni, il: p.il, ek: p.ek, s26: p.s26 }); }
    sakla(); listemCiz(); ciz(); $(`[data-kod="${kod}"]`)?.focus({ preventScroll: true });
  }
  if (b.dataset.tasi) { const i = +b.dataset.i, j = i + +b.dataset.tasi; [listem[i], listem[j]] = [listem[j], listem[i]]; sakla(); listemCiz(); ($(`[data-tasi="${b.dataset.tasi}"][data-i="${j}"]:not([disabled])`) ?? $(`[data-i="${j}"]:not([disabled])`))?.focus(); }
  if (b.dataset.cikar) { listem.splice(+b.dataset.cikar, 1); sakla(); listemCiz(); if (yuklu) ciz(); ($('[data-cikar]') ?? form.sira).focus({ preventScroll: true }); }
  if ('yazdir' in b.dataset) print();
  if ('bosalt' in b.dataset && confirm('Listedeki bütün programlar silinsin mi?')) { listem = []; sakla(); listemCiz(); ciz(); }
});
listemCiz(); yukle();
