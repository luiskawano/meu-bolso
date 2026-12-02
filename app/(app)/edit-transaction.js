import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';

import AppButton from '../../src/components/AppButton';
import TransactionForm from '../../src/components/TransactionForm';
import { COLORS } from '../../src/constants/theme';
import { useAuth } from '../../src/context/AuthContext';
import { listCategories } from '../../src/services/categoryService';
import {
  deleteTransaction,
  getTransaction,
  updateTransaction,
} from '../../src/services/transactionService';
import { formatDate, parseCurrency, toISODate } from '../../src/utils/format';
import { avisar, confirmar } from '../../src/utils/notify';
import { validateTransaction } from '../../src/utils/validation';

export default function EditTransaction() {
  const { id } = useLocalSearchParams();
  const { session } = useAuth();
  const userId = session?.user?.id;

  const [transacao, setTransacao] = useState(null);
  const [categorias, setCategorias] = useState([]);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!userId || !id) return;

    Promise.all([getTransaction(id, userId), listCategories()]).then(([transacaoRes, categoriasRes]) => {
      if (transacaoRes.error) {
        avisar('Erro', 'Não encontramos essa transação.');
        router.back();
        return;
      }
      const t = transacaoRes.data;
      setCategorias(categoriasRes.data || []);
      setTransacao({
        descricao: t.descricao,
        valor: String(t.valor).replace('.', ','),
        tipo: t.tipo,
        categoria_id: t.categoria_id,
        data: formatDate(t.data),
        observacao: t.observacao || '',
      });
    });
  }, [id, userId]);

  async function salvar(valores) {
    const erro = validateTransaction(valores);
    if (erro) {
      avisar('Atenção', erro);
      return;
    }

    try {
      setSaving(true);
      const { error } = await updateTransaction(id, userId, {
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
      setSaving(false);
    }
  }

  function excluir() {
    confirmar(
      'Excluir transação',
      'Tem certeza? Isso não pode ser desfeito.',
      async () => {
        setDeleting(true);
        const { error } = await deleteTransaction(id, userId);
        setDeleting(false);
        if (error) avisar('Erro', error.message);
        else router.back();
      },
      'Excluir'
    );
  }

  if (!transacao) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={COLORS.primary} />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <TransactionForm
          initialValues={transacao}
          categorias={categorias}
          submitLabel="Salvar alterações"
          loading={saving}
          onSubmit={salvar}
        />

        <AppButton
          title="Excluir transação"
          icon="trash-outline"
          variant="danger"
          onPress={excluir}
          loading={deleting}
          style={styles.delete}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.background },
  container: {
    padding: 20,
    paddingBottom: 40,
    backgroundColor: COLORS.background,
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
  },
  delete: { marginTop: 12 },
});
