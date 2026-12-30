// Programlar puan türüne göre ayrı dosyadadır, yalnız gerekince yüklenir.
import { TUMU } from './bolumler.js';
const YUKLE = { SAY: () => import('./program-say.js'), EA: () => import('./program-ea.js'), 'SÖZ': () => import('./program-soz.js'), 'DİL': () => import('./program-dil.js'), TYT: () => import('./program-tyt.js') };
// herkese açık olmayan kontenjanlar
const AYRI = /KKTC Uyruklu|M\.T\.O\.K\.|Bakanlığı Adına/;
export async function programlar(tur) {
  const { S, P } = await YUKLE[tur]();
  return P.map((p) => ({ bolum: TUMU[p[0]], kod: p[1], uni: S[p[2]], il: S[p[3]], tur: S[p[4]], ek: S[p[5]], puan: p[6], s26: p[7], s25: p[8], s24: p[9], ayri: AYRI.test(S[p[5]]) }));
}
// Tercih robotunun üç grubu: programın 2026 sırası, girilen sıranın kaç katı
export const GRUP = [
  { id: 'ust', ad: 'Sıranızın üstünde', soz: 'Bu programlar 2026’da sizinkinden daha iyi bir sırayla doldu.', dan: 0.6, a: 0.9 },
  { id: 'yakin', ad: 'Sıranıza yakın', soz: 'Bu programların 2026’daki son sırası sizinkine yakın.', dan: 0.9, a: 1.15 },
  { id: 'alt', ad: 'Sıranızın altında', soz: 'Bu programlar 2026’da sizinkinden daha geride kalan bir sırayla doldu.', dan: 1.15, a: 1.6 },
];
// l sıraya göre dizili gelir. Üstteki grupta sıraya en yakın program önce gelsin diye liste ters çevrilir.
export const grupla = (l, sira) => GRUP.map((g) => { const x = l.filter((p) => p.s26 >= sira * g.dan && p.s26 < sira * g.a); return { ...g, l: g.id === 'ust' ? x.reverse() : x }; });
export const say = (n) => n.toLocaleString('tr-TR');
