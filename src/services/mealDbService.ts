export type Ulke = 'Tümü' | 'İtalya' | 'Meksika' | 'Japonya' | 'Türkiye';

export type KaynakUlke = Exclude<Ulke, 'Tümü'>;

export interface Tarif {
  id: string;
  ulke: KaynakUlke;
  ad: string;
  aciklama: string;
  sure: string;
  kalori: string;
  puan: string;
  gorsel: string;
  malzemeler: string[];
  adimlar: string[];
  kaynak?: 'yerel' | 'api' | 'firestore';
}

export interface YeniTarifFormu {
  ad: string;
  ulke: KaynakUlke;
  aciklama: string;
  sure: string;
  kalori: string;
  gorsel: string;
  malzemelerMetni: string;
  adimlarMetni: string;
}

export interface KullaniciProfili {
  uid?: string;
  adSoyad: string;
  eposta: string;
}

export type AnaTabParamList = {
  Kesfet: undefined;
  TarifEkle: undefined;
  Favoriler: undefined;
  Profil: undefined;
};

export type KokStackParamList = {
  AnaTabs: undefined;
  TarifDetay: { tarif: Tarif };
};

interface MealDbMeal {
  idMeal: string;
  strMeal: string;
  strCategory?: string;
  strArea?: string;
  strInstructions?: string;
  strMealThumb?: string;
  [key: string]: unknown;
}

interface SeciliApiTarif {
  id: string;
  ulke: KaynakUlke;
  ad: string;
  apiArama: string;
  aciklama: string;
  sure: string;
  kalori: string;
  puan: string;
  yedekGorsel: string;
  sabitGorselMi?: boolean;
  malzemeler: string[];
  adimlar: string[];
}

