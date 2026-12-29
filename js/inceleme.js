const f = document.getElementById('ince'), durum = document.getElementById('durum'), wa = document.getElementById('wa'), AD = 'nuvera-inceleme';
let kayit = {};
try { kayit = JSON.parse(localStorage.getItem(AD)) || {}; } catch {}
for (const e of f.elements) {
  if (e.type === 'radio') e.checked = kayit[e.name] === e.value;
  else if (e.name && kayit[e.name]) e.value = kayit[e.name];
}
function metin() {
  const d = new FormData(f), s = [];
  let bakilan = 0;
  document.querySelectorAll('.ince[data-no]').forEach((li) => {
    const n = li.dataset.no, k = d.get('k' + n), not = (d.get('n' + n) || '').trim();
    if (k || not) bakilan++;
    if (k === 'Değişsin' || not) s.push(`${n}. ${li.dataset.soru} (${li.dataset.alt})\n${k || 'Karar yok'}${not ? ': ' + not : ''}`);
  });
  const uygun = [...d].filter(([, v]) => v === 'Uygun').length, genel = (d.get('genel') || '').trim();
  if (!bakilan && !genel) return '';
  return [`Mini test soruları: ${bakilan} soruya baktım, ${uygun} tanesi uygun.`, ...s, genel && `Genel not: ${genel}`].filter(Boolean).join('\n\n');
}
function sakla() {
  const o = {}; for (const [k, v] of new FormData(f)) if (v) o[k] = v;
  try { localStorage.setItem(AD, JSON.stringify(o)); } catch {}
  wa.href = 'https://wa.me/?text=' + encodeURIComponent(metin()); durum.textContent = '';
}
f.addEventListener('input', sakla); document.querySelector('[name=genel]').addEventListener('input', sakla); f.addEventListener('submit', (e) => e.preventDefault());
const bos = () => { durum.textContent = 'Henüz bir karar ya da not yazmadın.'; };
wa.addEventListener('click', (e) => { if (!metin()) { e.preventDefault(); bos(); } });
document.getElementById('kopya').addEventListener('click', async () => {
  const m = metin(); if (!m) return bos();
  try { await navigator.clipboard.writeText(m); durum.textContent = 'Notların kopyalandı.'; } catch { durum.textContent = 'Kopyalanamadı. WhatsApp düğmesini kullanabilirsin.'; }
});
sakla();
