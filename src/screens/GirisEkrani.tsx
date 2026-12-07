import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

interface GirisEkraniProps {
  onGirisBasarili: (eposta: string) => void;
}

export const GirisEkrani: React.FC<GirisEkraniProps> = ({
  onGirisBasarili,
}) => {
  const [eposta, setEposta] = useState<string>('');
  const [sifre, setSifre] = useState<string>('');
  const [sifreGizli, setSifreGizli] = useState<boolean>(true);
  const [hataMesaji, setHataMesaji] = useState<string>('');

  const girisKontrolEt = () => {
    const temizEposta = eposta.trim();

    if (!temizEposta || !sifre.trim()) {
      setHataMesaji('Lütfen e-posta ve şifre alanlarını doldur.');
      return;
    }

    if (!temizEposta.includes('@') || !temizEposta.includes('.')) {
      setHataMesaji('Lütfen geçerli bir e-posta adresi gir.');
      return;
    }

    if (sifre.length < 4) {
      setHataMesaji('Şifre en az 4 karakter olmalı.');
      return;
    }

    setHataMesaji('');
    onGirisBasarili(temizEposta);
  };

  const misafirGiris = () => {
    setHataMesaji('');
    onGirisBasarili('misafir@ortaklezzetler.app');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.icerik}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.ustBolum}>
          <View style={styles.rozet}>
            <Text style={styles.rozetMetni}>4 Ülke • 12 Tarif</Text>
          </View>
          <Text style={styles.uygulamaAdi}>Ortak Dünyanın Farklı Lezzetleri</Text>
          <Text style={styles.altBaslik}>
            Dünya mutfaklarından tarifleri keşfetmek ve kendi mutfak defterini
            oluşturmak için giriş yap.
          </Text>
        </View>

        <View style={styles.kart}>
          <Text style={styles.kartBaslik}>Giriş Yap</Text>

          <View style={styles.alanGrubu}>
            <Text style={styles.etiket}>E-posta</Text>
            <TextInput
              style={styles.girdi}
              placeholder="ornek@mail.com"
              placeholderTextColor="#94A3B8"
              value={eposta}
              onChangeText={(text) => {
                setEposta(text);
                if (hataMesaji) setHataMesaji('');
              }}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          <View style={styles.alanGrubu}>
            <View style={styles.etiketSatir}>
              <Text style={styles.etiket}>Şifre</Text>
              <TouchableOpacity
                onPress={() => setSifreGizli((onceki) => !onceki)}
                activeOpacity={0.75}
              >
                <Text style={styles.gosterGizleMetni}>
                  {sifreGizli ? 'Göster' : 'Gizle'}
                </Text>
              </TouchableOpacity>
            </View>
            <TextInput
              style={styles.girdi}
              placeholder="••••••••"
              placeholderTextColor="#94A3B8"
              value={sifre}
              onChangeText={(text) => {
                setSifre(text);
                if (hataMesaji) setHataMesaji('');
              }}
              secureTextEntry={sifreGizli}
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          {hataMesaji ? (
            <View style={styles.hataKutu}>
              <Text style={styles.hataMetni}>{hataMesaji}</Text>
            </View>
          ) : null}

          <TouchableOpacity
            style={styles.girisButon}
            onPress={girisKontrolEt}
            activeOpacity={0.85}
          >
            <Text style={styles.girisButonMetni}>Giriş Yap</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.misafirButon}
            onPress={misafirGiris}
            activeOpacity={0.8}
          >
            <Text style={styles.misafirButonMetni}>
              Misafir Olarak Devam Et
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F7F9',
  },
  icerik: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
    gap: 18,
  },
  ustBolum: {
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  rozet: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#DBEAFE',
    marginBottom: 10,
  },
  rozetMetni: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E3A5F',
  },
  uygulamaAdi: {
    fontSize: 22,
    fontWeight: '800',
    color: '#18202C',
    textAlign: 'center',
  },
  altBaslik: {
    fontSize: 14,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 6,
  },
  kart: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E5E9F0',
    gap: 14,
  },
  kartBaslik: {
    fontSize: 17,
    fontWeight: '800',
    color: '#1E3A5F',
  },
  alanGrubu: {
    gap: 6,
  },
  etiketSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  etiket: {
    fontSize: 13,
    fontWeight: '700',
    color: '#18202C',
  },
  gosterGizleMetni: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E3A5F',
  },
  girdi: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 14,
    color: '#18202C',
  },
  hataKutu: {
    backgroundColor: '#FEE2E2',
    borderWidth: 1,
    borderColor: '#FCA5A5',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  hataMetni: {
    fontSize: 13,
    fontWeight: '600',
    color: '#DC2626',
  },
  girisButon: {
    backgroundColor: '#1E3A5F',
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 4,
  },
  girisButonMetni: {
    fontSize: 15,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  misafirButon: {
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    paddingVertical: 11,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  misafirButonMetni: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E3A5F',
  },
});