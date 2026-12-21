import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';
import { KaynakUlke, Tarif } from '../types';

interface ProfilEkraniProps {
  kullaniciEposta: string;
  tarifler: Tarif[];
  favoriIdler: string[];
  onTarifEklemeyeGit?: () => void;
  onFavorilereGit?: () => void;
  onCikisYap?: () => void;
}

const ULKELER: KaynakUlke[] = ['Türkiye', 'İtalya', 'Meksika', 'Japonya'];

export const ProfilEkrani: React.FC<ProfilEkraniProps> = ({
  kullaniciEposta,
  tarifler,
  favoriIdler,
  onTarifEklemeyeGit,
  onFavorilereGit,
  onCikisYap,
}) => {
  const kullaniciTarifleri = tarifler.filter(
    (tarif) => tarif.kaynak === 'firestore'
  );
  const misafirMi = kullaniciEposta === 'misafir@ortaklezzetler.app';

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.icerik}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.profilKart}>
          <View style={styles.avatar}>
            <Text style={styles.avatarMetni}>🍽️</Text>
          </View>
          <Text style={styles.isim}>
            {misafirMi ? 'Misafir Kullanıcı' : kullaniciEposta}
          </Text>
          <Text style={styles.altBaslik}>
            {misafirMi
              ? 'Misafir Oturumu • Ortak Dünyanın Farklı Lezzetleri'
              : `Aktif Hesap: ${kullaniciEposta}`}
          </Text>
          <Text style={styles.aciklama}>
            4 farklı ülke mutfağından seçkileri keşfet, favorilerine ekle ve
            kendi tariflerini koleksiyona dahil et.
          </Text>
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

        <View style={styles.bolumKart}>
          <Text style={styles.bolumBaslik}>Ülke Mutfakları Dağılımı</Text>

          {ULKELER.map((ulke) => {
            const adet = tarifler.filter((t) => t.ulke === ulke).length;
            return (
              <View key={ulke} style={styles.ulkeSatir}>
                <Text style={styles.ulkeAdi}>{ulke}</Text>
                <View style={styles.rozet}>
                  <Text style={styles.rozetMetni}>{adet} tarif</Text>
                </View>
              </View>
            );
          })}
        </View>

        <View style={styles.aksiyonSatir}>
          {onTarifEklemeyeGit && (
            <TouchableOpacity
              style={styles.birincilButon}
              onPress={onTarifEklemeyeGit}
              activeOpacity={0.85}
            >
              <Text style={styles.birincilButonMetni}>+ Yeni Tarif Ekle</Text>
            </TouchableOpacity>
          )}

          {onFavorilereGit && (
            <TouchableOpacity
              style={styles.ikincilButon}
              onPress={onFavorilereGit}
              activeOpacity={0.85}
            >
              <Text style={styles.ikincilButonMetni}>Favorileri Gör</Text>
            </TouchableOpacity>
          )}
        </View>

        {onCikisYap && (
          <TouchableOpacity
            style={styles.cikisButon}
            onPress={onCikisYap}
            activeOpacity={0.85}
          >
            <Text style={styles.cikisButonMetni}>Çıkış Yap</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  icerik: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg + 4,
    paddingBottom: SPACING.xl,
    gap: SPACING.md + 2,
  },
  profilKart: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md + 2,
    padding: SPACING.lg + 2,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm + 2,
  },
  avatarMetni: {
    fontSize: 28,
  },
  isim: {
    fontSize: FONT_SIZES.lg + 2,
    fontWeight: '800',
    color: COLORS.primary,
    textAlign: 'center',
  },
  altBaslik: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
    textAlign: 'center',
  },
  aciklama: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    textAlign: 'center',
    lineHeight: 19,
    marginTop: SPACING.sm,
  },
  istatistikSatir: {
    flexDirection: 'row',
    gap: SPACING.sm + 2,
  },
  istatistikKart: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    paddingVertical: SPACING.md + 2,
    paddingHorizontal: SPACING.sm + 2,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  istatistikSayi: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '800',
    color: COLORS.primary,
  },
  istatistikEtiket: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    fontWeight: '600',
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
    fontSize: FONT_SIZES.base,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm + 2,
  },
  ulkeSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.sm + 1,
    borderTopWidth: 1,
    borderTopColor: COLORS.surfaceSoft,
  },
  ulkeAdi: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  rozet: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.pill,
  },
  rozetMetni: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
    color: COLORS.primary,
  },
  aksiyonSatir: {
    flexDirection: 'row',
    gap: SPACING.sm + 2,
  },
  birincilButon: {
    flex: 1,
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.sm,
    paddingVertical: SPACING.md + 1,
    alignItems: 'center',
  },
  birincilButonMetni: {
    color: COLORS.surface,
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
  },
  ikincilButon: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.sm,
    paddingVertical: SPACING.md + 1,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  ikincilButonMetni: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
  },
  cikisButon: {
    backgroundColor: COLORS.danger + '12',
    borderRadius: RADIUS.sm,
    paddingVertical: SPACING.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.danger + '40',
  },
  cikisButonMetni: {
    color: COLORS.danger,
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
  },
});