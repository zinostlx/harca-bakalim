/* HARCA BAKALIM — UYGULAMA. Veri js/data.js içinde. */
const $ = (id) => document.getElementById(id);
HOLDINGLER.forEach((h) => h.kaynaklar.forEach((k) => (k.h = h)));
const TUM = HOLDINGLER.flatMap((h) => h.kaynaklar);

const acik = new Set(["koc"]);
const secili = new Set(HOLDINGLER[0].kaynaklar.filter((k) => k.grup === "kar").map((k) => k.id));
const sekme = {};
HOLDINGLER.forEach((h) => (sekme[h.id] = h.kaynaklar.length ? h.kaynaklar[0].grup : null));
const sepet = {};
let filtre = "Tümü";

const tl = (n) => Math.round(n).toLocaleString("tr-TR") + " TL";
const kisa = (n) => {
  const a = Math.abs(n), f = (x, d) => x.toLocaleString("tr-TR", { maximumFractionDigits: d });
  if (a >= 1e12) return f(n / 1e12, 2) + " trilyon";
  if (a >= 1e9) return f(n / 1e9, 1) + " milyar";
  if (a >= 1e6) return f(n / 1e6, 1) + " milyon";
  return Math.round(n).toLocaleString("tr-TR");
};
const kacis = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const butce = () => TUM.reduce((t, k) => t + (secili.has(k.id) ? k.tutar : 0), 0);
const harcanan = () => URUNLER.reduce((t, u) => t + (sepet[u.id] || 0) * u.fiyat, 0);
const rozet = (h) =>
  h.durum === "gizli" ? '<span class="rozet gizli">NET KÂRINI GİZLEMEKTEDİR</span>'
  : h.durum === "belirsiz" ? '<span class="rozet belirsiz">NET KÂRI DOĞRULANAMADI</span>' : "";

function holdingleriCiz() {
  $("holdingler").innerHTML = HOLDINGLER.map((h) => {
    const karlar = h.kaynaklar.filter((k) => k.grup === "kar");
    const cirolar = h.kaynaklar.filter((k) => k.grup === "ciro");
    const alt = karlar.length ? "5 yıl: ≈" + kisa(karlar.reduce((t, k) => t + k.tutar, 0)) + " TL"
      : cirolar.length ? "ciro: " + kisa(cirolar[cirolar.length - 1].tutar) + " TL" : "rakam yok";
    return `<button type="button" class="holding ${h.durum}" data-h="${h.id}" aria-pressed="${acik.has(h.id)}">
      <b>${h.ad}</b><span>${alt}</span>${h.durum === "gizli" ? "<i>gizliyor</i>" : h.durum === "belirsiz" ? "<i>belirsiz</i>" : ""}</button>`;
  }).join("");
}

function panelleriCiz() {
  const p = HOLDINGLER.filter((h) => acik.has(h.id)).map((h) => {
    const gruplar = [...new Set(h.kaynaklar.map((k) => k.grup))], s = sekme[h.id];
    const sekmeler = gruplar.length > 1 ? `<div class="sekmeler" role="tablist">` + gruplar.map((g) =>
      `<button type="button" role="tab" data-sekme="${h.id}:${g}" aria-selected="${g === s}">${GRUPLAR[g]}</button>`).join("") + `</div>` : "";
    const satirlar = h.kaynaklar.filter((k) => k.grup === s);
    const hepsi = satirlar.length && satirlar.every((k) => secili.has(k.id));
    const not = s === "aile" ? '<p class="uyari">Aile üyelerinin kişisel serveti muamma olduğu için eklenmiyor. Burada yalnızca Forbes\'un açıkladığı üç isim duruyor; istersen bütçene katabilirsin.</p>'
      : s === "ciro" ? '<p class="uyari">Net kâr yerine ciro. Ciro kâr değildir; kasaya giren toplam satış geliridir.</p>' : "";
    const haplar = satirlar.map((k) => `<button type="button" class="hap${k.tutar < 0 ? " zarar" : ""}" data-k="${k.id}" aria-pressed="${secili.has(k.id)}" title="${kacis(k.not)}">
      <b>${kacis(k.etiket)}</b><span class="sayi">${kisa(k.tutar)} TL</span><small>${kacis(k.not)}</small></button>`).join("");
    return `<article class="panel"><header><h3>${h.ad}</h3>${rozet(h)}${satirlar.length ? `<button type="button" class="metin" data-hepsi="${h.id}">${hepsi ? "Temizle" : "Tümünü seç"}</button>` : ""}</header>
      ${h.bilgi ? `<p class="bilgi">${kacis(h.bilgi)}</p>` : ""}${sekmeler}${not}
      ${satirlar.length ? `<div class="haplar">${haplar}</div>` : '<p class="bos">Harcanacak açık bir rakam yok.</p>'}</article>`;
  }).join("");
  $("paneller").innerHTML = p || '<p class="bos">Yukarıdan en az bir holding seç.</p>';
}

