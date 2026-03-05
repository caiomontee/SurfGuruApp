import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  modalOverlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.5)' },
  // backgroundColor removido, agora vem dinâmico
  modalContent: { borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, maxHeight: '60%' },
  // backgroundColor removido
  modalDragIndicator: { width: 40, height: 4, borderRadius: 2, alignSelf: 'center', marginBottom: 16 },
  // color removido
  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 16, textAlign: 'center' },
  // borderBottomColor removido
  modalOption: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 16, borderBottomWidth: 1 },
  // color removido
  modalOptionText: { fontSize: 16 },
});
