import { StyleSheet, View } from 'react-native';
import { COLORS, RADIUS, SHADOW } from '../constants/theme';

export default function AppCard({ children, style }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: 18,
    marginBottom: 14,
    ...SHADOW,
  },
});
