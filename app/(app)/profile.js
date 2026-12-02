import { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { router } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';

import AppButton from '../../src/components/AppButton';
import AppCard from '../../src/components/AppCard';
import AppInput from '../../src/components/AppInput';
import { COLORS } from '../../src/constants/theme';
import { useAuth } from '../../src/context/AuthContext';
import { signOut, updateName, updatePassword } from '../../src/services/authService';
import { uploadAvatar } from '../../src/services/storageService';
import { avisar, confirmar } from '../../src/utils/notify';

export default function Profile() {
  const { session } = useAuth();
  const user = session?.user;

  const [name, setName] = useState(user?.user_metadata?.name || '');
  const [avatar, setAvatar] = useState(user?.user_metadata?.avatar_url || '');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [savingName, setSavingName] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [uploading, setUploading] = useState(false);

  async function salvarNome() {
    if (!name.trim()) {
      avisar('Atenção', 'O nome não pode ficar vazio.');
      return;
    }
    setSavingName(true);
    const { error } = await updateName(name);
    setSavingName(false);
    if (error) avisar('Erro', error.message);
    else avisar('Pronto', 'Seu nome foi atualizado.');
  }

  async function trocarSenha() {
    if (password.length < 6) {
      avisar('Atenção', 'A nova senha precisa ter pelo menos 6 caracteres.');
      return;
    }
    if (password !== confirmPassword) {
      avisar('Atenção', 'As senhas não coincidem.');
      return;
    }
    setSavingPassword(true);
    const { error } = await updatePassword(password);
    setSavingPassword(false);
    if (error) {
      avisar('Erro', error.message);
      return;
    }
    setPassword('');
    setConfirmPassword('');
    avisar('Pronto', 'Senha alterada.');
  }

  async function escolherFoto() {
    const permissao = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissao.granted) {
      avisar('Permissão necessária', 'Libere o acesso às fotos nas configurações do celular.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });
    if (result.canceled) return;

    try {
      setUploading(true);
      const { avatarUrl, error } = await uploadAvatar(user.id, result.assets[0]);
      if (error) {
        avisar('Erro ao enviar a foto', error.message);
        return;
      }
      setAvatar(avatarUrl);
    } catch {
      avisar('Erro', 'Não foi possível enviar a foto.');
    } finally {
      setUploading(false);
    }
  }

  function sair() {
    confirmar(
      'Sair da conta',
      'Quer mesmo sair?',
      async () => {
        await signOut();
        router.replace('/');
      },
      'Sair'
    );
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.top}>
          <Pressable onPress={escolherFoto} disabled={uploading} style={styles.avatarWrap}>
            {avatar ? (
              <Image source={{ uri: avatar }} style={styles.avatar} />
            ) : (
              <View style={[styles.avatar, styles.avatarEmpty]}>
                <Ionicons name="person" size={42} color={COLORS.accent} />
              </View>
            )}
            <View style={styles.badge}>
              {uploading ? (
                <ActivityIndicator size="small" color={COLORS.white} />
              ) : (
                <Ionicons name="camera" size={15} color={COLORS.white} />
              )}
            </View>
          </Pressable>
          <Text style={styles.name}>{name || 'Sem nome'}</Text>
          <Text style={styles.email}>{user?.email}</Text>
        </View>

        <Text style={styles.section}>Dados pessoais</Text>
        <AppCard>
          <AppInput label="E-mail" icon="mail-outline" value={user?.email || ''} editable={false} />
          <AppInput label="Nome" icon="person-outline" value={name} onChangeText={setName} />
          <AppButton title="Salvar nome" onPress={salvarNome} loading={savingName} />
        </AppCard>

        <Text style={styles.section}>Segurança</Text>
        <AppCard>
          <AppInput
            label="Nova senha"
            icon="lock-closed-outline"
            secureTextEntry
            placeholder="Mínimo de 6 caracteres"
            value={password}
            onChangeText={setPassword}
          />
          <AppInput
            label="Confirmar nova senha"
            icon="lock-closed-outline"
            secureTextEntry
            placeholder="Repita a senha"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />
          <AppButton
            title="Alterar senha"
            variant="outline"
            onPress={trocarSenha}
            loading={savingPassword}
          />
        </AppCard>

        <AppButton title="Sair da conta" icon="log-out-outline" variant="danger" onPress={sair} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 48,
    backgroundColor: COLORS.background,
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
  },
  top: { alignItems: 'center', marginBottom: 16 },
  avatarWrap: { marginBottom: 12 },
  avatar: { width: 104, height: 104, borderRadius: 52 },
  avatarEmpty: { backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  badge: {
    position: 'absolute',
    right: 2,
    bottom: 2,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.primary,
    borderWidth: 3,
    borderColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { fontSize: 20, fontWeight: '700', color: COLORS.text, letterSpacing: -0.3 },
  email: { color: COLORS.muted, marginTop: 2 },
  section: {
    color: COLORS.muted,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 14,
    marginBottom: 10,
    marginLeft: 4,
  },
});
