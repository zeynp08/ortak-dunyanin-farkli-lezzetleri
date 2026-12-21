import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';
import { Tarif } from '../types';

interface TarifKartiProps {
  tarif: Tarif;
  favoriMi?: boolean;
  favorideMi?: boolean;
  onPress: (tarif: Tarif) => void;
  onFavoriToggle: (tarifId: string) => void;
}

export const TarifKarti: React.FC<TarifKartiProps> = ({
  tarif,
  favoriMi,
  favorideMi,
  onPress,
  onFavoriToggle,
}) => {
  const secili = Boolean(favoriMi ?? favorideMi);

  const kalbeBasildi = (e?: { stopPropagation?: () => void }) => {
    e?.stopPropagation?.();
    onFavoriToggle(tarif.id);
  };

  return (
    <TouchableOpacity
      style={styles.kart}
      activeOpacity={0.88}
      onPress={() => onPress(tarif)}
    >
      <Image
        key={`${tarif.id}-${tarif.gorsel}`}
        source={{ uri: tarif.gorsel }}
        style={styles.gorsel}
        resizeMode="contain"
      />

      <View style={styles.icerik}>
        <View style={styles.ustSatir}>
          <View style={styles.ulkeRozet}>
            <Text style={styles.ulkeRozetMetni}>{tarif.ulke}</Text>
          </View>

          <View style={styles.puanKutu}>
            <Text style={styles.puanMetni}>★ {tarif.puan}</Text>
            <TouchableOpacity
              style={styles.favoriButon}
              onPress={kalbeBasildi}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              activeOpacity={0.7}
            >
              <Text style={styles.favoriIkon}>{secili ? '♥' : '♡'}</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.baslik} numberOfLines={1}>
          {tarif.ad}
        </Text>

        <Text style={styles.aciklama} numberOfLines={2}>
          {tarif.aciklama}
        </Text>

        <View style={styles.altSatir}>
          <Text style={styles.metaMetni}>⏱ {tarif.sure}</Text>
          <Text style={styles.metaMetni}>🔥 {tarif.kalori}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  kart: {
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md + 2,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
    marginBottom: SPACING.md + 2,
  },
  gorsel: {
    width: '100%',
    height: 190,
    backgroundColor: COLORS.surfaceSoft,
  },
  icerik: {
    padding: SPACING.md,
  },
  ustSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  ulkeRozet: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.pill,
  },
  ulkeRozetMetni: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
  },
  puanKutu: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  puanMetni: {
    color: COLORS.rating,
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
  },
  favoriButon: {
    paddingHorizontal: SPACING.xs,
    paddingVertical: 2,
  },
  favoriIkon: {
    color: COLORS.favorite,
    fontSize: FONT_SIZES.lg - 1,
    fontWeight: '700',
  },
  baslik: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.lg - 1,
    fontWeight: '700',
    marginBottom: SPACING.xs,
  },
  aciklama: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.md,
    lineHeight: 20,
    marginBottom: SPACING.sm,
  },
  altSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.lg,
  },
  metaMetni: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
  },
});