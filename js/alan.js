import { ALANLAR, ELIF } from './veri.js';
// Seçilen alanın metni ve alt alan puanları. Derlemede (src/index.tokens.mjs) ve tarayıcıda (js/ana.js) aynı işlev çalışır.
export function alanIci(id) {
  const a = ALANLAR.find((x) => x.id === id);
  const satir = [...a.alt].sort((x, y) => ELIF[y] - ELIF[x]).map((x) => `<li class="on"><span>${x}</span><i style="--v:${ELIF[x]}"></i><b>${ELIF[x]}</b></li>`).join('');
  return `<p>${a.oz}</p><ul class="cubuk">${satir}</ul>`;
}
