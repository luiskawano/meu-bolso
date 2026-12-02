import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Redirect, router } from 'expo-router';

import AppButton from '../src/components/AppButton';
import AppInput from '../src/components/AppInput';
import AuthHeader from '../src/components/AuthHeader';
import { COLORS } from '../src/constants/theme';
import { useAuth } from '../src/context/AuthContext';
import { resetPassword, signIn } from '../src/services/authService';
import { avisar } from '../src/utils/notify';
import { isValidEmail } from '../src/utils/validation';

export default function Login() {
  const { session, loading: carregandoSessao } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    if (!email.trim() || !password) {
      avisar('Atenção', 'Informe o e-mail e a senha.');
      return;
    }

    try {
      setLoading(true);
      const { error } = await signIn(email, password);
      if (error) {
        const mensagens = {
          'Invalid login credentials': 'E-mail ou senha incorretos.',
          'Email not confirmed':
            'Você ainda não confirmou o e-mail. Abra o link que chegou na sua caixa de entrada (veja o spam também).',
        };
        avisar('Não foi possível entrar', mensagens[error.message] || error.message);
        return;
      }
      router.replace('/home');
    } catch (e) {
      avisar('Erro', e.message || 'Não foi possível entrar.');
    } finally {
      setLoading(false);
    }
  }

  async function handleEsqueciSenha() {
    if (!isValidEmail(email)) {
      avisar('Esqueci minha senha', 'Digite seu e-mail no campo acima e toque aqui de novo.');
      return;
    }
    const { error } = await resetPassword(email);
    if (error) {
      avisar('Erro', error.message);
      return;
    }
    avisar('Pronto', 'Se existir uma conta com esse e-mail, enviamos um link para redefinir a senha.');
  }

  if (carregandoSessao) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={COLORS.primary} />
      </View>
    );
  }

  if (session) return <Redirect href="/home" />;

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
        <AuthHeader title="Bem-vindo de volta." subtitle="Entre para organizar o seu dinheiro." />

        <View style={styles.form}>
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
            placeholder="Sua senha"
            autoComplete="password"
            value={password}
            onChangeText={setPassword}
            onSubmitEditing={handleLogin}
          />

          <Pressable onPress={handleEsqueciSenha} style={styles.forgot} hitSlop={6}>
            <Text style={styles.forgotText}>Esqueci minha senha</Text>
          </Pressable>

          <AppButton title="Entrar" onPress={handleLogin} loading={loading} />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Ainda não tem conta?</Text>
          <Pressable onPress={() => router.push('/register')} hitSlop={6}>
            <Text style={styles.link}> Criar conta</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.background },
  content: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 72,
    paddingBottom: 32,
    width: '100%',
    maxWidth: 460,
    alignSelf: 'center',
  },
  form: { marginTop: 36 },
  forgot: { alignSelf: 'flex-end', marginTop: -4, marginBottom: 16, paddingVertical: 4 },
  forgotText: { color: COLORS.primary, fontSize: 13.5, fontWeight: '600' },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
    paddingTop: 32,
  },
  footerText: { color: COLORS.muted, fontSize: 14 },
  link: { color: COLORS.primary, fontWeight: '700', fontSize: 14 },
});
