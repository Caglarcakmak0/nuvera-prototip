// Menüde, ekranın ortasındaki bölümün adını işaretler
const adlar = new Map([...document.querySelectorAll('.nav__link[href^="#"]')].map((a) => [a.hash.slice(1), a]));
const goz = new IntersectionObserver((l) => l.forEach((x) => {
  if (x.isIntersecting) adlar.get(x.target.id).setAttribute('aria-current', 'location');
  else adlar.get(x.target.id).removeAttribute('aria-current');
}), { rootMargin: '-50% 0px -49% 0px' });
adlar.forEach((_, id) => goz.observe(document.getElementById(id)));
