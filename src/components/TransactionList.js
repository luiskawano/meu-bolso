import { FlatList } from 'react-native';
import TransactionCard from './TransactionCard';
import EmptyState from './EmptyState';
import { COLORS } from '../constants/theme';

export default function TransactionList({
  data,
  onPress,
  refreshing,
  onRefresh,
  header,
  filtrado,
  contentStyle,
}) {
  return (
    <FlatList
      data={data}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => <TransactionCard item={item} onPress={() => onPress(item)} />}
      refreshing={refreshing}
      onRefresh={onRefresh}
      ListHeaderComponent={header}
      ListEmptyComponent={<EmptyState filtrado={filtrado} />}
      contentContainerStyle={[{ paddingBottom: 120 }, contentStyle]}
      showsVerticalScrollIndicator={false}
      style={{ backgroundColor: COLORS.background }}
    />
  );
}
