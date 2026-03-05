import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingVertical: 10,
    paddingHorizontal: 16, // <-- Alinhando o gráfico de energia
  },
  headerText: {
    textAlign: 'center',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  chartArea: {
    height: 180,
    flexDirection: 'row',
    paddingRight: 10,
  },
  yAxis: {
    width: 45,
    height: '100%',
    position: 'relative',
  },
  yAxisText: {
    position: 'absolute',
    fontSize: 9,
    fontWeight: '600',
    right: 5,
    textAlign: 'right',
  },
  svgContainer: {
    flex: 1,
    height: '100%',
    borderBottomWidth: 1,
  },
  legendContainer: {
    marginTop: 15,
    paddingLeft: 45,
    paddingRight: 10,
    alignItems: 'center',
  },
  powerBarWrapper: {
    width: '100%',
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderRadius: 4,
    marginBottom: 5,
  },
  powerBar: {
    flexDirection: 'row',
    height: 10,
    width: '100%',
    borderRadius: 5,
    overflow: 'hidden',
  },
  powerItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  powerText: {
    color: '#000',
    fontSize: 7,
    fontWeight: 'bold',
  },
  powerLabel: {
    textAlign: 'center',
    fontSize: 10,
    fontWeight: '600',
    marginTop: 8,
  }
});
