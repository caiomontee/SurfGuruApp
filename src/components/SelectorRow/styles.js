import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
  },
  // Cor removida daqui, agora vem do index.js
  label: { fontSize: 16 },
  valueContainer: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  // Cor removida daqui, agora vem do index.js
  value: { fontSize: 16, fontWeight: '600' },
});
