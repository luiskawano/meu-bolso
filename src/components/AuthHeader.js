import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS } from '../constants/theme';

export default function AuthHeader({ title, subtitle }) {
  return (
    <View style={styles.card}>
      <View style={styles.ring} pointerEvents="none" />

      <View style={styles.top}>
        <View style={styles.brandRow}>
          <Ionicons name="wallet-outline" size={18} color={COLORS.accent} />
          <Text style={styles.brand}>meu bolso</Text>
        </View>
        <View style={styles.chip}>
          <View style={styles.chipLine} />
          <View style={styles.chipLine} />
        </View>
      </View>

      <View>
        <Text style={styles.title}>{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 196,
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.primary,
    padding: 24,
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  ring: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderRadius: 125,
    borderWidth: 30,
    borderColor: 'rgba(216, 178, 110, 0.09)',
    right: -95,
    bottom: -120,
  },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brandRow: { flexDirection: 'row', alignItems: 'center' },
  brand: { color: COLORS.white, fontSize: 15, fontWeight: '600', marginLeft: 8, letterSpacing: 0.6 },
  chip: {
    width: 42,
    height: 31,
    borderRadius: 7,
    backgroundColor: COLORS.accent,
    justifyContent: 'center',
    paddingHorizontal: 7,
    gap: 7,
  },
  chipLine: { height: 1, backgroundColor: 'rgba(27, 37, 54, 0.25)' },
  title: { color: COLORS.white, fontSize: 27, lineHeight: 33, fontWeight: '700', letterSpacing: -0.5 },
  subtitle: { color: COLORS.onPrimaryMuted, fontSize: 14.5, lineHeight: 21, marginTop: 6 },
});