const SECILI_TARIFLER: SeciliApiTarif[] = [
  // TÜRKİYE (3)
  {
    id: 'api-tr-1',
    ulke: 'Türkiye',
    ad: 'Adana Kebap',
    apiArama: 'Kebab',
    aciklama: 'Baharatlı kıyma ve közlenmiş lezzetlerle hazırlanan klasik Türk kebabı.',
    sure: '35 dk',
    kalori: '520 kcal',
    puan: '4.9',
    yedekGorsel: 'https://www.themealdb.com/images/media/meals/x2ybc81598776023.jpg',
    malzemeler: [
      '500 g orta yağlı kuzu/dana kıyma',
      '1 adet kapya biber',
      '1 yemek kaşığı pul biber',
      '1 çay kaşığı kimyon',
      '1,5 çay kaşığı tuz',
      'Servis için lavaş, közlenmiş domates ve soğan salatası',
    ],
    adimlar: [
      'Kapya biberi çok ince doğrayıp kıymaya ekleyin.',
      'Pul biber, kimyon ve tuzu ekleyip macun kıvamına gelene kadar iyice yoğurun.',
      'Harçtan parçalar alıp geniş şişlere veya yağlı kağıda sararak şekil verin.',
      'Izgara ya da döküm tavada çevirerek pişirin, lavaşla sıcak servis edin.',
    ],
  },
  {
    id: 'api-tr-2',
    ulke: 'Türkiye',
    ad: 'Lahmacun',
    apiArama: 'Lahmacun',
    aciklama: 'İnce açılmış hamur üzerinde kıymalı ve sebzeli harçla hazırlanan lezzet.',
    sure: '35 dk',
    kalori: '360 kcal',
    puan: '4.9',
    yedekGorsel: 'https://www.themealdb.com/images/media/meals/yywuvs1503071410.jpg',
    malzemeler: [
      '300 g kıyma',
      '2 adet domates',
      '2 adet sivri/kapya biber',
      '1 adet soğan',
      'Yarım demet maydanoz',
      '1 yemek kaşığı domates/biber salçası',
      '2 yemek kaşığı zeytinyağı, tuz, pul biber',
      'İnce açılmış hamur',
    ],
    adimlar: [
      'Domates, biber, soğan ve maydanozu incecik çekip kıyma, salça, yağ ve baharatlarla karıştırın.',
      'Hamuru ince daireler halinde açın ve harcı kenarlarına kadar yayın.',
      'Önceden ısıtılmış 180–200°C fırında kenarları kızarana kadar pişirin.',
      'Limon ve yeşillikle rulo yaparak servis edin.',
    ],
  },
  {
    id: 'api-tr-3',
    ulke: 'Türkiye',
    ad: 'Baklava',
    apiArama: 'Baklava',
    aciklama: 'İnce yufka katmanları, fıstık ve şerbetle hazırlanan geleneksel tatlı.',
    sure: '50 dk',
    kalori: '440 kcal',
    puan: '5.0',
    yedekGorsel: 'https://www.themealdb.com/images/media/meals/taiwll1511481475.jpg',
    malzemeler: [

      'Şerbet için',
     'Toz şeker: 4 su bardağı' ,
      'Su: 5 su bardağı',
      'Limon suyu: Birkaç damla veya çeyrek limonun suyu',
      
       'Hamuru İçin',
      'Baklavalık yufka',
      '250 g çekilmiş Antep fıstığı',
      '200 g eritilmiş tereyağı',
      '2 su bardağı toz şeker',
      '1,5 su bardağı su',
      'Birkaç damla limon suyu',


    ],
    adimlar: [
      'Su ve şekeri kaynatıp limon suyunu ekleyin, şerbeti soğumaya bırakın.',
      'Yağlanmış tepsiye yufkaların yarısını aralarını yağlayarak dizin ve fıstığı serpin.',
      'Kalan yufkaları da yağlayarak kapatın, baklava dilimi kesin ve kalan tereyağını gezdirin.',
      'Altın rengi alana kadar fırınlayın; fırından çıkan sıcak baklavaya soğuk şerbeti dökün.',
    ],
  },

  // İTALYA (3)
  {
    id: 'api-it-1',
    ulke: 'İtalya',
    ad: 'Lazanya',
    apiArama: 'Lasagne',
    aciklama: 'Katmanlar halinde sos ve peynirle fırınlanan klasik İtalyan lazanyası.',
    sure: '45 dk',
    kalori: '540 kcal',
    puan: '4.9',
    yedekGorsel: 'https://www.themealdb.com/images/media/meals/wtsvxx1511296823.jpg',
    malzemeler: [
      'Lazanya yaprakları',
      '400 g kıyma',
      '400 g domates sosu',
      '1 adet soğan, 2 diş sarımsak',
      '2 yemek kaşığı zeytinyağı',
      'Beşamel sos (süt, un, tereyağı)',
      '150 g rendelenmiş mozzarella ve parmesan',
    ],
    adimlar: [
      'Soğan ve sarımsağı zeytinyağında kavurup kıymayı ekleyin; domates sosunu katıp kıvam aldırın.',
      'Fırın kabına ince bir kat sos, lazanya yaprakları, kıymalı sos ve beşamel olacak şekilde katmanlar oluşturun.',
      'En üste peynirleri serpin ve 180–190°C fırında üzeri kızarana kadar pişirin.',
      'Dilimlemeden önce 10 dakika dinlendirip servis edin.',
    ],
  },
  {
    id: 'api-it-2',
    ulke: 'İtalya',
    ad: 'Pizza Express Margherita',
    apiArama: 'Pizza Express Margherita',
    aciklama: 'Domates sosu, mozzarella ve fesleğenle hazırlanan klasik Margherita pizza.',
    sure: '30 dk',
    kalori: '490 kcal',
    puan: '4.9',
    yedekGorsel: 'https://www.themealdb.com/images/media/meals/x0lk931587671540.jpg',
    malzemeler: [
      '225 g un',
      '150 ml su',
      '15 g yaş maya',
      '1 çay kaşığı şeker, 1,5 çay kaşığı tuz',
      '80 g domates püresi (passata)',
      '70 g mozzarella peyniri',
      'Bir miktar zeytinyağı, taze fesleğen yaprağı, bir tutam karabiber',
    ],
    adimlar: [
      'Ilık su, maya ve şekeri karıştırıp un, tuz ve zeytinyağıyla yumuşak bir hamur yoğurun.',
      'Hamuru açıp üzerine domates püresini yayın ve karabiber serpin.',
      'Mozzarella dilimlerini yerleştirip sıcak fırında kenarları kızarana kadar pişirin.',
      'Fırından çıkınca taze fesleğen yaprakları ve ince zeytinyağı gezdirerek servis edin.',
    ],
  },
  {
    id: 'api-it-3',
    ulke: 'İtalya',
    ad: 'Arabiata Penne',
    apiArama: 'Penne Arrabbiata',
    aciklama: 'Sarımsaklı ve acılı domates sosuyla hazırlanan klasik İtalyan makarnası.',
    sure: '20 dk',
    kalori: '430 kcal',
    puan: '4.8',
    yedekGorsel: 'https://www.themealdb.com/images/media/meals/ustsqw1468250014.jpg',
    malzemeler: [
      '250 g penne makarna',
      '400 g doğranmış domates / domates sosu',
      '3 diş sarımsak',
      '1–2 adet acı biber veya pul biber',
      '3 yemek kaşığı zeytinyağı',
      'Tuz, taze maydanoz veya fesleğen',
    ],
    adimlar: [
      'Penne makarnayı tuzlu suda diri kalacak şekilde (al dente) haşlayıp süzün.',
      'Zeytinyağında dilimlenmiş sarımsak ve acı biberi aroması çıkana kadar kavurun.',
      'Domates sosunu ve tuzu ekleyip 8–10 dakika kaynatın.',
      'Haşlanmış makarnayı sosa ekleyip karıştırın, yeşillikle servis edin.',
    ],
  },

  // MEKSİKA (3)
  {
    id: 'api-mx-1',
    ulke: 'Meksika',
    ad: 'Cajun Baharatlı Balık Takoları',
    apiArama: 'Cajun Spiced Fish Tacos',
    aciklama: 'Cajun baharatlı balık dilimleri ve taze garnitürlerle hazırlanan taco.',
    sure: '25 dk',
    kalori: '420 kcal',
    puan: '4.8',
    yedekGorsel: 'https://www.themealdb.com/images/media/meals/qtuwxu1468233098.jpg',
    malzemeler: [
      '350 g beyaz etli balık fileto',
      '1,5 yemek kaşığı Cajun baharat karışımı',
      '6 adet küçük tortilla',
      'İnce kıyılmış lahana veya marul',
      '1 adet lime (veya limon), yoğurtlu/avokadolu sos',
    ],
    adimlar: [
      'Balık filetolarını yağ ve Cajun baharatıyla harmanlayın.',
      'Tavada her iki yüzü altın rengi alana kadar pişirip iri parçalar halinde bölün.',
      'Tortillaları kuru tavada kısa süre ısıtın.',
      'Balık, yeşillik, sos ve lime suyu ekleyerek servis edin.',
    ],
  },
  {
    id: 'api-mx-2',
    ulke: 'Meksika',
    ad: 'Nohut Fajitas',
    apiArama: 'Chickpea Fajitas',
    aciklama: 'Nohut, renkli biberler ve baharatlarla hazırlanan pratik fajita tarifi.',
    sure: '25 dk',
    kalori: '390 kcal',
    puan: '4.7',
    yedekGorsel: 'https://www.themealdb.com/images/media/meals/1529444830.jpg',
    malzemeler: [
      '1 su bardağı haşlanmış nohut',
      '1 adet kırmızı biber, 1 adet sarı/yeşil biber',
      '1 adet soğan',
      'Kimyon, toz kırmızı biber, sarımsak tozu, tuz',
      '2 yemek kaşığı zeytinyağı',
      'Tortilla ekmeği',
    ],
    adimlar: [
      'Soğan ve biberleri jülyen doğrayın.',
      'Zeytinyağında sebzeleri ve süzülmüş nohutu diriliğini koruyacak şekilde soteleyin.',
      'Baharatları ekleyip 2 dakika daha çevirin.',
      'Isıtılmış tortillalarla sıcak servis edin.',
    ],
  },
  {
    id: 'api-mx-3',
    ulke: 'Meksika',
    ad: 'Dana Etli Güveç',
    apiArama: 'Beef Brisket Pot Roast',
    aciklama: 'Yumuşacık pişmiş dana eti ve zengin sosuyla doyurucu güveç tarifi.',
    sure: '60 dk',
    kalori: '550 kcal',
    puan: '4.9',
    yedekGorsel: 'https://www.themealdb.com/images/media/meals/uuuspp1468263337.jpg',
    malzemeler: [
      '600 g kuşbaşı veya parça dana eti',
      '1 adet soğan, 3 diş sarımsak',
      '2 adet havuç',
      '1 su bardağı et suyu ve 1 yemek kaşığı salça',
      'Defne yaprağı, kekik, karabiber, tuz',
    ],
    adimlar: [
      'Eti sıcak tencerede her yüzü mühürlenecek şekilde kızartıp kenara alın.',
      'Aynı tencerede soğan, sarımsak ve havuçları kavurup salçayı ekleyin.',
      'Eti, et suyunu ve baharatları ekleyip kapağı kapalı kısık ateşte yumuşayana kadar pişirin.',
      'Sıcak olarak servis edin.',
    ],
  },

  // JAPONYA (3)
  {
    id: 'api-jp-1',
    ulke: 'Japonya',
    ad: 'Suşi',
    apiArama: 'Sushi',
    aciklama: 'Sirkeli pirinç ve deniz ürünleriyle hazırlanan klasik Japon lezzeti.',
    sure: '40 dk',
    kalori: '360 kcal',
    puan: '4.9',
    yedekGorsel: 'https://www.themealdb.com/images/media/meals/g046bb1663960946.jpg',
    malzemeler: [
      '1,5 su bardağı sushi/kısa taneli pirinç',
      '2 yemek kaşığı pirinç sirkesi',
      '1 tatlı kaşığı şeker, yarım çay kaşığı tuz',
      'Nori yaprakları',
      'Salatalık, avokado veya somon/karides',
    ],
    adimlar: [
      'Pirinçleri durulayıp haşlayın; sirke, şeker ve tuz karışımıyla tatlandırıp soğutun.',
      'Nori yaprağının üzerine ince bir tabaka pirinç yayın.',
      'İç harcı yerleştirip rulo halinde sarın ve nemli bıçakla dilimleyin.',
      'Soya sosu ve zencefil eşliğinde servis edin.',
    ],
  },
  {
    id: 'api-jp-2',
    ulke: 'Japonya',
    ad: 'Yaki Udon',
    apiArama: 'Yaki Udon',
    aciklama: 'Kalın udon eriştesi, sebzeler ve özel sosla tavada hazırlanan tarif.',
    sure: '20 dk',
    kalori: '470 kcal',
    puan: '4.8',
    yedekGorsel: 'https://www.themealdb.com/images/media/meals/wvpsxx1468256321.jpg',
    malzemeler: [
      '2 paket haşlanmış udon eriştesi',
      '150 g tavuk veya mantar',
      'Lahana, havuç, taze soğan',
      '2 yemek kaşığı soya sosu',
      '1 yemek kaşığı istiridye/teriyaki sosu',
      '1 diş sarımsak, susam yağı',
    ],
    adimlar: [
      'Sebzeleri ince doğrayın, eti/mantarı yüksek ateşte soteleyin.',
      'Sebzeleri ve sarımsağı ekleyip kısa süre kavurun.',
      'Udon eriştesini ve sosları ekleyip harmanlayın.',
      'Taze soğan ve susam serpip sıcak servis edin.',
    ],
  },
  {
    id: 'api-jp-3',
    ulke: 'Japonya',
    ad: 'Ballı Teriyaki Somon',
    apiArama: 'Teriyaki Salmon',
    aciklama: 'Soya sosu, bal ve sarımsaklı glaze ile tavada kolayca hazırlanan somon.',
    sure: '20 dk',
    kalori: '450 kcal',
    puan: '4.9',
    yedekGorsel: 'https://www.themealdb.com/images/media/meals/1529446352.jpg',
    sabitGorselMi: false,
    malzemeler: [
      '2 dilim somon fileto',
      '2 yemek kaşığı soya sosu',
      '1 yemek kaşığı bal',
      '1 diş rendelenmiş sarımsak',
      '1 çay kaşığı susam yağı, kavrulmuş susam',
    ],
    adimlar: [
      'Somon dilimlerini tavada her iki yüzü kızarana kadar pişirin.',
      'Soya sosu, bal, sarımsak ve susam yağını karıştırıp tavaya ekleyin.',
      'Sos kıvam alana kadar somonları çevirerek parlatın.',
      'Susam serpip pilav veya sebzelerle servis edin.',
    ],
  },
];

