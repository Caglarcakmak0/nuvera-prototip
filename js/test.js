// Mini test: izin, 24 soru, sonuç. Cevaplar yalnız bu değişkenlerde durur: ağ isteği, çerez ve kayıt yoktur.
import { ALANLAR, ALT, SORULAR, CEVAPLAR, alanPuanlari } from './veri.js';
import { LISANS } from './bolumler.js';
import { yakinBolumler, karsilasan } from './uyum.js';
import { haritaSVG, haritaBagla } from './harita.js';

const N = SORULAR.length, BEKLE = 280, KORU = 350;
const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
// Yazılan ad HTML'e yalnız buradan geçerek girer.
const kacis = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const liste = (l) => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} ve ${l.at(-1)}`);

let kisi = { ad: '', sinif: '', kendim: false }, cevap = Array(N).fill(null), onceki = null;
let ekran = 'basla', sira = 0, zaman = 0, acilis = 0;
// acildi: bu cevapların sonucu bir kez açıldı mı. yazdirilan: yazdırılan sonucun cevapları.
let acildi = false, yazdirilan = '';

/* ---------- ekranlar ve tarayıcının geri tuşu ---------- */
function goster(ad) {
  clearTimeout(zaman); zaman = 0;
  ekran = ad;
  document.body.dataset.ekran = ad;
  $$('[data-ekran-adi]').forEach((e) => { e.hidden = e.dataset.ekranAdi !== ad; });
  if (ad !== 'sonuc') document.title = 'Mini test: 24 soruluk ilgi testi | Nüvera';
  ({ hazir: hazirCiz, soru: soruCiz, kontrol: kontrolCiz, devir: devirCiz, sonuc: sonucCiz })[ad]?.();
  scrollTo(0, 0);
  $(`[data-ekran-adi="${ad}"] h1`)?.focus({ preventScroll: true });
}
// onc: bu kayda hangi ekrandan gelindi. Sayfadaki Geri düğmesi bununla tarayıcının geri tuşuyla aynı yere gider.
function git(ad, i = 0) { const onc = `${ekran}${sira}`; sira = i; history.pushState({ ekran: ad, i, onc }, ''); goster(ad); }
function geriGit(ad, i = 0) { if (history.state?.onc === `${ad}${i}`) history.back(); else git(ad, i); }
// Velisi izin verdiyse son cevaptan sonra önce ekranı paylaşma adımı gelir.
const bitis = () => (tekrar().adet >= N - 2 ? 'kontrol' : kisi.kendim ? 'sonuc' : 'devir');
const izinli = () => !!kisi.sinif;
addEventListener('popstate', (e) => {
  let { ekran: ad = 'basla', i = 0 } = e.state ?? {};
  if (!izinli()) ad = 'basla';
  if (ad === 'sonuc' && onceki && cevap.every((c) => c == null)) oncekiniAc();
  if (ad === 'devir' || ad === 'sonuc' || ad === 'kontrol') {
    if (cevap.includes(null)) { ad = 'soru'; i = cevap.indexOf(null); }
    else { ad = bitis(); if (ad === 'devir' && acildi) ad = 'sonuc'; }
  }
  if (ad === 'soru' && i > 0 && cevap[i - 1] == null) ad = 'hazir';
  sira = i; goster(ad);
});
history.replaceState({ ekran: 'basla', i: 0 }, '');
// Yazdırılmamış sonuç ya da yarım kalan cevaplar varken sayfadan çıkılırsa tarayıcı uyarır.
const yazdirilmadi = (l) => l.join() !== yazdirilan;
addEventListener('beforeunload', (e) => {
  if (ekran === 'kontrol') return;
  const kayip = ekran === 'sonuc' ? yazdirilmadi(cevap) : cevap.some((c) => c != null) || (onceki && yazdirilmadi(onceki.cevap));
  if (kayip) e.preventDefault();
});
addEventListener('beforeprint', () => { if (ekran === 'sonuc') yazdirilan = cevap.join(); });

/* ---------- 1: başlangıç ve izin ---------- */
const form = $('#basla-form'), durum = $('[data-durum]');
const hata = (id, acik) => { $(id).hidden = !acik; };
function sinifHatasi() { const h = !form.sinif.value; form.sinif.toggleAttribute('aria-invalid', false); if (h) form.sinif.setAttribute('aria-invalid', 'true'); hata('#sinif-hata', h); return h; }
// 8, 9 ve 10. sınıf öğrencisi testi veli izni olmadan açamaz
const KIM_BOS = $('#kim-hata').textContent, KIM_YAS = '8, 9 ve 10. sınıf öğrencileri mini testi veli izniyle çözer. Bu sayfayı velinle birlikte aç, izin seçeneğini velin işaretlesin.';
const yasUyusmuyor = () => form.kim.value === 'kendim' && ['8', '9', '10'].includes(form.sinif.value);
function kimHatasi() {
  const h = !form.kim.value || yasUyusmuyor();
  $('#kim-hata').textContent = yasUyusmuyor() ? KIM_YAS : KIM_BOS;
  $('.kim').toggleAttribute('data-hatali', h);
  form.kim.forEach((r) => (h ? r.setAttribute('aria-invalid', 'true') : r.removeAttribute('aria-invalid')));
  hata('#kim-hata', h); return h;
}
let denendi = false;
form.addEventListener('change', () => { if (denendi) { sinifHatasi(); kimHatasi(); durum.textContent = ''; } });
form.addEventListener('submit', (e) => {
  e.preventDefault(); denendi = true;
  const h1 = sinifHatasi(), h2 = kimHatasi();
  if (h1 || h2) {
    durum.textContent = yasUyusmuyor() ? 'Bu sınıf için veli izni gerekiyor.' : h1 && h2 ? 'İki alanı doldurmanız gerekiyor.' : 'Bir alanı doldurmanız gerekiyor.';
    (h1 ? form.sinif : form.kim[0]).focus();
    return;
  }
  durum.textContent = '';
  kisi = { ad: form.ad.value.replace(/\s+/g, ' ').trim(), sinif: form.sinif.value, kendim: form.kim.value === 'kendim' };
  git('hazir');
});

/* ---------- 2: sırayı verme ---------- */
function hazirCiz() {
  $('[data-devir]').hidden = kisi.kendim;
  $('[data-selam]').textContent = kisi.ad ? `Merhaba ${kisi.ad}, sıra sende` : 'Merhaba, sıra sende';
  $('.hazir [data-git="soru"]').textContent = cevap.includes(null) && cevap.some((c) => c != null) ? 'Kaldığın yerden devam et' : 'İlk soruyu aç';
  $('[data-git="onceki"]').hidden = !onceki;
}

/* ---------- 3: sorular ---------- */
const kutu = $('[data-cevaplar]'), ileri = $('[data-git="ileri"]');
kutu.innerHTML = CEVAPLAR.map((c, i) => `<button class="cevap" type="button" role="radio" aria-checked="false" data-c="${i}">${c}<kbd aria-hidden="true">${i + 1}</kbd></button>`).join('');
const dugme = $$('.cevap', kutu);
function isaretle(c) {
  dugme.forEach((b, i) => { b.setAttribute('aria-checked', i === c); b.tabIndex = i === (c ?? 0) ? 0 : -1; });
}
function soruCiz() {
  $('[data-sira]').textContent = sira + 1;
  $('[data-sira-sesli]').textContent = `Soru ${sira + 1}, toplam ${N}. `;
  $('[data-soru]').textContent = SORULAR[sira][0];
  $('[data-ilerleme]').style.setProperty('--o', (sira + 1) / N);
  isaretle(cevap[sira]);
  ileri.hidden = cevap[sira] == null;
  const m = $('[data-soru-kutu]'); m.classList.remove('yeni'); void m.offsetWidth; m.classList.add('yeni');
  acilis = performance.now();
}
function ilerle() {
  if (sira < N - 1) return git('soru', sira + 1);
  const eksik = cevap.indexOf(null);
  if (eksik >= 0) return git('soru', eksik);
  git(bitis());
}
function cevapla(c, gec) {
  if (cevap[sira] !== c) acildi = false;
  cevap[sira] = c; isaretle(c);
  clearTimeout(zaman); zaman = 0;
  if (gec) zaman = setTimeout(ilerle, BEKLE); else ileri.hidden = false;
}
kutu.addEventListener('click', (e) => {
  const b = e.target.closest('.cevap');
  // çift dokunuşun ikincisi yeni gelen soruyu cevaplamasın
  if (b && performance.now() - acilis > KORU) cevapla(+b.dataset.c, true);
});
document.addEventListener('keydown', (e) => {
  if (ekran !== 'soru' || e.ctrlKey || e.metaKey || e.altKey) return;
  if (/^[1-5]$/.test(e.key)) { e.preventDefault(); if (!e.repeat) cevapla(e.key - 1, true); return; }
  const yon = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
  if (!yon || e.target.closest?.('.soru__alt')) return;
  e.preventDefault();
  const su = cevap[sira], c = su == null ? (yon > 0 ? 0 : 4) : (su + yon + 5) % 5;
  cevapla(c, false); dugme[c].focus();
});
// Yeniden çözmeden önceki sonuç, o testi çözen kişinin adı ve sınıfıyla birlikte geri gelir.
function oncekiniAc() { ({ cevap, kisi } = onceki); onceki = null; acildi = true; }
function tekrar() {
  const say = CEVAPLAR.map((_, i) => cevap.filter((c) => c === i).length), adet = Math.max(...say);
  return { say, adet, hangi: say.indexOf(adet) };
}

/* ---------- 4: harita çizilemeyen durum ---------- */
function kontrolCiz() {
  const { adet, hangi } = tekrar();
  $('[data-kontrol]').textContent = `${adet === N ? `${N} sorunun hepsine` : `${N} sorunun ${adet} tanesine`} “${CEVAPLAR[hangi]}” cevabını verdin. Cevaplar bu kadar benzer olunca neyi daha çok istediğin anlaşılmıyor.`;
}

/* ---------- 5: ekranı paylaşma ---------- */
function devirCiz() { acilis = performance.now(); }
// Devir kaydı sonuçla yer değiştirir: sonuçtan geri gidince son soruya dönülür.
function sonucuAc() {
  if (performance.now() - acilis <= KORU) return;
  history.replaceState({ ...history.state, ekran: 'sonuc' }, '');
  goster('sonuc');
}

/* ---------- 6: sonuç ---------- */
// İki alan birlikte yükseldiğinde ne düşündürür. Anahtar ALANLAR sırasındadır.
const CIFT = {
  'saglik-yaratici': ['sağlık bilgisini anlatma ve gösterme isteğine', 'Tıbbi çizim ve sağlık yayıncılığı'],
  'saglik-teknoloji': ['insan bedenini ölçerek ve hesaplayarak anlama isteğine', 'Biyomedikal mühendisliği ve laboratuvar araştırması'],
  'saglik-insan': ['insana birebir destek olma isteğine', 'Hemşirelik, çocuk gelişimi ve psikoloji'],
  'saglik-duzen': ['bir sağlık kurumunun düzenli işlemesine duyulan ilgiye', 'Sağlık yönetimi ve tıbbi kayıt işleri'],
  'saglik-etki': ['sağlık konusunda insanları yönlendirme isteğine', 'Halk sağlığı çalışmaları ve hastane yöneticiliği'],
  'saglik-doga': ['canlıları tanıma ve iyileştirme isteğine', 'Veteriner hekimlik ve bitki sağlığı'],
  'saglik-uygulama': ['harekete ve elle yapılan bakıma duyulan ilgiye', 'Fizyoterapi, diş protezi ve acil yardım'],
  'yaratici-teknoloji': ['bir fikri çalışan bir ürüne çevirme isteğine', 'Oyun geliştirme, endüstriyel tasarım ve mimarlık'],
  'yaratici-insan': ['insanı anlama ve anlatma isteğine', 'Gazetecilik, belgesel ve edebiyat öğretmenliği'],
  'yaratici-duzen': ['fikirleri bir plana bağlama isteğine', 'Yayın editörlüğü ve yapım koordinatörlüğü'],
  'yaratici-etki': ['bir fikri başkalarına sevdirme isteğine', 'Reklamcılık, sunuculuk ve marka yönetimi'],
  'yaratici-doga': ['doğayı görüntüye ya da tasarıma taşıma isteğine', 'Peyzaj mimarlığı ve doğa fotoğrafçılığı'],
  'yaratici-uygulama': ['elle özgün bir şey üretme isteğine', 'Mobilya tasarımı, seramik ve sahne dekoru'],
  'teknoloji-insan': ['insanla ilgili soruları veriyle inceleme isteğine', 'Eğitim teknolojileri ve kullanıcı araştırması'],
  'teknoloji-duzen': ['sayılarla ve sistemlerle düzen kurma isteğine', 'Endüstri mühendisliği, veri analizi ve aktüerya'],
  'teknoloji-etki': ['yeni bir şey geliştirip onu büyütme isteğine', 'Teknoloji girişimleri ve ürün yöneticiliği'],
  'teknoloji-doga': ['doğadaki bir sorunu hesapla ve araçla çözme isteğine', 'Çevre mühendisliği ve tarım teknolojileri'],
  'teknoloji-uygulama': ['bir şeyin nasıl çalıştığını görüp elle kurma isteğine', 'Makine mühendisliği, mekatronik ve uçak bakımı'],
  'insan-duzen': ['insanlarla ilgili işleri planlı yürütme isteğine', 'İnsan kaynakları ve okul yöneticiliği'],
  'insan-etki': ['insanları dinleyip onlar için söz alma isteğine', 'Hukuk, siyaset bilimi ve danışmanlık'],
  'insan-doga': ['başkalarıyla birlikte doğada çalışma isteğine', 'Çevre eğitimi ve kırsal kalkınma projeleri'],
  'insan-uygulama': ['yaparak ve göstererek öğretme isteğine', 'Beden eğitimi öğretmenliği, meslek öğretmenliği ve ergoterapi'],
  'duzen-etki': ['bir işi hem planlama hem yönetme isteğine', 'İşletme, bankacılık ve proje yöneticiliği'],
  'duzen-doga': ['açık havadaki bir işi planlı yürütme isteğine', 'Tarım işletmeciliği ve orman işletmeciliği'],
  'duzen-uygulama': ['sahadaki bir işi sırayla ve eksiksiz bitirme isteğine', 'Lojistik ve şantiye planlaması'],
  'etki-doga': ['doğayı savunma ya da açık havada bir iş kurma isteğine', 'Çevre hukuku ve doğa turizmi'],
  'etki-uygulama': ['bir ekibi sahada yönlendirme isteğine', 'Antrenörlük ve spor yöneticiliği'],
  'doga-uygulama': ['açık havada elle çalışma isteğine', 'Orman mühendisliği, bahçe yapımı ve tarım makineleri'],
};
// Evde sorulacak soru ve cevapta dikkat edilecek ayrıntı
const EV = {
  saglik: ['Birine iyi geldiğin bir anı düşün. O sırada en çok neyi merak ettin?', 'Cevapta sorunun nedeni mi, yoksa o kişi mi öne çıkıyor?'],
  yaratici: ['Bir haftan boş olsa ve sonucu kimse görmeyecek olsa ne yapardın?', 'Cevapta yazmak mı, çizmek mi, çekmek mi geçiyor?'],
  teknoloji: ['En son neyin nasıl çalıştığını anlamak için uzun süre uğraştın?', 'Cevapta sonuca ulaşmak mı, yoksa uğraşmak mı öne çıkıyor?'],
  insan: ['Arkadaşların sana en çok hangi konuda danışıyor? O sırada ne hissediyorsun?', 'Cevapta dinlemek mi, öğretmek mi, çözüm bulmak mı öne çıkıyor?'],
  duzen: ['Bir geziyi baştan sona sen planlasan nereden başlardın?', 'Cevapta para mı, zaman mı, insanlar mı önce geliyor?'],
  etki: ['Son zamanlarda kimi hangi konuda ikna ettin? Bunu nasıl yaptın?', 'Cevapta konuşmak mı, pazarlık etmek mi, sorumluluk almak mı öne çıkıyor?'],
  doga: ['Bütün gün dışarıda çalışsan günün hangi kısmını en çok severdin?', 'Cevapta hayvanlar mı, toprak mı, yoksa yalnızca açık havada olmak mı geçiyor?'],
  uygulama: ['Elinle yaptığın şeyler içinde en çok hangisi hoşuna gitti?', 'Cevapta alet kullanmak mı, hareket etmek mi, ortaya bir eşya çıkarmak mı öne çıkıyor?'],
};
const TUR = { EA: 'Eşit ağırlık puanı', 'SÖZ': 'Sözel puan', SAY: 'Sayısal puan', 'DİL': 'Dil puanı', 'Özel yetenek': 'Özel yetenek sınavı' };
const SINIF = {
  8: ['Bölüm seçmek için henüz erken. Bu listeyi merak edilecek bölümler olarak okuyun.', 'Bölüm seçmek için henüz erken. Bu listeyi merak edilecek bölümler olarak oku.'],
  9: ['Alan seçimi konuşulurken puan türlerine birlikte bakın.', 'Alan seçimini düşünürken puan türlerine de bak.'],
  11: ['Merak ettiğiniz bölümün ders planını üniversitenin sitesinden birlikte açıp okuyun.', 'Merak ettiğin bölümün ders planını üniversitenin sitesinden açıp oku.'],
};
SINIF[10] = SINIF[9]; SINIF[12] = SINIF.Mezun = SINIF[11];

const SAYI = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz'];
const adlar = (l) => liste(l.map((x) => x.ad));
const alanlar = (l) => `${adlar(l)} ${l.length > 1 ? 'alanları' : 'alanı'}`;
const puanli = (l) => liste(l.map(([ad, p]) => `${ad}\u00a0${p}`));

function coz() {
  const skor = Object.fromEntries(SORULAR.map(([, alt], i) => [alt, cevap[i] * 25]));
  const p = alanPuanlari(skor), ust = p[0].puan, dip = p.at(-1).puan;
  const ic = (a) => a.alt.filter((x) => skor[x] != null).map((x) => [x, skor[x]]).sort((x, y) => y[1] - x[1]);
  return {
    skor, p, ust, dip, ic,
    duz: ust - dip <= 17,                                  // sekiz alan birbirine çok yakın: tepe yok
    bir: p.filter((a) => a.puan === ust),
    iki: p.filter((a) => a.puan === p.find((x) => x.puan < ust)?.puan),
    son: p.filter((a) => a.puan === dip),
    alt: SORULAR.map(([soru, ad]) => ({ soru, ad, puan: skor[ad], alan: ALT.find((x) => x.ad === ad).alan })).sort((x, y) => y.puan - x.puan),
  };
}

function ozet(s) {
  const { p, ust, dip, bir, iki, son, ic, duz, alt } = s, sen = kisi.kendim;
  const O = kacis(kisi.ad || 'Çocuğunuz'), d = (o, b) => (sen ? b : o), out = [];
  const enUst = alt.filter((x) => x.puan === alt[0].puan);
  if (duz) {
    out.push(`<p class="t-lead">Sekiz alanın puanları birbirine çok yakın çıktı.</p>`);
    out.push(`<p>${ust === dip ? `Sekiz alan da ${ust} puan aldı. Öne çıkan bir alan olmadığı için haritada hiçbirini işaretlemedik.` : `En yüksek alan ${ust}, en düşük alan ${dip} puan aldı. Bu fark bir alanı öne çıkarmaya yetmez, bu yüzden haritada hiçbirini işaretlemedik.`}</p>`);
    const { say } = tekrar();
    out.push(`<p>${say[0] + say[1] > N / 2 ? `Buradaki işlerin çoğu ${d('ona', 'sana')} çekici gelmedi. Mini test her alana yalnızca üç soruyla baktığı için bu, ilgi olmadığını göstermez.`
      : say[3] + say[4] > N / 2 ? `${d(`${O} işlerin çoğuna sıcak baktı.`, 'İşlerin çoğuna sıcak baktın.')} Bu kadar geniş bir istek varken karar için acele etmek gerekmez.`
      : say[2] >= N / 2 ? `${d(`${O} işlerin çoğunda kararsız kaldı.`, 'İşlerin çoğunda kararsız kaldın.')} Bunun nedeni o işleri henüz hiç denememiş olmak olabilir.`
      : `${d(`${O} bazı işleri istedi, bazılarını istemedi.`, 'Bazı işleri istedin, bazılarını istemedin.')} Bu yüzden alan adları yerine işlere tek tek bakmak daha çok işe yarar.`}</p>`);
    if (enUst.length <= 6) out.push(`<h2>Öne çıkan işler</h2><p>En yüksek puanı ${liste(enUst.map((x) => x.ad))} aldı.</p>`);
    return out.join('');
  }
  // en yüksek alan ya da alanlar
  out.push(`<p class="t-lead">${d(`${O} en çok ${alanlar(bir)}ndaki işleri istedi.`, `En çok ${alanlar(bir)}ndaki işleri istedin.`)}</p>`);
  if (bir.length === 1) {
    const [a] = bir, i = ic(a), fark = i[0][1] - i.at(-1)[1], tepe = i.filter((x) => x[1] === i[0][1]);
    out.push(`<p>${a.ad} alanı ${ust} puan aldı. ${a.oz} ${tepe.length === i.length ? `Sorulan üç alt alanı da ${i[0][1]} puan aldı.` : `İçinde en yüksek puanı ${liste(tepe.map((x) => x[0]))} aldı.`}${fark >= 50 ? ` Alanın içi eşit değil. ${puanli(i)} puan aldı. Alanın adından çok bu puanlara ${d('bakın', 'bak')}.` : ''}</p>`);
  } else if (bir.length === 2) {
    out.push(`<p>İki alan da ${ust} puan aldı. ${bir.map((a) => `${a.ad} alanı ${a.oz.charAt(0).toLocaleLowerCase('tr')}${a.oz.slice(1)}`).join(' ')}</p>`);
  } else out.push(`<p>Bu ${SAYI[bir.length]} alan ${ust} puanla ilk sırayı paylaştı. Aralarında bir sıralama yapmak doğru olmaz.</p>`);
  if (ust < 50) out.push(`<p>${bir.length > 1 ? 'Bu alanlar ilk sırada olsa da puanları' : 'Bu alan ilk sırada olsa da puanı'} 50’nin altında kaldı. Mini testteki işlerin çoğu ${d('ona', 'sana')} çekici gelmemiş olabilir. Bu, ilgi olmadığını göstermez, çünkü mini test ${ALT.length} alt alanın yalnızca ${N} tanesine bakar.</p>`);
  else if (ust < 67) out.push('<p>Bu puan ortaya yakın olduğu için yalnızca hafif bir eğilim gösterir.</p>');
  // ikinci alan ve ikisinin birlikteliği
  let cift = bir.length === 2 ? bir : null;
  if (bir.length === 1) {
    const [b] = iki, uzak = ust - b.puan;
    const yakin = uzak <= 9 ? ` Birinciyle aradaki ${uzak} puanlık fark tek bir cevaptan doğabilir, yani sıralamayı kesin saymak doğru olmaz.` : '';
    if (iki.length === 1) out.push(`<p>İkinci sırada ${b.puan} puanla ${b.ad} alanı geliyor. ${b.oz}${yakin}</p>`);
    else out.push(`<p>İkinci sırayı ${b.puan} puanla ${alanlar(iki)} paylaşıyor.${yakin}</p>`);
    if (ust >= 50 && uzak >= 25) out.push(`<p>Aradaki ${uzak} puanlık fark büyük. Bu yüzden önce ${bir[0].ad} alanındaki işleri denemek anlamlı olabilir.</p>`);
    else if (iki.length === 1) cift = [bir[0], b];
  }
  if (cift && cift[1].puan > 50) {
    const [istek, ornek] = CIFT[ALANLAR.filter((a) => cift.some((c) => c.id === a.id)).map((a) => a.id).join('-')];
    out.push(`<h2>${adlar(cift)} birlikte ne gösteriyor?</h2><p>Bu iki alanın birlikte yükselmesi ${istek} işaret edebilir. ${ornek} bu iki alana da yakındır. Bunu karar ${d('saymayın, araştırmaya buradan başlayın', 'sayma, araştırmaya buradan başla')}.</p>`);
  }
  // en düşük alan
  out.push(`<h2>En az istenen alan</h2><p>${son.length === 1 ? `En düşük puanı ${dip} ile ${son[0].ad} alanı aldı.` : `En düşük puanı ${dip} ile ${alanlar(son)} paylaştı.`} ${dip >= 50 ? `Bu puan bile ortanın altına inmedi, yani ${d(`${O} hiçbir alana uzak durmadı`, 'hiçbir alana uzak durmadın')}.` : 'Düşük puan eksiklik sayılmaz, yalnızca bugünkü isteği gösterir.'}</p>`);
  // geride kalan bir alanın içindeki yüksek iş
  const onde = new Set([...bir, ...(bir.length === 1 ? iki : [])].map((a) => a.id));
  const tekil = alt.filter((x) => x.puan >= 75 && !onde.has(x.alan) && p.find((a) => a.id === x.alan).puan <= 50).slice(0, 3);
  if (tekil.length) out.push(`<h2>Gözden kaçmasın</h2><p>${puanli(tekil.map((x) => [x.ad, x.puan]))} puan aldı, oysa ${tekil.length === 1 ? 'bulunduğu alan' : new Set(tekil.map((x) => x.alan)).size > 1 ? 'bulundukları alanlar' : 'bulundukları alan'} geride kaldı. Böyle tek başına yükselen bir istek bir hobiyi ya da henüz denenmemiş bir ilgiyi gösterebilir.</p>`);
  return out.join('');
}

function neden(b, skor) {
  const l = b.alt.filter((x) => skor[x] != null).map((x) => [x, skor[x]]).sort((x, y) => y[1] - x[1]);
  const yuksek = l.filter((x) => x[1] >= 75), orta = l.filter((x) => x[1] === 50), dusuk = l.filter((x) => x[1] <= 25), yok = b.alt.filter((x) => skor[x] == null);
  const c = [];
  if (yuksek.length) c.push(`${puanli(yuksek)} puanla bu bölümü yaklaştırıyor.`);
  if (orta.length) c.push(`${puanli(orta)} puanda, yani ortada kaldı.`);
  if (dusuk.length) c.push(`${puanli(dusuk)} puan aldı, bölümün ${dusuk.length > 1 ? 'bu yanlarını' : 'bu yanını'} ayrıca konuşmak iyi olur.`);
  if (yok.length) c.push(`${liste(yok)} mini testte sorulmadı.`);
  return c.join(' ');
}

// En çok üç cevaptan çıkan bir ortalama kesin bir sayı gibi durmasın diye uyum üç düzeyde yazılır.
const duzey = (v) => (v >= 75 ? 'Yüksek' : v >= 50 ? 'Orta' : 'Düşük');

const satir = (ad, alt, v, on) => `<li${on ? ' class="on"' : ''}><strong>${ad}</strong><b>${v}</b><span>${alt}</span><i style="--v:${v}"></i></li>`;
const parca = (id, h, giris, ic) => `<section class="bolum" aria-labelledby="${id}"><div class="bolum__bas"><h2 id="${id}">${h}</h2>${giris}</div><div class="bolum__ic">${ic}</div></section>`;

function sonucCiz() {
  acildi = true;
  const s = coz(), { skor, p, bir, duz, alt } = s, sen = kisi.kendim, d = (o, b) => (sen ? b : o);
  const ad = kacis(kisi.ad), sinif = kisi.sinif === 'Mezun' ? 'Mezun' : `${kisi.sinif}. sınıf`;
  const on = duz ? [] : bir.map((a) => a.id), { say } = tekrar();
  const hepsi = yakinBolumler(skor), ilk = hepsi.slice(0, 5), sinirPuan = ilk.at(-1).uyum, esit = hepsi.slice(5).filter((b) => b.uyum === sinirPuan);
  const kararsiz = say[2], zayif = ilk.filter((b) => b.uyum < 50).length;
  const tarih = new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
  const renkNotu = on.length ? `Vurgulanan çizgiler en yüksek puanlı ${on.length > 1 ? 'alanları' : 'alanı'} gösterir.` : 'Öne çıkan bir alan olmadığı için hiçbirini işaretlemedik.';

  $('[data-ekran-adi="sonuc"]').innerHTML = `
    <div class="sonuc__ust">
      <header>
        <h1 id="sonuc-h" tabindex="-1">${ad ? `${ad} için mini test sonucu` : 'Mini test sonucu'}</h1>
        <p class="sonuc__bilgi"><span>${sinif}</span><span>${tarih}</span><span>${N} cevap</span></p>
      </header>
      <div class="sonuc__harita" data-harita>${haritaSVG(skor, { on, ad, alt: ad ? sinif : '', etiket: `İlgi haritası. ${p.map((a) => `${a.ad} ${a.puan}`).join(', ')}.` })}</div>
      <div class="sonuc__ozet">${ozet(s)}</div>
    </div>
    ${parca('alan-h', 'Sekiz alanın puanı', `<p>Haritadaki her çizgi bir alt alandır ve uzadıkça ilgi artar. Soluk çizgiler mini testte sorulmayan alt alanlardır. Bir alanın puanı, sorulan alt alanlarının ortalamasıdır.</p><p>${renkNotu}</p>`,
      `<ul class="puanlar" style="--satir:4">${p.map((a) => satir(a.ad, a.oz, a.puan, on.includes(a.id))).join('')}</ul>`)}
    ${parca('alt-h', `Sorulan ${N} alt alan`, `<p>Her alt alanı tek soruyla ölçtük. O soru alt alanın adıyla birlikte yazıyor.</p>
      <table class="dagilim"><caption class="sr-only">Cevapların puanı ve kaç kez seçildiği</caption><thead><tr><th scope="col">Cevap</th><th scope="col">Puan</th><th scope="col">Kaç kez</th></tr></thead><tbody>${CEVAPLAR.map((c, i) => `<tr><td>${c}</td><td>${i * 25}</td><td>${say[i]}</td></tr>`).reverse().join('')}</tbody></table>
      ${kararsiz >= 8 ? `<p>“Kararsızım” cevabı ${kararsiz} kez seçildi. Bunun nedeni o işleri henüz tanımamak olabilir.</p>` : ''}`,
      `<ul class="puanlar" style="--satir:${N / 2}">${alt.map((x) => satir(x.ad, x.soru, x.puan, on.includes(x.alan))).join('')}</ul>`)}
    ${parca('bolum-h', 'En yakın beş bölüm', `<p>Mini test, ${LISANS.length} lisans bölümünün ${karsilasan(skor)} tanesini karşılaştırır. Kalan bölümler için yeterince soru sormadık. Aynı ilgi alanlarına dayanan bölümleri bir arada gösteriyoruz.</p>
      <p>Uyum, bölümle ilgili iki ya da üç cevabın ortalamasıdır. Bu kadar az cevap kesin bir sayı vermez, bu yüzden yüksek, orta ya da düşük yazıyoruz. Aynı düzeydeki bölümlerin sırasını da kesin ${d('saymayın', 'sayma')}.</p>
      ${zayif ? `<p>${zayif === ilk.length ? 'Beş bölümün de uyumu düşük çıktı. Bu listeyi' : `Listedeki ${zayif === 1 ? 'bir' : SAYI[zayif]} bölümün uyumu düşük çıktı. ${zayif === 1 ? 'Onu' : 'Onları'}`} öneri ${d('saymayın', 'sayma')}.</p>` : ''}
      <p>Uyum, bir bölümü kazanma olasılığını göstermez. ${SINIF[kisi.sinif][sen ? 1 : 0]}</p>`,
      `<ol class="yakin">${ilk.map((b) => `<li><h3>${b.ad}</h3><p class="yakin__uyum"><b>${duzey(b.uyum)}</b>uyum</p><p class="yakin__tur"><span>${TUR[b.puan] ?? b.puan}</span><span>${b.alt.filter((x) => skor[x] != null).length} cevaba dayanıyor</span></p>
        <p class="yakin__neden">${neden(b, skor)}</p><dl><div><dt>İşin kendisi</dt><dd>${b.is}</dd></div><div><dt>Zorlayabilecek yanı</dt><dd>${b.zor}</dd></div>${b.benzer.length ? `<div><dt>Benzer bölümler</dt><dd>${b.benzer.length > 4 ? `${b.benzer.slice(0, 3).join(', ')} ve ${b.benzer.length - 3} bölüm daha` : liste(b.benzer)}</dd></div>` : ''}</dl><a class="link ekran-only" href="bolum.html?b=${b.id}" target="_blank" rel="noopener">${b.ad} sayfasını aç<span class="sr-only"> (yeni sekmede açılır)</span></a></li>`).join('')}</ol>
      ${esit.length ? `<p class="yakin__esit">${esit.length > 6 ? `${esit.length} bölüm daha son sıradakiyle aynı ortalamayı aldı, bu yüzden son sıradaki bölümü tek başına öne ${d('çıkarmayın', 'çıkarma')}.` : `Son sıradaki bölümle aynı ortalamayı alan ${esit.length} bölüm daha var: ${esit.map((b) => b.ad).join(', ')}. ${esit.length > 1 ? 'Bunlara' : 'Buna'} da ${d('bakabilirsiniz', 'bakabilirsin')}.`}</p>` : ''}`)}
    ${parca('konus-h', d('Evde konuşmak için üç soru', 'Üzerine düşünmek için üç soru'), `<p>${d('Üç soruyu aynı akşam sormayın, uygun bir anı bekleyin. Cevabı düzeltmeden sonuna kadar dinleyin.', 'Bu soruları kendin cevaplayabilir ya da ailenle konuşabilirsin.')}</p>`,
      `<ul class="konus">${p.slice(0, 3).map((a) => `<li><h3>${a.ad} alanı için</h3><p class="de">“${EV[a.id][0]}”</p><p>${EV[a.id][1]}</p></li>`).join('')}</ul>`)}
    ${parca('sinir-h', 'Bu sonuç neyi söylemez?', '',
      `<ul class="sinir"><li>Mini test ${ALT.length} alt alanın ${N} tanesine bakar. Kalan ${ALT.length - N} alt alan bu sonuçta yer almaz.</li><li>Her alt alan tek soruyla ölçüldü. Bir cevap değişirse o puan da değişir.</li><li>Test ilgiyi ölçer. Yeteneği, sınav puanını ve bir bölümü kazanma olasılığını göstermez.</li><li>Soruları biz yazdık. Türkiye’deki lise öğrencileriyle doğrulama çalışması yapılmadı.</li></ul>
      <p class="sakla-not ekran-only">${d('Sayfayı kapattığınızda sonuç silinir. Saklamak isterseniz yazdırın ya da PDF olarak kaydedin.', 'Sayfayı kapattığında sonuç silinir. Saklamak istersen yazdır ya da PDF olarak kaydet.')}</p>
      <div class="sakla"><button class="btn btn--primary" type="button" data-git="yazdir">Yazdır</button><button class="btn btn--secondary" type="button" data-git="yeniden">Yeniden çöz</button><a class="link" href="rapor.html" target="_blank" rel="noopener">Örnek raporu aç<span class="sr-only"> (yeni sekmede açılır)</span></a></div>`)}`;
  document.title = kisi.ad ? `${kisi.ad} için mini test sonucu` : 'Mini test sonucu';
  haritaBagla($('[data-harita]'));
  adiSigdir();
}
// Haritanın ortası 132 birimdir: uzun ad küçülür, okunamayacaksa yalnız sınıf kalır.
function adiSigdir() {
  const t = $('.sonuc .hr-orta'); if (!t) return;
  const boy = parseFloat(getComputedStyle(t).fontSize), en = t.getComputedTextLength(), yeni = Math.min(boy, boy * 100 / en);
  if (yeni >= 24) { t.style.fontSize = `${yeni}px`; return; }
  t.remove(); $('.sonuc .hr-orta2')?.setAttribute('y', 8);
}

/* ---------- düğmeler ---------- */
document.addEventListener('click', (e) => {
  const ne = e.target.closest('[data-git]')?.dataset.git;
  ({
    soru: () => { const i = cevap.indexOf(null); git('soru', i < 0 ? 0 : i); },
    basla: () => git('basla'),
    geri: () => (sira > 0 ? geriGit('soru', sira - 1) : geriGit('hazir')),
    ileri: ilerle,
    bastan: () => { cevap = Array(N).fill(null); acildi = false; git('soru', 0); },
    yeniden: () => { onceki = { cevap, kisi }; cevap = Array(N).fill(null); acildi = false; git('hazir'); },
    ac: sonucuAc,
    onceki: () => { oncekiniAc(); git('sonuc'); },
    yazdir: () => { yazdirilan = cevap.join(); print(); },
  })[ne]?.();
});
