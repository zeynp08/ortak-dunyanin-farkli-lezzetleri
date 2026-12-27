import React from 'react';
import {
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { FONT_SIZES, RADIUS, SPACING } from '../constants/theme';
import { Tarif } from '../types';

interface ProfilEkraniProps {
  kullaniciEposta: string;
  tarifler: Tarif[];
  favoriIdler: string[];
  onTarifEklemeyeGit?: () => void;
  onFavorilereGit?: () => void;
  onCikisYap?: () => void;
}

const PALETTE = {
  bg: '#EFE9E2',
  surface: '#FCF9F6',
  glassSurface: 'rgba(252, 249, 246, 0.12)',
  surfaceSoft: 'rgba(244, 239, 234, 0.24)',
  primary: '#4A2636',
  ink: '#2B191C',
  muted: '#7A6860',
  softInk: '#8B7C74',
  border: 'rgba(58, 29, 43, 0.12)',
  borderStrong: 'rgba(58, 29, 43, 0.26)',
  dangerBg: '#F9ECEC',
  dangerBorder: 'rgba(138, 46, 56, 0.35)',
  dangerInk: '#8A2E38',
};

export const ProfilEkrani: React.FC<ProfilEkraniProps> = ({
  kullaniciEposta,
  tarifler,
  favoriIdler,
  onFavorilereGit,
  onCikisYap,
}) => {
  const kullaniciTarifleri = tarifler.filter((t) => t.kaynak === 'firestore');
  const misafirMi = kullaniciEposta === 'misafir@ortaklezzetler.app';

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.icerik}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.bolumBaslikKutu}>
          <View style={styles.baslikAltSatir}>
            <Text style={styles.ustBaslik}>Profilim</Text>
            <Text style={styles.ayiriciNokta}>·</Text>
            <Text style={styles.altBaslik}>Ortak Dünyanın Farklı Lezzetleri</Text>
          </View>
        </View>

        <View style={styles.profilKart}>
          <View style={styles.avatar}>
            <Text style={styles.avatarMetni}>🍽️</Text>
          </View>
          <Text style={styles.isim}>
            {misafirMi ? 'Misafir Kullanıcı' : kullaniciEposta}
          </Text>
          <Text style={styles.kartAltBaslik}>
            {misafirMi
              ? 'Misafir Oturumu · Ortak Dünyanın Farklı Lezzetleri'
              : `Aktif Hesap: ${kullaniciEposta}`}
          </Text>
          <Text style={styles.aciklama}>Favorilerim ve Kendi Tariflerim</Text>
        </View>

        <View style={styles.istatistikSatir}>
          <View style={styles.istatistikKart}>
            <Text style={styles.istatistikSayi}>{tarifler.length}</Text>
            <Text style={styles.istatistikEtiket}>Toplam Tarif</Text>
          </View>

          <View style={styles.istatistikKart}>
            <Text style={styles.istatistikSayi}>{favoriIdler.length}</Text>
            <Text style={styles.istatistikEtiket}>Favori</Text>
          </View>

          <View style={styles.istatistikKart}>
            <Text style={styles.istatistikSayi}>{kullaniciTarifleri.length}</Text>
            <Text style={styles.istatistikEtiket}>Eklediğim</Text>
          </View>
        </View>

        <View style={styles.aksiyonSatir}>
          {onFavorilereGit && (
            <TouchableOpacity
              style={styles.ikincilButon}
              onPress={onFavorilereGit}
              activeOpacity={0.85}
            >
              <Text style={styles.ikincilButonMetni}>Favorileri Gör</Text>
            </TouchableOpacity>
          )}

          {onCikisYap && (
            <TouchableOpacity
              style={styles.cikisButon}
              onPress={onCikisYap}
              activeOpacity={0.85}
            >
              <Text style={styles.cikisButonMetni}>Çıkış Yap</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PALETTE.bg },
  icerik: {
    width: '100%',
    maxWidth: 860,
    alignSelf: 'center',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg + 4,
    paddingBottom: SPACING.xl + 36,
    gap: SPACING.md + 4,
  },
  bolumBaslikKutu: {
    borderBottomWidth: 1,
    borderBottomColor: PALETTE.border,
    paddingTop: 4,
    paddingBottom: SPACING.md,
  },
  baslikAltSatir: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
    flexWrap: 'wrap',
  },
  ustBaslik: {
    color: PALETTE.ink,
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  ayiriciNokta: { color: '#9C857B', fontSize: 16 },
  altBaslik: { color: PALETTE.muted, fontSize: 13, fontWeight: '500' },
  profilKart: {
    backgroundColor: PALETTE.glassSurface,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg + 2,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: PALETTE.border,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: RADIUS.pill,
    backgroundColor: PALETTE.glassSurface,
    borderWidth: 1,
    borderColor: PALETTE.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm + 2,
  },
  avatarMetni: { fontSize: 28 },
  isim: {
    fontSize: FONT_SIZES.lg + 2,
    fontWeight: '800',
    color: PALETTE.ink,
    textAlign: 'center',
  },
  kartAltBaslik: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: PALETTE.muted,
    marginTop: SPACING.xs,
    textAlign: 'center',
  },
  aciklama: {
    fontSize: FONT_SIZES.sm,
    color: PALETTE.softInk,
    textAlign: 'center',
    lineHeight: 19,
    marginTop: SPACING.sm,
    maxWidth: 460,
  },
  istatistikSatir: { flexDirection: 'row', gap: SPACING.sm + 2 },
  istatistikKart: {
    flex: 1,
    backgroundColor: PALETTE.glassSurface,
    borderRadius: RADIUS.lg,
    paddingVertical: SPACING.md + 2,
    paddingHorizontal: SPACING.sm + 2,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: PALETTE.border,
  },
  istatistikSayi: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '800',
    color: PALETTE.primary,
  },
  istatistikEtiket: {
    fontSize: FONT_SIZES.xs,
    color: PALETTE.muted,
    fontWeight: '600',
    marginTop: 2,
  },
  aksiyonSatir: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: SPACING.sm + 2,
    paddingTop: SPACING.xs,
  },
  ikincilButon: {
    width: 190,
    backgroundColor: PALETTE.surface,
    borderRadius: RADIUS.pill,
    paddingVertical: SPACING.md + 1,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: PALETTE.borderStrong,
    ...(Platform.OS === 'web' ? ({ cursor: 'pointer' } as any) : null),
  },
  ikincilButonMetni: {
    color: PALETTE.primary,
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
  },
  cikisButon: {
    width: 190,
    backgroundColor: PALETTE.dangerBg,
    borderRadius: RADIUS.pill,
    paddingVertical: SPACING.md + 1,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: PALETTE.dangerBorder,
    ...(Platform.OS === 'web' ? ({ cursor: 'pointer' } as any) : null),
  },
  cikisButonMetni: {
    color: PALETTE.dangerInk,
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
  },
});