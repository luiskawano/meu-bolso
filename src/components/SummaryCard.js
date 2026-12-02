import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppCard from './AppCard';
import { COLORS } from '../constants/theme';
import { formatCurrency } from '../utils/format';

export default function SummaryCard({ title, value, type }) {
  const receita = type === 'receita';
  const cor = receita ? COLORS.income : COLORS.expense;

  return (
    <AppCard style={styles.card}>
      <View style={[styles.icon, { backgroundColor: receita ? COLORS.incomeSoft : COLORS.expenseSoft }]}>
        <Ionicons name={receita ? 'arrow-down' : 'arrow-up'} size={16} color={cor} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={[styles.value, { color: cor }]} numberOfLines={1} adjustsFontSizeToFit>
        {formatCurrency(value)}
      </Text>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, marginHorizontal: 5, padding: 16 },
  icon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  title: { color: COLORS.muted, fontSize: 12.5, fontWeight: '500' },
  value: { fontSize: 17, fontWeight: '700', marginTop: 4, letterSpacing: -0.3 },
});
