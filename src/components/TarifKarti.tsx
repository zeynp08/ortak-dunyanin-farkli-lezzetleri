import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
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
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E9F0',
    overflow: 'hidden',
    marginBottom: 14,
  },
  gorsel: {
    width: '100%',
    height: 190,
    backgroundColor: '#F8FAFC',
  },
  icerik: {
    padding: 12,
  },
  ustSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  ulkeRozet: {
    backgroundColor: '#EBF2F7',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  ulkeRozetMetni: {
    color: '#1E3A5F',
    fontSize: 12,
    fontWeight: '700',
  },
  puanKutu: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  puanMetni: {
    color: '#D97706',
    fontSize: 13,
    fontWeight: '700',
  },
  favoriButon: {
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  favoriIkon: {
    color: '#E11D48',
    fontSize: 16,
    fontWeight: '700',
  },
  baslik: {
    color: '#18202C',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  aciklama: {
    color: '#475569',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 8,
  },
  altSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  metaMetni: {
    color: '#7C8594',
    fontSize: 12,
    fontWeight: '600',
  },
});