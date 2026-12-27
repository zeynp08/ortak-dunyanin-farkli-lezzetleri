import React from 'react';
import {
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { FONT_SIZES, RADIUS, SPACING } from '../constants/theme';
import { Tarif } from '../types';

interface TarifDetayEkraniProps {
  tarif: Tarif;
  favorideMi?: boolean;
  onGeriDon: () => void;
  onFavoriToggle?: (tarifId: string) => void;
}

const PALETTE = {
  bg: '#EFE9E2',
  glassSurface: 'rgba(252, 249, 246, 0.10)',
  surfaceSoft: 'rgba(244, 239, 234, 0.22)',
  primary: '#4A2636',
  ink: '#2B191C',
  muted: '#7A6860',
  softInk: '#8B7C74',
  border: 'rgba(74, 38, 54, 0.10)',
  borderStrong: 'rgba(74, 38, 54, 0.24)',
};

export const TarifDetayEkrani: React.FC<TarifDetayEkraniProps> = ({
  tarif,
  onGeriDon,
}) => {
  const malzemeler = tarif.malzemeler ?? [];
  const adimlar = tarif.adimlar ?? [];

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.icerik}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.gorselAlan}>
          <Image
            source={{ uri: tarif.gorsel }}
            style={styles.gorsel}
            resizeMode="cover"
          />
        </View>

        <View style={styles.baslikAlan}>
          <View style={styles.ulkeRozet}>
            <Text style={styles.ulkeRozetMetni}>{tarif.ulke}</Text>
          </View>

          <View style={styles.baslikSatir}>
            <Text style={styles.baslik}>{tarif.ad}</Text>
            <TouchableOpacity
              style={styles.geriOkButon}
              onPress={onGeriDon}
              activeOpacity={0.7}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              accessibilityRole="button"
              accessibilityLabel="Geri dön"
            >
              <Text style={styles.geriOkMetni}>←</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.aciklama}>{tarif.aciklama}</Text>

          <View style={styles.metaSerit}>
            <View style={styles.metaHucre}>
              <Text style={styles.metaEtiket}>SÜRE</Text>
              <Text style={styles.metaDeger}>{tarif.sure}</Text>
            </View>

            <View style={styles.metaAyirici} />

            <View style={styles.metaHucre}>
              <Text style={styles.metaEtiket}>KALORİ</Text>
              <Text style={styles.metaDeger}>{tarif.kalori}</Text>
            </View>

            <View style={styles.metaAyirici} />

            <View style={styles.metaHucre}>
              <Text style={styles.metaEtiket}>PUAN</Text>
              <Text style={styles.metaDeger}>{tarif.puan ?? '4.8'}</Text>
            </View>
          </View>
        </View>

        <View style={styles.bolumCamKart}>
          <View style={styles.bolumBaslikSatir}>
            <Text style={styles.bolumBaslik}>Malzemeler</Text>
            <Text style={styles.bolumAdet}>{malzemeler.length} kalem</Text>
          </View>

          <View style={styles.malzemeIzgara}>
            {malzemeler.map((malzeme, index) => (
              <View key={`${malzeme}-${index}`} style={styles.malzemeHucre}>
                <Text style={styles.maddeIsareti}>—</Text>
                <Text style={styles.listeMetni}>{malzeme}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.bolumCamKart}>
          <View style={styles.bolumBaslikSatir}>
            <Text style={styles.bolumBaslik}>Hazırlanış Adımları</Text>
            <Text style={styles.bolumAdet}>{adimlar.length} adım</Text>
          </View>

          {adimlar.map((adim, index) => (
            <View
              key={`${adim}-${index}`}
              style={[
                styles.adimSatir,
                index < adimlar.length - 1 && styles.satirCizgi,
              ]}
            >
              <Text style={styles.adimNumaraMetni}>
                {String(index + 1).padStart(2, '0')}
              </Text>
              <Text style={styles.adimMetni}>{adim}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: PALETTE.bg,
  },
  icerik: {
    width: '100%',
    maxWidth: 960,
    alignSelf: 'center',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xl + 40,
    gap: SPACING.lg + 2,
  },
  geriOkButon: {
    paddingHorizontal: 6,
    paddingVertical: 4,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    ...(Platform.OS === 'web' ? ({ cursor: 'pointer' } as any) : null),
  },
  geriOkMetni: {
    fontSize: 26,
    fontWeight: '600',
    lineHeight: 28,
    color: PALETTE.primary,
  },
  gorselAlan: {
    width: '100%',
    alignSelf: 'flex-start',
    height: 235,
    maxHeight: 260,
    borderRadius: RADIUS.lg,
    backgroundColor: 'transparent',
    overflow: 'hidden',
  },
  gorsel: {
    width: '100%',
    height: '100%',
    borderRadius: RADIUS.lg,
    backgroundColor: 'transparent',
    ...(Platform.OS === 'web'
      ? ({ objectFit: 'cover', objectPosition: 'center' } as any)
      : null),
  },
  baslikAlan: {
    width: '100%',
    alignSelf: 'flex-start',
    gap: 6,
  },
  ulkeRozet: {
    alignSelf: 'flex-start',
    backgroundColor: PALETTE.surfaceSoft,
    paddingHorizontal: SPACING.sm + 4,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: PALETTE.border,
    marginBottom: 4,
  },
  ulkeRozetMetni: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
    letterSpacing: 0.6,
    color: PALETTE.primary,
    textTransform: 'uppercase',
  },
  baslikSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.md,
  },
  baslik: {
    flex: 1,
    fontSize: 30,
    fontWeight: '800',
    color: PALETTE.ink,
    letterSpacing: -0.4,
  },
  aciklama: {
    fontSize: FONT_SIZES.md,
    color: PALETTE.muted,
    lineHeight: 22,
  },
  metaSerit: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.md,
    paddingVertical: SPACING.md,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: PALETTE.border,
  },
  metaHucre: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
  },
  metaAyirici: {
    width: 1,
    height: 28,
    backgroundColor: PALETTE.border,
  },
  metaEtiket: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.6,
    color: PALETTE.softInk,
  },
  metaDeger: {
    fontSize: FONT_SIZES.base,
    fontWeight: '700',
    color: PALETTE.primary,
  },
  bolumCamKart: {
    width: '100%',
    backgroundColor: PALETTE.glassSurface,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg + 2,
    borderWidth: 1,
    borderColor: PALETTE.border,
  },
  bolumBaslikSatir: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    paddingBottom: 10,
    marginBottom: 4,
    borderBottomWidth: 1,
    borderBottomColor: PALETTE.borderStrong,
  },
  bolumBaslik: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '800',
    color: PALETTE.ink,
    letterSpacing: -0.2,
  },
  bolumAdet: {
    fontSize: 12,
    fontWeight: '600',
    color: PALETTE.softInk,
  },
  malzemeIzgara: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 28,
  },
  malzemeHucre: {
    flexDirection: 'row',
    alignItems: 'baseline',
    width: '47%',
    minWidth: 260,
    flexGrow: 1,
    paddingVertical: 11,
    gap: SPACING.sm + 2,
    borderBottomWidth: 1,
    borderBottomColor: PALETTE.border,
  },
  satirCizgi: {
    borderBottomWidth: 1,
    borderBottomColor: PALETTE.border,
  },
  maddeIsareti: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    color: PALETTE.primary,
  },
  listeMetni: {
    flex: 1,
    fontSize: FONT_SIZES.md,
    color: PALETTE.ink,
    lineHeight: 21,
  },
  adimSatir: {
    flexDirection: 'row',
    alignItems: 'baseline',
    paddingVertical: 12,
    gap: SPACING.md,
  },
  adimNumaraMetni: {
    width: 28,
    fontSize: FONT_SIZES.sm,
    fontWeight: '800',
    letterSpacing: 0.6,
    color: PALETTE.primary,
  },
  adimMetni: {
    flex: 1,
    fontSize: FONT_SIZES.md,
    color: PALETTE.ink,
    lineHeight: 22,
  },
});