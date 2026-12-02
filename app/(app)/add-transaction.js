import { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';

import TransactionForm from '../../src/components/TransactionForm';
import { COLORS } from '../../src/constants/theme';
import { useAuth } from '../../src/context/AuthContext';
import { listCategories } from '../../src/services/categoryService';
import { createTransaction } from '../../src/services/transactionService';
import { parseCurrency, toISODate } from '../../src/utils/format';
import { avisar } from '../../src/utils/notify';
import { validateTransaction } from '../../src/utils/validation';

export default function AddTransaction() {
  const { session } = useAuth();
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    listCategories().then(({ data, error }) => {
      if (error) avisar('Erro', error.message);
      else setCategorias(data || []);
    });
  }, []);

  async function salvar(valores) {
    const erro = validateTransaction(valores);
    if (erro) {
      avisar('Atenção', erro);
      return;
    }

    try {
      setLoading(true);
      const { error } = await createTransaction({
        user_id: session.user.id,
        descricao: valores.descricao.trim(),
        valor: parseCurrency(valores.valor),
        tipo: valores.tipo,
        categoria_id: valores.categoria_id,
        data: toISODate(valores.data),
        observacao: valores.observacao.trim() || null,
      });
      if (error) {
        avisar('Erro', error.message);
        return;
      }
      router.back();
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <TransactionForm
          categorias={categorias}
          submitLabel="Salvar transação"
          loading={loading}
          onSubmit={salvar}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
    backgroundColor: COLORS.background,
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
  },
});
