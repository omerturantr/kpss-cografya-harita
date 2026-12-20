// Haritalarla Coğrafya 2025 (Bayram Meral) ders notlarındaki tematik haritalardan derlenen veriler.
// İl listeleri haritalarda işaretli yerlerdir; "1." ifadeleri kitaptaki TÜİK tabanlı sıralamalardır.

// Üretimde Türkiye'de 1. olan il (kitaptaki "Türkiye Tarım Ürünleri" haritası)
const FIRSTS = [
  ["Ayçiçeği","Edirne"],["Pirinç (çeltik)","Edirne"],["Kivi","Yalova"],["Şeftali","Çanakkale"],
  ["Kiraz","İzmir"],["Yağlık zeytin","İzmir"],["Üzüm","Manisa"],["Sofralık zeytin","Manisa"],
  ["İncir","Aydın"],["Kestane","Aydın"],["Keten","Uşak"],["Haşhaş","Afyonkarahisar"],
  ["Elma","Isparta"],["Gül","Isparta"],["Anason","Burdur"],["Susam","Antalya"],["Avokado","Antalya"],["Domates","Antalya"],
  ["Buğday","Konya"],["Şeker pancarı","Konya"],["Kanola","Konya"],["Mısır","Konya"],["Vişne","Konya"],["Arpa","Konya"],
  ["Yulaf","Ankara"],["Nohut","Ankara"],["Yeşil mercimek","Yozgat"],["Fasulye","Nevşehir"],["Çavdar","Niğde"],["Patates","Niğde"],
  ["Aspir","Kayseri"],["Soya fasulyesi","Adana"],["Yer fıstığı","Adana"],["Mandalina","Adana"],["Greyfurt","Adana"],["Portakal","Adana"],
  ["Kavun","Adana"],["Karpuz","Adana"],["Çilek","Mersin"],["Limon","Mersin"],["Muz","Mersin"],["Ceviz","Kahramanmaraş"],
  ["Kayısı","Malatya"],["Tütün","Adıyaman"],["Pamuk","Şanlıurfa"],["Antep fıstığı","Şanlıurfa"],["Kırmızı mercimek","Şanlıurfa"],
  ["Kenevir","Samsun"],["Fındık","Ordu"],["Çay","Rize"]
].map(([name, p]) => ({name, provs:[p], note:`Türkiye'de en çok ${p} ilinde üretilir.`}));

// Hayvancılık: ilk 4 il. Koyun, sığır, manda: TÜİK 2025 (MEDAS il düzeyi); diğerleri kitap (2023)
const LIVESTOCK = [
  {name:"Koyun", provs:["Van","Konya","Şanlıurfa","Diyarbakır"], note:"1. Van, 2. Konya, 3. Şanlıurfa, 4. Diyarbakır. Doğal koşulların uygunluğu nedeniyle en çok beslenen hayvandır."},
  {name:"Kıl keçisi", provs:["Mersin","Antalya","Şırnak","Siirt"], note:"1. Mersin, 2. Antalya, 3. Şırnak, 4. Siirt. Dağlık ve engebeli alanlara kolay uyum sağlar."},
  {name:"Tiftik keçisi (Ankara keçisi)", provs:["Ankara","Siirt","Mardin","Eskişehir"], note:"1. Ankara, 2. Siirt, 3. Mardin, 4. Eskişehir. Tüyünden moher yünü elde edilir."},
  {name:"Sığır", provs:["Konya","İzmir","Erzurum","Ankara"], note:"TÜİK 2025: 1. Konya, 2. İzmir, 3. Erzurum, 4. Ankara."},
  {name:"Manda", provs:["Samsun","Diyarbakır","İstanbul","Kayseri"], note:"TÜİK 2025: 1. Samsun, 2. Diyarbakır, 3. İstanbul, 4. Kayseri. Sulak alan ister."},
  {name:"Kümes hayvancılığı", provs:["Manisa","Balıkesir","Bolu","Sakarya"], note:"1. Manisa, 2. Balıkesir, 3. Bolu, 4. Sakarya. Tüketici nüfusun fazla olduğu büyükşehirlerin çevresinde gelişmiştir."},
  {name:"İpek böcekçiliği", provs:["Diyarbakır","Antalya","Batman","Ankara"], note:"1. Diyarbakır, 2. Antalya, 3. Batman, 4. Ankara. Suni ipek üretimi nedeniyle eski önemini kaybetmiştir."},
  {name:"Arıcılık", provs:["Ordu","Adana","Muğla","Mersin"], note:"1. Ordu, 2. Adana, 3. Muğla, 4. Mersin. İklimden en fazla etkilenen hayvancılık faaliyetidir."}
];

