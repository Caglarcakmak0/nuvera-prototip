import { haritaBagla } from './harita.js';
// Örnek rapor: harita etiketi, okunan alanın haritada işaretlenmesi, içindekiler ve yazdırma.
const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];

const kap = $('[data-harita]'), yazi = $('[data-harita-yazi]'), okuma = $$('[data-oku]'), tut = $('.harita-tut'), liste = $('.okuma');
const ipucuMetni = yazi.textContent;
haritaBagla(kap);
const isaretle = (id) => {
  $$('.hr-alan', kap).forEach((g) => g.classList.toggle('on', g.dataset.alan === id));
  okuma.forEach((l) => l.classList.toggle('on', l.dataset.oku === id));
};
kap.addEventListener('click', (e) => {
  const g = e.target.closest('.hr-alan'); if (!g) return;
  const l = e.target.closest('.hr-vur'), ad = $('.hr-ad', g).textContent;
  isaretle(g.dataset.alan);
  yazi.textContent = l ? `${l.dataset.ad} ${l.dataset.puan} puan aldı. ${ad} alanında yer alıyor.` : `${ad} alanı işaretlendi.`;
});
okuma.forEach((l) => l.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') isaretle(l.dataset.oku); }));

const ac = $('.icerik__ac'), simdi = $('[data-simdi]'), bag = $$('.icerik a'), parti = bag.map((a) => $(a.getAttribute('href')));
const kapat = () => ac.setAttribute('aria-expanded', 'false');
ac.addEventListener('click', () => ac.setAttribute('aria-expanded', String(ac.getAttribute('aria-expanded') !== 'true')));
bag.forEach((a) => a.addEventListener('click', kapat));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && ac.getAttribute('aria-expanded') === 'true') { kapat(); ac.focus(); } });
document.addEventListener('click', (e) => { if (!e.target.closest('.icerik')) kapat(); });
// klavyeyle listeden çıkılınca da kapanır, yoksa odaklanan öğenin üstünü örter
$('.icerik').addEventListener('focusout', (e) => { if (e.relatedTarget && !e.relatedTarget.closest('.icerik')) kapat(); });

let son = -1, sonAlan = '', bekle = false;
const bak = () => {
  bekle = false;
  const cizgi = innerHeight * .38;
  let i = parti.findLastIndex((p) => p.getBoundingClientRect().top <= cizgi);
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4) i = parti.length - 1;
  i = Math.max(i, 0);
  if (i !== son) {
    son = i;
    bag.forEach((a, k) => (k === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    simdi.textContent = bag[i].dataset.ad;
  }
  // geniş ekranda harita yerinde durur, okunan alan haritada işaretlenir. Listenin sonuna yaklaşınca okuma
  // çizgisi haritanın altına iner, böylece son alanlar da harita bütünüyle görünürken işaretlenir
  if (innerWidth > 1023 && parti[i].id === 'harita') {
    const alt = tut.getBoundingClientRect().bottom, kalan = Math.max(0, liste.getBoundingClientRect().bottom - alt), okumaCizgisi = Math.max(innerHeight * .45, alt - kalan);
    const l = okuma.findLast((x) => x.getBoundingClientRect().top <= okumaCizgisi) ?? okuma[0];
    if (l.dataset.oku !== sonAlan) { sonAlan = l.dataset.oku; isaretle(sonAlan); yazi.textContent = ipucuMetni; }
  }
};
addEventListener('scroll', () => { if (!bekle) { bekle = true; requestAnimationFrame(bak); } }, { passive: true });
addEventListener('resize', bak);
bak();

$('.yazdir').addEventListener('click', () => print());
addEventListener('beforeprint', () => isaretle('insan'));
