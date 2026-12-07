import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { TarifKarti } from '../components/TarifKarti';
import { KaynakUlke, Tarif } from '../types';

type FiltreUlke = 'Tümü' | KaynakUlke;

const FILTRE_ULKELERI: FiltreUlke[] = [
  'Tümü',
  'Türkiye',
  'İtalya',
  'Meksika',
  'Japonya',
];

interface KesfetEkraniProps {
  tarifler: Tarif[];
  favoriIdler: string[];
  onTarifSec: (tarif: Tarif) => void;
  onFavoriToggle: (tarifId: string) => void;
  onApiTarifCek?: () => void;
  apiYukleniyor?: boolean;
  apiDurumMesaji?: string;
}

export const KesfetEkrani: React.FC<KesfetEkraniProps> = ({
  tarifler,
  favoriIdler,
  onTarifSec,
  onFavoriToggle,
  onApiTarifCek,
  apiYukleniyor = false,
  apiDurumMesaji = '',
}) => {
  const [seciliUlke, setSeciliUlke] = useState<FiltreUlke>('Tümü');
  const [aramaMetni, setAramaMetni] = useState<string>('');

  const filtrelenmisTarifler = useMemo(() => {
    const aranan = aramaMetni.trim().toLowerCase();

    return tarifler.filter((tarif) => {
      const ulkeUygun = seciliUlke === 'Tümü' || tarif.ulke === seciliUlke;
      const metinUygun =
        !aranan ||
        tarif.ad.toLowerCase().includes(aranan) ||
        tarif.aciklama.toLowerCase().includes(aranan) ||
        tarif.malzemeler.some((m) => m.toLowerCase().includes(aranan));

      return ulkeUygun && metinUygun;
    });
  }, [tarifler, seciliUlke, aramaMetni]);

  const filtreleriSifirla = () => {
    setSeciliUlke('Tümü');
    setAramaMetni('');
  };

  const listeBasligi = (
    <View style={styles.ustAlan}>
      <View style={styles.baslikSatir}>
        <View style={styles.baslikSol}>
          <Text style={styles.ustBaslik}>Ana Sayfa</Text>
          <Text style={styles.altBaslik}>
            Ortak Dünyanın Farklı Lezzetleri · {filtrelenmisTarifler.length} tarif
          </Text>
        </View>
      </View>

      {apiDurumMesaji ? (
        <View style={styles.durumKutu}>
          <Text style={styles.durumMetni}>{apiDurumMesaji}</Text>
        </View>
      ) : null}

      <View style={styles.aramaKutu}>
        <Text style={styles.aramaIkon}>🔍</Text>
        <TextInput
          style={styles.aramaInput}
          placeholder="Yemek adı, açıklama veya malzeme ara..."
          placeholderTextColor="#7C8594"
          value={aramaMetni}
          onChangeText={setAramaMetni}
          autoCapitalize="none"
        />
        {aramaMetni.length > 0 && (
          <TouchableOpacity
            onPress={() => setAramaMetni('')}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Text style={styles.temizleButon}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {onApiTarifCek && (
        <TouchableOpacity
          style={[styles.apiButon, apiYukleniyor && styles.apiButonPasif]}
          onPress={onApiTarifCek}
          disabled={apiYukleniyor}
          activeOpacity={0.75}
        >
          {apiYukleniyor ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <Text style={styles.apiButonMetni}>+ API'den Çek</Text>
          )}
        </TouchableOpacity>
      )}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filtreSatir}
      >
        {FILTRE_ULKELERI.map((ulke) => {
          const aktif = seciliUlke === ulke;
          return (
            <TouchableOpacity
              key={ulke}
              style={[styles.filtreChip, aktif && styles.filtreChipAktif]}
              onPress={() => setSeciliUlke(ulke)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.filtreChipMetni,
                  aktif && styles.filtreChipMetniAktif,
                ]}
              >
                {ulke}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {filtrelenmisTarifler.length === 0 ? (
        <>
          {listeBasligi}
          <View style={styles.bosAlani}>
            <Text style={styles.bosBaslik}>Eşleşen tarif bulunamadı</Text>
            <Text style={styles.bosAciklama}>
              Farklı bir ülke seçmeyi veya arama kelimesini değiştirmeyi dene.
            </Text>
            <TouchableOpacity
              style={styles.sifirlaButon}
              onPress={filtreleriSifirla}
              activeOpacity={0.85}
            >
              <Text style={styles.sifirlaButonMetni}>Filtreleri Sıfırla</Text>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        <FlatList
          data={filtrelenmisTarifler}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={listeBasligi}
          extraData={{ favoriIdler, seciliUlke, aramaMetni }}
          contentContainerStyle={styles.listeIcerik}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TarifKarti
              tarif={item}
              favorideMi={favoriIdler.includes(item.id)}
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
    paddingTop: 14,
    paddingBottom: 6,
  },
  baslikSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 8,
  },
  baslikSol: {
    flex: 1,
  },
  ustBaslik: {
    color: '#1E3A5F',
    fontSize: 20,
    fontWeight: '800',
  },
  altBaslik: {
    color: '#475569',
    fontSize: 12,
    marginTop: 2,
  },
  apiButon: {
    backgroundColor: '#1E3A5F',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    alignSelf: 'flex-start',
  },
  apiButonPasif: {
    opacity: 0.75,
  },
  apiButonMetni: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  durumKutu: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 10,
  },
  durumMetni: {
    color: '#1E3A5F',
    fontSize: 12,
    fontWeight: '600',
  },
  aramaKutu: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E9F0',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 42,
    marginBottom: 10,
  },
  aramaIkon: {
    fontSize: 14,
    marginRight: 8,
  },
  aramaInput: {
    flex: 1,
    fontSize: 14,
    color: '#18202C',
  },
  temizleButon: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '700',
    paddingLeft: 8,
  },
  filtreSatir: {
    flexDirection: 'row',
    gap: 8,
    paddingBottom: 4,
  },
  filtreChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E9F0',
  },
  filtreChipAktif: {
    backgroundColor: '#1E3A5F',
    borderColor: '#1E3A5F',
  },
  filtreChipMetni: {
    fontSize: 13,
    fontWeight: '600',
    color: '#475569',
  },
  filtreChipMetniAktif: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  listeIcerik: {
    padding: 16,
    paddingTop: 4,
    paddingBottom: 24,
    gap: 12,
  },
  bosAlani: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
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
  sifirlaButon: {
    backgroundColor: '#1E3A5F',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginTop: 14,
  },
  sifirlaButonMetni: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});