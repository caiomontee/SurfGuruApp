import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingVertical: 10,
    paddingHorizontal: 16, // <-- Alinhando o gráfico de vento
  },
  chartArea: {
    height: 180,
    flexDirection: 'row',
    paddingRight: 10,
  },
  yAxis: {
    width: 32,
    height: '100%',
    position: 'relative',
  },
  yAxisText: {
    position: 'absolute',
    fontSize: 10,
    fontWeight: '600',
    right: 5,
  },
  svgContainer: {
    flex: 1,
    height: '100%',
    borderBottomWidth: 1,
  },
  directionArea: {
    flexDirection: 'row',
    paddingLeft: 32,
    paddingRight: 10,
    marginTop: 12,
  },
  directionItem: {
    flex: 1,
    alignItems: 'center',
  },
  arrowCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  directionText: {
    fontSize: 10,
    fontWeight: '700',
  },
  legendContainer: {
    marginTop: 15,
    paddingLeft: 32,
    paddingRight: 10,
  },
  windTypeBar: {
    flexDirection: 'row',
    height: 18,
    width: '100%',
  },
  windTypeItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  windTypeText: {
    color: '#FFF',
    fontSize: 9,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  barColorsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    justifyContent: 'center',
  },
  barColorLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    marginRight: 10,
  },
  barColorBox: {
    width: 16,
    height: 16,
    marginRight: 6,
    borderRadius: 2,
  },
  barColorText: {
    fontSize: 12,
    marginRight: 16,
    fontWeight: '600',
  },
  toggleContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20, // Ajuste para descolar da legenda
    marginBottom: 10,
  },
  toggleButton: {
    borderWidth: 1,
    paddingVertical: 8,
    paddingHorizontal: 24,
  },
  toggleText: {
    fontSize: 14,
  }
});
