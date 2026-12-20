# KPSS Coğrafya Harita Atölyesi

**Canlı site:** https://kpss-cografya-harita.vercel.app

KPSS coğrafyasına hazırlananlar için interaktif bir Türkiye haritası. Soruyu okursun, yeri haritada bulup tıklarsın. Yanlışların listelenir, istersen yalnızca onları tekrar çözersin.

## Modüller

| Modül | İçerik |
|---|---|
| İller | 81 il, plaka ve bölge bilgisiyle |
| Bölgeler | Vurgulanan il hangi coğrafi bölgede? |
| Tarım ve hayvancılık | 26 ürün ve faaliyet (fındık, çay, incir, zeytin, pamuk, haşhaş, ayçiçeği…). Başlıca üretim illerinin hepsini bulman gerekir. |
| Maden ve enerji | Taş kömürü, linyit, bor, krom, bakır, demir, petrol, boksit, jeotermal ve nükleer |
| Dağlar | Volkanik, kıvrım ve kırık dağlar, yükseklikleriyle |
| Göller ve barajlar | Gerçek göl sınırları ve oluşum tipleri (tektonik, volkanik set, kıyı seti…) |
| Akarsular | 26 akarsuyun gerçek hattı, döküldüğü yer ve kolları |
| Ovalar | Delta, graben ve tektonik ovalar |
| UNESCO mirası | Türkiye'deki Dünya Mirası alanları |

Her modülün iki kullanımı var:
- **Çalış:** Etiketler açık. Bir öğeye tıklayınca bilgi kartı açılır.
- **Test:** Sorular karışık sırayla gelir. Puan tutulur, 3 yanlıştan sonra cevap gösterilir, sonda yalnızca yanlışlarla tekrar yapılabilir.

## Veri kaynakları

- **İl sınırları:** [cihadturhan/tr-geojson](https://github.com/cihadturhan/tr-geojson)
- **Akarsular ve göller:** [Natural Earth](https://www.naturalearthdata.com/) 1:10m (kamu malı). Hatlar Türkiye sınırına göre kırpıldı.
- **Dağ koordinatları:** [GeoNames](https://www.geonames.org/) ve Smithsonian Global Volcanism Program
- **Tarım illeri:** KPSS kaynaklarında sık geçen başlıca üretim alanları. Üretim sıralamaları yıldan yıla değişebilir; güncel rakamlar için TÜİK'e bakılmalı.

## Teknik

Statik bir site; derleme adımı yok. Haritayı [D3.js v7](https://d3js.org/) çiziyor (Mercator projeksiyonu, yakınlaştırma ve kaydırma).

```
index.html
assets/  style.css · app.js · favicon.svg
data/    geo.js (il, göl, akarsu geometrileri) · content.js (ürün, maden, dağ, ova, UNESCO verisi)
```

Yerelde çalıştırmak için:

```bash
npx serve .
```

## Lisans

Kod MIT lisanslıdır. Coğrafi verilerin lisansı kendi kaynaklarına aittir.
