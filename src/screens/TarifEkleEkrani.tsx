import React, { useState } from 'react';
import {
  ActivityIndicator,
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
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';
import { auth, db } from '../firebaseConfig';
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
  const [kaydediliyor, setKaydediliyor] = useState<boolean>(false);

  const formuDogrulaVeKaydet = async () => {
    if (kaydediliyor) return;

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
    setKaydediliyor(true);

    const gorselUrl = temizGorsel || VARSAYILAN_GORSEL;
    const aktifKullanici = auth.currentUser;

    try {
      const docRef = await addDoc(collection(db, 'recipes'), {
        ulke,
        ad: temizAd,
        aciklama: temizAciklama,
        sure: temizSure,
        kalori: temizKalori,
        puan: '5.0',
        gorsel: gorselUrl,
        malzemeler: malzemelerListesi,
        adimlar: adimlarListesi,
        kaynak: 'firestore',
        olusturanUid: aktifKullanici?.uid ?? null,
        olusturanEposta: aktifKullanici?.email ?? 'misafir@ortaklezzetler.app',
        createdAt: serverTimestamp(),
      });

      const yeniTarif: Tarif = {
        id: docRef.id,
        ulke,
        ad: temizAd,
        aciklama: temizAciklama,
        sure: temizSure,
        kalori: temizKalori,
        puan: '5.0',
        gorsel: gorselUrl,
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

      Alert.alert('Başarılı', `"${yeniTarif.ad}" Firestore veritabanına kaydedildi.`);
    } catch (error: any) {
      console.error('Firestore yazma hatası:', error);
      const kod = error?.code ? ` (${error.code})` : '';
      setHataMesaji(
        `Firestore kaydı başarısız${kod}. Rules/bağlantı ayarını kontrol et.`
      );
    } finally {
      setKaydediliyor(false);
    }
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
            Kendi mutfağından bir tarifi Firestore koleksiyonuna ekle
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
              placeholderTextColor={COLORS.textMuted}
              value={ad}
              onChangeText={setAd}
            />

            <Text style={styles.etiket}>Kısa Açıklama *</Text>
            <TextInput
              style={[styles.input, styles.cokSatirliKisa]}
              placeholder="Yemeğin öne çıkan lezzetini kısaca anlat..."
              placeholderTextColor={COLORS.textMuted}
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
                  placeholderTextColor={COLORS.textMuted}
                  value={sure}
                  onChangeText={setSure}
                />
              </View>

              <View style={styles.yarim}>
                <Text style={styles.etiket}>Kalori *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Örn: 520 kcal"
                  placeholderTextColor={COLORS.textMuted}
                  value={kalori}
                  onChangeText={setKalori}
                />
              </View>
            </View>

            <Text style={styles.etiket}>Görsel URL (İsteğe Bağlı)</Text>
            <TextInput
              style={styles.input}
              placeholder="https://... (Boş bırakılırsa varsayılan görsel kullanılır)"
              placeholderTextColor={COLORS.textMuted}
              value={gorsel}
              onChangeText={setGorsel}
              autoCapitalize="none"
            />

            <Text style={styles.etiket}>Malzemeler (Her satıra 1 malzeme) *</Text>
            <TextInput
              style={[styles.input, styles.cokSatirliUzun]}
              placeholder={'200 g makarna\n2 yemek kaşığı zeytinyağı\nTuz ve karabiber'}
              placeholderTextColor={COLORS.textMuted}
              value={malzemelerMetni}
              onChangeText={setMalzemelerMetni}
              multiline
            />

            <Text style={styles.etiket}>Hazırlanış Adımları (Her satıra 1 adım) *</Text>
            <TextInput
              style={[styles.input, styles.cokSatirliUzun]}
              placeholder={'Malzemeleri hazırla.\nOrta ateşte sosu pişir.\nSıcak servis et.'}
              placeholderTextColor={COLORS.textMuted}
              value={adimlarMetni}
              onChangeText={setAdimlarMetni}
              multiline
            />

            <TouchableOpacity
              style={[styles.kaydetButon, kaydediliyor && styles.kaydetButonPasif]}
              onPress={formuDogrulaVeKaydet}
              disabled={kaydediliyor}
              activeOpacity={0.85}
            >
              {kaydediliyor ? (
                <ActivityIndicator color={COLORS.surface} />
              ) : (
                <Text style={styles.kaydetButonMetni}>Tarifi Kaydet</Text>
              )}
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  flex: { flex: 1 },
  icerik: { padding: SPACING.lg, paddingBottom: SPACING.xl },
  ustBaslik: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.xl,
    fontWeight: '800',
  },
  altBaslik: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    marginTop: 2,
    marginBottom: SPACING.md,
  },
  hataKutusu: {
    backgroundColor: COLORS.danger + '18',
    borderWidth: 1,
    borderColor: COLORS.danger,
    borderRadius: RADIUS.sm,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  hataMetni: {
    color: COLORS.danger,
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
  },
  kart: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md + 2,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  etiket: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    marginBottom: 6,
    marginTop: SPACING.sm,
  },
  ulkeSatir: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  ulkeChip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 7,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surfaceSoft,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  ulkeChipAktif: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  ulkeChipMetni: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
  },
  ulkeChipMetniAktif: { color: COLORS.surface },
  input: {
    backgroundColor: COLORS.surfaceSoft,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
    fontSize: FONT_SIZES.md,
    color: COLORS.textPrimary,
  },
  cokSatirliKisa: { minHeight: 70, textAlignVertical: 'top' },
  cokSatirliUzun: { minHeight: 96, textAlignVertical: 'top' },
  yanYana: { flexDirection: 'row', gap: SPACING.md },
  yarim: { flex: 1 },
  kaydetButon: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.sm,
    paddingVertical: SPACING.md + 2,
    alignItems: 'center',
    marginTop: SPACING.lg,
  },
  kaydetButonPasif: { opacity: 0.7 },
  kaydetButonMetni: {
    color: COLORS.surface,
    fontSize: FONT_SIZES.base,
    fontWeight: '700',
  },
});