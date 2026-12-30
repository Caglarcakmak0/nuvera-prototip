import { ALANLAR } from './veri.js';
// İlgi haritası: her çizgi bir alt alan, çizginin boyu 0-100 puan. Aynı işlev derlemede ve tarayıcıda çalışır.
const R0 = 66, R1 = 240, BOS = 1.5, TOP = 41 + ALANLAR.length * BOS;
const kut = (r, d) => { const a = (d - 90) * Math.PI / 180; return [(r * Math.cos(a)).toFixed(1), (r * Math.sin(a)).toFixed(1)]; };
let no = 0;
export function haritaSVG(skor, { on = [], ad = '', alt = '', etiket = 'İlgi haritası' } = {}) {
  const k = 'h' + (++no) + Math.random().toString(36).slice(2, 5), adim = 360 / TOP;
  let d = -adim * 1.5, out = '', defs = '', sira = 0;
  for (const r of [R0 + (R1 - R0) / 2, R1]) out += `<circle class="hr-halka" r="${r}"/>`;
  for (const a of ALANLAR) {
    d += adim * BOS / 2;
    const bas = d, son = d + adim * a.alt.length, orta = (bas + son) / 2, alta = orta > 100 && orta < 260;
    const [x1, y1] = kut(alta ? 274 : 258, alta ? orta + 60 : orta - 60), [x2, y2] = kut(alta ? 274 : 258, alta ? orta - 60 : orta + 60);
    const rr = alta ? 274 : 258;
    defs += `<path id="${k}${a.id}" d="M${x1} ${y1}A${rr} ${rr} 0 0 ${alta ? 0 : 1} ${x2} ${y2}"/>`;
    let g = '';
    a.alt.forEach((s, i) => {
      const der = bas + adim * (i + .5), v = skor[s];
      const [ax, ay] = kut(R0, der), [bx, by] = kut(R1, der);
      g += `<line class="hr-iz" x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}"/>`;
      if (v != null) { const [cx, cy] = kut(R0 + (R1 - R0) * v / 100, der); g += `<line class="hr-cizgi" pathLength="1" style="--i:${sira++}" x1="${ax}" y1="${ay}" x2="${cx}" y2="${cy}"/>`; }
      g += `<line class="hr-vur" x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" data-ad="${s}" data-puan="${v ?? ''}"/>`;
    });
    out += `<g class="hr-alan${on.includes(a.id) ? ' on' : ''}" data-alan="${a.id}">${g}<text class="hr-ad"><textPath href="#${k}${a.id}" startOffset="50%" text-anchor="middle">${a.ad}</textPath></text></g>`;
    d = son + adim * BOS / 2;
  }
  const orta = ad ? `<text class="hr-orta" y="${alt ? -2 : 8}">${ad}</text>${alt ? `<text class="hr-orta2" y="22">${alt}</text>` : ''}` : '';
  return `<svg class="harita" viewBox="-300 -300 600 600" role="img" aria-label="${etiket}"><defs>${defs}</defs>${out}${orta}</svg>`;
}
// Üzerine gelince alt alanın adı ve puanı görünür.
export function haritaBagla(kok) {
  let ip = document.querySelector('.hr-ipucu');
  if (!ip) { ip = document.createElement('div'); ip.className = 'hr-ipucu'; ip.hidden = true; document.body.append(ip); }
  kok.addEventListener('pointermove', (e) => {
    const l = e.target.closest?.('.hr-vur');
    if (!l) { ip.hidden = true; return; }
    ip.textContent = l.dataset.puan ? `${l.dataset.ad}: ${l.dataset.puan}` : `${l.dataset.ad}: mini testte sorulmadı`;
    ip.hidden = false;
    ip.style.left = Math.min(e.clientX + 14, innerWidth - ip.offsetWidth - 8) + 'px';
    ip.style.top = Math.min(e.clientY + 14, innerHeight - ip.offsetHeight - 8) + 'px';
  });
  kok.addEventListener('pointerleave', () => { ip.hidden = true; });
}
