import React, { useMemo, useState } from 'react';
import {
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import { TarifKarti } from '../components/TarifKarti';
import { RADIUS, SPACING } from '../constants/theme';
import { KaynakUlke, Tarif } from '../types';

type FiltreUlke = 'Tümü' | KaynakUlke;

const FILTRE_ULKELERI: FiltreUlke[] = [
  'Tümü',
  'Türkiye',
  'İtalya',
  'Meksika',
  'Japonya',
];

interface FavorilerEkraniProps {
  tarifler: Tarif[];
  favoriIdler: string[];
  onTarifSec: (tarif: Tarif) => void;
  onFavoriToggle: (tarifId: string) => void;
  onKesfeteGit?: () => void;
}

export const FavorilerEkrani: React.FC<FavorilerEkraniProps> = ({
  tarifler,
  favoriIdler,
  onTarifSec,
  onFavoriToggle,
  onKesfeteGit,
}) => {
  const { width: ekranGenisligi } = useWindowDimensions();

  const [seciliUlke, setSeciliUlke] = useState<FiltreUlke>('Tümü');
  const [aramaMetni, setAramaMetni] = useState<string>('');

  const favoriTarifler = useMemo(() => {
    const aranan = aramaMetni.trim().toLowerCase();

    return tarifler.filter((tarif) => {
      if (!favoriIdler.includes(tarif.id)) return false;

      const ulkeUygun = seciliUlke === 'Tümü' || tarif.ulke === seciliUlke;
      const metinUygun =
        !aranan ||
        tarif.ad.toLowerCase().includes(aranan) ||
        tarif.aciklama.toLowerCase().includes(aranan) ||
        tarif.malzemeler.some((m) => m.toLowerCase().includes(aranan));

      return ulkeUygun && metinUygun;
    });
  }, [tarifler, favoriIdler, seciliUlke, aramaMetni]);

  const toplamFavoriSayisi = useMemo(
    () => tarifler.filter((t) => favoriIdler.includes(t.id)).length,
    [tarifler, favoriIdler]
  );

  const sutunSayisi =
    ekranGenisligi >= 1040 ? 3 : ekranGenisligi >= 680 ? 2 : 1;

  const filtreleriSifirla = () => {
    setSeciliUlke('Tümü');
    setAramaMetni('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.icerikKapsayici}
        showsVerticalScrollIndicator={false}
      >
        {/* KISALTILMIŞ EDİTORYAL BAŞLIK ŞERİDİ */}
        <View style={styles.bolumBaslikKutu}>
          <View style={styles.baslikSatir}>
            <View style={styles.baslikAltSatir}>
              <Text style={styles.ustBaslik}>Favorilerim</Text>
              <Text style={styles.ayiriciNokta}>·</Text>
              <Text style={styles.altBaslik}>{favoriTarifler.length} tarif</Text>
            </View>

            {(seciliUlke !== 'Tümü' || aramaMetni.length > 0) && (
              <TouchableOpacity
                style={styles.zarifButonCizgi}
                onPress={filtreleriSifirla}
                activeOpacity={0.8}
              >
                <Text style={styles.zarifButonCizgiMetni}>Sıfırla</Text>
              </TouchableOpacity>
            )}
          </View>

          <View style={styles.aramaKutu}>
            <Text style={styles.aramaIkon}>⌕</Text>
            <TextInput
              style={styles.aramaInput}
              placeholder="Favorilerde ara..."
              placeholderTextColor="#8B7C74"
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

        {/* YAN YANA IZGARALI LİSTE */}
        {favoriTarifler.length === 0 ? (
          <View style={styles.bosAlani}>
            <Text style={styles.bosBaslik}>
              {toplamFavoriSayisi === 0
                ? 'Henüz favori tarif yok'
                : 'Bu filtreye uyan favori bulunamadı'}
            </Text>
            <Text style={styles.bosAciklama}>
              {toplamFavoriSayisi === 0
                ? 'Keşfet ekranındaki kartlardan kalbe basarak tarifleri buraya kaydedebilirsin.'
                : 'Farklı bir ülke seçmeyi veya arama kelimesini değiştirmeyi dene.'}
            </Text>

            {toplamFavoriSayisi === 0 && onKesfeteGit ? (
              <TouchableOpacity
                style={styles.sifirlaButon}
                onPress={onKesfeteGit}
                activeOpacity={0.85}
              >
                <Text style={styles.sifirlaButonMetni}>Tarifleri Keşfet</Text>
              </TouchableOpacity>
            ) : toplamFavoriSayisi > 0 ? (
              <TouchableOpacity
                style={styles.sifirlaButon}
                onPress={filtreleriSifirla}
                activeOpacity={0.85}
              >
                <Text style={styles.sifirlaButonMetni}>Filtreleri Sıfırla</Text>
              </TouchableOpacity>
            ) : null}
          </View>
        ) : (
          <View style={styles.listeIzgara}>
            {favoriTarifler.map((item) => (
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
                  favorideMi
                  onPress={() => onTarifSec(item)}
                  onFavoriToggle={() => onFavoriToggle(item.id)}
                />
              </View>
            ))}
          </View>
        )}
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
  icerikKapsayici: {
    width: '100%',
    maxWidth: 1160,
    alignSelf: 'center',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl + 20,
    paddingBottom: SPACING.xl + 48,
  },
  bolumBaslikKutu: {
    backgroundColor: 'transparent',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(58, 29, 43, 0.14)',
    paddingBottom: SPACING.sm + 4,
    marginBottom: SPACING.md + 2,
    gap: SPACING.sm,
  },
  baslikSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.md,
    flexWrap: 'wrap',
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
    letterSpacing: -0.3,
  },
  ayiriciNokta: {
    color: '#9C857B',
    fontSize: 16,
  },
  altBaslik: {
    color: '#7A6860',
    fontSize: 13,
    fontWeight: '500',
  },
  zarifButonCizgi: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: 'rgba(58, 29, 43, 0.24)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: RADIUS.pill,
  },
  zarifButonCizgiMetni: {
    color: '#4A2636',
    fontSize: 12,
    fontWeight: '600',
  },
  aramaKutu: {
    width: '100%',
    maxWidth: 420,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(252, 249, 246, 0.38)',
    borderWidth: 1,
    borderColor: 'rgba(58, 29, 43, 0.16)',
    borderRadius: RADIUS.pill,
    paddingHorizontal: 14,
    height: 38,
  },
  aramaIkon: {
    fontSize: 16,
    color: '#7A6860',
    marginRight: 7,
    lineHeight: 17,
  },
  aramaInput: {
    flex: 1,
    height: '100%',
    fontSize: 13,
    color: '#2B191C',
    ...(Platform.OS === 'web' ? ({ outlineStyle: 'none' } as any) : null),
  },
  temizleButon: {
    fontSize: 13,
    color: '#8B7C74',
    fontWeight: '700',
    paddingLeft: 6,
  },
  filtreSatir: {
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
  },
  filtreChip: {
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: RADIUS.pill,
    backgroundColor: 'rgba(252, 249, 246, 0.38)',
    borderWidth: 1,
    borderColor: 'rgba(58, 29, 43, 0.15)',
  },
  filtreChipAktif: {
    backgroundColor: '#4A2636',
    borderColor: '#4A2636',
  },
  filtreChipMetni: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6E5E57',
  },
  filtreChipMetniAktif: {
    color: '#FCF9F6',
    fontWeight: '700',
  },
  listeIzgara: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    gap: SPACING.lg,
  },
  izgaraHucre: {
    backgroundColor: 'rgba(252, 249, 246, 0.45)',
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: 'rgba(58, 29, 43, 0.12)',
    overflow: 'hidden',
    flexGrow: 0,
    flexShrink: 0,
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
    backgroundColor: 'rgba(252, 249, 246, 0.35)',
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: 'rgba(58, 29, 43, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
    paddingVertical: 48,
  },
  bosBaslik: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2B191C',
    marginBottom: 6,
  },
  bosAciklama: {
    fontSize: 13,
    color: '#6E5E57',
    textAlign: 'center',
    lineHeight: 19,
    maxWidth: 380,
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
    fontSize: 13,
    fontWeight: '700',
  },
});