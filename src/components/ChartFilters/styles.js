import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginTop: 10,
    paddingHorizontal: 16, // <-- O alinhamento universal entra aqui!
    width: '100%',
  },
  filterButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderRightWidth: 0,
  },
  firstButton: {
    borderTopLeftRadius: 6,
    borderBottomLeftRadius: 6,
  },
  lastButton: {
    borderTopRightRadius: 6,
    borderBottomRightRadius: 6,
    borderRightWidth: 1,
  },
  activeButton: {
    borderWidth: 0,
  },
  filterText: {
    fontSize: 12,
    textTransform: 'uppercase',
  }
});
