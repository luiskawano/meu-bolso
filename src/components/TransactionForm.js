import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppInput from './AppInput';
import AppButton from './AppButton';
import { COLORS, RADIUS } from '../constants/theme';
import { maskDate, today } from '../utils/format';

const TIPOS = [
  { valor: 'receita', titulo: 'Receita', icone: 'arrow-down', cor: COLORS.income, fundo: COLORS.incomeSoft },
  { valor: 'despesa', titulo: 'Despesa', icone: 'arrow-up', cor: COLORS.expense, fundo: COLORS.expenseSoft },
];

export default function TransactionForm({
  initialValues = {},
  categorias = [],
  submitLabel = 'Salvar',
  loading = false,
  onSubmit,
}) {
  const [descricao, setDescricao] = useState(initialValues.descricao ?? '');
  const [valor, setValor] = useState(initialValues.valor ?? '');
  const [tipo, setTipo] = useState(initialValues.tipo ?? '');
  const [categoriaId, setCategoriaId] = useState(initialValues.categoria_id ?? null);
  const [data, setData] = useState(initialValues.data ?? today());
  const [observacao, setObservacao] = useState(initialValues.observacao ?? '');

  const categoriasDoTipo = categorias.filter((c) => c.tipo === tipo);

  function escolherTipo(novo) {
    if (novo === tipo) return;
    setTipo(novo);
    setCategoriaId(null);
  }

  function enviar() {
    onSubmit({ descricao, valor, tipo, categoria_id: categoriaId, data, observacao });
  }

  return (
    <View>
      <Text style={styles.label}>Tipo</Text>
      <View style={styles.row}>
        {TIPOS.map((t) => {
          const ativo = t.valor === tipo;
          return (
            <Pressable
              key={t.valor}
              onPress={() => escolherTipo(t.valor)}
              style={[styles.type, ativo && { borderColor: t.cor, backgroundColor: t.fundo }]}
            >
              <View style={[styles.typeIcon, { backgroundColor: ativo ? t.cor : COLORS.surfaceAlt }]}>
                <Ionicons name={t.icone} size={15} color={ativo ? COLORS.white : COLORS.muted} />
              </View>
              <Text style={[styles.typeText, ativo && { color: t.cor }]}>{t.titulo}</Text>
            </Pressable>
          );
        })}
      </View>

      <AppInput
        label="Valor"
        prefix="R$"
        placeholder="0,00"
        keyboardType="decimal-pad"
        value={String(valor)}
        onChangeText={setValor}
      />

      <AppInput
        label="Descrição"
        placeholder={tipo === 'receita' ? 'Ex.: Salário, freela...' : 'Ex.: Mercado, aluguel...'}
        value={descricao}
        onChangeText={setDescricao}
        maxLength={80}
      />

      {tipo !== '' && (
        <>
          <Text style={styles.label}>Categoria</Text>
          {categoriasDoTipo.length === 0 ? (
            <Text style={styles.hint}>Nenhuma categoria cadastrada para esse tipo.</Text>
          ) : (
            <View style={styles.categories}>
              {categoriasDoTipo.map((c) => {
                const ativo = c.id === categoriaId;
                return (
                  <Pressable
                    key={c.id}
                    onPress={() => setCategoriaId(ativo ? null : c.id)}
                    style={[styles.category, ativo && styles.categoryActive]}
                  >
                    <Text style={[styles.categoryText, ativo && styles.categoryTextActive]}>
                      {c.nome}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          )}
        </>
      )}

      <AppInput
        label="Data"
        icon="calendar-outline"
        placeholder="DD/MM/AAAA"
        keyboardType="number-pad"
        value={data}
        onChangeText={(texto) => setData(maskDate(texto))}
        maxLength={10}
      />

      <AppInput
        label="Observação (opcional)"
        placeholder="Alguma anotação?"
        multiline
        value={observacao}
        onChangeText={setObservacao}
      />

      <AppButton title={submitLabel} onPress={enviar} loading={loading} icon="checkmark" />
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    color: COLORS.textSoft,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
    letterSpacing: 0.2,
  },
  row: { flexDirection: 'row', gap: 10, marginBottom: 18 },
  type: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  typeIcon: {
    width: 28,
    height: 28,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  typeText: { fontWeight: '600', color: COLORS.textSoft, fontSize: 15 },
  categories: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 18 },
  category: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  categoryActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  categoryText: { color: COLORS.textSoft, fontWeight: '500', fontSize: 13.5 },
  categoryTextActive: { color: COLORS.white },
  hint: { color: COLORS.muted, fontSize: 13, marginBottom: 18 },
});
