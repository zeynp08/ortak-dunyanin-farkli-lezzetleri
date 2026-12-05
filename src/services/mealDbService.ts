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
    malzemeler: ['500 g kıyma', '1 adet kapya biber', 'Pul biber', 'Tuz ve baharatlar'],
    adimlar: [
      'Kıymayı ince doğranmış kapya biber ve baharatlarla yoğurun.',
      'Şişlere şekillendirip pişirin ve sıcak servis edin.',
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
    malzemeler: ['Un', 'Kıyma', 'Domates', 'Biber', 'Maydanoz'],
    adimlar: [
      'İnce doğranmış sebzeler, kıyma ve baharatlarla harcı hazırlayın.',
      'İnce açılan hamura harcı yayıp fırında pişirin.',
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
    malzemeler: ['Yufka', 'Fıstık', 'Tereyağı', 'Şeker ve su'],
    adimlar: [
      'Yufkaları tereyağı ve fıstıkla kat kat dizip dilimleyin.',
      'Fırında kızartıp şerbetiyle buluşturun.',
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
    malzemeler: ['Lazanya yaprakları', 'Kıyma veya sebze', 'Domates sosu', 'Peynir'],
    adimlar: [
      'Sosu ve katmanları fırın kabına sırayla yerleştirin.',
      'Üzerine peynir ekleyip fırında kızarana kadar pişirin.',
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
    malzemeler: ['Pizza hamuru', 'Domates sosu', 'Mozzarella', 'Fesleğen'],
    adimlar: [
      'Hamurun üzerine sos ve mozzarellayı yayın.',
      'Fırında kenarları kızarana kadar pişirip fesleğenle servis edin.',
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
    malzemeler: ['Penne makarna', 'Domates sosu', 'Sarımsak', 'Acı biber', 'Zeytinyağı'],
    adimlar: [
      'Sarımsak ve acı biberi zeytinyağında kavurup domates sosunu ekleyin.',
      'Haşlanmış penne ile sosu harmanlayıp servis edin.',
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
    malzemeler: ['Balık fileto', 'Cajun baharatı', 'Tortilla', 'Lime ve yeşillik'],
    adimlar: [
      'Balığı cajun baharatıyla tatlandırıp tavada pişirin.',
      'Tortillaların içine yerleştirip taze malzemelerle servis edin.',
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
    malzemeler: ['Haşlanmış nohut', 'Biber ve soğan', 'Baharat karışımı', 'Tortilla'],
    adimlar: [
      'Nohut, biber ve soğanı baharatlarla tavada soteleyin.',
      'Tortilla ile sıcak olarak servis edin.',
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
    malzemeler: ['Dana eti', 'Soğan ve sarımsak', 'Et suyu ve sos malzemeleri', 'Baharatlar'],
    adimlar: [
      'Eti mühürleyip sebzeler ve sosla birlikte kısık ateşte pişirin.',
      'Yumuşadığında sıcak servis edin.',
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
    malzemeler: ['Sushi pirinci', 'Nori', 'Balık/sebze iç harcı', 'Pirinç sirkesi'],
    adimlar: [
      'Pirinç sirkesi ile tatlandırılmış pirinci hazırlayın.',
      'Malzemelerle sarıp dilimleyerek servis edin.',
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
    malzemeler: ['Udon eriştesi', 'Sebzeler', 'Soya sosu', 'Sarımsak'],
    adimlar: [
      'Sebzeleri ve sosu tavada çevirip udon eriştelerini ekleyin.',
      'Birlikte kavurup sıcak servis edin.',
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
      '1 diş sarımsak ve susam',
    ],
    adimlar: [
      'Somonları tavada her iki yüzü kızarana kadar pişirin.',
      'Soya sosu, bal ve sarımsaklı sosu ekleyip somonları sosla parlatarak servis edin.',
    ],
  },
];

function malzemeleriCikar(meal: MealDbMeal | null): string[] | null {
  if (!meal) return null;
  const liste: string[] = [];

  for (let i = 1; i <= 20; i += 1) {
    const malzeme = String(meal[`strIngredient${i}`] ?? '').trim();
    const olcu = String(meal[`strMeasure${i}`] ?? '').trim();
    if (malzeme) {
      liste.push(olcu ? `${olcu} ${malzeme}`.trim() : malzeme);
    }
  }

  return liste.length > 0 ? liste : null;
}

function adimlariCikar(meal: MealDbMeal | null): string[] | null {
  const talimat = meal?.strInstructions;
  if (!talimat || !talimat.trim()) return null;

  const parcalar = talimat
    .split(/\r?\n|\.\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 2);

  return parcalar.length > 0 ? parcalar.slice(0, 8) : [talimat.trim()];
}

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
      malzemeler: malzemeleriCikar(meal) ?? varsayilan.malzemeler,
      adimlar: adimlariCikar(meal) ?? varsayilan.adimlar,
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