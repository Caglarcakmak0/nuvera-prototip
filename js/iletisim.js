// İletişim formu: iletiyi ziyaretçinin kendi e-posta uygulamasında hazırlar, hiçbir sunucuya göndermez
import { $, $$ } from './ortak.js';
const form = $('[data-iletisim]'), durum = $('[data-form-status]'), adres = new URLSearchParams(location.search);
const KIM = { veli: 'Veli', okul: 'Okul', ogrenci: 'Öğrenci' };
function kim() { const okul = form.kim.value === 'okul'; $$('[data-okul]').forEach((e) => { e.hidden = !okul; $('input', e).disabled = !okul; }); }
const konu = adres.get('konu');
if ([...form.konu.options].some((o) => o.value === konu)) form.konu.value = konu;
if (konu === 'okul') form.kim.value = 'okul';
if (/^\d{1,5}$/.test(adres.get('ogrenci') ?? '')) form.ogrenci.value = adres.get('ogrenci');
form.addEventListener('change', (e) => { if (e.target.name === 'kim') { if (e.target.value === 'okul') form.konu.value = 'okul'; else if (form.konu.value === 'okul') form.konu.value = 'rapor'; kim(); } });
form.addEventListener('submit', (e) => {
  if (!form.checkValidity()) return;
  e.preventDefault();
  const satir = [`Ad: ${form.ad.value.trim()}`, `Yazan: ${KIM[form.kim.value]}`, ...(form.kim.value === 'okul' ? [`Okul: ${form.okul.value.trim()}`, `Öğrenci sayısı: ${form.ogrenci.value.trim()}`] : []), '', form.mesaj.value.trim()];
  location.href = `${form.getAttribute('action')}?subject=${encodeURIComponent(`Nüvera: ${form.konu.selectedOptions[0].text}`)}&body=${encodeURIComponent(satir.join('\r\n'))}`;
  durum.textContent = 'İletiniz e-posta uygulamanızda açılıyor. Göndermek için orada Gönder düğmesine basın.';
});
kim();
