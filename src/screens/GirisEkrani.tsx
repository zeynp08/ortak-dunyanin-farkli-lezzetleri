import React, { useState } from 'react';
import {
  ActivityIndicator,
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
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from 'firebase/auth';
import { RADIUS, SPACING } from '../constants/theme';
import { auth } from '../firebaseConfig';

interface GirisEkraniProps {
  onGirisBasarili?: (eposta: string) => void;
  onMisafirGiris?: () => void;
}

export const GirisEkrani: React.FC<GirisEkraniProps> = ({
  onGirisBasarili,
  onMisafirGiris,
}) => {
  const [kayitModu, setKayitModu] = useState(false);
  const [eposta, setEposta] = useState('');
  const [sifre, setSifre] = useState('');
  const [yukleniyor, setYukleniyor] = useState(false);
  const [hataMesaji, setHataMesaji] = useState('');

  const formuGonder = async () => {
    const temizEposta = eposta.trim();
    if (!temizEposta || !sifre.trim()) {
      setHataMesaji('Lütfen e-posta ve şifre alanlarını doldur.');
      return;
    }

    setYukleniyor(true);
    setHataMesaji('');

    try {
      if (kayitModu) {
        await createUserWithEmailAndPassword(auth, temizEposta, sifre);
      } else {
        await signInWithEmailAndPassword(auth, temizEposta, sifre);
      }
      onGirisBasarili?.(temizEposta);
    } catch (error: any) {
      const kod = error?.code ?? '';
      if (kod.includes('invalid-credential') || kod.includes('wrong-password')) {
        setHataMesaji('E-posta veya şifre hatalı.');
      } else if (kod.includes('email-already-in-use')) {
        setHataMesaji('Bu e-posta ile zaten bir hesap var.');
      } else if (kod.includes('weak-password')) {
        setHataMesaji('Şifre en az 6 karakter olmalı.');
      } else {
        setHataMesaji('İşlem tamamlanamadı. Bilgilerini kontrol et.');
      }
    } finally {
      setYukleniyor(false);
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
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.kart}>
            <View style={styles.baslikBlok}>
              <Text style={styles.etiket}>ORTAK DÜNYANIN FARKLI LEZZETLERİ</Text>
              <Text style={styles.baslik}>
                {kayitModu ? 'Hesap Oluştur' : 'Hoş Geldiniz'}
              </Text>
              <Text style={styles.altBaslik}>
               
              </Text>
            </View>

            <View style={styles.modSecici}>
              <TouchableOpacity
                style={[styles.modButon, !kayitModu && styles.modButonAktif]}
                onPress={() => {
                  setKayitModu(false);
                  setHataMesaji('');
                }}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.modMetni,
                    !kayitModu && styles.modMetniAktif,
                  ]}
                >
                  Giriş Yap
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.modButon, kayitModu && styles.modButonAktif]}
                onPress={() => {
                  setKayitModu(true);
                  setHataMesaji('');
                }}
                activeOpacity={0.8}
              >
                <Text
                  style={[styles.modMetni, kayitModu && styles.modMetniAktif]}
                >
                  Kayıt Ol
                </Text>
              </TouchableOpacity>
            </View>

            {hataMesaji ? (
              <View style={styles.hataKutu}>
                <Text style={styles.hataMetni}>{hataMesaji}</Text>
              </View>
            ) : null}

            <View style={styles.alan}>
              <Text style={styles.alanEtiket}>E-posta</Text>
              <TextInput
                style={styles.input}
                placeholder="ornek@mail.com"
                placeholderTextColor="#8B7C74"
                value={eposta}
                onChangeText={setEposta}
                autoCapitalize="none"
                keyboardType="email-address"
              />
            </View>

            <View style={styles.alan}>
              <Text style={styles.alanEtiket}>Şifre</Text>
              <TextInput
                style={styles.input}
                placeholder="••••••••"
                placeholderTextColor="#8B7C74"
                value={sifre}
                onChangeText={setSifre}
                secureTextEntry
              />
            </View>

            <TouchableOpacity
              style={[styles.birincilButon, yukleniyor && styles.butonPasif]}
              onPress={formuGonder}
              disabled={yukleniyor}
              activeOpacity={0.85}
            >
              {yukleniyor ? (
                <ActivityIndicator color="#FCF9F6" />
              ) : (
                <Text style={styles.birincilButonMetni}>
                  {kayitModu ? 'Kayıt Ol ve Devam Et' : 'Giriş Yap'}
                </Text>
              )}
            </TouchableOpacity>

            {onMisafirGiris && (
              <TouchableOpacity
                style={styles.misafirButon}
                onPress={onMisafirGiris}
                disabled={yukleniyor}
                activeOpacity={0.8}
              >
                <Text style={styles.misafirButonMetni}>
                  Misafir Olarak Devam Et
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EFE9E2',
  },
  flex: {
    flex: 1,
  },
  icerik: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  kart: {
    width: '100%',
    maxWidth: 440,
    alignSelf: 'center',
    backgroundColor: '#FCF9F6',
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: 'rgba(58, 29, 43, 0.14)',
    padding: SPACING.xl,
    gap: SPACING.md,
  },
  baslikBlok: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(58, 29, 43, 0.12)',
    paddingBottom: SPACING.md,
  },
  etiket: {
    color: '#7D5A50',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 6,
  },
  baslik: {
    color: '#2B191C',
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  altBaslik: {
    color: '#7A6860',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 4,
  },
  modSecici: {
    flexDirection: 'row',
    backgroundColor: '#F4EFEA',
    borderRadius: RADIUS.pill,
    padding: 3,
    borderWidth: 1,
    borderColor: 'rgba(58, 29, 43, 0.12)',
  },
  modButon: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: RADIUS.pill,
    alignItems: 'center',
  },
  modButonAktif: {
    backgroundColor: '#4A2636',
  },
  modMetni: {
    color: '#6E5E57',
    fontSize: 12,
    fontWeight: '600',
  },
  modMetniAktif: {
    color: '#FCF9F6',
    fontWeight: '700',
  },
  hataKutu: {
    backgroundColor: '#F9ECEC',
    borderWidth: 1,
    borderColor: 'rgba(138, 46, 56, 0.35)',
    borderRadius: RADIUS.md,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  hataMetni: {
    color: '#8A2E38',
    fontSize: 12,
    fontWeight: '600',
  },
  alan: {
    gap: 6,
  },
  alanEtiket: {
    color: '#2B191C',
    fontSize: 12,
    fontWeight: '700',
  },
  input: {
    backgroundColor: '#F4EFEA',
    borderWidth: 1,
    borderColor: 'rgba(58, 29, 43, 0.16)',
    borderRadius: RADIUS.md,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 14,
    color: '#2B191C',
  },
  birincilButon: {
    backgroundColor: '#4A2636',
    borderRadius: RADIUS.pill,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 4,
  },
  birincilButonMetni: {
    color: '#FCF9F6',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  misafirButon: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: 'rgba(58, 29, 43, 0.24)',
    borderRadius: RADIUS.pill,
    paddingVertical: 11,
    alignItems: 'center',
  },
  misafirButonMetni: {
    color: '#4A2636',
    fontSize: 13,
    fontWeight: '600',
  },
  butonPasif: {
    opacity: 0.65,
  },
});