// Madenler: haritada işaretli yatakların bulunduğu iller
const MINERALS = [
  {name:"Demir", provs:["Sivas","Malatya","Kahramanmaraş","Adana","Balıkesir","Sakarya","İzmir"], note:"En önemli yatak Sivas Divriği. Malatya Hekimhan ve Hasançelebi, Balıkesir Eymir, Sakarya Çamdağ, İzmir Torbalı. Demir-çelik: Ereğli, Karabük, İskenderun."},
  {name:"Bakır", provs:["Kastamonu","Giresun","Rize","Artvin","Balıkesir","Elazığ","Diyarbakır","Siirt"], note:"Kastamonu Küre, Rize Çayeli, Artvin Murgul, Elazığ Maden, Diyarbakır Ergani. İşletme tesisleri Samsun, Murgul ve Ergani'de."},
  {name:"Krom", provs:["Bursa","Eskişehir","Elazığ","Muğla","Adana"], note:"Elazığ Guleman, Muğla Köyceğiz-Fethiye, Bursa Orhaneli. Ferrokrom tesisleri Elazığ ve Antalya'da."},
  {name:"Boksit (alüminyum)", provs:["Konya","Antalya","Muğla","Adana"], note:"Konya Seydişehir (alüminyum tesisi), Antalya Akseki, Muğla Milas, Adana Saimbeyli."},
  {name:"Bor", provs:["Balıkesir","Bursa","Kütahya","Eskişehir"], note:"Eskişehir Kırka, Kütahya Emet, Balıkesir Bigadiç, Bursa Kestelek. İşleme: Bandırma ve Kırka."},
  {name:"Bentonit", provs:["Edirne","Çankırı","Tokat","Ordu","Giresun","Konya"], note:"Sondaj çamuru ve döküm sanayisinde kullanılır."},
  {name:"Kükürt", provs:["Isparta"], note:"Isparta Keçiborlu."},
  {name:"Fosfat", provs:["Mardin","Adıyaman","Bingöl","Bitlis"], note:"Mardin Mazıdağı (gübre tesisi). Gübre sanayisinin hammaddesidir."},
  {name:"Cıva", provs:["İzmir","Konya"], note:"İzmir Ödemiş, Konya Sarayönü."},
  {name:"Kurşun-çinko", provs:["Çanakkale","Yozgat","Giresun","Kayseri","Niğde","Elazığ"], note:"Çanakkale Yenice, Yozgat Akdağmadeni, Niğde Çamardı, Elazığ Keban; işletme Kayseri ve Keban'da."},
  {name:"Manganez", provs:["Zonguldak","Trabzon","Artvin","Denizli","Adana"], note:"Zonguldak Ereğli, Trabzon Araklı, Artvin Borçka, Adana Ceyhan. Çelik üretiminde kullanılır."},
  {name:"Tuz", provs:["İzmir","Aksaray","Çankırı","Yozgat","Sivas","Erzincan","Erzurum","Kars","Iğdır"], note:"Deniz tuzu: İzmir Çamaltı Tuzlası. Göl tuzu: Tuz Gölü. Diğerleri kaya tuzu yataklarıdır."},
  {name:"Mermer", provs:["Balıkesir","Bursa","Bilecik","Afyonkarahisar","Muğla","Elazığ"], note:"Balıkesir Marmara Adası en bilinen yataktır."},
  {name:"Zımpara taşı", provs:["İzmir","Aydın","Denizli","Muğla"], note:"Türkiye'ye özgü sayılan yataklar Ege'dedir."},
  {name:"Lüle ve Oltu taşı", provs:["Eskişehir","Erzurum"], note:"Lületaşı Eskişehir'de, Oltu taşı Erzurum'da çıkarılır."},
  {name:"Volfram", provs:["Bursa","Ankara","Kırıkkale","Sivas"], note:"Bursa Uludağ en bilinen yataktır."},
  {name:"Feldispat", provs:["Manisa","Kütahya","Muğla"], note:"Kütahya Simav, Muğla Milas. Seramik ve cam sanayisinde kullanılır."},
  {name:"Asfaltit", provs:["Mardin","Şırnak"], note:"Güneydoğu'da, termik santralde yakıt olarak da kullanılır."},
  {name:"Molibden", provs:["Kırklareli","Trabzon","Erzurum","Elazığ"], note:"Kırklareli Dereköy, Trabzon Maçka, Erzurum İspir, Elazığ Keban."},
  {name:"Nikel", provs:["Manisa","Bursa","Eskişehir","Sivas","Bitlis"], note:"Manisa Turgutlu-Çaldağ, Bursa Orhaneli, Eskişehir Mihalıççık, Sivas Divriği, Bitlis Pancarlı."},
  {name:"Trona (doğal soda)", provs:["Ankara"], note:"Ankara Beypazarı."},
  {name:"Altın", provs:["Çanakkale","Balıkesir","Bilecik","Eskişehir","Uşak","İzmir","Niğde","Gümüşhane","Artvin"], note:"Uşak Kışladağ, İzmir Bergama-Ovacık ve Efemçukuru, Bilecik Söğüt, Eskişehir Sivrihisar, Artvin Cerattepe."},
  {name:"Dolomit", provs:["Adana","Kahramanmaraş"], note:"Adana ve Kahramanmaraş."},
  {name:"Toryum ve uranyum", provs:["Eskişehir","Yozgat"], note:"Toryum: Eskişehir Sivrihisar. Uranyum: Yozgat Sorgun."}
];

