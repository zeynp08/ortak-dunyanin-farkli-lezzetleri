import React from 'react';
import {
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { FONT_SIZES, RADIUS, SPACING } from '../constants/theme';
import { Tarif } from '../types';

interface TarifKartiProps {
  tarif: Tarif;
  favorideMi?: boolean;
  onPress: () => void;
  onFavoriToggle?: () => void;
}

const PALETTE = {
  surface: '#FCF9F6',
  glassSurface: 'rgba(252, 249, 246, 0.48)',
  bgWarm: '#EFE9E2',
  primary: '#4A2636',
  primarySoft: 'rgba(74, 38, 54, 0.10)',
  ink: '#2B191C',
  muted: '#7A6860',
  amber: '#C48A2A',
  heart: '#9E3B58',
  border: 'rgba(58, 29, 43, 0.14)',
};

export const TarifKarti: React.FC<TarifKartiProps> = ({
  tarif,
  favorideMi = false,
  onPress,
  onFavoriToggle,
}) => {
  return (
    <TouchableOpacity
      style={styles.kart}
      onPress={onPress}
      activeOpacity={0.86}
    >
      <View style={styles.gorselKutu}>
        <Image
          source={{ uri: tarif.gorsel }}
          style={styles.gorsel}
          resizeMode="cover"
        />
      </View>

      <View style={styles.govde}>
        <View style={styles.ustSatir}>
          <View style={styles.ulkeRozet}>
            <Text style={styles.ulkeRozetMetni}>{tarif.ulke}</Text>
          </View>

          <View style={styles.sagMeta}>
            <Text style={styles.puanMetni}>★ {tarif.puan}</Text>
            {onFavoriToggle && (
              <TouchableOpacity
                onPress={(e) => {
                  e.stopPropagation?.();
                  onFavoriToggle();
                }}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                activeOpacity={0.75}
                style={styles.kalpButon}
              >
                <Text
                  style={[
                    styles.kalpIkon,
                    favorideMi ? styles.kalpAktif : styles.kalpPasif,
                  ]}
                >
                  {favorideMi ? '♥' : '♡'}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        <Text style={styles.baslik} numberOfLines={1}>
          {tarif.ad}
        </Text>

        <Text style={styles.aciklama} numberOfLines={2}>
          {tarif.aciklama}
        </Text>

        <View style={styles.altMeta}>
          <Text style={styles.metaMetni}>🕒 {tarif.sure}</Text>
          <Text style={styles.metaMetni}>🔥 {tarif.kalori}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  kart: {
    width: '100%',
    backgroundColor: PALETTE.glassSurface,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: PALETTE.border,
    overflow: 'hidden',
    ...(Platform.OS === 'web' ? ({ cursor: 'pointer' } as any) : null),
  },
  gorselKutu: {
    width: '100%',
    height: 210,
    backgroundColor: PALETTE.bgWarm,
    overflow: 'hidden',
  },
  gorsel: {
    width: '100%',
    height: '100%',
  },
  govde: {
    padding: SPACING.md,
    gap: 8,
    backgroundColor: PALETTE.surface,
  },
  ustSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  ulkeRozet: {
    backgroundColor: PALETTE.primarySoft,
    borderWidth: 1,
    borderColor: 'rgba(74, 38, 54, 0.18)',
    borderRadius: RADIUS.pill,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  ulkeRozetMetni: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
    color: PALETTE.primary,
  },
  sagMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  puanMetni: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    color: PALETTE.amber,
  },
  kalpButon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  kalpIkon: {
    fontSize: 16,
    lineHeight: 18,
  },
  kalpAktif: {
    color: PALETTE.heart,
  },
  kalpPasif: {
    color: PALETTE.muted,
  },
  baslik: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: PALETTE.ink,
    letterSpacing: -0.2,
  },
  aciklama: {
    fontSize: FONT_SIZES.sm,
    color: PALETTE.muted,
    lineHeight: 20,
  },
  altMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingTop: 4,
  },
  metaMetni: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
    color: PALETTE.muted,
  },
});