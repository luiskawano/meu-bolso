import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import AppButton from '../src/components/AppButton';
import AppInput from '../src/components/AppInput';
import AuthHeader from '../src/components/AuthHeader';
import { COLORS } from '../src/constants/theme';
import { signUp } from '../src/services/authService';
import { avisar } from '../src/utils/notify';
import { isValidEmail } from '../src/utils/validation';

export default function Register() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  function voltar() {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  }

  async function handleRegister() {
    if (!nome.trim() || !email.trim() || !password || !confirmPassword) {
      avisar('Atenção', 'Preencha todos os campos.');
      return;
    }
    if (!isValidEmail(email)) {
      avisar('Atenção', 'Esse e-mail não parece válido.');
      return;
    }
    if (password.length < 6) {
      avisar('Atenção', 'A senha precisa ter pelo menos 6 caracteres.');
      return;
    }
    if (password !== confirmPassword) {
      avisar('Atenção', 'As senhas não coincidem.');
      return;
    }

    try {
      setLoading(true);
      const { data, error } = await signUp(email, password, nome);
      if (error) {
        avisar('Erro no cadastro', error.message);
        return;
      }

      // se a confirmação por e-mail estiver desligada no Supabase já vem logado
      if (data.session) {
        router.replace('/home');
        return;
      }

      avisar('Conta criada', 'Confira seu e-mail para confirmar o cadastro e depois é só entrar.');
      router.replace('/');
    } catch (e) {
      avisar('Erro', e.message || 'Não foi possível criar a conta.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Pressable onPress={voltar} style={styles.back} hitSlop={8}>
          <Ionicons name="arrow-back" size={20} color={COLORS.primary} />
        </Pressable>

        <AuthHeader title="Crie sua conta." subtitle="Leva menos de um minuto." />

        <View style={styles.form}>
          <AppInput
            label="Nome"
            icon="person-outline"
            placeholder="Como quer ser chamado?"
            autoComplete="name"
            value={nome}
            onChangeText={setNome}
          />
          <AppInput
            label="E-mail"
            icon="mail-outline"
            placeholder="seu@email.com"
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
          <AppInput
            label="Senha"
            icon="lock-closed-outline"
            secureTextEntry
            placeholder="Mínimo de 6 caracteres"
            value={password}
            onChangeText={setPassword}
          />
          <AppInput
            label="Confirmar senha"
            icon="lock-closed-outline"
            secureTextEntry
            placeholder="Repita a senha"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            onSubmitEditing={handleRegister}
          />

          <AppButton title="Criar conta" onPress={handleRegister} loading={loading} />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Já tem conta?</Text>
          <Pressable onPress={voltar} hitSlop={6}>
            <Text style={styles.link}> Entrar</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 56,
    paddingBottom: 32,
    width: '100%',
    maxWidth: 460,
    alignSelf: 'center',
  },
  back: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  form: { marginTop: 32 },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
    paddingTop: 28,
  },
  footerText: { color: COLORS.muted, fontSize: 14 },
  link: { color: COLORS.primary, fontWeight: '700', fontSize: 14 },
});
