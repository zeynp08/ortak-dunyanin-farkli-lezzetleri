import React, { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { loginUser, registerUser } from '../authService';
import { COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';

interface GirisEkraniProps {
  onGirisBasarili: (eposta: string) => void;
}

export const GirisEkrani: React.FC<GirisEkraniProps> = ({
  onGirisBasarili,
}) => {
  const [kayitModu, setKayitModu] = useState<boolean>(false);
  const [eposta, setEposta] = useState<string>('');
  const [sifre, setSifre] = useState<string>('');
  const [hataMesaji, setHataMesaji] = useState<string>('');
  const [yukleniyor, setYukleniyor] = useState<boolean>(false);

  const formuGonder = async () => {
    if (yukleniyor) return;

    const temizEposta = eposta.trim();
    const temizSifre = sifre.trim();

    if (!temizEposta || !temizEposta.includes('@')) {
      setHataMesaji('Geçerli bir e-posta adresi girmelisin.');
      return;
    }

    if (temizSifre.length < 6) {
      setHataMesaji('Şifre en az 6 karakter olmalıdır.');
      return;
    }

    setHataMesaji('');
    setYukleniyor(true);

    try {
      const user = kayitModu
        ? await registerUser(temizEposta, temizSifre)
        : await loginUser(temizEposta, temizSifre);

      onGirisBasarili(user.email ?? temizEposta);
    } catch (error: any) {
      const kod = error?.code ? ` (${error.code})` : '';
      setHataMesaji(
        kayitModu
          ? `Kayıt işlemi başarısız${kod}. Bilgilerini kontrol et.`
          : `Giriş işlemi başarısız${kod}. E-posta veya şifre hatalı.`
      );
    } finally {
      setYukleniyor(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.icerik}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <Text style={styles.baslik}>Ortak Dünyanın Farklı Lezzetleri</Text>
        <Text style={styles.altBaslik}>
          {kayitModu ? 'Yeni hesap oluştur' : 'Hesabına giriş yap'}
        </Text>

        {hataMesaji ? (
          <View style={styles.hataKutusu}>
            <Text style={styles.hataMetni}>{hataMesaji}</Text>
          </View>
        ) : null}

        <View style={styles.kart}>
          <Text style={styles.etiket}>E-posta</Text>
          <TextInput
            style={styles.input}
            placeholder="ornek@mail.com"
            placeholderTextColor={COLORS.textMuted}
            value={eposta}
            onChangeText={setEposta}
            autoCapitalize="none"
            keyboardType="email-address"
          />

          <Text style={styles.etiket}>Şifre</Text>
          <TextInput
            style={styles.input}
            placeholder="En az 6 karakter"
            placeholderTextColor={COLORS.textMuted}
            value={sifre}
            onChangeText={setSifre}
            secureTextEntry
          />

          <TouchableOpacity
            style={[styles.buton, yukleniyor && styles.butonPasif]}
            onPress={formuGonder}
            disabled={yukleniyor}
            activeOpacity={0.85}
          >
            {yukleniyor ? (
              <ActivityIndicator color={COLORS.surface} />
            ) : (
              <Text style={styles.butonMetni}>
                {kayitModu ? 'Kayıt Ol' : 'Giriş Yap'}
              </Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.gecisButon}
            onPress={() => {
              setHataMesaji('');
              setKayitModu((prev) => !prev);
            }}
          >
            <Text style={styles.gecisMetni}>
              {kayitModu
                ? 'Zaten hesabın var mı? Giriş yap'
                : 'Hesabın yok mu? Kayıt ol'}
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  icerik: { flex: 1, justifyContent: 'center', padding: SPACING.lg + 4 },
  baslik: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.xl + 2,
    fontWeight: '800',
    textAlign: 'center',
  },
  altBaslik: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.md,
    textAlign: 'center',
    marginTop: SPACING.xs,
    marginBottom: SPACING.lg + 2,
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
    padding: SPACING.lg + 2,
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
  input: {
    backgroundColor: COLORS.surfaceSoft,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md - 1,
    fontSize: FONT_SIZES.md,
    color: COLORS.textPrimary,
  },
  buton: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.sm,
    paddingVertical: SPACING.md + 2,
    alignItems: 'center',
    marginTop: SPACING.lg + 2,
  },
  butonPasif: { opacity: 0.7 },
  butonMetni: {
    color: COLORS.surface,
    fontSize: FONT_SIZES.base,
    fontWeight: '700',
  },
  gecisButon: { marginTop: SPACING.md + 2, alignItems: 'center' },
  gecisMetni: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
  },
});