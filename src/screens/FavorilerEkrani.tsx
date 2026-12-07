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
    backgroundColor: '#F6F7F9',
  },
  ustAlan: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 8,
  },
  ustBaslik: {
    color: '#1E3A5F',
    fontSize: 20,
    fontWeight: '800',
  },
  altBaslik: {
    color: '#475569',
    fontSize: 13,
    marginTop: 2,
  },
  listeIcerik: {
    padding: 16,
    paddingTop: 8,
    paddingBottom: 24,
    gap: 12,
  },
  bosAlani: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  bosIkon: {
    fontSize: 36,
    color: '#DC2626',
    marginBottom: 8,
  },
  bosBaslik: {
    fontSize: 17,
    fontWeight: '700',
    color: '#18202C',
    marginBottom: 6,
  },
  bosAciklama: {
    fontSize: 13,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 19,
  },
  kesfetButon: {
    backgroundColor: '#1E3A5F',
    borderRadius: 10,
    paddingHorizontal: 18,
    paddingVertical: 11,
    marginTop: 16,
  },
  kesfetButonMetni: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});