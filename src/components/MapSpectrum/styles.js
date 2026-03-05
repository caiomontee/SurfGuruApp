import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingBottom: 20,
  },
  toolbar: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 15,
  },
  iconBtn: {
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 15,
    alignItems: 'center',
    zIndex: 10,
  },
  pressureBtn: {
    borderWidth: 1,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 3,
  },
  pressureText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  zoomContainer: {
    flexDirection: 'row',
  },
  zoomBtn: {
    borderWidth: 1,
    width: 35,
    height: 35,
    alignItems: 'center',
    justifyContent: 'center',
  },
  zoomText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  mapArea: {
    width: '100%',
    height: 300,
    marginTop: 15,
    position: 'relative',
    overflow: 'hidden',
  },
  mapImage: {
    width: '100%',
    height: '100%',
  },
  legendContainer: {
    marginTop: 10,
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  legendTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  colorBarWrapper: {
    flexDirection: 'row',
    width: '100%',
    height: 18,
  },
  colorBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  colorText: {
    fontSize: 8,
    color: '#FFF',
    fontWeight: 'bold',
  }
});
