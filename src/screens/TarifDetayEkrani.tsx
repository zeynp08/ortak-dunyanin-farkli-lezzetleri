import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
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
    backgroundColor: '#F6F7F9',
  },
  icerik: {
    padding: 16,
    paddingBottom: 28,
    gap: 14,
  },
  gorsel: {
    width: '100%',
    height: 210,
    borderRadius: 16,
    backgroundColor: '#E2E8F0',
  },
  aksiyonSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  geriButon: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  geriButonMetni: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E3A5F',
  },
  favoriButon: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  favoriButonAktif: {
    backgroundColor: '#FEE2E2',
    borderColor: '#FCA5A5',
  },
  favoriButonMetni: {
    fontSize: 13,
    fontWeight: '700',
    color: '#18202C',
  },
  favoriButonMetniAktif: {
    color: '#DC2626',
  },
  baslikKart: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E9F0',
  },
  ulkeRozet: {
    alignSelf: 'flex-start',
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 8,
  },
  ulkeRozetMetni: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E3A5F',
  },
  baslik: {
    fontSize: 21,
    fontWeight: '800',
    color: '#18202C',
  },
  aciklama: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
    marginTop: 6,
  },
  metaSatir: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },
  metaKutu: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E9F0',
  },
  metaEtiket: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '600',
  },
  metaDeger: {
    fontSize: 14,
    color: '#1E3A5F',
    fontWeight: '800',
    marginTop: 2,
  },
  bolumKart: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E9F0',
  },
  bolumBaslik: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1E3A5F',
    marginBottom: 10,
  },
  listeSatir: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 5,
    gap: 8,
  },
  maddeIsareti: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1E3A5F',
    lineHeight: 20,
  },
  listeMetni: {
    flex: 1,
    fontSize: 14,
    color: '#18202C',
    lineHeight: 20,
  },
  adimSatir: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 7,
    gap: 10,
  },
  adimNumara: {
    width: 24,
    height: 24,
    borderRadius: 999,
    backgroundColor: '#1E3A5F',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  adimNumaraMetni: {
    fontSize: 12,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  adimMetni: {
    flex: 1,
    fontSize: 14,
    color: '#18202C',
    lineHeight: 21,
  },
});