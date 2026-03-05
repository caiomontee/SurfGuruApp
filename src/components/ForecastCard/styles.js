import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  card: {
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
  },
  arrowButton: { padding: 5 },
  headerTitle: { fontSize: 16, fontWeight: 'bold' },
  table: { paddingBottom: 10 },
  tableHeaderRow: { flexDirection: 'row', paddingVertical: 8 },
  tableHeader: { flex: 1, textAlign: 'center', fontSize: 12, fontWeight: 'bold' },
  mainDataRow: { flexDirection: 'row', paddingVertical: 12, alignItems: 'center' },
  mainDataText: { flex: 1, textAlign: 'center', fontSize: 15, fontWeight: 'bold' },
  iconData: { flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  subDataRow: { flexDirection: 'row', paddingVertical: 8, marginHorizontal: 10, borderRadius: 8 },
  subDataText: { flex: 1, textAlign: 'center', fontSize: 13, fontWeight: '600' },
});
