import { useState } from 'react';
import { Image, Keyboard, KeyboardAvoidingView, Platform, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { COLORS } from '../../theme/colors';
import { styles } from './styles';

import { Button } from '../../ui/Button';
import { Input } from '../../ui/Input';

export default function LoginScreen({ navigation }) {
  const { theme, isDark } = useTheme();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const handleLogin = () => {
    /* ========================================================
      VALIDAÇÕES COMENTADAS PARA FACILITAR OS TESTES!
      Quando for para produção, basta descomentar esse bloco.
    ========================================================

    let isValid = true;
    setEmailError('');
    setPasswordError('');

    if (!email.trim()) {
      setEmailError('Por favor, digite seu e-mail.');
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError('Digite um e-mail válido.');
      isValid = false;
    }

    if (!password.trim()) {
      setPasswordError('Por favor, digite sua senha.');
      isValid = false;
    } else if (password.length < 6) {
      setPasswordError('A senha deve ter no mínimo 6 caracteres.');
      isValid = false;
    }

    if (isValid) {
      navigation.navigate('Home');
    }

    ========================================================
    */

    // NAVEGAÇÃO DIRETA (Passe Livre):
    navigation.navigate('Home');
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView
        style={[styles.container, { backgroundColor: theme.background }]}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.content}>

          <Image
            source={isDark ? require('../../../assets/logoguru_white.png') : require('../../../assets/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />

          <View style={styles.inputWrapper}>
            <Input
              label="E-mail"
              placeholder="Digite seu e-mail"
              value={email}
              onChangeText={(text) => { setEmail(text); setEmailError(''); }}
            />
            {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}
          </View>

          <View style={styles.inputWrapper}>
            <Input
              label="Senha"
              placeholder="Digite sua senha"
              value={password}
              onChangeText={(text) => { setPassword(text); setPasswordError(''); }}
              isPassword={true}
            />
            {passwordError ? <Text style={styles.errorText}>{passwordError}</Text> : null}
          </View>

          <TouchableOpacity
            style={styles.forgotPasswordButton}
            onPress={() => navigation.navigate('ForgotPassword')}
          >
            <Text style={[styles.forgotPasswordText, { color: isDark ? theme.text : COLORS.primary }]}>
              Esqueci minha senha
            </Text>
          </TouchableOpacity>

          <Button
            title="Entrar"
            onPress={handleLogin}
          />

          <View style={styles.registerContainer}>
            <Text style={[styles.registerText, { color: theme.text }]}>Não tem uma conta? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text style={[styles.registerTextBold, { color: isDark ? theme.text : COLORS.primary }]}>
                Cadastre-se
              </Text>
            </TouchableOpacity>
          </View>

        </View>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}
