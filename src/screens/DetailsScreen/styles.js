import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1
  },

  selectionBox: {
    marginHorizontal: 16, // Padrão de 16px
    padding: 16,
    borderRadius: 8, // Bordas um pouco mais arredondadas ficam mais modernas
    marginBottom: 10,
    marginTop: 10,
  },
  selectionBoxTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },
  actionButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    // gap: 10, // Removido para evitar erros de renderização
  },
  actionButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 6,
    marginHorizontal: 5, // Substitui o 'gap' para centralizar
  },
  actionButtonText: {
    fontWeight: 'bold',
    fontSize: 13,
  },

  shiftSelector: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 15,
  },
  shiftText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginHorizontal: 20
  },

  sectionTitleBar: {
    paddingVertical: 12,
    paddingHorizontal: 16, // Alinha o texto da barra com a margem dos gráficos
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  sectionTitleText: {
    fontSize: 13,
    fontWeight: 'bold'
  }
});
