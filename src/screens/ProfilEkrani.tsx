import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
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
    backgroundColor: '#F6F7F9',
  },
  icerik: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 24,
    gap: 14,
  },
  profilKart: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E9F0',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 999,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  avatarMetni: {
    fontSize: 28,
  },
  isim: {
    fontSize: 19,
    fontWeight: '800',
    color: '#1E3A5F',
    textAlign: 'center',
  },
  altBaslik: {
    fontSize: 13,
    fontWeight: '600',
    color: '#475569',
    marginTop: 4,
    textAlign: 'center',
  },
  aciklama: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 19,
    marginTop: 8,
  },
  istatistikSatir: {
    flexDirection: 'row',
    gap: 10,
  },
  istatistikKart: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E9F0',
  },
  istatistikSayi: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1E3A5F',
  },
  istatistikEtiket: {
    fontSize: 12,
    color: '#475569',
    fontWeight: '600',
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
    fontSize: 15,
    fontWeight: '700',
    color: '#18202C',
    marginBottom: 10,
  },
  ulkeSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 9,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  ulkeAdi: {
    fontSize: 14,
    fontWeight: '600',
    color: '#18202C',
  },
  rozet: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  rozetMetni: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E3A5F',
  },
  aksiyonSatir: {
    flexDirection: 'row',
    gap: 10,
  },
  birincilButon: {
    flex: 1,
    backgroundColor: '#1E3A5F',
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
  },
  birincilButonMetni: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  ikincilButon: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1E3A5F',
  },
  ikincilButonMetni: {
    color: '#1E3A5F',
    fontSize: 14,
    fontWeight: '700',
  },
  cikisButon: {
    backgroundColor: '#FEF2F2',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  cikisButonMetni: {
    color: '#DC2626',
    fontSize: 14,
    fontWeight: '700',
  },
});