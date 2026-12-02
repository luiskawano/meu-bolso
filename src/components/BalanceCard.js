import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS } from '../constants/theme';
import { currentMonthLabel, formatCurrency } from '../utils/format';

export default function BalanceCard({ balance, total }) {
  const negativo = balance < 0;

  return (
    <View style={styles.card}>
      <View style={styles.ring} pointerEvents="none" />
      <View style={styles.ringSmall} pointerEvents="none" />

      <View style={styles.top}>
        <View style={styles.brandRow}>
          <Ionicons name="wallet-outline" size={17} color={COLORS.accent} />
          <Text style={styles.brand}>meu bolso</Text>
        </View>
        <View style={styles.chip}>
          <View style={styles.chipLine} />
          <View style={styles.chipLine} />
        </View>
      </View>

      <Text style={styles.label}>Saldo atual</Text>
      <Text style={[styles.value, negativo && styles.valueNegative]} numberOfLines={1} adjustsFontSizeToFit>
        {formatCurrency(balance)}
      </Text>

      <View style={styles.footer}>
        <Text style={styles.footerText}>{currentMonthLabel()}</Text>
        <Text style={styles.footerText}>
          {total} {total === 1 ? 'lançamento' : 'lançamentos'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.xl,
    padding: 22,
    overflow: 'hidden',
    marginBottom: 14,
  },
  ring: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
    borderWidth: 30,
    borderColor: 'rgba(216, 178, 110, 0.08)',
    right: -110,
    top: -120,
  },
  ringSmall: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 18,
    borderColor: 'rgba(255, 255, 255, 0.04)',
    right: 30,
    bottom: -80,
  },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  brandRow: { flexDirection: 'row', alignItems: 'center' },
  brand: {
    color: COLORS.white,
    marginLeft: 7,
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.6,
  },
  chip: {
    width: 38,
    height: 28,
    borderRadius: 6,
    backgroundColor: COLORS.accent,
    justifyContent: 'center',
    paddingHorizontal: 6,
    gap: 6,
  },
  chipLine: { height: 1, backgroundColor: 'rgba(27, 37, 54, 0.25)' },
  label: { color: COLORS.onPrimaryMuted, fontSize: 13, marginTop: 28 },
  value: {
    color: COLORS.white,
    fontSize: 34,
    fontWeight: '700',
    letterSpacing: -0.8,
    marginTop: 4,
  },
  valueNegative: { color: '#F1B5A5' },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 22,
    paddingTop: 14,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(255, 255, 255, 0.15)',
  },
  footerText: { color: COLORS.onPrimaryMuted, fontSize: 12.5, letterSpacing: 0.2 },
});
