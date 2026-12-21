import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';
import { Tarif } from '../types';

interface TarifDetayEkraniProps {
  tarif: Tarif;
  favorideMi: boolean;
  onGeriDon: () => void;
  onFavoriToggle: (tarifId: string) => void;
}

export const TarifDetayEkrani: React.FC<TarifDetayEkraniProps> = ({
  tarif,
  favorideMi,
  onGeriDon,
  onFavoriToggle,
}) => {
  const malzemeler = tarif.malzemeler ?? [];
  const adimlar = tarif.adimlar ?? [];

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.icerik}
        showsVerticalScrollIndicator={false}
      >
        <Image
          source={{ uri: tarif.gorsel }}
          style={styles.gorsel}
          resizeMode="cover"
        />

        <View style={styles.aksiyonSatir}>
          <TouchableOpacity
            style={styles.geriButon}
            onPress={onGeriDon}
            activeOpacity={0.8}
          >
            <Text style={styles.geriButonMetni}>← Geri</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.favoriButon, favorideMi && styles.favoriButonAktif]}
            onPress={() => onFavoriToggle(tarif.id)}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.favoriButonMetni,
                favorideMi && styles.favoriButonMetniAktif,
              ]}
            >
              {favorideMi ? '♥ Favoride' : '♡ Favoriye Ekle'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.baslikKart}>
          <View style={styles.ulkeRozet}>
            <Text style={styles.ulkeRozetMetni}>{tarif.ulke}</Text>
          </View>

          <Text style={styles.baslik}>{tarif.ad}</Text>
          <Text style={styles.aciklama}>{tarif.aciklama}</Text>

          <View style={styles.metaSatir}>
            <View style={styles.metaKutu}>
              <Text style={styles.metaEtiket}>Süre</Text>
              <Text style={styles.metaDeger}>{tarif.sure}</Text>
            </View>

            <View style={styles.metaKutu}>
              <Text style={styles.metaEtiket}>Kalori</Text>
              <Text style={styles.metaDeger}>{tarif.kalori}</Text>
            </View>

            <View style={styles.metaKutu}>
              <Text style={styles.metaEtiket}>Puan</Text>
              <Text style={styles.metaDeger}>⭐ {tarif.puan}</Text>
            </View>
          </View>
        </View>

        <View style={styles.bolumKart}>
          <Text style={styles.bolumBaslik}>Malzemeler</Text>
          {malzemeler.map((malzeme, index) => (
            <View key={`${malzeme}-${index}`} style={styles.listeSatir}>
              <Text style={styles.maddeIsareti}>•</Text>
              <Text style={styles.listeMetni}>{malzeme}</Text>
            </View>
          ))}
        </View>

        <View style={styles.bolumKart}>
          <Text style={styles.bolumBaslik}>Hazırlanış Adımları</Text>
          {adimlar.map((adim, index) => (
            <View key={`${adim}-${index}`} style={styles.adimSatir}>
              <View style={styles.adimNumara}>
                <Text style={styles.adimNumaraMetni}>{index + 1}</Text>
              </View>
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
    backgroundColor: COLORS.background,
  },
  icerik: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xl + 4,
    gap: SPACING.md + 2,
  },
  gorsel: {
    width: '100%',
    height: 210,
    borderRadius: RADIUS.md + 2,
    backgroundColor: COLORS.surfaceSoft,
  },
  aksiyonSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.md,
  },
  geriButon: {
    paddingHorizontal: SPACING.md + 2,
    paddingVertical: 9,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  geriButonMetni: {
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    color: COLORS.primary,
  },
  favoriButon: {
    paddingHorizontal: SPACING.md + 2,
    paddingVertical: 9,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  favoriButonAktif: {
    backgroundColor: COLORS.favorite + '16',
    borderColor: COLORS.favorite + '55',
  },
  favoriButonMetni: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  favoriButonMetniAktif: {
    color: COLORS.favorite,
  },
  baslikKart: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md + 2,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  ulkeRozet: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.pill,
    marginBottom: SPACING.sm,
  },
  ulkeRozetMetni: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
    color: COLORS.primary,
  },
  baslik: {
    fontSize: FONT_SIZES.xl + 1,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  aciklama: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginTop: 6,
  },
  metaSatir: {
    flexDirection: 'row',
    gap: SPACING.sm + 2,
    marginTop: SPACING.md + 2,
  },
  metaKutu: {
    flex: 1,
    backgroundColor: COLORS.surfaceSoft,
    borderRadius: RADIUS.sm + 2,
    paddingVertical: SPACING.sm + 2,
    paddingHorizontal: SPACING.sm,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  metaEtiket: {
    fontSize: 11,
    color: COLORS.textMuted,
    fontWeight: '600',
  },
  metaDeger: {
    fontSize: FONT_SIZES.md,
    color: COLORS.primary,
    fontWeight: '800',
    marginTop: 2,
  },
  bolumKart: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md + 2,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  bolumBaslik: {
    fontSize: FONT_SIZES.lg - 1,
    fontWeight: '800',
    color: COLORS.primary,
    marginBottom: SPACING.sm + 2,
  },
  listeSatir: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 5,
    gap: SPACING.sm,
  },
  maddeIsareti: {
    fontSize: FONT_SIZES.base,
    fontWeight: '800',
    color: COLORS.accent,
    lineHeight: 20,
  },
  listeMetni: {
    flex: 1,
    fontSize: FONT_SIZES.md,
    color: COLORS.textPrimary,
    lineHeight: 20,
  },
  adimSatir: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 7,
    gap: SPACING.sm + 2,
  },
  adimNumara: {
    width: 24,
    height: 24,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  adimNumaraMetni: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '800',
    color: COLORS.surface,
  },
  adimMetni: {
    flex: 1,
    fontSize: FONT_SIZES.md,
    color: COLORS.textPrimary,
    lineHeight: 21,
  },
});