function olcegiCiz() {
  const b = butce();
  $("olcekBaslik").textContent = kisa(Math.max(0, b)) + " TL";
  const st = b > 0 ? [
    [kisa(b / (28075 * 12)) + " yıl", "Bir asgari ücretlinin hiç harcamadan biriktirme süresi"],
    [tl(b / 86e6), "Türkiye'de kişi başına düşen pay"],
    [kisa(b / 25) + " simit", "Tanesi 25 TL'den"],
    [kisa(b / 31557600) + " yıl", "Saniyede 1 lira sayarak bitirme süresi"]]
    : [["0 TL", "Seçili kaynak yok ya da zarar yılları kârı götürdü."]];
  $("istatistik").innerHTML = st.map((x, i) => `<div class="kutu k${i}"><b class="sayi">${x[0]}</b><span>${x[1]}</span></div>`).join("");
}

function filtreleriCiz() {
  const kat = ["Tümü", ...new Set(URUNLER.map((u) => u.kat))];
  $("filtreler").innerHTML = kat.map((c) => `<button type="button" data-f="${kacis(c)}" aria-pressed="${c === filtre}">${kacis(c)}</button>`).join("");
}

function urunleriCiz() {
  const kalan = butce() - harcanan();
  $("urunler").innerHTML = URUNLER.filter((u) => filtre === "Tümü" || u.kat === filtre).map((u) => {
    const adet = sepet[u.id] || 0, alinir = Math.max(0, Math.floor(kalan / u.fiyat));
    return `<article class="urun${adet ? " var" : ""}" data-kat="${kacis(u.kat)}">
      <div class="simge" aria-hidden="true">${u.simge}</div>
      <span class="kat">${kacis(u.kat)}</span><h3>${kacis(u.ad)}</h3><p>${kacis(u.aciklama)}</p>
      <b class="fiyat sayi">${tl(u.fiyat)}</b><small>Kalan parayla ${kisa(alinir)} adet</small>
      <div class="kontrol"><button type="button" data-a="azalt" data-u="${u.id}" ${adet ? "" : "disabled"} aria-label="Bir azalt">−</button>
      <span class="adet sayi">${adet ? kisa(adet) : "0"}</span>
      <button type="button" data-a="artir" data-u="${u.id}" ${alinir ? "" : "disabled"} aria-label="Bir ekle">+</button>
      <button type="button" class="hepsi" data-a="hepsi" data-u="${u.id}" ${alinir ? "" : "disabled"}>Hepsini al</button></div></article>`;
  }).join("");
}

function kasayiCiz() {
  const b = butce(), h = harcanan(), kalan = b - h, yuzde = b > 0 ? Math.min(100, (h / b) * 100) : 0;
  $("kalan").textContent = tl(kalan);
  $("kalan").className = "sayi" + (kalan < 0 ? " eksi" : "");
  $("yuzde").textContent = kalan < 0 ? "Bütçe aşıldı: kaynak ekle ya da sepeti azalt"
    : "%" + yuzde.toLocaleString("tr-TR", { maximumFractionDigits: 1 }) + " harcandı";
  $("cubuk").style.width = yuzde + "%";
  $("sepetSayi").textContent = URUNLER.filter((u) => sepet[u.id]).length;
  $("heroButce").textContent = kisa(Math.max(0, b)) + " TL";
}

const fisSatirlari = () => URUNLER.filter((u) => sepet[u.id]).map((u) => [kisa(sepet[u.id]) + " × " + u.ad, tl(sepet[u.id] * u.fiyat)]);
const kaynakOzeti = () => HOLDINGLER.map((h) => {
  const s = h.kaynaklar.filter((k) => secili.has(k.id));
  return s.length ? h.ad + " (" + s.map((k) => (k.grup === "ciro" ? k.etiket + " ciro" : k.etiket)).join(", ") + ")" : "";
}).filter(Boolean);

