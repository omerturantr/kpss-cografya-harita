# Dilsiz Harita · KPSS Coğrafya

**Canlı site:** https://kpss-cografya-harita.vercel.app

KPSS coğrafyasına hazırlananlar için okul atlası görünümünde bir **dilsiz harita**. Ekranın tamamı harita: derinlik kuşaklı denizler, komşu ülkeler, gerçek il sınırları, akarsu ve göller. Soruyu okursun, yeri haritada bulup tıklarsın. Yanlış cevapta harita doğru yere yakınlaşır, sonda bir karne çıkar ve yalnızca yanlışlarını tekrar çözebilirsin.

## Modüller

| Grup | Modül | İçerik |
|---|---|---|
| İller ve bölgeler | İller | 81 il, plaka ve bölge |
| | Bölgeler | Vurgulanan il hangi coğrafi bölgede? |
| | İl grupları | GAP, DAP, DOKAP, YHGP, KOP, ZBK, 30 büyükşehir, sınır ve kıyı illeri |
| | Sınır kapıları | 27 kara ve demiryolu kapısı, kara sınırı üzerindeki gerçek konumunda kapı simgesiyle; il ve komşu ülke bilgisiyle |
| Ekonomik coğrafya | Tarım ürünleri | 26 ürünün başlıca üretim illeri |
| | Üretimde 1. il | 50 ürün için Türkiye'de en çok üreten il |
| | Hayvancılık | Koyun, kıl keçisi, tiftik keçisi, sığır, manda, kümes, ipek böceği, arıcılık: 2023 ilk 4 il |
| | Madenler | 24 maden ve yataklarının bulunduğu iller (ilçe ayrıntısıyla) |
| | Enerji kaynakları | Taş kömürü, linyit, petrol, doğal gaz, rüzgâr, jeotermal, nükleer, biyogaz |
| Fiziki coğrafya | Dağlar | 53 dağ; kıvrım, kırık ve volkanik dağlar ayrı simgelerle |
| | Göller ve barajlar | 51 göl ve baraj, kitaptaki oluşum tipleriyle |
| | Akarsular | 26 akarsu, döküldüğü yer, kolları ve barajları |
| | Ovalar | 39 ova: delta, karstik, tektonik ve volkanik |
| | Platolar | 18 plato |
| Kültür | UNESCO mirası | Türkiye'deki Dünya Mirası alanları |

Her modülün iki kullanımı var:
- **Keşfet:** Haritacılık etiketleri açık (sular italik, kara yazıları dik). Bir ile tıklayınca o ildeki ürün, maden, dağ, göl ve UNESCO alanları listelenir. Listeden seçilen öğeye harita kendisi gider.
- **Sına:** Sorular karışık sırayla gelir. Seri ve doğru sayısı tutulur. Yanlış tıklanan yerin adı haritada gösterilir. Doğru bilinen yerler yeşil, cevabı gösterilenler sarı olarak haritada kalır; harita soru soru dolar. Hak sayısı varsayılan olarak sınırsızdır, ayarlardan 1, 2, 3 veya 5 yapılabilir; hak bitince harita doğru yere yakınlaşır. Sonda karne çıkar: isabet oranı, en uzun seri, süre ve tekrar listesi. Modül başına en iyi skor tarayıcıda saklanır.

## Veri kaynakları

- **İl sınırları:** [cihadturhan/tr-geojson](https://github.com/cihadturhan/tr-geojson)
- **Komşu ülkeler, akarsular ve göller:** [Natural Earth](https://www.naturalearthdata.com/) 1:10m (kamu malı). Hatlar Türkiye sınırına göre kırpıldı.
- **Dağ koordinatları:** [GeoNames](https://www.geonames.org/) ve Smithsonian Global Volcanism Program
- **Tarım, hayvancılık, maden, enerji, il grupları, sınır kapıları, göl/ova/dağ tipleri ve platolar:** *Haritalarla Coğrafya 2025* (Bayram Meral, Benim Hocam) ders notlarındaki tematik haritalar. Hayvancılık sıralamaları 2023 yılına aittir. Üretim sıralamaları TÜİK verisine göre yıldan yıla değişebilir.
- **Nokta konumları:** Plato ve ova işaretleri bölgenin yaklaşık merkezini gösterir.

## Teknik

Statik bir site; derleme adımı yok. Haritayı [D3.js v7](https://d3js.org/) çiziyor (Mercator projeksiyonu, yakınlaştırma ve kaydırma, yakınlaştırmaya göre güncellenen ölçek çubuğu). Yazı karakterleri: Barlow Condensed, Barlow ve Spectral (Google Fonts).

```
index.html
assets/  style.css · app.js · favicon.svg
data/    base.js (komşu ülkeler, deniz derinlik kuşakları, kıyı çizgisi)
         geo.js (il, göl, akarsu geometrileri)
         content.js (tarım ürünleri, dağ, ova, göl, akarsu, UNESCO verisi)
         kitap.js (ders notlarından: 1. iller, hayvancılık, madenler, enerji, il grupları, sınır kapıları, platolar)
```

Yerelde çalıştırmak için:

```bash
npx serve .
```

## Lisans

Kod MIT lisanslıdır. Coğrafi verilerin lisansı kendi kaynaklarına aittir.
