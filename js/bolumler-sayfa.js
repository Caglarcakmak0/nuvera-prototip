// Bölüm listesi: ada, puan türüne ve ilgi alanına göre süzer. Liste sayfada hazır durur, bu dosya yalnız gizler ve sıralar.
import { TUMU } from './bolumler.js';
import { ALT } from './veri.js';
import { $, $$, sade } from './ortak.js';
const form = $('[data-suz]'), liste = $('[data-liste]'), daha = $('[data-daha]'), SAYFA = 48;
const alanAd = Object.fromEntries(ALT.map((x) => [x.ad, x.alan]));
const li = new Map($$('li', liste).map((e) => [e.dataset.id, e]));
const hepsi = TUMU.map((b) => ({ ...b, e: li.get(b.id), ara: sade(b.ad), alanlar: b.alt.map((x) => alanAd[x]) })).sort((x, y) => y.sayi - x.sayi);
let acik = SAYFA;
function ciz() {
  const ara = sade(form.ara.value), puan = form.puan.value, alan = $$('input[name="alan"]:checked', form).map((x) => x.value);
  // seçilen alanların üç alt alan içindeki payı
  const pay = (b) => b.alanlar.filter((a) => alan.includes(a)).length;
  const l = hepsi.filter((b) => (!puan || b.puan === puan) && (!ara || ara.split(/\s+/).every((k) => b.ara.includes(k))) && alan.every((a) => b.alanlar.includes(a)));
  l.sort((x, y) => (ara ? y.ara.startsWith(ara) - x.ara.startsWith(ara) : 0) || pay(y) - pay(x) || y.sayi - x.sayi);
  const goster = new Set(l.slice(0, acik));
  hepsi.forEach((b) => { b.e.hidden = !goster.has(b); });
  liste.append(...l.map((b) => b.e));
  $('[data-say]').textContent = l.length === hepsi.length ? `${l.length} bölüm listeleniyor. En çok programı olan bölümler önce gelir.` : `${l.length} bölüm bulundu.${alan.length ? ' Seçtiğiniz alana en yakın bölümler önce gelir.' : ''}`;
  $('[data-bos]').hidden = l.length > 0; daha.hidden = l.length <= acik;
}
const adres = new URLSearchParams(location.search);
if (adres.get('ara')) form.ara.value = adres.get('ara').slice(0, 60);
form.addEventListener('input', () => { acik = SAYFA; ciz(); });
form.addEventListener('submit', (e) => e.preventDefault());
daha.addEventListener('click', () => { const ilk = acik; acik += SAYFA; ciz(); $$('li:not([hidden]) a', liste)[ilk]?.focus({ preventScroll: true }); });
ciz();
