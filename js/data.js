/* HARCA BAKALIM — VERİ
   Yeni holding eklemek ya da rakam düzeltmek için yalnızca bu dosyayı değiştirmek yeter.
   kar(): tutar milyon TL, Kasım 2026 fiyatlarıyla. "not" = şirketin açıkladığı rakam.
   durum: "kar" (net kâr açıklıyor) | "gizli" (açıklamıyor) | "belirsiz" (doğrulanamadı) */
const KUR = 45; // 1 dolar ≈ 45 TL (varsayım)
const kar = (id, yil, not, milyon) => ({ id, grup: "kar", etiket: String(yil), not, tutar: milyon * 1e6 });
const ciro = (id, etiket, not, tl) => ({ id, grup: "ciro", etiket, not, tutar: tl });

const GRUPLAR = { kar: "Net kâr", ciro: "Ciro", aile: "Aile serveti (açıklanan)" };

const HOLDINGLER = [
  { id: "koc", ad: "Koç", durum: "kar", kaynaklar: [
    kar("koc21", 2021, "açıklanan 15,19 mlr (nominal)", 122571),
    kar("koc22", 2022, "açıklanan 69,81 mlr (nominal)", 177056),
    kar("koc23", 2023, "açıklanan 72,23 mlr", 176003),
    kar("koc24", 2024, "açıklanan ≈1,3 mlr", 2204),
    kar("koc25", 2025, "açıklanan 22,0 mlr", 28368),
    { id: "arsel", grup: "aile", etiket: "Semahat Sevim Arsel", not: "2,4 milyar $", tutar: 2.4e9 * KUR },
    { id: "kirac", grup: "aile", etiket: "İpek Kıraç", not: "2,2 milyar $", tutar: 2.2e9 * KUR },
    { id: "rahmi", grup: "aile", etiket: "Mustafa Rahmi Koç", not: "2,1 milyar $", tutar: 2.1e9 * KUR } ] },
  { id: "yildiz", ad: "Yıldız", durum: "gizli",
    bilgi: "Duyurularında ciro var, net kâr yok.", kaynaklar: [
    ciro("yil24", "2024", "açıklandığı hâliyle", 490.5e9),
    ciro("yil25", "2025", "açıklandığı hâliyle", 657.8e9) ] },
  { id: "anadolu", ad: "Anadolu Grubu", durum: "kar", kaynaklar: [
    kar("ana21", 2021, "açıklanan 1,29 mlr (nominal)", 10415),
    kar("ana22", 2022, "açıklanan 3,8 mlr (nominal); çevirme yaklaşık", 37915),
    kar("ana23", 2023, "açıklanan 19,6 mlr", 47759),
    kar("ana24", 2024, "açıklanan 5,2 mlr", 6700),
    kar("ana25", 2025, "açıklanan 2,5 mlr", 3231) ] },
  { id: "sabanci", ad: "Sabancı", durum: "kar", kaynaklar: [
    kar("sab21", 2021, "açıklanan 12,0 mlr (nominal)", 96811),
    kar("sab22", 2022, "açıklanan 43,8 mlr (nominal)", 96057),
    kar("sab23", 2023, "açıklanan 15,4 mlr", 37591),
    kar("sab24", 2024, "açıklanan 15,5 mlr zarar", -26175),
    kar("sab25", 2025, "açıklanan 3,8 mlr", 4900) ] },
  { id: "borusan", ad: "Borusan", durum: "belirsiz",
    bilgi: "Duyurularında ciro ve FAVÖK var; holdingin net kârı doğrulanamadı.", kaynaklar: [
    ciro("bor24", "2024", "açıklandığı hâliyle", 257e9),
    ciro("bor25", "2025", "açıklandığı hâliyle", 326e9) ] },
  { id: "zorlu", ad: "Zorlu", durum: "belirsiz",
    bilgi: "Faaliyet raporunda satış ve faaliyet zararı var; holdingin net kârı doğrulanamadı.", kaynaklar: [
    ciro("zor24", "2024", "açıklandığı hâliyle", 201.0e9),
    ciro("zor25", "2025", "açıklandığı hâliyle", 201.8e9) ] },
  { id: "dogus", ad: "Doğuş", durum: "gizli",
    bilgi: "Halka açık değil, güncel finansal tablolarını yayımlamıyor. Güncel bir ciro rakamı da bulunamadı.", kaynaklar: [] },
  { id: "demiroren", ad: "Demirören", durum: "gizli",
    bilgi: "Konsolide hesap yayımlamıyor. Kendi sitesinde yıl belirtmeden “3 milyar dolar ciro” yazıyor.", kaynaklar: [
    ciro("dem", "Beyan", "3 milyar $, kendi sitesi", 3e9 * KUR) ] },
  { id: "albayrak", ad: "Albayrak", durum: "gizli",
    bilgi: "Konsolide finansal tablo yayımlamıyor. Güvenilir ve güncel bir ciro rakamı bulunamadı.", kaynaklar: [] },
  { id: "alarko", ad: "Alarko", durum: "kar", kaynaklar: [
    kar("ala21", 2021, "açıklanan 1,27 mlr (nominal)", 10282),
    kar("ala22", 2022, "Aralık 2023 parasıyla 16,7 mlr", 40708),
    kar("ala23", 2023, "açıklanan 6,63 mlr", 16143),
    kar("ala24", 2024, "açıklanan 1,76 mlr", 3603),
    kar("ala25", 2025, "açıklanan 1,22 mlr zarar", -1577) ] }
];

