import { StyleSheet } from 'react-native';
import { colors, spacing, radius } from './theme';

const styles = StyleSheet.create({
  screen: { flex: 1, padding: spacing.lg, paddingTop: 60, backgroundColor: colors.background },
  input: { borderWidth: 1, borderColor: colors.border, borderRadius: radius.sm, padding: 12, marginVertical: spacing.sm, backgroundColor: colors.surface, color: colors.text },
  list: { flex: 1, marginTop: spacing.sm },
  columna: { padding: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border, backgroundColor: colors.surface },
});

export default styles;