// Enerji kaynakları
const ENERGY = [
  {name:"Taş kömürü", provs:["Zonguldak","Bartın"], note:"Zonguldak havzası (Eren, Çatalağzı santralleri). İthal kömürle çalışan santraller: İzmir Aliağa, Adana Sugözü."},
  {name:"Linyit", provs:["Kahramanmaraş","Manisa","Kütahya","Muğla","Çanakkale","Bursa","Ankara","Çankırı","Konya","Samsun","Erzurum"], note:"En büyük rezerv Afşin-Elbistan. Manisa Soma, Kütahya Seyitömer-Tunçbilek, Muğla Yatağan, Çanakkale Çan, Ankara Çayırhan, Konya Karapınar."},
  {name:"Petrol (çıkarım)", provs:["Batman","Adıyaman","Diyarbakır","Mardin","Siirt","Şırnak"], note:"Güneydoğu Anadolu. Rafineriler: İzmit (İpraş), İzmir (Aliağa), Kırıkkale, Mersin (Ataş), Batman."},
  {name:"Doğal gaz (çıkarım)", provs:["Kırklareli","Tekirdağ","Zonguldak","Mardin"], note:"Kırklareli Hamitabat, Tekirdağ Hayrabolu, Zonguldak Filyos (Sakarya gaz sahası), Mardin Çamurlu. Depolama: Silivri ve Tuz Gölü."},
  {name:"Rüzgâr santralleri", provs:["İstanbul","Çanakkale","Balıkesir","Kütahya","Afyonkarahisar","İzmir","Aydın","Denizli","Muğla","Samsun","Kırşehir","Adana","Osmaniye","Hatay","Adıyaman"], note:"En yoğun Ege ve Marmara kıyılarında (Çanakkale, Bandırma, Çeşme)."},
  {name:"Jeotermal santraller", provs:["Çanakkale","Manisa","Aydın","Denizli","Afyonkarahisar"], note:"Kırık hatlarının yoğun olduğu Ege'de: Denizli Sarayköy (Kızıldere), Aydın Germencik, Çanakkale Tuzla, Afyon."},
  {name:"Nükleer santral", provs:["Mersin"], note:"Mersin Akkuyu."},
  {name:"Biyogaz ve biyokütle", provs:["İstanbul","Ankara"], note:"İstanbul Odayeri çöp gazı santrali, Ankara Mamak ve Çadırtepe."}
];

