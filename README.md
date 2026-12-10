# Harca Bakalım

Holdinglerin son beş yıllık net kârını (kâr açıklamayanlarda ciroyu) kaynak olarak seçip sanal mağazada harcatan tek sayfalık site. Derleme adımı ve bağımlılık yoktur.

## VS Code'da açmak
1. Bu klasörü VS Code'da aç (Dosya → Klasör Aç).
2. "Live Server" eklentisini kur, `index.html` üzerinde sağ tıklayıp "Open with Live Server" de.
   Eklentisiz denemek için `index.html` dosyasını tarayıcıda açman da yeter.

## Dosyalar
- `index.html` — sayfa iskeleti ve metinler
- `css/style.css` — tasarım (renkler en üstte `:root` içinde)
- `js/data.js` — bütün veri: holdingler, yıllar, tutarlar, ürünler
- `js/app.js` — seçim, sepet ve fiş mantığı

## Veri güncellemek
`js/data.js` içinde her holding bir kayıttır. `kar(id, yıl, not, milyonTL)` satırındaki tutar Kasım 2026 fiyatlarıyla milyon TL'dir.
`durum`: `"kar"` net kâr açıklıyor, `"gizli"` açıklamıyor, `"belirsiz"` doğrulanamadı.

## Yayına almak
Klasörün tamamı statik dosyadır; Netlify, Vercel, Cloudflare Pages ya da GitHub Pages'e olduğu gibi yüklenebilir.
