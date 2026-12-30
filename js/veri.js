// Ortak veri: 8 ana alan, 41 alt alan (alan yapısı: Su, Tay, Liao, Zhang ve Rounds, 2019, SETPOINT).
// Soru cümleleri, bölüm eşleştirmeleri ve açıklamalar özgündür.
export const ALANLAR = [
  { id: 'saglik', ad: 'Sağlık', alt: ['Yaşam bilimi', 'Tıp', 'Sağlık hizmeti'],
    oz: 'İnsan bedenini anlamak ve iyileştirmekle ilgilidir.' },
  { id: 'yaratici', ad: 'Yaratıcılık', alt: ['Medya', 'Tasarım', 'Müzik', 'Görsel sanatlar', 'Sahne sanatları', 'Yazarlık', 'Mutfak sanatı'],
    oz: 'Bir fikri yazıya, görüntüye, sese ya da tabağa dönüştürmekle ilgilidir.' },
  { id: 'teknoloji', ad: 'Teknoloji', alt: ['Mühendislik', 'Fizik bilimleri', 'Bilişim', 'Matematik ve istatistik'],
    oz: 'Problem çözmek ve yeni bir şey geliştirmekle ilgilidir.' },
  { id: 'insan', ad: 'İnsan', alt: ['Sosyal bilimler', 'Beşeri bilimler ve dil', 'Öğretmenlik', 'Sosyal hizmet', 'Din hizmetleri'],
    oz: 'İnsanı anlamak, öğretmek ve destek olmakla ilgilidir.' },
  { id: 'duzen', ad: 'Düzen', alt: ['İnsan kaynakları', 'Kişisel hizmetler', 'Muhasebe', 'Ofis işleri', 'Finans'],
    oz: 'Bir kurumun işlerini planlamak ve takip etmekle ilgilidir.' },
  { id: 'etki', ad: 'Etki', alt: ['Yönetim', 'Girişimcilik', 'Pazarlama ve reklam', 'Danışmanlık', 'Topluluk önünde konuşma', 'Satış', 'Politika', 'Hukuk'],
    oz: 'İnsanları ikna etmek, yönlendirmek ve savunmakla ilgilidir.' },
  { id: 'doga', ad: 'Doğa', alt: ['Tarım', 'Açık hava işleri', 'Hayvan bakımı'],
    oz: 'Toprakla, hayvanlarla ve açık havada çalışmakla ilgilidir.' },
  { id: 'uygulama', ad: 'El işi', alt: ['Mekanik ve elektronik', 'Ulaşım ve makine kullanımı', 'Yapı ve ahşap', 'Bedensel iş', 'Spor', 'Güvenlik ve koruma'],
    oz: 'Alet, makine ve bedenle iş yapmakla ilgilidir.' },
];
export const ALT = ALANLAR.flatMap((a) => a.alt.map((ad) => ({ ad, alan: a.id })));

// Örnek rapordaki öğrenci
export const ELIF = {
  'Yaşam bilimi': 46, 'Tıp': 41, 'Sağlık hizmeti': 52,
  'Medya': 84, 'Tasarım': 69, 'Müzik': 52, 'Görsel sanatlar': 61, 'Sahne sanatları': 47, 'Yazarlık': 90, 'Mutfak sanatı': 38,
  'Mühendislik': 22, 'Fizik bilimleri': 27, 'Bilişim': 39, 'Matematik ve istatistik': 31,
  'Sosyal bilimler': 93, 'Beşeri bilimler ve dil': 86, 'Öğretmenlik': 64, 'Sosyal hizmet': 77, 'Din hizmetleri': 33,
  'İnsan kaynakları': 57, 'Kişisel hizmetler': 36, 'Muhasebe': 18, 'Ofis işleri': 29, 'Finans': 24,
  'Yönetim': 49, 'Girişimcilik': 45, 'Pazarlama ve reklam': 73, 'Danışmanlık': 66, 'Topluluk önünde konuşma': 54, 'Satış': 31, 'Politika': 62, 'Hukuk': 71,
  'Tarım': 21, 'Açık hava işleri': 43, 'Hayvan bakımı': 58,
  'Mekanik ve elektronik': 17, 'Ulaşım ve makine kullanımı': 14, 'Yapı ve ahşap': 26, 'Bedensel iş': 19, 'Spor': 48, 'Güvenlik ve koruma': 34,
};

