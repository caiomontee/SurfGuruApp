import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingVertical: 10,
    paddingHorizontal: 16, // <-- Alinhando o gráfico de ondas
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
  }
});
