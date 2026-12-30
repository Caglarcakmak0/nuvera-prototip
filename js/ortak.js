// Bölüm sayfalarının ortak küçük işleri
export const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
const HARF = { ı: 'i', ğ: 'g', ü: 'u', ş: 's', ö: 'o', ç: 'c', â: 'a', î: 'i', û: 'u' };
export const sade = (x) => x.toLocaleLowerCase('tr').replace(/[ığüşöçâîû]/g, (h) => HARF[h]).trim();
export const tr = new Intl.Collator('tr');
export const TUR = { SAY: 'Sayısal', EA: 'Eşit ağırlık', 'SÖZ': 'Sözel', 'DİL': 'Dil', TYT: 'Ön lisans' };
// metin her zaman düğüm olarak girer, HTML olarak girmez
export function el(ad, ozellik = {}, ...ic) {
  const e = document.createElement(ad);
  for (const [k, v] of Object.entries(ozellik)) if (v != null && v !== false) e.setAttribute(k, v === true ? '' : v);
  e.append(...ic.flat().filter((x) => x != null && x !== '')); return e;
}
export const illeriDoldur = (secim, iller) => { const eski = secim.value; secim.replaceChildren(secim.options[0], ...[...new Set(iller)].filter(Boolean).sort(tr.compare).map((i) => el('option', {}, i))); secim.value = [...secim.options].some((o) => o.value === eski) ? eski : ''; };
