import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS } from '../constants/theme';

const VARIANTES = {
  primary: { fundo: COLORS.primary, texto: COLORS.white, borda: COLORS.primary },
  outline: { fundo: 'transparent', texto: COLORS.primary, borda: COLORS.border },
  ghost: { fundo: 'transparent', texto: COLORS.textSoft, borda: 'transparent' },
  danger: { fundo: COLORS.expenseSoft, texto: COLORS.expense, borda: COLORS.expenseSoft },
};

export default function AppButton({
  title,
  onPress,
  icon,
  variant = 'primary',
  loading = false,
  disabled = false,
  style,
}) {
  const cores = VARIANTES[variant] || VARIANTES.primary;
  const bloqueado = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={bloqueado}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: cores.fundo, borderColor: cores.borda },
        pressed && styles.pressed,
        bloqueado && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={cores.texto} />
      ) : (
        <>
          {icon && <Ionicons name={icon} size={18} color={cores.texto} style={styles.icon} />}
          <Text style={[styles.text, { color: cores.texto }]}>{title}</Text>
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 54,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  pressed: { opacity: 0.85, transform: [{ scale: 0.99 }] },
  disabled: { opacity: 0.55 },
  icon: { marginRight: 8 },
  text: { fontSize: 15.5, fontWeight: '600', letterSpacing: 0.2 },
});