function fisiCiz() {
  const b = butce(), h = harcanan(), ad = kaynakOzeti(), L = fisSatirlari();
  $("fisKaynak").textContent = ad.length ? ad.join(" · ") : "kaynak seçilmedi";
  $("fisListe").innerHTML = L.length ? L.map((l) => `<li><span>${kacis(l[0])}</span><span>${l[1]}</span></li>`).join("")
    : `<li class="bos">Sepetin boş. ${kisa(Math.max(0, b))} TL seni bekliyor.</li>`;
  $("fisToplam").innerHTML = `<li><span>TOPLAM</span><span>${tl(h)}</span></li><li><span>Bütçe</span><span>${tl(b)}</span></li><li><span>Kalan</span><span>${tl(b - h)}</span></li>`;
}

function ciz(hepsi) {
  if (hepsi) { holdingleriCiz(); panelleriCiz(); olcegiCiz(); }
  urunleriCiz(); kasayiCiz(); fisiCiz();
}
function bildir(m) {
  const t = $("bildirim"); t.textContent = m; t.classList.add("acik");
  clearTimeout(bildir.t); bildir.t = setTimeout(() => t.classList.remove("acik"), 1800);
}

$("holdingler").addEventListener("click", (e) => {
  const b = e.target.closest("[data-h]"); if (!b) return;
  const h = HOLDINGLER.find((x) => x.id === b.dataset.h);
  if (acik.has(h.id)) { acik.delete(h.id); h.kaynaklar.forEach((k) => secili.delete(k.id)); }
  else { acik.add(h.id); h.kaynaklar.filter((k) => k.grup === sekme[h.id]).forEach((k) => secili.add(k.id)); }
  ciz(true);
});
$("paneller").addEventListener("click", (e) => {
  const s = e.target.closest("[data-sekme]");
  if (s) { const [id, g] = s.dataset.sekme.split(":"); sekme[id] = g; ciz(true); return; }
  const a = e.target.closest("[data-hepsi]");
  if (a) { const h = HOLDINGLER.find((x) => x.id === a.dataset.hepsi), r = h.kaynaklar.filter((k) => k.grup === sekme[h.id]), on = r.every((k) => secili.has(k.id));
    r.forEach((k) => (on ? secili.delete(k.id) : secili.add(k.id))); ciz(true); return; }
  const k = e.target.closest("[data-k]"); if (!k) return;
  secili.has(k.dataset.k) ? secili.delete(k.dataset.k) : secili.add(k.dataset.k); ciz(true);
});
$("filtreler").addEventListener("click", (e) => { const f = e.target.dataset.f; if (!f) return; filtre = f; filtreleriCiz(); urunleriCiz(); });
$("urunler").addEventListener("click", (e) => {
  const b = e.target.closest("[data-a]"); if (!b) return;
  const u = URUNLER.find((x) => x.id === b.dataset.u); if (!u) return;
  const adet = sepet[u.id] || 0, alinir = Math.max(0, Math.floor((butce() - harcanan()) / u.fiyat));
  if (b.dataset.a === "artir" && alinir) sepet[u.id] = adet + 1;
  else if (b.dataset.a === "azalt" && adet) sepet[u.id] = adet - 1;
  else if (b.dataset.a === "hepsi" && alinir) sepet[u.id] = adet + alinir;
  ciz(false);
});
$("kalemForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const ad = $("kalemAd").value.trim(), fiyat = parseInt($("kalemFiyat").value.replace(/[^\d]/g, ""), 10);
  if (!ad) { $("kalemHata").textContent = "Kaleme bir ad yaz."; return; }
  if (!fiyat || fiyat < 1) { $("kalemHata").textContent = "Birim fiyatı TL olarak, rakamla yaz (ör. 250000)."; return; }
  $("kalemHata").textContent = "";
  URUNLER.unshift({ id: "k" + Date.now(), kat: "Benim kalemim", simge: "✍️", ad, aciklama: "Senin eklediğin kalem", fiyat });
  $("kalemAd").value = ""; $("kalemFiyat").value = ""; filtre = "Benim kalemim"; filtreleriCiz(); urunleriCiz(); bildir("Kalem mağazaya eklendi");
});
$("bosalt").addEventListener("click", () => { for (const k in sepet) delete sepet[k]; ciz(false); });
$("kopyala").addEventListener("click", () => {
  const b = butce(), h = harcanan();
  const m = ["HARCA BAKALIM", $("fisKaynak").textContent, "", ...fisSatirlari().map((l) => l[0] + "  " + l[1]), "", "TOPLAM: " + tl(h), "Bütçe: " + tl(b), "Kalan: " + tl(b - h)].join("\n");
  try { navigator.clipboard.writeText(m).then(() => bildir("Fiş panoya kopyalandı"), () => bildir("Kopyalanamadı; fişi elle seçip kopyala")); }
  catch (_) { bildir("Kopyalanamadı; fişi elle seçip kopyala"); }
});

filtreleriCiz(); ciz(true);
