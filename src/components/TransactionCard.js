import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS } from '../constants/theme';
import { formatCurrency, formatDate } from '../utils/format';

export default function TransactionCard({ item, onPress }) {
  const receita = item.tipo === 'receita';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={[styles.icon, { backgroundColor: receita ? COLORS.incomeSoft : COLORS.expenseSoft }]}>
        <Ionicons
          name={receita ? 'trending-up' : 'trending-down'}
          size={18}
          color={receita ? COLORS.income : COLORS.expense}
        />
      </View>

      <View style={styles.info}>
        <Text style={styles.desc} numberOfLines={1}>
          {item.descricao}
        </Text>
        <Text style={styles.meta} numberOfLines={1}>
          {item.categorias?.nome || 'Sem categoria'} · {formatDate(item.data)}
        </Text>
      </View>

      <Text style={[styles.value, { color: receita ? COLORS.income : COLORS.expense }]}>
        {receita ? '+' : '−'} {formatCurrency(item.valor)}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: 14,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#EFEAE2',
  },
  pressed: { backgroundColor: COLORS.surfaceAlt },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  info: { flex: 1, marginRight: 10 },
  desc: { fontSize: 15, fontWeight: '600', color: COLORS.text },
  meta: { color: COLORS.muted, fontSize: 12.5, marginTop: 3 },
  value: { fontWeight: '700', fontSize: 14.5, letterSpacing: -0.2 },
});
