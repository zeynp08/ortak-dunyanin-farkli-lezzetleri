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