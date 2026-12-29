import { haritaBagla } from './harita.js';
import { alanIci } from './alan.js';
document.querySelectorAll('[data-harita]').forEach(haritaBagla);
const buyuk = document.querySelector('[data-harita-secim]'), oz = document.querySelector('[data-alan-oz]');
const dugme = [...document.querySelectorAll('.alan-dugme button')];
function sec(id) {
  dugme.forEach((b) => b.setAttribute('aria-pressed', b.dataset.alan === id));
  buyuk.querySelectorAll('.hr-alan').forEach((g) => g.classList.toggle('on', g.dataset.alan === id));
  oz.innerHTML = alanIci(id);
}
dugme.forEach((b) => b.addEventListener('click', () => sec(b.dataset.alan)));
buyuk.addEventListener('click', (e) => { const g = e.target.closest('.hr-alan'); if (g) sec(g.dataset.alan); });