async function tekTarifiApiIleGetir(
  tarif: SeciliApiTarif,
  signal: AbortSignal
): Promise<Tarif> {
  const varsayilan: Tarif = {
    id: tarif.id,
    ulke: tarif.ulke,
    ad: tarif.ad,
    aciklama: tarif.aciklama,
    sure: tarif.sure,
    kalori: tarif.kalori,
    puan: tarif.puan,
    gorsel: tarif.yedekGorsel,
    malzemeler: tarif.malzemeler,
    adimlar: tarif.adimlar,
    kaynak: 'api',
  };

  try {
    const yanit = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(tarif.apiArama)}`,
      { signal }
    );
    if (!yanit.ok) return varsayilan;

    const veri = (await yanit.json()) as { meals: MealDbMeal[] | null };
    const meal = veri.meals?.[0];
    if (!meal) return varsayilan;

    const thumb = (meal.strMealThumb ?? '').trim();
    const apiGorsel = thumb.startsWith('http://')
      ? thumb.replace('http://', 'https://')
      : thumb.startsWith('https://')
        ? thumb
        : varsayilan.gorsel;

    return {
      ...varsayilan,
      gorsel: tarif.sabitGorselMi ? varsayilan.gorsel : apiGorsel,
      malzemeler: varsayilan.malzemeler,
      adimlar: varsayilan.adimlar,
    };
  } catch {
    return varsayilan;
  }
}

export async function mealDbTarifleriniGetir(
  ulkeBasinaAdet = 3
): Promise<Tarif[]> {
  const limit = Math.max(1, Math.min(3, ulkeBasinaAdet));
  const ulkeler: KaynakUlke[] = ['Türkiye', 'İtalya', 'Meksika', 'Japonya'];
  const secilenler: SeciliApiTarif[] = [];

  for (const ulke of ulkeler) {
    secilenler.push(
      ...SECILI_TARIFLER.filter((t) => t.ulke === ulke).slice(0, limit)
    );
  }

  const controller = new AbortController();
  const zamanAsimi = setTimeout(() => controller.abort(), 10000);

  try {
    return await Promise.all(
      secilenler.map((item) => tekTarifiApiIleGetir(item, controller.signal))
    );
  } finally {
    clearTimeout(zamanAsimi);
  }
}