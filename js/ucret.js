// Bütün ücretler burada durur. Sayfalar ve hesaplayıcı buradan okur.
export const AILE = [
  { id: 'mini', ad: 'Mini test', ucret: 0, kime: 'İlgi alanları hakkında ilk fikri verir.', var: ['24 soru', 'Sekiz alanın puanı', 'En yakın beş bölüm', 'Evde konuşmak için üç soru'], dugme: ['Mini testi dene', 'test.html'] },
  { id: 'rapor', ad: 'Tam test ve rapor', ucret: 1450, kime: 'Bölüm seçimi için ayrıntılı bilgi verir.', var: ['41 alt alanın puanı', 'Kişilik ve ders çalışma bölümleri', 'Yakın bölümlerin ayrıntısı', 'Aileye notlar'], dugme: ['Bilgi isteyin', 'iletisim.html?konu=rapor'] },
  { id: 'gorusme', ad: 'Rapor ve görüşme', ucret: 3250, kime: 'Sonucu uzmanla birlikte okursunuz.', var: ['Tam test ve rapor', 'Uzman psikolojik danışmanla görüşme', 'Çevrim içi, 40 dakika', 'Görüşmeden sonra yazılı özet'], dugme: ['Bilgi isteyin', 'iletisim.html?konu=gorusme'] },
];
// öğrenci sayısına göre bir öğrencinin ücreti
export const OKUL = [
  { ad: 'Sınıf', en: 20, son: 99, birim: 690 },
  { ad: 'Okul', en: 100, son: 299, birim: 540 },
  { ad: 'Kurum', en: 300, son: 2000, birim: 420 },
];
export const lira = (n) => `${n.toLocaleString('tr-TR')}\u00a0₺`;
export const okulHesap = (n) => { const k = OKUL.find((x) => n >= x.en && n <= x.son); return k ? { ...k, toplam: k.birim * n } : null; };
