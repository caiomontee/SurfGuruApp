import { StyleSheet } from 'react-native';
import { COLORS } from '../../theme/colors';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    margin: 15,
    borderWidth: 1,
    // borderColor removido, agora vem dinâmico do index.js
    borderRadius: 4,
    overflow: 'hidden',
  },
  input: {
    flex: 1,
    paddingHorizontal: 15,
    paddingVertical: 10,
    // backgroundColor e color removidos, agora vêm dinâmicos
  },
  button: {
    backgroundColor: COLORS.primary, // Mantido o azul padrão da marca
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
