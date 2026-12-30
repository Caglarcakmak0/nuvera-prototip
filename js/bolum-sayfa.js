// Tek bölümün sayfası: bolum.html?b=<bölüm>
import { TUMU, OZEL_YETENEK } from './bolumler.js';
import { ALANLAR, ALT } from './veri.js';
import { programlar, say } from './program.js';
import { $, el, tr, TUR, illeriDoldur } from './ortak.js';
const b = TUMU.find((x) => x.id === new URLSearchParams(location.search).get('b'));
const SAYFA = 25;
if (!b) {
  $('[data-ad]').textContent = 'Bu bölümü bulamadık';
  $('[data-is]').replaceChildren('Adres eksik ya da hatalı olabilir. ', el('a', { class: 'link', href: 'bolumler.html' }, 'Bütün bölümlere dönün'), '.');
} else {
  document.title = `${b.ad}: ne iş yapar, başarı sıraları | Nüvera`;
  $('[data-ad]').textContent = b.ad; $('[data-is]').textContent = b.is; $('[data-zor]').textContent = b.zor;
  $('[data-kunye]').append(...[b.yil === 4 ? `${TUR[b.puan]} puanıyla alır` : 'TYT puanıyla alır', b.yil === 4 ? 'Lisans' : 'İki yıllık ön lisans', `${b.sayi} program`].map((x) => el('span', {}, x)));
  if (OZEL_YETENEK.includes(b.id)) $('[data-kunye]').after(el('p', { class: 'uyari' }, 'Çoğu üniversite bu bölüme özel yetenek sınavıyla öğrenci alır. Aşağıda yalnız merkezî yerleştirmeyle alan programlar var.'));
  const alan = Object.fromEntries(ALT.map((x) => [x.ad, ALANLAR.find((a) => a.id === x.alan)]));
  $('[data-ilgi]').append(...b.alt.map((x) => el('li', {}, el('strong', {}, x), el('span', {}, `${alan[x].ad} alanında yer alır.`))));
  // önce aynı üç alt alana dayananlar, yer kalırsa ikisi ortak olanlar
  const ortak = (x) => x.alt.filter((a) => b.alt.includes(a)).length;
  const benzer = TUMU.filter((x) => x !== b && ortak(x) >= 2).sort((x, y) => ortak(y) - ortak(x) || (y.yil === b.yil) - (x.yil === b.yil) || y.sayi - x.sayi).slice(0, 6);
  if (benzer.length) $('[data-benzer]').append(...benzer.map((x) => el('a', { href: `bolum.html?b=${x.id}` }, x.ad))); else $('[data-benzer-kutu]').hidden = true;
  $('[data-govde]').hidden = false;

  const form = $('[data-suz]'), daha = $('[data-daha]'), cizgi = (n) => (n ? say(n) : '–');
  let acik = SAYFA, hepsi = [];
  const ciz = () => {
    const l = hepsi.filter((p) => (!form.il.value || p.il === form.il.value) && (!form.tur.value || p.tur === form.tur.value));
    $('[data-satir]').replaceChildren(...l.slice(0, acik).map((p) => el('tr', {}, el('th', { scope: 'row' }, el('strong', {}, p.uni), p.ek ? el('span', {}, p.ek) : null), el('td', { 'data-e': 'İl' }, p.il), el('td', { class: 'sayi', 'data-e': '2026 sırası' }, cizgi(p.s26)), el('td', { class: 'sayi', 'data-e': '2025 sırası' }, cizgi(p.s25)), el('td', { class: 'sayi', 'data-e': '2026 taban puanı' }, p.puan ? p.puan.toLocaleString('tr-TR', { minimumFractionDigits: 2 }) : '–'))));
    $('[data-say]').textContent = l.length ? `${l.length} program listeleniyor. En iyi sırayla dolan program önce gelir.` : 'Bu seçimlere uyan program bulunamadı.';
    daha.hidden = l.length <= acik;
  };
  form.addEventListener('change', () => { acik = SAYFA; ciz(); });
  form.addEventListener('submit', (e) => e.preventDefault());
  daha.addEventListener('click', () => { acik += SAYFA; ciz(); });
  try {
    hepsi = (await programlar(b.puan)).filter((p) => p.bolum === b).sort((x, y) => (x.s26 || Infinity) - (y.s26 || Infinity) || tr.compare(x.uni, y.uni));
    illeriDoldur(form.il, hepsi.map((p) => p.il)); illeriDoldur(form.tur, hepsi.map((p) => p.tur)); ciz();
  } catch { $('[data-say]').textContent = 'Program listesi yüklenemedi. Bağlantınızı kontrol edip sayfayı yenileyin.'; }
}
