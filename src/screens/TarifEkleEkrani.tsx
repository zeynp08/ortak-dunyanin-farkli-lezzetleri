import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { KaynakUlke, Tarif } from '../types';

const KAYNAK_ULKELER: KaynakUlke[] = ['İtalya', 'Meksika', 'Japonya', 'Türkiye'];

const VARSAYILAN_GORSEL =
  'https://www.themealdb.com/images/media/meals/ustsqw1468250014.jpg';

interface TarifEkleEkraniProps {
  onTarifEkle: (yeniTarif: Tarif) => void;
}

export const TarifEkleEkrani: React.FC<TarifEkleEkraniProps> = ({
  onTarifEkle,
}) => {
  const [ad, setAd] = useState<string>('');
  const [ulke, setUlke] = useState<KaynakUlke>('Türkiye');
  const [aciklama, setAciklama] = useState<string>('');
  const [sure, setSure] = useState<string>('');
  const [kalori, setKalori] = useState<string>('');
  const [gorsel, setGorsel] = useState<string>('');
  const [malzemelerMetni, setMalzemelerMetni] = useState<string>('');
  const [adimlarMetni, setAdimlarMetni] = useState<string>('');
  const [hataMesaji, setHataMesaji] = useState<string>('');

  const formuDogrulaVeKaydet = () => {
    const temizAd = ad.trim();
    const temizAciklama = aciklama.trim();
    const temizSure = sure.trim();
    const temizKalori = kalori.trim();

    const malzemelerListesi = malzemelerMetni
      .split('\n')
      .map((satir) => satir.trim())
      .filter((satir) => satir.length > 0);

    const adimlarListesi = adimlarMetni
      .split('\n')
      .map((satir) => satir.trim())
      .filter((satir) => satir.length > 0);

    if (temizAd.length < 3) {
      setHataMesaji('Yemek adı en az 3 karakter olmalıdır.');
      return;
    }

    if (temizAciklama.length < 10) {
      setHataMesaji('Kısa açıklama en az 10 karakter olmalıdır.');
      return;
    }

    if (!temizSure) {
      setHataMesaji('Hazırlık süresini girmelisin (ör. 30 dk).');
      return;
    }

    if (!temizKalori) {
      setHataMesaji('Kalori bilgisini girmelisin (ör. 450 kcal).');
      return;
    }

    if (malzemelerListesi.length < 2) {
      setHataMesaji('Her satıra bir malzeme gelecek şekilde en az 2 malzeme yaz.');
      return;
    }

    if (adimlarListesi.length < 2) {
      setHataMesaji('Her satıra bir adım gelecek şekilde en az 2 hazırlık adımı yaz.');
      return;
    }

    const temizGorsel = gorsel.trim();
    if (temizGorsel && !temizGorsel.startsWith('http')) {
      setHataMesaji('Görsel bağlantısı http veya https ile başlamalıdır.');
      return;
    }

    setHataMesaji('');

    const yeniTarif: Tarif = {
      id: `tarif-${Date.now()}`,
      ulke,
      ad: temizAd,
      aciklama: temizAciklama,
      sure: temizSure,
      kalori: temizKalori,
      puan: '5.0',
      gorsel: temizGorsel || VARSAYILAN_GORSEL,
      malzemeler: malzemelerListesi,
      adimlar: adimlarListesi,
      kaynak: 'firestore',
    };

    onTarifEkle(yeniTarif);

    setAd('');
    setAciklama('');
    setSure('');
    setKalori('');
    setGorsel('');
    setMalzemelerMetni('');
    setAdimlarMetni('');

    Alert.alert('Başarılı', `"${yeniTarif.ad}" tarif listene eklendi.`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.icerik}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.ustBaslik}>Yeni Tarif Ekle</Text>
          <Text style={styles.altBaslik}>
            Kendi mutfağından bir tarifi 4 ülke koleksiyonuna ekle
          </Text>

          {hataMesaji ? (
            <View style={styles.hataKutusu}>
              <Text style={styles.hataMetni}>{hataMesaji}</Text>
            </View>
          ) : null}

          <View style={styles.kart}>
            <Text style={styles.etiket}>Ülke Mutfağı *</Text>
            <View style={styles.ulkeSatir}>
              {KAYNAK_ULKELER.map((item) => {
                const aktif = ulke === item;
                return (
                  <TouchableOpacity
                    key={item}
                    style={[styles.ulkeChip, aktif && styles.ulkeChipAktif]}
                    onPress={() => setUlke(item)}
                  >
                    <Text
                      style={[
                        styles.ulkeChipMetni,
                        aktif && styles.ulkeChipMetniAktif,
                      ]}
                    >
                      {item}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={styles.etiket}>Yemek Adı *</Text>
            <TextInput
              style={styles.input}
              placeholder="Örn: Fırında Lazanya"
              placeholderTextColor="#7C8594"
              value={ad}
              onChangeText={setAd}
            />

            <Text style={styles.etiket}>Kısa Açıklama *</Text>
            <TextInput
              style={[styles.input, styles.cokSatirliKisa]}
              placeholder="Yemeğin öne çıkan lezzetini kısaca anlat..."
              placeholderTextColor="#7C8594"
              value={aciklama}
              onChangeText={setAciklama}
              multiline
            />

            <View style={styles.yanYana}>
              <View style={styles.yarim}>
                <Text style={styles.etiket}>Süre *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Örn: 35 dk"
                  placeholderTextColor="#7C8594"
                  value={sure}
                  onChangeText={setSure}
                />
              </View>

              <View style={styles.yarim}>
                <Text style={styles.etiket}>Kalori *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Örn: 520 kcal"
                  placeholderTextColor="#7C8594"
                  value={kalori}
                  onChangeText={setKalori}
                />
              </View>
            </View>

            <Text style={styles.etiket}>Görsel URL (İsteğe Bağlı)</Text>
            <TextInput
              style={styles.input}
              placeholder="https://... (Boş bırakılırsa varsayılan görsel kullanılır)"
              placeholderTextColor="#7C8594"
              value={gorsel}
              onChangeText={setGorsel}
              autoCapitalize="none"
            />

            <Text style={styles.etiket}>Malzemeler (Her satıra 1 malzeme) *</Text>
            <TextInput
              style={[styles.input, styles.cokSatirliUzun]}
              placeholder={'200 g makarna\n2 yemek kaşığı zeytinyağı\nTuz ve karabiber'}
              placeholderTextColor="#7C8594"
              value={malzemelerMetni}
              onChangeText={setMalzemelerMetni}
              multiline
            />

            <Text style={styles.etiket}>Hazırlanış Adımları (Her satıra 1 adım) *</Text>
            <TextInput
              style={[styles.input, styles.cokSatirliUzun]}
              placeholder={'Malzemeleri hazırla.\nOrta ateşte sosu pişir.\nSıcak servis et.'}
              placeholderTextColor="#7C8594"
              value={adimlarMetni}
              onChangeText={setAdimlarMetni}
              multiline
            />

            <TouchableOpacity
              style={styles.kaydetButon}
              onPress={formuDogrulaVeKaydet}
              activeOpacity={0.85}
            >
              <Text style={styles.kaydetButonMetni}>Tarifi Kaydet</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F7F9',
  },
  flex: {
    flex: 1,
  },
  icerik: {
    padding: 16,
    paddingBottom: 24,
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
    marginBottom: 12,
  },
  hataKutusu: {
    backgroundColor: '#FEE2E2',
    borderWidth: 1,
    borderColor: '#DC2626',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  hataMetni: {
    color: '#DC2626',
    fontSize: 13,
    fontWeight: '600',
  },
  kart: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E9F0',
  },
  etiket: {
    color: '#18202C',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 6,
    marginTop: 8,
  },
  ulkeSatir: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 4,
  },
  ulkeChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: '#E5E9F0',
  },
  ulkeChipAktif: {
    backgroundColor: '#1E3A5F',
    borderColor: '#1E3A5F',
  },
  ulkeChipMetni: {
    color: '#475569',
    fontSize: 13,
    fontWeight: '600',
  },
  ulkeChipMetniAktif: {
    color: '#FFFFFF',
  },
  input: {
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: '#E5E9F0',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#18202C',
  },
  cokSatirliKisa: {
    minHeight: 70,
    textAlignVertical: 'top',
  },
  cokSatirliUzun: {
    minHeight: 96,
    textAlignVertical: 'top',
  },
  yanYana: {
    flexDirection: 'row',
    gap: 12,
  },
  yarim: {
    flex: 1,
  },
  kaydetButon: {
    backgroundColor: '#1E3A5F',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 16,
  },
  kaydetButonMetni: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});