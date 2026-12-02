import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';

export default function EmptyState({ filtrado = false }) {
  return (
    <View style={styles.box}>
      <View style={styles.icon}>
        <Ionicons name="receipt-outline" size={26} color={COLORS.primary} />
      </View>
      <Text style={styles.title}>{filtrado ? 'Nada por aqui' : 'Nenhuma transação ainda'}</Text>
      <Text style={styles.text}>
        {filtrado
          ? 'Não tem lançamentos desse tipo por enquanto.'
          : 'Toque no + para registrar sua primeira receita ou despesa.'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', paddingVertical: 40, paddingHorizontal: 30 },
  icon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  title: { fontSize: 16, fontWeight: '700', color: COLORS.text },
  text: { color: COLORS.muted, textAlign: 'center', marginTop: 6, lineHeight: 20, maxWidth: 260 },
});