// İl grupları: kalkınma projeleri ve sınır durumları
const GROUPS = [
  {name:"GAP (Güneydoğu Anadolu Projesi)", provs:["Adıyaman","Batman","Diyarbakır","Gaziantep","Kilis","Mardin","Siirt","Şanlıurfa","Şırnak"], note:"9 il. Fırat ve Dicle üzerindeki barajlarla sulama ve enerji."},
  {name:"DAP (Doğu Anadolu Projesi)", provs:["Ağrı","Ardahan","Bingöl","Bitlis","Elazığ","Erzincan","Erzurum","Hakkari","Iğdır","Kars","Malatya","Muş","Sivas","Tunceli","Van"], note:"Kitaptaki haritaya göre Doğu Anadolu illeri ve Sivas."},
  {name:"DOKAP (Doğu Karadeniz Projesi)", provs:["Artvin","Rize","Trabzon","Giresun","Ordu","Gümüşhane","Bayburt","Samsun","Amasya","Çorum","Tokat"], note:"Çorum, Amasya, Samsun ve Tokat hem DOKAP hem YHGP içindedir."},
  {name:"YHGP (Yeşilırmak Havza Gelişim Projesi)", provs:["Samsun","Amasya","Çorum","Tokat"], note:"Bu 4 il aynı zamanda DOKAP kapsamındadır."},
  {name:"KOP (Konya Ovası Projesi)", provs:["Konya","Karaman","Aksaray","Niğde","Nevşehir","Kırşehir","Kırıkkale","Yozgat"], note:"En önemli proje Mavi Tünel Projesi'dir."},
  {name:"ZBK (Zonguldak-Bartın-Karabük)", provs:["Zonguldak","Bartın","Karabük"], note:"Temelinde maden ve sanayi faaliyetlerini geliştirmek vardır."},
  {name:"Büyükşehirler (30)", provs:["Adana","Ankara","Antalya","Aydın","Balıkesir","Bursa","Denizli","Diyarbakır","Erzurum","Eskişehir","Gaziantep","Hatay","Mersin","İstanbul","İzmir","Kahramanmaraş","Kayseri","Kocaeli","Konya","Malatya","Manisa","Mardin","Muğla","Ordu","Sakarya","Samsun","Şanlıurfa","Tekirdağ","Trabzon","Van"], note:"Türkiye'de 30 büyükşehir belediyesi vardır."},
  {name:"Birden fazla ülkeye sınırı olan iller", provs:["Edirne","Ardahan","Iğdır","Şırnak","Hakkari"], note:"Edirne: Bulgaristan, Yunanistan. Ardahan: Gürcistan, Ermenistan. Iğdır: Ermenistan, Nahçıvan, İran. Şırnak: Suriye, Irak. Hakkari: Irak, İran."},
  {name:"İki denize kıyısı olan iller", provs:["İstanbul","Kocaeli","Tekirdağ","Çanakkale","Balıkesir","Muğla"], note:"Karadeniz ve Marmara: İstanbul, Kocaeli, Tekirdağ. Ege ve Marmara: Çanakkale, Balıkesir. Ege ve Akdeniz: Muğla."},
  {name:"Tuz Gölü'ne kıyısı olan iller", provs:["Ankara","Konya","Aksaray"], note:"Tektonik, çok tuzlu, gideğensiz göl."},
  {name:"Van Gölü'ne kıyısı olan iller", provs:["Van","Bitlis"], note:"Volkanik set (ve tektonik) gölü, sodalı."},
  {name:"Gürcistan'a sınırı olan iller", provs:["Artvin","Ardahan"], note:"Sarp (Artvin), Türkgözü ve Aktaş (Ardahan) sınır kapıları."},
  {name:"Ermenistan'a sınırı olan iller", provs:["Ardahan","Kars","Iğdır"], note:"Akyaka (Kars) ve Alican (Iğdır) kapıları kapalıdır."},
  {name:"İran'a sınırı olan iller", provs:["Iğdır","Ağrı","Van","Hakkari"], note:"Gürbulak (Ağrı), Kapıköy (Van), Esendere (Hakkari)."},
  {name:"Suriye'ye sınırı olan iller", provs:["Hatay","Kilis","Gaziantep","Şanlıurfa","Mardin","Şırnak"], note:"En uzun kara sınırı Suriye iledir."},
  {name:"Irak'a sınırı olan iller", provs:["Şırnak","Hakkari"], note:"Habur (Şırnak), Üzümlü (Hakkari)."}
];

