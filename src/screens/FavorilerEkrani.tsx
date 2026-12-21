import React from 'react';
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { TarifKarti } from '../components/TarifKarti';
import { COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';
import { Tarif } from '../types';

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
  const favoriTarifler = tarifler.filter((tarif) =>
    favoriIdler.includes(tarif.id)
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.ustAlan}>
        <Text style={styles.ustBaslik}>Favorilerim</Text>
        <Text style={styles.altBaslik}>
          {favoriTarifler.length} kayıtlı tarif
        </Text>
      </View>

      {favoriTarifler.length === 0 ? (
        <View style={styles.bosAlani}>
          <Text style={styles.bosIkon}>♥</Text>
          <Text style={styles.bosBaslik}>Henüz favori tarifin yok</Text>
          <Text style={styles.bosAciklama}>
            Keşfet ekranındaki tarif kartlarından kalp ikonuna basarak beğendiğin
            tarifleri buraya ekleyebilirsin.
          </Text>

          {onKesfeteGit && (
            <TouchableOpacity
              style={styles.kesfetButon}
              onPress={onKesfeteGit}
              activeOpacity={0.85}
            >
              <Text style={styles.kesfetButonMetni}>Keşfet'e Git</Text>
            </TouchableOpacity>
          )}
        </View>
      ) : (
        <FlatList
          data={favoriTarifler}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listeIcerik}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TarifKarti
              tarif={item}
              favorideMi={true}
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
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md + 2,
    paddingBottom: SPACING.sm,
  },
  ustBaslik: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.xl,
    fontWeight: '800',
  },
  altBaslik: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    marginTop: 2,
  },
  listeIcerik: {
    padding: SPACING.lg,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.xl,
    gap: SPACING.md,
  },
  bosAlani: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  bosIkon: {
    fontSize: 36,
    color: COLORS.favorite,
    marginBottom: SPACING.sm,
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
  kesfetButon: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.lg + 2,
    paddingVertical: SPACING.sm + 3,
    marginTop: SPACING.lg,
  },
  kesfetButonMetni: {
    color: COLORS.surface,
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
  },
});