// [soru, alt alan]
export const SORULAR = [
  ['Bir hastalığın nedenini bulmaya çalışmak', 'Tıp'],
  ['Kendi hikâyeni yazmak', 'Yazarlık'],
  ['Çalışan bir telefon uygulaması yapmak', 'Bilişim'],
  ['Zorlanan bir arkadaşına konu anlatmak', 'Öğretmenlik'],
  ['Bir kulübün gelirini ve giderini takip etmek', 'Muhasebe'],
  ['Mahkemede birini savunmak', 'Hukuk'],
  ['Yaralı bir hayvana bakmak', 'Hayvan bakımı'],
  ['Bozuk bir cihazı söküp tamir etmek', 'Mekanik ve elektronik'],
  ['Kısa bir belgesel çekip kurgulamak', 'Medya'],
  ['Mikroskopla hücreleri incelemek', 'Yaşam bilimi'],
  ['İnsanların neden böyle davrandığını araştırmak', 'Sosyal bilimler'],
  ['Zor bir matematik problemiyle uzun süre uğraşmak', 'Matematik ve istatistik'],
  ['Kalabalık bir salonda konuşma yapmak', 'Topluluk önünde konuşma'],
  ['Biriken parayı nasıl değerlendireceğini planlamak', 'Finans'],
  ['Ahşaptan bir eşya yapmak', 'Yapı ve ahşap'],
  ['Bir bahçede sebze yetiştirmek', 'Tarım'],
  ['Bir odanın ya da ürünün tasarımını yapmak', 'Tasarım'],
  ['Hasta birinin günlük bakımına yardım etmek', 'Sağlık hizmeti'],
  ['Bir köprünün nasıl ayakta kaldığını hesaplamak', 'Mühendislik'],
  ['Zor durumdaki bir aileye destek olmak', 'Sosyal hizmet'],
  ['Bir ekibe doğru kişiyi seçmek', 'İnsan kaynakları'],
  ['Kendi işini kurmak', 'Girişimcilik'],
  ['Gününü ormanda ya da arazide çalışarak geçirmek', 'Açık hava işleri'],
  ['Bir takımı maça hazırlamak', 'Spor'],
];
export const CEVAPLAR = ['Hiç istemem', 'Pek istemem', 'Kararsızım', 'İsterim', 'Çok isterim'];

