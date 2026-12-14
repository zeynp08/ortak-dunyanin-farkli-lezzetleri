import React, { useEffect, useState } from 'react';
import {
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { FavorilerEkrani } from '../screens/FavorilerEkrani';
import { GirisEkrani } from '../screens/GirisEkrani';
import { KesfetEkrani } from '../screens/KesfetEkrani';
import { ProfilEkrani } from '../screens/ProfilEkrani';
import { TarifDetayEkrani } from '../screens/TarifDetayEkrani';
import { TarifEkleEkrani } from '../screens/TarifEkleEkrani';
import { mealDbTarifleriniGetir } from '../services/mealDbService';
import { YEREL_TARIFLER } from '../services/recipesData';
import { Tarif } from '../types';

type SekmeAdi = 'Kesfet' | 'TarifEkle' | 'Favoriler' | 'Profil';

const SEKMELER: { key: SekmeAdi; etiket: string; ikon: string }[] = [
  { key: 'Kesfet', etiket: 'Ana Sayfa', ikon: '🌍' },
  { key: 'TarifEkle', etiket: 'Ekle', ikon: '➕' },
  { key: 'Favoriler', etiket: 'Favoriler', ikon: '♥' },
  { key: 'Profil', etiket: 'Profil', ikon: '👤' },
];

const VARSAYILAN_FAVORILER = ['it-1', 'tr-1'];
const FAVORI_ANAHTARI = '@ortak_lezzetler_favoriler_v1';

const kayitliFavorileriOku = (): string[] => {
  try {
    const depolama = (globalThis as { localStorage?: Storage }).localStorage;
    if (!depolama) return VARSAYILAN_FAVORILER;

    const hamVeri = depolama.getItem(FAVORI_ANAHTARI);
    if (!hamVeri) return VARSAYILAN_FAVORILER;

    const parsed = JSON.parse(hamVeri);
    return Array.isArray(parsed) ? parsed : VARSAYILAN_FAVORILER;
  } catch {
    return VARSAYILAN_FAVORILER;
  }
};

const kayitliFavorileriYaz = (idler: string[]) => {
  try {
    const depolama = (globalThis as { localStorage?: Storage }).localStorage;
    if (!depolama) return;
    depolama.setItem(FAVORI_ANAHTARI, JSON.stringify(idler));
  } catch {
    // Depolama erişilemezse sessizce geç
  }
};

export const AppNavigator: React.FC = () => {
  const [kullaniciEposta, setKullaniciEposta] = useState<string | null>(null);
  const [gecisMesaji, setGecisMesaji] = useState<string>('');
  const [aktifSekme, setAktifSekme] = useState<SekmeAdi>('Kesfet');
  const [tarifler, setTarifler] = useState<Tarif[]>(YEREL_TARIFLER);
  const [favoriIdler, setFavoriIdler] = useState<string[]>(() =>
    kayitliFavorileriOku()
  );
  const [seciliTarif, setSeciliTarif] = useState<Tarif | null>(null);
  const [apiYukleniyor, setApiYukleniyor] = useState<boolean>(false);
  const [apiDurumMesaji, setApiDurumMesaji] = useState<string>('');

  useEffect(() => {
    kayitliFavorileriYaz(favoriIdler);
  }, [favoriIdler]);

  useEffect(() => {
    if (!gecisMesaji) return;
    const zamanlayici = setTimeout(() => {
      setGecisMesaji('');
    }, 3000);
    return () => clearTimeout(zamanlayici);
  }, [gecisMesaji]);

  const favoriToggle = (tarifId: string) => {
    setFavoriIdler((onceki) =>
      onceki.includes(tarifId)
        ? onceki.filter((id) => id !== tarifId)
        : [...onceki, tarifId]
    );
  };

  const tarifEkle = (yeniTarif: Tarif) => {
    setTarifler((onceki) => [yeniTarif, ...onceki]);
    setSeciliTarif(null);
    setAktifSekme('Kesfet');
  };

  const apiTarifleriniCek = async () => {
    if (apiYukleniyor) return;
    setApiYukleniyor(true);
    setApiDurumMesaji("TheMealDB'den tarifler çekiliyor...");

    try {
      const gelenTarifler = await mealDbTarifleriniGetir(3);

      if (gelenTarifler.length === 0) {
        setApiDurumMesaji(
          "TheMealDB'den veri alınamadı. Tekrar deneyebilirsin."
        );
        return;
      }

      setTarifler((onceki) => {
        const ozelTarifler = onceki.filter((t) => t.kaynak === 'firestore');
        return [...gelenTarifler, ...ozelTarifler];
      });

      setApiDurumMesaji(
        `${gelenTarifler.length} tarif (her ülkeden 3 adet) yüklendi.`
      );
    } catch {
      setApiDurumMesaji('Tarif çekilirken beklenmeyen bir hata oluştu.');
    } finally {
      setApiYukleniyor(false);
    }
  };

  const sekmeDegistir = (sekme: SekmeAdi) => {
    setSeciliTarif(null);
    setAktifSekme(sekme);
  };

  const cikisYap = () => {
    setSeciliTarif(null);
    setAktifSekme('Kesfet');
    setGecisMesaji('');
    setKullaniciEposta(null);
  };

  if (!kullaniciEposta) {
    return (
      <SafeAreaView style={styles.container}>
        <GirisEkrani
          onGirisBasarili={(eposta) => {
            setKullaniciEposta(eposta);
            setAktifSekme('Kesfet');
            setSeciliTarif(null);
            setGecisMesaji(
              eposta === 'misafir@ortaklezzetler.app'
                ? 'Misafir oturumu açıldı.'
                : `Hoş geldin, ${eposta}`
            );
          }}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {gecisMesaji ? (
        <View style={styles.gecisBanner}>
          <Text style={styles.gecisBannerMetni}>{gecisMesaji}</Text>
        </View>
      ) : null}

      <View style={styles.ekranAlani}>
        {seciliTarif ? (
          <TarifDetayEkrani
            tarif={seciliTarif}
            favorideMi={favoriIdler.includes(seciliTarif.id)}
            onGeriDon={() => setSeciliTarif(null)}
            onFavoriToggle={favoriToggle}
          />
        ) : (
          <>
            {aktifSekme === 'Kesfet' && (
              <KesfetEkrani
                tarifler={tarifler}
                favoriIdler={favoriIdler}
                onTarifSec={(tarif) => setSeciliTarif(tarif)}
                onFavoriToggle={favoriToggle}
                onApiTarifCek={apiTarifleriniCek}
                apiYukleniyor={apiYukleniyor}
                apiDurumMesaji={apiDurumMesaji}
              />
            )}

            {aktifSekme === 'TarifEkle' && (
              <TarifEkleEkrani onTarifEkle={tarifEkle} />
            )}

            {aktifSekme === 'Favoriler' && (
              <FavorilerEkrani
                tarifler={tarifler}
                favoriIdler={favoriIdler}
                onTarifSec={(tarif) => setSeciliTarif(tarif)}
                onFavoriToggle={favoriToggle}
                onKesfeteGit={() => sekmeDegistir('Kesfet')}
              />
            )}

            {aktifSekme === 'Profil' && (
              <ProfilEkrani
                kullaniciEposta={kullaniciEposta}
                tarifler={tarifler}
                favoriIdler={favoriIdler}
                onTarifEklemeyeGit={() => sekmeDegistir('TarifEkle')}
                onFavorilereGit={() => sekmeDegistir('Favoriler')}
                onCikisYap={cikisYap}
              />
            )}
          </>
        )}
      </View>

      <View style={styles.tabBar}>
        {SEKMELER.map((sekme) => {
          const aktif = !seciliTarif && aktifSekme === sekme.key;
          return (
            <TouchableOpacity
              key={sekme.key}
              style={styles.tabButon}
              onPress={() => sekmeDegistir(sekme.key)}
              activeOpacity={0.75}
            >
              <Text style={styles.tabIkon}>{sekme.ikon}</Text>
              <Text style={[styles.tabEtiket, aktif && styles.tabEtiketAktif]}>
                {sekme.etiket}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
};

export default AppNavigator;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F7F9',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight ?? 24 : 8,
  },
  gecisBanner: {
    backgroundColor: '#1E3A5F',
    paddingVertical: 11,
    paddingHorizontal: 14,
    marginHorizontal: 12,
    marginTop: 56,
    marginBottom: 8,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 42,
    zIndex: 10,
  },
  gecisBannerMetni: {
    color: '#FFFFFF',
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '700',
    textAlign: 'center',
    includeFontPadding: false,
  },
  ekranAlani: {
    flex: 1,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E9F0',
    paddingVertical: 6,
  },
  tabButon: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  tabIkon: {
    fontSize: 17,
  },
  tabEtiket: {
    fontSize: 12,
    color: '#7C8594',
    fontWeight: '600',
    marginTop: 2,
  },
  tabEtiketAktif: {
    color: '#1E3A5F',
    fontWeight: '700',
  },
});