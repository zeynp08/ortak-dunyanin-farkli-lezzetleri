import { Tarif } from '../types';

export const YEREL_TARIFLER: Tarif[] = [
  // İTALYA (3)
  {
    id: 'it-1',
    ulke: 'İtalya',
    ad: 'Spaghetti Carbonara',
    aciklama: 'Kremasız, yumurta sarısı, Pecorino Romano ve guanciale ile hazırlanan klasik Roma lezzeti.',
    sure: '25 dk',
    kalori: '580 kcal',
    puan: '4.9',
    gorsel: 'https://www.themealdb.com/images/media/meals/llcbn01574260722.jpg',
    malzemeler: ['200 g Spaghetti', '100 g Guanciale veya füme kaburga', '3 adet yumurta sarısı', '60 g rendelenmiş Pecorino Romano', 'Taze çekilmiş karabiber'],
    adimlar: [
      'Spaghettiyi tuzlu kaynar suda diri kalacak şekilde haşla.',
      'Küçük doğranmış guancialeyi tavada kendi yağı çıkana kadar kısık ateşte kavur.',
      'Yumurta sarıları, rendelenmiş peynir ve bol karabiberi bir kasede çırp.',
      'Haşlanan makarnayı ocaktan alınan tavaya aktar, bir miktar haşlama suyu ekle ve hızlıca karıştırarak yumurta karışımını ekle.'
    ],
    kaynak: 'yerel',
  },
  {
    id: 'it-2',
    ulke: 'İtalya',
    ad: 'Margherita Pizza',
    aciklama: 'İnce hamur, tatlı domates sosu, taze mozzarella ve fesleğen yapraklarıyla sade ve dengeli.',
    sure: '40 dk',
    kalori: '640 kcal',
    puan: '4.8',
    gorsel: 'https://www.themealdb.com/images/media/meals/x0lk931587671540.jpg',
    malzemeler: ['300 g pizza hamuru', '150 ml ezilmiş domates sosu', '150 g taze mozzarella', 'Taze fesleğen yaprakları', '1 yemek kaşığı zeytinyağı'],
    adimlar: [
      'Fırını en yüksek ısıya getir ve hamuru ince daire şeklinde aç.',
      'Hamurun üzerine domates sosunu ince bir tabaka halinde sür.',
      'Dilimlenmiş mozzarella peynirlerini yerleştir ve yüksek ısıda kızarana kadar pişir.',
      'Fırından çıkınca taze fesleğen ve zeytinyağı ile servis et.'
    ],
    kaynak: 'yerel',
  },
  {
    id: 'it-3',
    ulke: 'İtalya',
    ad: 'Tiramisu',
    aciklama: 'Espresso ile ıslatılmış kedidili bisküviler, mascarpone kreması ve kakao tozuyla İtalyan tatlısı.',
    sure: '30 dk',
    kalori: '450 kcal',
    puan: '4.9',
    gorsel: 'https://www.themealdb.com/images/media/meals/ap86351535648495.jpg',
    malzemeler: ['250 g mascarpone peyniri', '3 adet yumurta', '75 g toz şeker', '200 g kedidili bisküvi', '1 su bardağı soğutulmuş espresso', 'Kakao tozu'],
    adimlar: [
      'Yumurta sarılarını şekerle krema kıvamına gelene kadar çırp, ardından mascarpone ile birleştir.',
      'Kedidili bisküvileri hızla soğuk espressoya batırıp kaba diz.',
      'Üzerine krema tabakası yay; katmanları tamamlayıp buzdolabında en az 3 saat dinlendir.',
      'Servis öncesi bol kakao tozu serp.'
    ],
    kaynak: 'yerel',
  },

  // MEKSİKA (3)
  {
    id: 'mx-1',
    ulke: 'Meksika',
    ad: 'Tacos al Pastor',
    aciklama: 'Baharatlı marine et, ananas dilimleri, kişniş ve taze lime suyu ile servis edilen sokak klasiği.',
    sure: '35 dk',
    kalori: '510 kcal',
    puan: '4.8',
    gorsel: 'https://www.themealdb.com/images/media/meals/qwrtrtrv1482661636.jpg',
    malzemeler: ['350 g ince dilimlenmiş et veya tavuk', '6 adet küçük mısır tortillası', '1 su bardağı küp ananas', 'Taze kişniş', '1 adet lime', 'Kırmızı biber ve kimyon'],
    adimlar: [
      'Eti baharat, sarımsak ve narenciye suyu karışımıyla marine et.',
      'Marine edilmiş eti sıcak tavada hızlıca mühürleyip pişir.',
      'Tortillaları ısıt; et, ananas, ince kıyılmış soğan ve kişniş ile doldur.',
      'Üzerine taze lime suyu sıkarak sıcak servis et.'
    ],
    kaynak: 'yerel',
  },
  {
    id: 'mx-2',
    ulke: 'Meksika',
    ad: 'Guacamole & Nachos',
    aciklama: 'Olgun avokado, lime, domates, kırmızı soğan ve jalapeño ile hazırlanan taze dip ve çıtır mısır cipsi.',
    sure: '15 dk',
    kalori: '420 kcal',
    puan: '4.7',
    gorsel: 'https://www.themealdb.com/images/media/meals/1529446352.jpg',
    malzemeler: ['2 adet olgun avokado', 'Yarım lime suyu', '1 adet küçük domates', 'Çeyrek kırmızı soğan', 'Taze kişniş ve tuz', 'Nachos cips'],
    adimlar: [
      'Avokadoları çatalla hafif pütürlü kalacak şekilde ez.',
      'İnce doğranmış domates, kırmızı soğan, kişniş, lime suyu ve tuzu ekleyip karıştır.',
      'Nachos cipslerle birlikte hemen servis et.'
    ],
    kaynak: 'yerel',
  },
  {
    id: 'mx-3',
    ulke: 'Meksika',
    ad: 'Chicken Quesadilla',
    aciklama: 'Izgara tavuk, eriyen cheddar/mozzarella peyniri ve baharatlarla kızarmış tortilla.',
    sure: '20 dk',
    kalori: '540 kcal',
    puan: '4.7',
    gorsel: 'https://www.themealdb.com/images/media/meals/qt718e1613942364.jpg',
    malzemeler: ['2 adet büyük tortilla', '200 g didiklenmiş pişmiş tavuk', '150 g rendelenmiş peynir', 'Kapya biber ve mısır', '1 tatlı kaşığı tereyağı'],
    adimlar: [
      'Tortillanın yarısına peynir, tavuk, biber ve mısır koyup diğer yarısını üzerine kapat.',
      'Tereyağı sürülmüş tavada her iki yüzü altın rengi olana ve peynir eriyene kadar pişir.',
      'Dilimleyerek salsa veya yoğurt sos ile servis et.'
    ],
    kaynak: 'yerel',
  },

  // JAPONYA (3)
  {
    id: 'jp-1',
    ulke: 'Japonya',
    ad: 'Shoyu Ramen',
    aciklama: 'Soya bazlı aromatik et suyu, erişte, yumuşak pişmiş yumurta ve taze yeşil soğan ile sıcak kase.',
    sure: '45 dk',
    kalori: '560 kcal',
    puan: '4.9',
    gorsel: 'https://www.themealdb.com/images/media/meals/g046bb1663960946.jpg',
    malzemeler: ['200 g ramen eriştesi', '750 ml tavuk veya sebze suyu', '3 yemek kaşığı soya sosu', '1 tatlı kaşığı mirin', '1 adet haşlanmış yumurta', 'Taze soğan ve nori'],
    adimlar: [
      'Et suyunu sarımsak ve zencefil ile kaynatıp soya sosu ve mirin ile tatlandır.',
      'Ramen eriyiklerini ayrı bir tencerede paket süresine göre haşlayıp süz.',
      'Kaseye erişte ve sıcak et suyunu al; yumurta, taze soğan ve nori ile süsle.'
    ],
    kaynak: 'yerel',
  },
  {
    id: 'jp-2',
    ulke: 'Japonya',
    ad: 'Salmon Teriyaki Bowl',
    aciklama: 'Tatlı-tuzlu teriyaki sosla parlatılmış somon fileto, buharda pişmiş pirinç ve susam.',
    sure: '25 dk',
    kalori: '590 kcal',
    puan: '4.8',
    gorsel: 'https://www.themealdb.com/images/media/meals/1548772327.jpg',
    malzemeler: ['2 dilim somon fileto', '1 su bardağı sushi/yasemin pirinci', '3 yemek kaşığı soya sosu', '1 yemek kaşığı bal veya esmer şeker', 'Susam ve taze soğan'],
    adimlar: [
      'Pirinci yıkayıp suyunu çekene kadar pişir ve dinlendir.',
      'Tavada somonları her iki yüzü kızarana kadar pişir.',
      'Soya sosu, bal ve biraz suyu tavada hafif koyulaştırıp somonla kapla; pirinç üzerinde susamla servis et.'
    ],
    kaynak: 'yerel',
  },
  {
    id: 'jp-3',
    ulke: 'Japonya',
    ad: 'Chicken Katsu Curry',
    aciklama: 'Panko kaplı çıtır tavuk pirzola, yoğun aromalı Japon köri sosu ve beyaz pirinç.',
    sure: '35 dk',
    kalori: '670 kcal',
    puan: '4.9',
    gorsel: 'https://www.themealdb.com/images/media/meals/vwrpps1503068729.jpg',
    malzemeler: ['2 adet tavuk göğsü veya pirzola', '1 su bardağı panko galeta unu', '1 adet yumurta ve un', 'Japon köri bloğu veya köri sosu', 'Havuç ve patates', 'Haşlanmış pirinç'],
    adimlar: [
      'Havuç ve patatesi küp doğrayıp yumuşayana kadar pişir ve köri sosuyla koyu kıvam elde et.',
      'Tavukları önce una, sonra çırpılmış yumurtaya ve son olarak pankoya bula.',
      'Altın sarısı çıtır olana kadar kızart; pirinç ve köri sosu eşliğinde servis et.'
    ],
    kaynak: 'yerel',
  },

  // TÜRKİYE (3)
  {
    id: 'tr-1',
    ulke: 'Türkiye',
    ad: 'Mantı',
    aciklama: 'İnce hamur bohçaları, sarımsaklı yoğurt, tereyağlı nane ve pul biber sosuyla klasik Türk mutfağı.',
    sure: '60 dk',
    kalori: '610 kcal',
    puan: '5.0',
    gorsel: 'https://www.themealdb.com/images/media/meals/uuyrrx1487327597.jpg',
    malzemeler: ['2.5 su bardağı un', '1 adet yumurta ve su', '200 g kıyma, soğan, karabiber, tuz', '1.5 su bardağı yoğurt ve 2 diş sarımsak', '2 yemek kaşığı tereyağı, nane ve pul biber'],
    adimlar: [
      'Un, yumurta, tuz ve suyla sertçe bir hamur yoğurup dinlendir.',
      'Hamuru açıp kareler kes, kıymalı harçtan koyup bohça şeklinde kapat.',
      'Kaynar tuzlu suda yumuşayana kadar haşla; sarımsaklı yoğurt ve kızdırılmış tereyağlı sosla servis et.'
    ],
    kaynak: 'yerel',
  },
  {
    id: 'tr-2',
    ulke: 'Türkiye',
    ad: 'İskender Kebap',
    aciklama: 'Tırnak pide dilimleri, tereyağı, domates sosu, yoğurt ve baharatlı et dilimleriyle efsane tabak.',
    sure: '40 dk',
    kalori: '720 kcal',
    puan: '4.9',
    gorsel: 'https://www.themealdb.com/images/media/meals/vkx8p01699714378.jpg',
    malzemeler: ['300 g ince dilimlenmiş dana veya kuzu eti', '2 adet tırnak pide', '2 yemek kaşığı tereyağı', '1 su bardağı rendelenmiş domates sosu', 'Süzme yoğurt ve közlenmiş biber'],
    adimlar: [
      'Küçük küpler halinde kesilen pideleri tavada hafif ısıtıp servis tabağına diz.',
      'Eti yüksek ateşte baharatlarla hızlıca sotele.',
      'Pidelerin üzerine etleri koy, sıcak domates sosu ve eritilmiş tereyağı gezdir; yoğurt ile servis et.'
    ],
    kaynak: 'yerel',
  },
  {
    id: 'tr-3',
    ulke: 'Türkiye',
    ad: 'Mercimek Çorbası',
    aciklama: 'Kırmızı mercimek, havuç, soğan ve limon dilimleriyle her sofranın vazgeçilmezi.',
    sure: '30 dk',
    kalori: '240 kcal',
    puan: '4.8',
    gorsel: 'https://www.themealdb.com/images/media/meals/7n8su91587671147.jpg',
    malzemeler: ['1 su bardağı kırmızı mercimek', '1 adet soğan ve 1 adet havuç', '1 yemek kaşığı un veya tereyağı', '5 su bardağı su veya et/sebze suyu', 'Tuz, karabiber ve limon'],
    adimlar: [
      'Doğranmış soğan ve havucu yağda hafif kavur, yıkanmış mercimek ve suyu ekleyip yumuşayana kadar pişir.',
      'Çorbayı blenderdan geçirip pürüzsüz kıvam almasını sağla.',
      'Tuz ve baharatlarını ayarlayıp limon eşliğinde sıcak servis et.'
    ],
    kaynak: 'yerel',
  },
];