// ad, puan türü, ilgili üç alt alan, günlük iş, zorlayabilecek yanı
export const BOLUMLER = [
  ['Psikoloji', 'EA', ['Sosyal bilimler', 'Sosyal hizmet', 'Yaşam bilimi'], 'İnsan davranışını araştırır ve ölçer.', 'İstatistik dersleri vardır.'],
  ['Rehberlik ve Psikolojik Danışmanlık', 'EA', ['Sosyal bilimler', 'Öğretmenlik', 'Sosyal hizmet'], 'Öğrencilerle birebir görüşür.', 'Her gün başkasının derdini dinlemek yorabilir.'],
  ['Sosyoloji', 'EA', ['Sosyal bilimler', 'Beşeri bilimler ve dil', 'Politika'], 'Toplumu ve değişimini inceler.', 'Yoğun okuma ister.'],
  ['Türk Dili ve Edebiyatı', 'SÖZ', ['Yazarlık', 'Beşeri bilimler ve dil', 'Öğretmenlik'], 'Metinleri okur, yorumlar ve yazar.', 'Eski metinler sabır ister.'],
  ['Gazetecilik', 'SÖZ', ['Medya', 'Yazarlık', 'Politika'], 'Haberin peşine düşer ve anlatır.', 'Çalışma saatleri düzensiz olabilir.'],
  ['Radyo, Televizyon ve Sinema', 'SÖZ', ['Medya', 'Görsel sanatlar', 'Yazarlık'], 'Hikâyeyi görüntüyle anlatır.', 'İşler çoğu zaman proje proje gelir.'],
  ['Reklamcılık', 'SÖZ', ['Pazarlama ve reklam', 'Tasarım', 'Medya'], 'Bir ürünü anlatmanın yolunu bulur.', 'Teslim tarihleri sıkışık olabilir.'],
  ['Hukuk', 'EA', ['Hukuk', 'Topluluk önünde konuşma', 'Danışmanlık'], 'Hakkı savunur ve metin yorumlar.', 'Çok ezber ve uzun metin vardır.'],
  ['Siyaset Bilimi ve Kamu Yönetimi', 'EA', ['Politika', 'Sosyal bilimler', 'Yönetim'], 'Devletin nasıl işlediğini inceler.', 'Mezuniyetten sonra yön seçmek gerekir.'],
  ['Sosyal Hizmet', 'EA', ['Sosyal hizmet', 'Danışmanlık', 'Sağlık hizmeti'], 'Zor durumdaki insanlara yol gösterir.', 'Duygusal yükü ağır olabilir.'],
  ['Sınıf Öğretmenliği', 'EA', ['Öğretmenlik', 'Sahne sanatları', 'Sosyal hizmet'], 'Küçük çocuklara temel becerileri öğretir.', 'Gün boyu yüksek enerji ister.'],
  ['İşletme', 'EA', ['Yönetim', 'Girişimcilik', 'Finans'], 'Bir şirketin nasıl yürüdüğünü öğrenir.', 'Geniş bir alandır, uzmanlaşmak gerekir.'],
  ['İnsan Kaynakları Yönetimi', 'EA', ['İnsan kaynakları', 'Danışmanlık', 'Ofis işleri'], 'Ekip kurar ve çalışanları destekler.', 'Zor konuşmalar yapmak gerekir.'],
  ['Finans ve Bankacılık', 'EA', ['Finans', 'Muhasebe', 'Matematik ve istatistik'], 'Parayı ve riski yönetir.', 'Dikkat hatasını kaldırmaz.'],
  ['Tıp', 'SAY', ['Tıp', 'Yaşam bilimi', 'Sağlık hizmeti'], 'Hastalığı bulur ve tedavi eder.', 'Eğitimi uzun, nöbetleri yorucudur.'],
  ['Hemşirelik', 'SAY', ['Sağlık hizmeti', 'Tıp', 'Sosyal hizmet'], 'Hastanın bakımını üstlenir.', 'Vardiyalı çalışma vardır.'],
  ['Moleküler Biyoloji ve Genetik', 'SAY', ['Yaşam bilimi', 'Tıp', 'Fizik bilimleri'], 'Laboratuvarda hücreyi ve geni inceler.', 'Sonuç almak uzun sürebilir.'],
  ['Veteriner Fakültesi', 'SAY', ['Hayvan bakımı', 'Tıp', 'Açık hava işleri'], 'Hayvanları muayene ve tedavi eder.', 'Eğitimi uzundur.'],
  ['Bilgisayar Mühendisliği', 'SAY', ['Bilişim', 'Mühendislik', 'Matematik ve istatistik'], 'Yazılım ve sistem geliştirir.', 'Sürekli yeni şey öğrenmek gerekir.'],
  ['Makine Mühendisliği', 'SAY', ['Mühendislik', 'Mekanik ve elektronik', 'Fizik bilimleri'], 'Makine tasarlar ve çalıştırır.', 'Matematik ve fizik yükü ağırdır.'],
  ['İnşaat Mühendisliği', 'SAY', ['Mühendislik', 'Yapı ve ahşap', 'Açık hava işleri'], 'Yapıların güvenle ayakta kalmasını sağlar.', 'Şantiye koşulları zorlayabilir.'],
  ['Mimarlık', 'SAY', ['Tasarım', 'Yapı ve ahşap', 'Görsel sanatlar'], 'Yaşanacak mekânlar tasarlar.', 'Proje teslimleri uykusuz bırakabilir.'],
  ['Bahçe Bitkileri', 'SAY', ['Tarım', 'Açık hava işleri', 'Yaşam bilimi'], 'Bitki yetiştirir ve verimi artırır.', 'Mevsime bağlı çalışılır.'],
  ['Antrenörlük Eğitimi', 'Özel yetenek', ['Spor', 'Öğretmenlik', 'Bedensel iş'], 'Sporcu yetiştirir.', 'Akşam ve hafta sonu çalışmak gerekir.'],
].map(([ad, puan, alt, is, zor]) => ({ ad, puan, alt, is, zor }));

// Elif'in mini test sonucu: 24 alt alan, cevap başına 0, 25, 50, 75 ya da 100 puan. Tam rapordaki puanların en yakın cevabıdır, yalnız Tasarım elle 50 yazıldı.
export const ELIF_MINI = Object.fromEntries(SORULAR.map(([, a]) => [a, a === 'Tasarım' ? 50 : Math.round(ELIF[a] / 25) * 25]));

const ort = (l) => l.reduce((t, x) => t + x, 0) / l.length;
// Alan puanı: ölçülen alt alanların ortalaması
export function alanPuanlari(skor) {
  return ALANLAR.map((a) => {
    const v = a.alt.map((x) => skor[x]).filter((x) => x != null);
    return { ...a, puan: v.length ? Math.round(ort(v)) : null };
  }).sort((x, y) => y.puan - x.puan);
}
// Bölüm uyumu: bölümün üç ilgili alt alanının ortalaması (en az ikisi ölçülmüş olmalı)
export function bolumUyumu(skor) {
  return BOLUMLER.map((b) => {
    const v = b.alt.map((x) => skor[x]).filter((x) => x != null);
    return { ...b, uyum: v.length >= 2 ? Math.round(ort(v)) : null };
  }).filter((b) => b.uyum != null).sort((x, y) => y.uyum - x.uyum);
}
