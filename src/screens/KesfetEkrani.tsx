import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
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
  const [seciliUlke, setSeciliUlke] = useState<FiltreUlke>('Tümü');
  const [aramaMetni, setAramaMetni] = useState<string>('');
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

  const filtreleriSifirla = () => {
    setSeciliUlke('Tümü');
    setAramaMetni('');
  };

  const durumMetni = apiDurumMesaji || firestoreDurum;

  const listeBasligi = (
    <View style={styles.ustAlan}>
      <View style={styles.baslikSatir}>
        <View style={styles.baslikSol}>
          <Text style={styles.ustBaslik}>Ana Sayfa</Text>
          <Text style={styles.altBaslik}>
            Ortak Dünyanın Farklı Lezzetleri · {filtrelenmisTarifler.length} tarif
          </Text>
        </View>
      </View>

      {durumMetni ? (
        <View style={styles.durumKutu}>
          <Text style={styles.durumMetni}>{durumMetni}</Text>
        </View>
      ) : null}

      <View style={styles.aramaKutu}>
        <Text style={styles.aramaIkon}>🔍</Text>
        <TextInput
          style={styles.aramaInput}
          placeholder="Yemek adı, açıklama veya malzeme ara..."
          placeholderTextColor={COLORS.textMuted}
          value={aramaMetni}
          onChangeText={setAramaMetni}
          autoCapitalize="none"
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

      <View style={styles.aksiyonSatir}>
        {onApiTarifCek && (
          <TouchableOpacity
            style={[styles.apiButon, apiYukleniyor && styles.apiButonPasif]}
            onPress={onApiTarifCek}
            disabled={apiYukleniyor}
            activeOpacity={0.75}
          >
            {apiYukleniyor ? (
              <ActivityIndicator size="small" color={COLORS.surface} />
            ) : (
              <Text style={styles.apiButonMetni}>+ API'den Çek</Text>
            )}
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={[styles.yenileButon, firestoreYukleniyor && styles.apiButonPasif]}
          onPress={firestoreTarifleriGetir}
          disabled={firestoreYukleniyor}
          activeOpacity={0.75}
        >
          {firestoreYukleniyor ? (
            <ActivityIndicator size="small" color={COLORS.accent} />
          ) : (
            <Text style={styles.yenileButonMetni}>↻ Firestore Yenile</Text>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filtreSatir}
      >
        {FILTRE_ULKELERI.map((ulke) => {
          const aktif = seciliUlke === ulke;
          return (
            <TouchableOpacity
              key={ulke}
              style={[styles.filtreChip, aktif && styles.filtreChipAktif]}
              onPress={() => setSeciliUlke(ulke)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.filtreChipMetni,
                  aktif && styles.filtreChipMetniAktif,
                ]}
              >
                {ulke}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {filtrelenmisTarifler.length === 0 ? (
        <>
          {listeBasligi}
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
        </>
      ) : (
        <FlatList
          data={filtrelenmisTarifler}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={listeBasligi}
          extraData={{ favoriIdler, seciliUlke, aramaMetni }}
          contentContainerStyle={styles.listeIcerik}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={firestoreYukleniyor}
              onRefresh={firestoreTarifleriGetir}
              tintColor={COLORS.primary}
              colors={[COLORS.primary]}
            />
          }
          renderItem={({ item }) => (
            <TarifKarti
              tarif={item}
              favorideMi={favoriIdler.includes(item.id)}
              onPress={() => onTarifSec(item)}
              onFavoriToggle={() => onFavoriToggle(item.id)}
            />
          )}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  ustAlan: {
    paddingTop: SPACING.md + 2,
    paddingBottom: 6,
  },
  baslikSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm + 2,
    marginBottom: SPACING.sm,
  },
  baslikSol: {
    flex: 1,
  },
  ustBaslik: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.xl,
    fontWeight: '800',
  },
  altBaslik: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.xs,
    marginTop: 2,
  },
  aksiyonSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.sm + 2,
    flexWrap: 'wrap',
  },
  apiButon: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.md + 2,
    paddingVertical: SPACING.sm + 2,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  yenileButon: {
    backgroundColor: COLORS.accent + '14',
    borderWidth: 1,
    borderColor: COLORS.accent + '44',
    paddingHorizontal: SPACING.md + 2,
    paddingVertical: SPACING.sm + 2,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  apiButonPasif: {
    opacity: 0.75,
  },
  apiButonMetni: {
    color: COLORS.surface,
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
  },
  yenileButonMetni: {
    color: COLORS.accent,
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
  },
  durumKutu: {
    backgroundColor: COLORS.primarySoft,
    borderWidth: 1,
    borderColor: COLORS.primary + '33',
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    marginBottom: SPACING.sm + 2,
  },
  durumMetni: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
  },
  aramaKutu: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    height: 42,
    marginBottom: SPACING.sm + 2,
  },
  aramaIkon: {
    fontSize: FONT_SIZES.md,
    marginRight: SPACING.sm,
  },
  aramaInput: {
    flex: 1,
    fontSize: FONT_SIZES.md,
    color: COLORS.textPrimary,
  },
  temizleButon: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textMuted,
    fontWeight: '700',
    paddingLeft: SPACING.sm,
  },
  filtreSatir: {
    flexDirection: 'row',
    gap: SPACING.sm,
    paddingBottom: SPACING.xs,
  },
  filtreChip: {
    paddingHorizontal: SPACING.md + 2,
    paddingVertical: 7,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filtreChipAktif: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filtreChipMetni: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  filtreChipMetniAktif: {
    color: COLORS.surface,
    fontWeight: '700',
  },
  listeIcerik: {
    padding: SPACING.lg,
    paddingTop: SPACING.xs,
    paddingBottom: SPACING.xl,
    gap: SPACING.md,
  },
  bosAlani: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  bosBaslik: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 6,
  },
  bosAciklama: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 19,
  },
  sifirlaButon: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm + 2,
    marginTop: SPACING.md + 2,
  },
  sifirlaButonMetni: {
    color: COLORS.surface,
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
  },
});