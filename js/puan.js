// Yaklaşık puan ve sıra hesabı, 2026 sınavına göre. Katsayılar GOAT Kamp'ın puan hesaplama sayfasından, sıra eğrisi 2026 yerleştirme sonuçlarından gelir.
import { EGRI } from './egri.js';
// puan türü > testin bir netinin puana katkısı. Test adları js/puan-hesaplama.js içindeki alan adlarıyla aynıdır.
export const KATSAYI = {
  'TYT': { taban: 145.891, turkce: 2.84108, matematik: 2.87308, sosyal: 3.14375, fen: 3.1334 },
  'SAY': { taban: 125.412, turkce: 1.19277, matematik: 1.2062, sosyal: 1.31985, fen: 1.3155, aytMat: 2.59005, fizik: 3.1925, kimya: 2.95038, biyoloji: 3.11269 },
  'EA': { taban: 127.398, turkce: 1.21853, matematik: 1.23222, sosyal: 1.3483, fen: 1.3439, aytMat: 2.64593, edebiyat: 3.206, tarih1: 3.3335, cografya1: 2.27683 },
  'SÖZ': { taban: 127.679, turkce: 1.15193, matematik: 1.16485, sosyal: 1.2746, fen: 1.27045, edebiyat: 3.03075, tarih1: 3.1513, cografya1: 2.15233, tarih2: 3.51336, cografya2: 2.21509, felsefe: 3.89475, din: 2.93117 },
  'DİL': { taban: 128.4, turkce: 1.19, matematik: 1.2, sosyal: 1.29, fen: 1.28, yabanci: 2.79 }
};
// eğrinin dışında kalan puan için sıra verilmez
export function siraBul(puan, tur) {
  const e = EGRI[tur];
  if (puan >= e[0][0]) return e[0][1];
  for (let i = 0; i < e.length - 1; i++) { const u = e[i], a = e[i + 1]; if (puan >= a[0]) return Math.round(u[1] + ((u[0] - puan) / (u[0] - a[0])) * (a[1] - u[1])); }
  return null;
}
export const net = (dogru, yanlis) => Math.max(0, dogru - yanlis / 4);
// netler: { turkce: 30, ... }, diploma: 50 ile 100 arası, yari: geçen yıl bir programa yerleşen adayın okul puanı yarıya iner
export function hesapla(netler, diploma, yari, tur) {
  const { taban, ...k } = KATSAYI[tur], ham = Math.min(500, Object.entries(k).reduce((t, [a, v]) => t + v * (netler[a] ?? 0), taban));
  const puan = ham + diploma * 0.6 * (yari ? 0.5 : 1);
  return { ham, puan, sira: siraBul(puan, tur) };
}
