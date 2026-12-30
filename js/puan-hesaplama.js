// Puan hesaplama: netler yalnız sayfada durur
import { hesapla, net } from './puan.js';
import { say } from './program.js';
import { $, $$, el, TUR } from './ortak.js';
// ad, soru sayısı, açılıştaki örnek doğru ve yanlış
const TEST = { turkce: ['TYT Türkçe', 40, 30, 6], sosyal: ['TYT Sosyal Bilimler', 20, 13, 4], matematik: ['TYT Temel Matematik', 40, 25, 4], fen: ['TYT Fen Bilimleri', 20, 12, 3],
  aytMat: ['AYT Matematik', 40, 24, 4], fizik: ['AYT Fizik', 14, 8, 2], kimya: ['AYT Kimya', 13, 7, 2], biyoloji: ['AYT Biyoloji', 13, 8, 2], edebiyat: ['AYT Edebiyat', 24, 16, 4], tarih1: ['AYT Tarih 1', 10, 6, 2], cografya1: ['AYT Coğrafya 1', 6, 4, 1],
  tarih2: ['AYT Tarih 2', 11, 6, 2], cografya2: ['AYT Coğrafya 2', 11, 7, 2], felsefe: ['AYT Felsefe Grubu', 12, 7, 2], din: ['AYT Din Kültürü', 6, 4, 1], yabanci: ['YDT Yabancı Dil', 80, 55, 12] };
const TYT = ['turkce', 'sosyal', 'matematik', 'fen'];
const GEREK = { TYT, SAY: [...TYT, 'aytMat', 'fizik', 'kimya', 'biyoloji'], EA: [...TYT, 'aytMat', 'edebiyat', 'tarih1', 'cografya1'], 'SÖZ': [...TYT, 'edebiyat', 'tarih1', 'cografya1', 'tarih2', 'cografya2', 'felsefe', 'din'], 'DİL': [...TYT, 'yabanci'] };
const form = $('[data-form]'), kap = $('[data-testler]'), deger = Object.fromEntries(Object.entries(TEST).map(([k, [, , d, y]]) => [k, [d, y]]));
const sayi = (x, n) => x.toLocaleString('tr-TR', { minimumFractionDigits: n, maximumFractionDigits: n });
function testler() {
  kap.replaceChildren(...GEREK[form.puan.value].map((k) => { const [ad, n] = TEST[k], [d, y] = deger[k];
    const kutu = (i, soz, v) => el('label', {}, el('span', {}, soz), el('input', { type: 'text', inputmode: 'numeric', maxlength: 2, value: v, 'data-k': k, 'data-i': i, autocomplete: 'off', 'aria-label': `${ad} ${soz.toLocaleLowerCase('tr')} sayısı` }));
    return el('div', { class: 'ders', role: 'group', 'aria-label': ad }, el('p', {}, el('strong', {}, ad), el('span', {}, `${n} soru`)), kutu(0, 'Doğru', d), kutu(1, 'Yanlış', y), el('p', { class: 'ders__net' }, el('span', {}, 'Net'), el('b', { 'data-net': k })), el('p', { class: 'field__error', 'data-hata': k, hidden: true }, `Doğru ve yanlış toplamı ${n} soruyu geçemez.`)); }));
}
function ciz() {
  const tur = form.puan.value, netler = {}; let hata = false;
  for (const k of GEREK[tur]) { const [d, y] = deger[k], kotu = !(d >= 0 && y >= 0 && d + y <= TEST[k][1]); hata ||= kotu; $(`[data-hata="${k}"]`).hidden = !kotu; $$(`[data-k="${k}"]`).forEach((e) => (kotu ? e.setAttribute('aria-invalid', 'true') : e.removeAttribute('aria-invalid'))); netler[k] = kotu ? 0 : net(d, y); $(`[data-net="${k}"]`).textContent = kotu ? '–' : sayi(netler[k], 2); }
  const not = +form.diploma.value.replace(',', '.'), notKotu = !(not >= 50 && not <= 100); $('#diploma-hata').hidden = !notKotu; if (notKotu) form.diploma.setAttribute('aria-invalid', 'true'); else form.diploma.removeAttribute('aria-invalid');
  const robot = $('[data-robot]');
  $('[data-tur-ad]').textContent = `${tur === 'TYT' ? 'TYT' : TUR[tur]} puanında yaklaşık sonuç`;
  if (hata || notKotu) { ['puan', 'sira', 'ham', 'okul'].forEach((k) => { $(`[data-${k}]`).textContent = '–'; }); robot.hidden = true; return; }
  const s = hesapla(netler, not, form.yari.checked, tur);
  $('[data-puan]').textContent = sayi(s.puan, 1); $('[data-ham]').textContent = sayi(s.ham, 1); $('[data-okul]').textContent = sayi(s.puan - s.ham, 1);
  // sıra tahmini yüze yuvarlanır, tek tek sayılar kesinlik duygusu verir
  const y = s.sira == null ? null : s.sira < 1000 ? s.sira : Math.round(s.sira / 100) * 100;
  $('[data-sira]').textContent = y == null ? 'Hesaplanamadı' : say(y); robot.hidden = y == null;
  if (y != null) robot.href = `tercih-robotu.html?puan=${encodeURIComponent(tur)}&sira=${y}`;
}
form.addEventListener('submit', (e) => e.preventDefault());
form.addEventListener('input', (e) => { const { k, i } = e.target.dataset; if (k) { const v = e.target.value.trim(); deger[k][i] = v === '' ? 0 : /^\d+$/.test(v) ? +v : NaN; } if (e.target.name === 'puan') testler(); ciz(); });
testler(); ciz();
