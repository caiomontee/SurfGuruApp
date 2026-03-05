import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  logo: {
    width: 220, // <-- Aumentamos bastante o tamanho da logo!
    height: 220, // <-- Proporção mantida
    marginBottom: 20, // Dei uma reduzida na margem para acomodar o tamanho novo
  },
  inputWrapper: {
    width: '100%',
    marginBottom: 10,
  },
  errorText: {
    color: '#FF3B30',
    fontSize: 12,
    fontWeight: '600',
    marginTop: -5,
    marginBottom: 5,
    alignSelf: 'flex-start',
    paddingLeft: 4,
  },
  forgotPasswordButton: {
    alignSelf: 'flex-end',
    marginTop: 8,
    marginBottom: 24,
  },
  forgotPasswordText: {
    fontSize: 14,
    fontWeight: '600',
  },
  registerContainer: {
    flexDirection: 'row',
    marginTop: 32,
  },
  registerText: {
    fontSize: 14,
  },
  registerTextBold: {
    fontSize: 14,
    fontWeight: 'bold',
  }
});
