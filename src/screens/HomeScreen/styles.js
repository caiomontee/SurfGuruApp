import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1 },

  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 30, paddingHorizontal: 20 },
  logoContainer: { flexDirection: 'row', alignItems: 'center' },
  logo: { width: 45, height: 45, marginRight: 10 },
  brandName: { fontSize: 28, fontWeight: '900', fontStyle: 'italic' },
  themeBtn: { padding: 5, width: 30, alignItems: 'center' },

  selectionBox: { marginHorizontal: 15, padding: 15, borderRadius: 4 },
  selectionBoxTitle: { fontSize: 16, fontWeight: 'bold', textAlign: 'center', marginBottom: 15 },
  detailDropdown: { flexDirection: 'row', justifyContent: 'space-between', padding: 14, marginBottom: 10, borderRadius: 3, borderWidth: 1 },
  detailDropdownText: { fontWeight: '600', fontSize: 14 },
  detailButton: { borderRadius: 4, paddingVertical: 14, alignItems: 'center', marginTop: 5 },
  detailButtonText: { fontSize: 14, fontWeight: 'bold' },

  shiftSelector: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 20 },
  shiftText: { fontSize: 18, fontWeight: 'bold', marginHorizontal: 25 },
});
