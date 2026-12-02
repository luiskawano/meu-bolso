import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

export default function AppInput({
  label,
  error,
  icon,
  prefix,
  secureTextEntry,
  multiline,
  editable = true,
  onFocus,
  onBlur,
  ...props
}) {
  const [focado, setFocado] = useState(false);
  const [mostrarSenha, setMostrarSenha] = useState(false);

  return (
    <View style={styles.container}>
      {label && <Text style={[styles.label, focado && styles.labelFocused]}>{label}</Text>}

      <View
        style={[
          styles.field,
          multiline && styles.fieldMultiline,
          focado && styles.fieldFocused,
          error && styles.fieldError,
          !editable && styles.fieldDisabled,
        ]}
      >
        {icon && (
          <Ionicons
            name={icon}
            size={18}
            color={focado ? COLORS.primary : COLORS.muted}
            style={styles.icon}
          />
        )}
        {prefix && <Text style={styles.prefix}>{prefix}</Text>}

        <TextInput
          style={[styles.input, multiline && styles.inputMultiline, !editable && styles.inputDisabled]}
          placeholderTextColor={COLORS.placeholder}
          secureTextEntry={secureTextEntry && !mostrarSenha}
          multiline={multiline}
          editable={editable}
          onFocus={(e) => {
            setFocado(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocado(false);
            onBlur?.(e);
          }}
          {...props}
        />

        {secureTextEntry && (
          <Pressable onPress={() => setMostrarSenha((v) => !v)} hitSlop={10}>
            <Ionicons
              name={mostrarSenha ? 'eye-off-outline' : 'eye-outline'}
              size={19}
              color={COLORS.muted}
            />
          </Pressable>
        )}
      </View>

      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: SPACING.md },
  label: {
    color: COLORS.textSoft,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 7,
    letterSpacing: 0.2,
  },
  labelFocused: { color: COLORS.primary },
  field: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    paddingHorizontal: 14,
  },
  fieldMultiline: { alignItems: 'flex-start', paddingVertical: 12 },
  fieldFocused: { borderColor: COLORS.primary, borderWidth: 1.5 },
  fieldError: { borderColor: COLORS.expense },
  fieldDisabled: { backgroundColor: COLORS.surfaceAlt },
  icon: { marginRight: 10 },
  prefix: { color: COLORS.textSoft, fontSize: 16, fontWeight: '600', marginRight: 6 },
  input: {
    flex: 1,
    color: COLORS.text,
    fontSize: 16,
    paddingVertical: 12,
    outlineStyle: 'none',
  },
  inputMultiline: { minHeight: 70, paddingVertical: 0, textAlignVertical: 'top' },
  inputDisabled: { color: COLORS.textSoft },
  error: { color: COLORS.expense, fontSize: 12.5, marginTop: 6 },
});
