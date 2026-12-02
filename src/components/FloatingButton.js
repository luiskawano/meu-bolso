import { Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';

export default function FloatingButton({ onPress, bottom = 24 }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.button, { bottom }, pressed && styles.pressed]}
      accessibilityLabel="Nova transação"
    >
      <Ionicons name="add" size={30} color={COLORS.accent} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    position: 'absolute',
    right: 22,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#1B2536',
    shadowOpacity: 0.25,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
  pressed: { transform: [{ scale: 0.95 }] },
});
