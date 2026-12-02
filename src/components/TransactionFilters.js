import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, RADIUS } from '../constants/theme';

const OPCOES = [
  { valor: 'todas', titulo: 'Todas' },
  { valor: 'receita', titulo: 'Receitas' },
  { valor: 'despesa', titulo: 'Despesas' },
];

export default function TransactionFilters({ value, onChange }) {
  return (
    <View style={styles.container}>
      {OPCOES.map((opcao) => {
        const ativo = opcao.valor === value;
        return (
          <Pressable
            key={opcao.valor}
            onPress={() => onChange(opcao.valor)}
            style={[styles.option, ativo && styles.optionActive]}
          >
            <Text style={[styles.text, ativo && styles.textActive]}>{opcao.titulo}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: COLORS.surfaceAlt,
    borderRadius: RADIUS.md,
    padding: 4,
    marginBottom: 12,
  },
  option: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
  },
  optionActive: {
    backgroundColor: COLORS.surface,
    shadowColor: '#1B2536',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  text: { color: COLORS.muted, fontWeight: '600', fontSize: 13.5 },
  textActive: { color: COLORS.text },
});