// Sınır kapıları: [ad, enlem, boylam, bilgi]. Konumlar kara sınırı çizgisi üzerine oturtuldu.
const GATES = [
  ["Kapıkule",41.715,26.368,"Edirne ↔ Bulgaristan · Türkiye'nin en işlek sınır kapısı; karayolu ve demiryolu"],
  ["Hamzabeyli",41.933,26.575,"Edirne ↔ Bulgaristan"],
  ["Dereköy",41.99,27.416,"Kırklareli ↔ Bulgaristan"],
  ["Pazarkule",41.657,26.508,"Edirne ↔ Yunanistan"],
  ["İpsala",40.946,26.325,"Edirne ↔ Yunanistan"],
  ["Uzunköprü (demiryolu)",41.356,26.637,"Edirne ↔ Yunanistan · Demiryolu sınır kapısı"],
  ["Sarp",41.522,41.546,"Artvin ↔ Gürcistan"],
  ["Türkgözü",41.584,42.763,"Ardahan ↔ Gürcistan"],
  ["Aktaş",41.226,43.209,"Ardahan ↔ Gürcistan"],
  ["Akyaka (Doğukapı)",40.789,43.724,"Kars ↔ Ermenistan · Kapalı"],
  ["Alican",40.042,44.201,"Iğdır ↔ Ermenistan · Kapalı"],
  ["Dilucu",39.674,44.762,"Iğdır ↔ Nahçıvan (Azerbaycan) · Nahçıvan'a açılan tek kapı"],
  ["Gürbulak",39.396,44.381,"Ağrı ↔ İran"],
  ["Kapıköy",38.42,44.317,"Van ↔ İran · Karayolu ve demiryolu"],
  ["Esendere",37.74,44.549,"Hakkari ↔ İran"],
  ["Derecik",37.138,44.572,"Hakkari ↔ Irak"],
  ["Üzümlü",37.233,43.657,"Hakkari ↔ Irak"],
  ["Habur",37.134,42.354,"Şırnak ↔ Irak"],
  ["Nusaybin",37.064,41.219,"Mardin ↔ Suriye"],
  ["Ceylanpınar",36.837,40.051,"Şanlıurfa ↔ Suriye"],
  ["Akçakale",36.704,38.95,"Şanlıurfa ↔ Suriye"],
  ["Mürşitpınar",36.891,38.415,"Şanlıurfa ↔ Suriye"],
  ["Karkamış",36.824,38.006,"Gaziantep ↔ Suriye"],
  ["Çobanbey",36.658,37.229,"Kilis ↔ Suriye · Karayolu ve demiryolu"],
  ["Öncüpınar",36.635,37.071,"Kilis ↔ Suriye"],
  ["Cilvegözü",36.231,36.656,"Hatay ↔ Suriye"],
  ["Yayladağı",35.875,36.056,"Hatay ↔ Suriye"]
];

// Platolar (merkez noktaları)
const PLATEAUS = [
  ["Çatalca Platosu",41.20,28.35,"Marmara · Aşınım platosu"],["Kocaeli Platosu",40.95,29.90,"Marmara · Aşınım platosu"],
  ["Yazılıkaya Platosu",39.25,30.65,"Eskişehir-Afyon · Volkanik tüflerle örtülü"],["Haymana Platosu",39.40,32.50,"Ankara · Tabaka düzlüğü"],
  ["Bozok Platosu",39.80,34.90,"Yozgat · Aşınım platosu"],["Cihanbeyli Platosu",38.65,32.90,"Konya · Tabaka düzlüğü"],
  ["Obruk Platosu",38.15,33.30,"Konya · Karstik obruklar"],["Kapadokya (Ürgüp) Platosu",38.60,34.85,"Nevşehir · Volkanik tüf; peribacaları"],
  ["Teke Platosu",37.00,30.00,"Antalya-Burdur · Karstik"],["Taşeli Platosu",36.65,33.00,"Mersin-Karaman · Karstik"],
  ["Perşembe Yaylası",40.75,37.40,"Ordu · Yüksek yayla"],["Uzunyayla",38.90,36.60,"Sivas-Kayseri · Yüksek yayla, hayvancılık"],
  ["Ardahan Platosu",41.10,42.70,"Volkanik plato · Gür çayırlar"],["Erzurum-Kars Platosu",40.30,42.40,"Volkanik plato · Büyükbaş hayvancılık"],
  ["Adıyaman Platosu",37.70,38.35,"Güneydoğu · Tabaka düzlüğü"],["Gaziantep Platosu",37.10,37.40,"Güneydoğu · Tabaka düzlüğü"],
  ["Şanlıurfa Platosu",37.25,39.00,"Güneydoğu · Tabaka düzlüğü"],["Diyarbakır Platosu",37.70,40.20,"Güneydoğu · Volkanik (Karacadağ lavları)"]
];
