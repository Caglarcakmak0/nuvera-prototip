// Bölüm uyumu: bütün lisans bölümleri, üç alt alanın ortalamasıyla (en az ikisi ölçülmüş olmalı).
// Aynı alt alanlara dayanan bölümler tek grupta toplanır. Grubu en çok programı olan bölüm temsil eder, öbürleri "benzer" listesinde durur.
import { LISANS } from './bolumler.js';
const EN_AZ = 10; // temsilci bölümün en az bu kadar programı olmalı, yoksa grup öneri listesine girmez
export const uyum = (b, skor) => { const v = b.alt.map((x) => skor[x]).filter((x) => x != null); return v.length < 2 ? null : { puan: Math.round(v.reduce((t, x) => t + x, 0) / v.length), olculen: v.length }; };
export function yakinBolumler(skor) {
  const grup = new Map();
  for (const b of LISANS) { if (!grup.has(b.aile)) grup.set(b.aile, []); grup.get(b.aile).push(b); }
  return [...grup.values()].flatMap((l) => {
    const [b, ...benzer] = l.sort((x, y) => y.sayi - x.sayi), u = uyum(b, skor);
    return u && b.sayi >= EN_AZ ? [{ ...b, uyum: u.puan, olculen: u.olculen, benzer: benzer.map((x) => x.ad) }] : [];
  }).sort((x, y) => y.uyum - x.uyum || y.olculen - x.olculen || y.sayi - x.sayi);
}
export const karsilasan = (skor) => LISANS.filter((b) => uyum(b, skor)).length;
