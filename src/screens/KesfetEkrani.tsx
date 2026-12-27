import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  ImageBackground,
  Platform,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { TarifKarti } from '../components/TarifKarti';
import { COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';
import { db } from '../firebaseConfig';
import { KaynakUlke, Tarif } from '../types';

type FiltreUlke = 'Tümü' | KaynakUlke;

const FILTRE_ULKELERI: FiltreUlke[] = [
  'Tümü',
  'Türkiye',
  'İtalya',
  'Meksika',
  'Japonya',
];

const HERO_KAPAK_GORSELI =
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1400&q=85';

interface KesfetEkraniProps {
  tarifler: Tarif[];
  favoriIdler: string[];
  onTarifSec: (tarif: Tarif) => void;
  onFavoriToggle: (tarifId: string) => void;
  onApiTarifCek?: () => void;
  apiYukleniyor?: boolean;
  apiDurumMesaji?: string;
}

const normalizeUlke = (ulke: unknown): KaynakUlke => {
  if (
    ulke === 'Türkiye' ||
    ulke === 'İtalya' ||
    ulke === 'Meksika' ||
    ulke === 'Japonya'
  ) {
    return ulke;
  }
  return 'Türkiye';
};

export const KesfetEkrani: React.FC<KesfetEkraniProps> = ({
  tarifler,
  favoriIdler,
  onTarifSec,
  onFavoriToggle,
  onApiTarifCek,
  apiYukleniyor = false,
  apiDurumMesaji = '',
}) => {
  const { height: ekranYuksekligi, width: ekranGenisligi } = useWindowDimensions();
  const scrollViewRef = useRef<ScrollView>(null);

  const [seciliUlke, setSeciliUlke] = useState<FiltreUlke>('Tümü');
  const [aramaMetni, setAramaMetni] = useState<string>('');
  const [ikinciEkranY, setIkinciEkranY] = useState<number>(0);
  const [firestoreTarifler, setFirestoreTarifler] = useState<Tarif[]>([]);
  const [firestoreYukleniyor, setFirestoreYukleniyor] = useState<boolean>(false);
  const [firestoreDurum, setFirestoreDurum] = useState<string>('');

  const firestoreTarifleriGetir = useCallback(async () => {
    setFirestoreYukleniyor(true);
    try {
      const q = query(collection(db, 'tarifler'), orderBy('createdAt', 'desc'));
      const snap = await getDocs(q);

      const cekilenler: Tarif[] = snap.docs.map((docSnap) => {
        const data = docSnap.data() as Record<string, any>;
        return {
          id: docSnap.id,
          ad: String(data.ad ?? data.reklam ?? 'İsimsiz Tarif'),
          ulke: normalizeUlke(data.ulke),
          aciklama: String(data.aciklama ?? data.Açıklama ?? ''),
          sure: String(data.sure ?? '25 dk'),
          kalori: String(data.kalori ?? '400 kcal'),
          gorsel: String(data.gorsel ?? ''),
          malzemeler: Array.isArray(data.malzemeler)
            ? data.malzemeler.map(String)
            : [],
          adimlar: Array.isArray(data.adimlar)
            ? data.adimlar.map(String)
            : Array.isArray(data.öğeler)
              ? data.öğeler.map(String)
              : [],
          kaynak: 'firestore',
        } as Tarif;
      });

      setFirestoreTarifler(cekilenler);
      setFirestoreDurum(
        cekilenler.length > 0
          ? `Firestore'dan ${cekilenler.length} tarif yüklendi.`
          : ''
      );
    } catch {
      try {
        const snap = await getDocs(collection(db, 'tarifler'));
        const cekilenler: Tarif[] = snap.docs.map((docSnap) => {
          const data = docSnap.data() as Record<string, any>;
          return {
            id: docSnap.id,
            ad: String(data.ad ?? data.reklam ?? 'İsimsiz Tarif'),
            ulke: normalizeUlke(data.ulke),
            aciklama: String(data.aciklama ?? data.Açıklama ?? ''),
            sure: String(data.sure ?? '25 dk'),
            kalori: String(data.kalori ?? '400 kcal'),
            gorsel: String(data.gorsel ?? ''),
            malzemeler: Array.isArray(data.malzemeler)
              ? data.malzemeler.map(String)
              : [],
            adimlar: Array.isArray(data.adimlar)
              ? data.adimlar.map(String)
              : Array.isArray(data.öğeler)
                ? data.öğeler.map(String)
                : [],
            kaynak: 'firestore',
          } as Tarif;
        });
        setFirestoreTarifler(cekilenler);
      } catch {
        setFirestoreDurum("Firestore'dan tarifler okunamadı.");
      }
    } finally {
      setFirestoreYukleniyor(false);
    }
  }, []);

  useEffect(() => {
    firestoreTarifleriGetir();
  }, [firestoreTarifleriGetir]);

  const birlesikTarifler = useMemo(() => {
    const harita = new Map<string, Tarif>();

    for (const tarif of firestoreTarifler) {
      harita.set(tarif.id, tarif);
    }

    for (const tarif of tarifler) {
      if (!harita.has(tarif.id)) {
        harita.set(tarif.id, tarif);
      }
    }

    return Array.from(harita.values());
  }, [firestoreTarifler, tarifler]);

  const filtrelenmisTarifler = useMemo(() => {
    const aranan = aramaMetni.trim().toLowerCase();

    return birlesikTarifler.filter((tarif) => {
      const ulkeUygun = seciliUlke === 'Tümü' || tarif.ulke === seciliUlke;
      const metinUygun =
        !aranan ||
        tarif.ad.toLowerCase().includes(aranan) ||
        tarif.aciklama.toLowerCase().includes(aranan) ||
        tarif.malzemeler.some((m) => m.toLowerCase().includes(aranan));

      return ulkeUygun && metinUygun;
    });
  }, [birlesikTarifler, seciliUlke, aramaMetni]);

  const ulkeyeGit = useCallback(
    (ulke: FiltreUlke) => {
      setSeciliUlke(ulke);
      requestAnimationFrame(() => {
        scrollViewRef.current?.scrollTo({
          y: ikinciEkranY,
          animated: true,
        });
      });
    },
    [ikinciEkranY]
  );

  const filtreleriSifirla = () => {
    setSeciliUlke('Tümü');
    setAramaMetni('');
  };

  const durumMetni = apiDurumMesaji || firestoreDurum;
  const sutunSayisi = ekranGenisligi >= 1040 ? 3 : ekranGenisligi >= 680 ? 2 : 1;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        ref={scrollViewRef}
        style={styles.flex}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={firestoreYukleniyor}
            onRefresh={firestoreTarifleriGetir}
            tintColor="#4A2636"
            colors={['#4A2636']}
            progressBackgroundColor="#FCF9F6"
          />
        }
      >
        {/* 1. BÖLÜM: KAPAK + ÜST NAVBAR */}
        <ImageBackground
          source={{ uri: HERO_KAPAK_GORSELI }}
          style={[
            styles.heroArkaplan,
            { minHeight: Math.min(ekranYuksekligi, 620) },
          ]}
          resizeMode="cover"
        >
          <View style={styles.heroOverlay}>
            <View style={styles.navbar}>
              <Text style={styles.navbarLogo}>
            
              </Text>

              <View style={styles.navbarLinkler}>
                {FILTRE_ULKELERI.map((ulke) => {
                  const aktif = seciliUlke === ulke;
                  return (
                    <TouchableOpacity
                      key={ulke}
                      onPress={() => ulkeyeGit(ulke)}
                      activeOpacity={0.75}
                      style={styles.navbarLinkButon}
                    >
                      <Text
                        style={[
                          styles.navbarLinkMetni,
                          aktif && styles.navbarLinkMetniAktif,
                        ]}
                      >
                        {ulke}
                      </Text>
                      {aktif && <View style={styles.navbarAktifCizgi} />}
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            <View style={styles.heroOrta}>
              <Text style={styles.heroUstYazi}>Dünya Mutfaklarından seçilmiş Tarifler</Text>
              <Text style={styles.heroAnaBaslik}>
               Ortak Dünyanın Farklı Lezzetleri
              </Text>
              <Text style={styles.heroAltAciklama}>
              4 Ülke · 12 Yemek Tarifi
                
              </Text>
            </View>

            <TouchableOpacity
              onPress={() =>
                requestAnimationFrame(() => {
                  scrollViewRef.current?.scrollTo({
                    y: ikinciEkranY,
                    animated: true,
                  });
                })
              }
              activeOpacity={0.75}
              style={styles.heroAltOk}
            >
              <Text style={styles.heroAltOkMetni}>⌄</Text>
            </TouchableOpacity>
          </View>
        </ImageBackground>

        {/* 2. BÖLÜM: ZARİF EDİTORYAL ŞERİT + IZGARALI LİSTE */}
        <View
          onLayout={(e) => setIkinciEkranY(e.nativeEvent.layout.y)}
          style={styles.icerikKapsayici}
        >
          <View style={styles.bolumBaslikKutu}>
            <View style={styles.baslikSatir}>
              <View style={styles.baslikSol}>
                <Text style={styles.bolumEtiket}></Text>
                <View style={styles.baslikAltSatir}>
                  <Text style={styles.ustBaslik}>
                    {seciliUlke === 'Tümü'
                      ? 'Tüm Tarifler'
                      : `${seciliUlke} Mutfağı`}
                  </Text>
                  <Text style={styles.ayiriciNokta}>·</Text>
                  <Text style={styles.altBaslik}>
                    {filtrelenmisTarifler.length} tarif
                  </Text>
                </View>
              </View>

              <View style={styles.aksiyonSatir}>
                {onApiTarifCek && (
                  <TouchableOpacity
                    style={[
                      styles.zarifButonDolu,
                      apiYukleniyor && styles.butonPasif,
                    ]}
                    onPress={onApiTarifCek}
                    disabled={apiYukleniyor}
                    activeOpacity={0.8}
                  >
                    {apiYukleniyor ? (
                      <ActivityIndicator size="small" color="#FCF9F6" />
                    ) : (
                      <Text style={styles.zarifButonDoluMetni}>API'den Çek</Text>
                    )}
                  </TouchableOpacity>
                )}

                <TouchableOpacity
                  style={[
                    styles.zarifButonCizgi,
                    firestoreYukleniyor && styles.butonPasif,
                  ]}
                  onPress={firestoreTarifleriGetir}
                  disabled={firestoreYukleniyor}
                  activeOpacity={0.8}
                >
                  {firestoreYukleniyor ? (
                    <ActivityIndicator size="small" color="#4A2636" />
                  ) : (
                    <Text style={styles.zarifButonCizgiMetni}>
                      Firestore Yenile
                    </Text>
                  )}
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.aramaKutu}>
              <Text style={styles.aramaIkon}>⌕</Text>
              <TextInput
                style={styles.aramaInput}
                placeholder="Yemek adı, açıklama veya malzeme ara..."
                placeholderTextColor="#8B7C74"
                value={aramaMetni}
                onChangeText={setAramaMetni}
                autoCapitalize="none"
                underlineColorAndroid="transparent"
              />
              {aramaMetni.length > 0 && (
                <TouchableOpacity
                  onPress={() => setAramaMetni('')}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                  <Text style={styles.temizleButon}>✕</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>

          {durumMetni ? (
            <View style={styles.durumKutu}>
              <Text style={styles.durumMetni}>{durumMetni}</Text>
            </View>
          ) : null}

          {filtrelenmisTarifler.length === 0 ? (
            <View style={styles.bosAlani}>
              <Text style={styles.bosBaslik}>Eşleşen tarif bulunamadı</Text>
              <Text style={styles.bosAciklama}>
                Farklı bir ülke seçmeyi veya arama kelimesini değiştirmeyi dene.
              </Text>
              <TouchableOpacity
                style={styles.sifirlaButon}
                onPress={filtreleriSifirla}
                activeOpacity={0.85}
              >
                <Text style={styles.sifirlaButonMetni}>Filtreleri Sıfırla</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.listeIzgara}>
              {filtrelenmisTarifler.map((item) => (
                <View
                  key={item.id}
                  style={[
                    styles.izgaraHucre,
                    sutunSayisi === 3
                      ? styles.hucreUcSutun
                      : sutunSayisi === 2
                        ? styles.hucreIkiSutun
                        : styles.hucreTekSutun,
                  ]}
                >
                  <TarifKarti
                    tarif={item}
                    favorideMi={favoriIdler.includes(item.id)}
                    onPress={() => onTarifSec(item)}
                    onFavoriToggle={() => onFavoriToggle(item.id)}
                  />
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EFE9E2',
  },
  flex: {
    flex: 1,
  },
  heroArkaplan: {
    width: '100%',
  },
  heroOverlay: {
    flex: 1,
    backgroundColor: 'rgba(28, 16, 18, 0.56)',
    paddingHorizontal: SPACING.xl,
    paddingTop: Platform.OS === 'web' ? 76 : SPACING.lg + 28,
    paddingBottom: SPACING.lg,
    justifyContent: 'space-between',
  },
  navbar: {
    width: '100%',
    maxWidth: 1160,
    alignSelf: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.md,
    zIndex: 20,
    elevation: 20,
    position: 'relative',
  },
  navbarLogo: {
    color: '#FFFFFF',
    fontSize: FONT_SIZES.md,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  navbarLinkler: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: SPACING.md + 4,
  },
  navbarLinkButon: {
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 4,
    cursor: 'pointer' as any,
  },
  navbarLinkMetni: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  navbarLinkMetniAktif: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  navbarAktifCizgi: {
    width: 18,
    height: 2,
    backgroundColor: '#E5B49A',
    borderRadius: 2,
    marginTop: 4,
  },
  heroOrta: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.xl + 24,
    maxWidth: 680,
    alignSelf: 'center',
  },
  heroUstYazi: {
    color: '#F2E4DA',
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    fontStyle: 'italic',
    letterSpacing: 1.2,
    marginBottom: SPACING.xs,
  },
  heroAnaBaslik: {
    color: '#FFFFFF',
    fontSize: 40,
    fontWeight: '800',
    lineHeight: 46,
    textAlign: 'center',
    letterSpacing: 0.6,
  },
  heroAltAciklama: {
    color: 'rgba(255, 255, 255, 0.88)',
    fontSize: FONT_SIZES.md,
    lineHeight: 22,
    textAlign: 'center',
    marginTop: SPACING.md,
    maxWidth: 520,
  },
  heroAltOk: {
    alignSelf: 'center',
    paddingVertical: 4,
    paddingHorizontal: 16,
    cursor: 'pointer' as any,
  },
  heroAltOkMetni: {
    color: '#FFFFFF',
    fontSize: 28,
    opacity: 0.85,
  },
  icerikKapsayici: {
    width: '100%',
    maxWidth: 1160,
    alignSelf: 'center',
    padding: SPACING.lg,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.xl + 48,
  },
  bolumBaslikKutu: {
    backgroundColor: 'transparent',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(58, 29, 43, 0.14)',
    paddingTop: 4,
    paddingBottom: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  bolumEtiket: {
    color: '#7D5A50',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2.2,
    marginBottom: 4,
  },
  baslikSatir: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: SPACING.md,
    flexWrap: 'wrap',
    marginBottom: SPACING.md,
  },
  baslikSol: {
    flex: 1,
    minWidth: 200,
  },
  baslikAltSatir: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
    flexWrap: 'wrap',
  },
  ustBaslik: {
    color: '#2B191C',
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.4,
  },
  ayiriciNokta: {
    color: '#9C857B',
    fontSize: 16,
  },
  altBaslik: {
    color: '#7A6860',
    fontSize: FONT_SIZES.xs,
    fontWeight: '500',
  },
  aksiyonSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  zarifButonDolu: {
    backgroundColor: '#4A2636',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: RADIUS.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  zarifButonDoluMetni: {
    color: '#FCF9F6',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  zarifButonCizgi: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: 'rgba(58, 29, 43, 0.24)',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: RADIUS.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  zarifButonCizgiMetni: {
    color: '#4A2636',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  butonPasif: {
    opacity: 0.65,
  },
  durumKutu: {
    backgroundColor: '#F5ECE6',
    borderWidth: 1,
    borderColor: 'rgba(58, 29, 43, 0.16)',
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    marginBottom: SPACING.md,
  },
  durumMetni: {
    color: '#3A1D2B',
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
  },
  aramaKutu: {
    width: '100%',
    maxWidth: 460,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FCF9F6',
    borderWidth: 1,
    borderColor: 'rgba(58, 29, 43, 0.14)',
    borderRadius: RADIUS.pill,
    paddingHorizontal: 16,
    height: 40,
  },
  aramaIkon: {
    fontSize: 17,
    color: '#7A6860',
    marginRight: 8,
    lineHeight: 18,
  },
  aramaInput: {
    flex: 1,
    fontSize: FONT_SIZES.sm,
    color: '#2B191C',
    outlineStyle: 'none' as any,
    outlineWidth: 0,
  },
  temizleButon: {
    fontSize: FONT_SIZES.md,
    color: '#8B7C74',
    fontWeight: '700',
    paddingLeft: SPACING.sm,
  },
  listeIzgara: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: SPACING.lg,
  },
  izgaraHucre: {
    backgroundColor: '#FCF9F6',
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: 'rgba(58, 29, 43, 0.12)',
    overflow: 'hidden',
  },
  hucreTekSutun: {
    width: '100%',
  },
  hucreIkiSutun: {
    width: '48.8%',
  },
  hucreUcSutun: {
    width: '32%',
  },
  bosAlani: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
    paddingVertical: 48,
  },
  bosBaslik: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: '#2B191C',
    marginBottom: 6,
  },
  bosAciklama: {
    fontSize: FONT_SIZES.sm,
    color: '#6E5E57',
    textAlign: 'center',
    lineHeight: 19,
  },
  sifirlaButon: {
    backgroundColor: '#4A2636',
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm + 2,
    marginTop: SPACING.md + 2,
  },
  sifirlaButonMetni: {
    color: '#FCF9F6',
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
  },
});