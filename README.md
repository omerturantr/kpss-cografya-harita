# Dilsiz Harita · KPSS Coğrafya

**Canlı site:** https://kpss-cografya-harita.vercel.app

KPSS coğrafyasına hazırlananlar için okul atlası görünümünde bir **dilsiz harita**. Ekranın tamamı harita: derinlik kuşaklı denizler, komşu ülkeler, gerçek il sınırları, akarsu ve göller. Soruyu okursun, yeri haritada bulup tıklarsın. Yanlış cevapta harita doğru yere yakınlaşır, sonda bir karne çıkar ve yalnızca yanlışlarını tekrar çözebilirsin.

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
- **Keşfet:** Haritacılık etiketleri açık (sular italik, kara yazıları dik). Bir ile tıklayınca o ildeki ürün, maden, dağ, göl ve UNESCO alanları listelenir. Listeden seçilen öğeye harita kendisi gider.
- **Sına:** Sorular karışık sırayla gelir. Seri ve doğru sayısı tutulur. Yanlış tıklanan yerin adı haritada gösterilir. 3 yanlıştan sonra harita doğru yere yakınlaşır. Sonda karne çıkar: isabet oranı, en uzun seri, süre ve tekrar listesi. Modül başına en iyi skor tarayıcıda saklanır.

## Veri kaynakları

- **İl sınırları:** [cihadturhan/tr-geojson](https://github.com/cihadturhan/tr-geojson)
- **Komşu ülkeler, akarsular ve göller:** [Natural Earth](https://www.naturalearthdata.com/) 1:10m (kamu malı). Hatlar Türkiye sınırına göre kırpıldı.
- **Dağ koordinatları:** [GeoNames](https://www.geonames.org/) ve Smithsonian Global Volcanism Program
- **Tarım illeri:** KPSS kaynaklarında sık geçen başlıca üretim alanları. Üretim sıralamaları yıldan yıla değişebilir; güncel rakamlar için TÜİK'e bakılmalı.

## Teknik

Statik bir site; derleme adımı yok. Haritayı [D3.js v7](https://d3js.org/) çiziyor (Mercator projeksiyonu, yakınlaştırma ve kaydırma, yakınlaştırmaya göre güncellenen ölçek çubuğu). Yazı karakterleri: Barlow Condensed, Barlow ve Spectral (Google Fonts).

```
index.html
assets/  style.css · app.js · favicon.svg
data/    base.js (komşu ülkeler, deniz derinlik kuşakları, kıyı çizgisi)
         geo.js (il, göl, akarsu geometrileri)
         content.js (ürün, maden, dağ, ova, UNESCO verisi)
```

Yerelde çalıştırmak için:

```bash
npx serve .
```

## Lisans

Kod MIT lisanslıdır. Coğrafi verilerin lisansı kendi kaynaklarına aittir.
