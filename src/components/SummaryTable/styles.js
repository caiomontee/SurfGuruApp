import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  summaryTable: { marginHorizontal: 15, borderRadius: 4, overflow: 'hidden', marginBottom: 20 },
  tableHeader: { flexDirection: 'row' },
  headerCell: { flex: 1, paddingVertical: 10, alignItems: 'center' },
  headerText: { color: '#FFF', fontSize: 10, fontWeight: 'bold' },

  // backgroundColor e borderColor removidos, agora são definidos no index.js
  tableRow: { flexDirection: 'row', borderWidth: 1, borderTopWidth: 0 },

  // borderRightColor removido, agora é definido no index.js
  tableCell: { flex: 1, alignItems: 'center', paddingVertical: 12, borderRightWidth: 1 },

  valueWithIcon: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  mainValue: { fontSize: 16, fontWeight: 'bold' }, // Cor removida
  subValue: { fontSize: 11, marginTop: 2 }, // Cor removida
});
