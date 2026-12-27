import React, { useState } from 'react';
import {
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { FONT_SIZES, RADIUS, SPACING } from '../constants/theme';
import { KaynakUlke } from '../types';

interface TarifEkleEkraniProps {
  onKaydet?: (payload: {
    ulke: KaynakUlke;
    ad: string;
    aciklama: string;
    sure: string;
    kalori: string;
    gorsel: string;
    malzemeler: string[];
  }) => void;
}

const ULKELER: KaynakUlke[] = ['Türkiye', 'İtalya', 'Japonya', 'Meksika'];

const PALETTE = {
  bg: '#EFE9E2',
  surface: '#FCF9F6',
  glassSurface: 'rgba(252, 249, 246, 0.12)',
  inputBg: 'rgba(252, 249, 246, 0.45)',
  primary: '#4A2636',
  ink: '#2B191C',
  muted: '#7A6860',
  placeholder: '#9A8B82',
  border: 'rgba(58, 29, 43, 0.14)',
  borderStrong: 'rgba(58, 29, 43, 0.28)',
};

export const TarifEkleEkrani: React.FC<TarifEkleEkraniProps> = ({ onKaydet }) => {
  const [seciliUlke, setSeciliUlke] = useState<KaynakUlke>('Türkiye');
  const [ad, setAd] = useState('');
  const [aciklama, setAciklama] = useState('');
  const [sure, setSure] = useState('');
  const [kalori, setKalori] = useState('');
  const [gorsel, setGorsel] = useState('');
  const [malzemelerMetni, setMalzemelerMetni] = useState('');
  const [odakliAlan, setOdakliAlan] = useState<string | null>(null);

  const handleGonder = () => {
    const malzemeler = malzemelerMetni
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    onKaydet?.({
      ulke: seciliUlke,
      ad: ad.trim(),
      aciklama: aciklama.trim(),
      sure: sure.trim(),
      kalori: kalori.trim(),
      gorsel: gorsel.trim(),
      malzemeler,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.icerik}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.formKart}>
          <View style={styles.alan}>
            <Text style={styles.etiket}>Ülke Mutfağı *</Text>
            <View style={styles.ulkeSatir}>
              {ULKELER.map((ulke) => {
                const aktif = seciliUlke === ulke;
                return (
                  <TouchableOpacity
                    key={ulke}
                    style={[styles.ulkeKapsul, aktif && styles.ulkeKapsulAktif]}
                    onPress={() => setSeciliUlke(ulke)}
                    activeOpacity={0.82}
                  >
                    <Text
                      style={[
                        styles.ulkeMetni,
                        aktif && styles.ulkeMetniAktif,
                      ]}
                    >
                      {ulke}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          <View style={styles.alan}>
            <Text style={styles.etiket}>Yemek Adı *</Text>
            <TextInput
              value={ad}
              onChangeText={setAd}
              placeholder="Örn: Fırında Lazanya"
              placeholderTextColor={PALETTE.placeholder}
              onFocus={() => setOdakliAlan('ad')}
              onBlur={() => setOdakliAlan(null)}
              style={[
                styles.input,
                odakliAlan === 'ad' && styles.inputOdakli,
              ]}
            />
          </View>

          <View style={styles.alan}>
            <Text style={styles.etiket}>Kısa Açıklama *</Text>
            <TextInput
              value={aciklama}
              onChangeText={setAciklama}
              placeholder="Yemeğin öne çıkan lezzetini kısaca anlat..."
              placeholderTextColor={PALETTE.placeholder}
              multiline
              textAlignVertical="top"
              onFocus={() => setOdakliAlan('aciklama')}
              onBlur={() => setOdakliAlan(null)}
              style={[
                styles.input,
                styles.textarea,
                odakliAlan === 'aciklama' && styles.inputOdakli,
              ]}
            />
          </View>

          <View style={styles.ikiliSatir}>
            <View style={[styles.alan, styles.yarimAlan]}>
              <Text style={styles.etiket}>Süre *</Text>
              <TextInput
                value={sure}
                onChangeText={setSure}
                placeholder="Örn: 35 dk"
                placeholderTextColor={PALETTE.placeholder}
                onFocus={() => setOdakliAlan('sure')}
                onBlur={() => setOdakliAlan(null)}
                style={[
                  styles.input,
                  odakliAlan === 'sure' && styles.inputOdakli,
                ]}
              />
            </View>

            <View style={[styles.alan, styles.yarimAlan]}>
              <Text style={styles.etiket}>Kalori *</Text>
              <TextInput
                value={kalori}
                onChangeText={setKalori}
                placeholder="Örn: 520 kcal"
                placeholderTextColor={PALETTE.placeholder}
                onFocus={() => setOdakliAlan('kalori')}
                onBlur={() => setOdakliAlan(null)}
                style={[
                  styles.input,
                  odakliAlan === 'kalori' && styles.inputOdakli,
                ]}
              />
            </View>
          </View>

          <View style={styles.alan}>
            <Text style={styles.etiket}>Görsel URL (İsteğe Bağlı)</Text>
            <TextInput
              value={gorsel}
              onChangeText={setGorsel}
              placeholder="https://... (Boş bırakılırsa varsayılan görsel kullanılır)"
              placeholderTextColor={PALETTE.placeholder}
              onFocus={() => setOdakliAlan('gorsel')}
              onBlur={() => setOdakliAlan(null)}
              style={[
                styles.input,
                odakliAlan === 'gorsel' && styles.inputOdakli,
              ]}
            />
          </View>

          <View style={styles.alan}>
            <Text style={styles.etiket}>Malzemeler (Her satıra 1 malzeme) *</Text>
            <TextInput
              value={malzemelerMetni}
              onChangeText={setMalzemelerMetni}
              placeholder={'200 g makarna\n2 diş sarımsak\n1 yemek kaşığı zeytinyağı'}
              placeholderTextColor={PALETTE.placeholder}
              multiline
              textAlignVertical="top"
              onFocus={() => setOdakliAlan('malzemeler')}
              onBlur={() => setOdakliAlan(null)}
              style={[
                styles.input,
                styles.malzemeTextarea,
                odakliAlan === 'malzemeler' && styles.inputOdakli,
              ]}
            />
          </View>

          {onKaydet && (
            <TouchableOpacity
              style={styles.kaydetButon}
              onPress={handleGonder}
              activeOpacity={0.85}
            >
              <Text style={styles.kaydetMetni}>Tarifi Kaydet</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: PALETTE.bg,
  },
  icerik: {
    width: '100%',
    maxWidth: 920,
    alignSelf: 'center',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xl + 40,
  },
  formKart: {
    backgroundColor: PALETTE.glassSurface,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg + 4,
    borderWidth: 1,
    borderColor: PALETTE.border,
    gap: SPACING.md + 4,
  },
  alan: {
    gap: 8,
  },
  etiket: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    color: PALETTE.ink,
  },
  ulkeSatir: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  ulkeKapsul: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: RADIUS.pill,
    backgroundColor: PALETTE.inputBg,
    borderWidth: 1,
    borderColor: PALETTE.borderStrong,
    ...(Platform.OS === 'web' ? ({ cursor: 'pointer' } as any) : null),
  },
  ulkeKapsulAktif: {
    backgroundColor: PALETTE.primary,
    borderColor: PALETTE.primary,
  },
  ulkeMetni: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    color: PALETTE.ink,
  },
  ulkeMetniAktif: {
    color: PALETTE.surface,
  },
  input: {
    backgroundColor: PALETTE.inputBg,
    borderWidth: 1,
    borderColor: PALETTE.borderStrong,
    borderRadius: RADIUS.pill,
    paddingHorizontal: 18,
    paddingVertical: 13,
    fontSize: FONT_SIZES.md,
    color: PALETTE.ink,
    ...(Platform.OS === 'web'
      ? ({ outlineStyle: 'none' } as any)
      : null),
  },
  inputOdakli: {
    borderColor: PALETTE.primary,
    backgroundColor: PALETTE.surface,
  },
  textarea: {
    minHeight: 112,
    borderRadius: RADIUS.lg,
    paddingTop: 14,
  },
  malzemeTextarea: {
    minHeight: 136,
    borderRadius: RADIUS.lg,
    paddingTop: 14,
    lineHeight: 22,
  },
  ikiliSatir: {
    flexDirection: 'row',
    gap: SPACING.md,
    flexWrap: 'wrap',
  },
  yarimAlan: {
    flex: 1,
    minWidth: 220,
  },
  kaydetButon: {
    marginTop: 6,
    alignSelf: 'flex-end',
    backgroundColor: PALETTE.primary,
    paddingHorizontal: 26,
    paddingVertical: 13,
    borderRadius: RADIUS.pill,
    ...(Platform.OS === 'web' ? ({ cursor: 'pointer' } as any) : null),
  },
  kaydetMetni: {
    color: PALETTE.surface,
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
  },
});