/* Ürünler: [kategori, simge, ad, açıklama, fiyat TL]. Fiyatlar yaklaşık ve temsilîdir. */
const URUNLER = [
  ["Gündelik", "🍞", "Ekmek", "Bir somun", 15],
  ["Gündelik", "🍵", "Bir bardak çay", "İnce belli", 20],
  ["Gündelik", "🥯", "Simit", "Çay hariç", 25],
  ["Gündelik", "💵", "Bir aylık asgari ücret", "Net, bir çalışanın bir ayı", 28075],
  ["Gündelik", "🧊", "Buzdolabı", "Gardırop tipi", 90000],
  ["Gündelik", "📱", "iPhone 17 Pro", "256 GB", 100000],
  ["Gündelik", "🛒", "Bir ailenin yıllık mutfağı", "Dört kişi, 12 ay gıda", 360000],
  ["Taşıt", "🚗", "Fiat Egea Sedan", "Liste fiyatı", 1499900],
  ["Taşıt", "🚙", "Togg T10X", "Uzun menzil", 2000000],
  ["Taşıt", "🏎️", "Lamborghini Aventador", "Türkiye vergileriyle", 75000000],
  ["Taşıt", "🏁", "Bugatti Chiron", "Vergiler hariç", 150000000],
  ["Taşıt", "🛥️", "60 metrelik süper yat", "Helikopter pistli", 3000000000],
  ["Taşıt", "🛩️", "Gulfstream G650", "≈ 70 milyon $", 3150000000],
  ["Taşıt", "✈️", "Airbus A321neo", "≈ 130 milyon $, 220 koltuk", 5850000000],
  ["Emlak", "🏢", "Bağcılar'da 2+1 daire", "90 m²", 5200000],
  ["Emlak", "🏬", "Moda'da 3+1 daire", "130 m²", 22000000],
  ["Emlak", "🏖️", "Bodrum'da villa", "Havuzlu, deniz manzaralı", 90000000],
  ["Emlak", "🏝️", "Özel ada", "İskelesi ve plajıyla", 450000000],
  ["Emlak", "🏛️", "Boğaz'da tarihi yalı", "Denize sıfır", 2000000000],
  ["Kamu yararı", "🎓", "Bir öğrencinin yıllık bursu", "12 ay destek", 48000],
  ["Kamu yararı", "🏠", "Deprem bölgesine konut", "Bir aileye kalıcı ev", 2500000],
  ["Kamu yararı", "🚑", "Tam donanımlı ambulans", "Yoğun bakım ekipmanlı", 4000000],
  ["Kamu yararı", "🚒", "İtfaiye aracı", "Merdivenli", 12000000],
  ["Kamu yararı", "🧸", "Mahalle kreşi", "100 çocuk kapasiteli", 15000000],
  ["Kamu yararı", "🏫", "24 derslikli okul", "Bir mahallenin çocukları için", 50000000],
  ["Kamu yararı", "🏥", "300 yataklı devlet hastanesi", "Yapım ve donanım dahil", 1500000000],
  ["Kamu yararı", "🏟️", "40 bin kişilik stadyum", "Çatılı", 6000000000],
  /* Silahlar: açık kaynak tahminlerinin orta değeri, 1 $ ≈ 45 TL. Resmî fiyat yoktur. */
  ["Kamu yararı", "🚀", "Kassam roketi", "Gazze, Kassam Tugayları · tahmin 300–800 $", 24750],
  ["Kamu yararı", "🚀", "R-160 roketi", "Gazze, Kassam Tugayları · tahmin ≈ 2.500 $", 112500],
  ["Kamu yararı", "🚀", "M-75 roketi", "Gazze, Kassam Tugayları · tahmin ≈ 3.000 $", 135000],
  ["Kamu yararı", "🛸", "Şahid-136 kamikaze İHA", "İran · tahmin 20–50 bin $", 1575000],
  ["Kamu yararı", "🚀", "Fatih-110 füzesi", "İran, kısa menzilli balistik · tahmin 200–500 bin $", 15750000],
  ["Kamu yararı", "🚀", "İmad füzesi", "İran, orta menzilli balistik · tahmin 250 bin–1 milyon $", 28125000],
  ["Kamu yararı", "🚀", "Şahab-3 füzesi", "İran, orta menzilli balistik · tahmin 0,5–3 milyon $", 67500000],
  ["Kamu yararı", "🚀", "Kadr-110 füzesi", "İran, orta menzilli balistik · tahmin ≈ 5 milyon $", 225000000],
  ["Kamu yararı", "🚀", "Siccil-2 füzesi", "İran, katı yakıtlı balistik · tahmin 5–10 milyon $", 270000000],
  ["Kamu yararı", "🚀", "Hürremşehr-4 füzesi", "İran, orta menzilli balistik · tahmin ≈ 8 milyon $", 360000000]
].map((u, i) => ({ id: "u" + i, kat: u[0], simge: u[1], ad: u[2], aciklama: u[3], fiyat: u[4] }));
