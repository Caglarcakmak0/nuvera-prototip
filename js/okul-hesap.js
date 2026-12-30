// Okul ücreti: öğrenci sayısı değişince birim ve toplam ücret değişir
import { okulHesap, lira } from './ucret.js';
import { $ } from './ortak.js';
const form = $('[data-hesap]'), kutu = form.ogrenci, yaz = $('[data-yaz]');
function ciz() {
  const n = +kutu.value.replace(/[.\s]/g, ''), o = Number.isInteger(n) ? okulHesap(n) : null;
  $('#ogrenci-hata').hidden = !!o; if (o) kutu.removeAttribute('aria-invalid'); else kutu.setAttribute('aria-invalid', 'true');
  $('[data-birim]').textContent = o ? lira(o.birim) : '–'; $('[data-toplam]').textContent = o ? lira(o.toplam) : '–';
  yaz.href = `iletisim.html?konu=okul${o ? `&ogrenci=${n}` : ''}`;
}
form.addEventListener('input', ciz); form.addEventListener('submit', (e) => e.preventDefault());
ciz();
