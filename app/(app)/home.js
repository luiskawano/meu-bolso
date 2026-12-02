import { useCallback, useMemo, useState } from 'react';
import { ActivityIndicator, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import AppButton from '../../src/components/AppButton';
import BalanceCard from '../../src/components/BalanceCard';
import FloatingButton from '../../src/components/FloatingButton';
import SummaryCard from '../../src/components/SummaryCard';
import TransactionFilters from '../../src/components/TransactionFilters';
import TransactionList from '../../src/components/TransactionList';
import { COLORS } from '../../src/constants/theme';
import { useAuth } from '../../src/context/AuthContext';
import { generatePdf } from '../../src/services/reportService';
import { listTransactions } from '../../src/services/transactionService';
import { firstName } from '../../src/utils/format';
import { avisar } from '../../src/utils/notify';

function saudacao() {
  const hora = new Date().getHours();
  if (hora < 12) return 'Bom dia';
  if (hora < 18) return 'Boa tarde';
  return 'Boa noite';
}

export default function Home() {
  const insets = useSafeAreaInsets();
  const { session } = useAuth();
  const user = session?.user;
  const nome = user?.user_metadata?.name || '';
  const avatar = user?.user_metadata?.avatar_url || '';

  const [transacoes, setTransacoes] = useState([]);
  const [filtro, setFiltro] = useState('todas');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [gerandoPdf, setGerandoPdf] = useState(false);

  const userId = user?.id;

  const carregar = useCallback(async () => {
    if (!userId) return;
    try {
      const { data, error } = await listTransactions(userId);
      if (error) {
        avisar('Erro', error.message);
        return;
      }
      setTransacoes(data || []);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [carregar])
  );

  async function refresh() {
    setRefreshing(true);
    await carregar();
    setRefreshing(false);
  }

  const { receitas, despesas } = useMemo(() => {
    let r = 0;
    let d = 0;
    for (const t of transacoes) {
      if (t.tipo === 'receita') r += Number(t.valor);
      else d += Number(t.valor);
    }
    return { receitas: r, despesas: d };
  }, [transacoes]);

  const lista = filtro === 'todas' ? transacoes : transacoes.filter((t) => t.tipo === filtro);

  async function handleGeneratePdf() {
    if (transacoes.length === 0) {
      avisar('Relatório', 'Cadastre alguma transação antes de gerar o relatório.');
      return;
    }
    try {
      setGerandoPdf(true);
      await generatePdf({ transacoes, receitas, despesas, nome });
    } catch {
      avisar('Erro', 'Não foi possível gerar o relatório.');
    } finally {
      setGerandoPdf(false);
    }
  }

  function abrirTransacao(item) {
    router.push({ pathname: '/edit-transaction', params: { id: String(item.id) } });
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  const header = (
    <View>
      <View style={styles.header}>
        <View style={{ flex: 1 }}>
          <Text style={styles.hello}>
            {saudacao()}
            {nome ? `, ${firstName(nome)}` : ''}
          </Text>
          <Text style={styles.sub}>Aqui está o seu resumo</Text>
        </View>

        <Pressable onPress={() => router.push('/profile')} hitSlop={8}>
          {avatar ? (
            <Image source={{ uri: avatar }} style={styles.avatar} />
          ) : (
            <View style={[styles.avatar, styles.avatarEmpty]}>
              <Text style={styles.avatarLetter}>
                {(nome || user?.email || '?').charAt(0).toUpperCase()}
              </Text>
            </View>
          )}
        </Pressable>
      </View>

      <BalanceCard balance={receitas - despesas} total={transacoes.length} />

      <View style={styles.row}>
        <SummaryCard title="Receitas" value={receitas} type="receita" />
        <SummaryCard title="Despesas" value={despesas} type="despesa" />
      </View>

      <AppButton
        title="Gerar relatório em PDF"
        icon="document-text-outline"
        variant="outline"
        onPress={handleGeneratePdf}
        loading={gerandoPdf}
        style={styles.pdf}
      />

      <View style={styles.sectionRow}>
        <Text style={styles.section}>Movimentações</Text>
        <Pressable onPress={refresh} hitSlop={8}>
          <Ionicons name="refresh" size={18} color={COLORS.muted} />
        </Pressable>
      </View>

      <TransactionFilters value={filtro} onChange={setFiltro} />
    </View>
  );

  return (
    <View style={styles.container}>
      <TransactionList
        data={lista}
        onPress={abrirTransacao}
        refreshing={refreshing}
        onRefresh={refresh}
        header={header}
        filtrado={filtro !== 'todas' && transacoes.length > 0}
        contentStyle={[styles.content, { paddingTop: insets.top + 16 }]}
      />
      <FloatingButton
        onPress={() => router.push('/add-transaction')}
        bottom={insets.bottom + 24}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { paddingHorizontal: 20, width: '100%', maxWidth: 640, alignSelf: 'center' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  hello: { fontSize: 24, fontWeight: '700', color: COLORS.text, letterSpacing: -0.5 },
  sub: { color: COLORS.muted, marginTop: 2, fontSize: 14 },
  avatar: { width: 46, height: 46, borderRadius: 23 },
  avatarEmpty: {
    backgroundColor: COLORS.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.accent,
  },
  avatarLetter: { color: COLORS.primary, fontWeight: '700', fontSize: 18 },
  row: { flexDirection: 'row', marginHorizontal: -5 },
  pdf: { marginTop: 0, height: 50 },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 26,
    marginBottom: 12,
  },
  section: { fontSize: 18, fontWeight: '700', color: COLORS.text, letterSpacing: -0.3 },
});
