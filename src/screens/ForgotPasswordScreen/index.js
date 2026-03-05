import { useState } from 'react';
import { Keyboard, KeyboardAvoidingView, Platform, Text, TouchableWithoutFeedback, View } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { COLORS } from '../../theme/colors';
import { styles } from './styles';

import { Button } from '../../ui/Button';
import { Input } from '../../ui/Input';

export default function ForgotPasswordScreen({ navigation }) {
  const { theme, isDark } = useTheme();

  const [email, setEmail] = useState('');

  const handleRecoverPassword = () => {
    // Volta para a tela de login
    navigation.goBack();
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView
        style={[styles.container, { backgroundColor: theme.background }]}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.content}>

          <Text style={[styles.title, { color: theme.text }]}>Recuperar Senha</Text>
          <Text style={[styles.subtitle, { color: isDark ? '#94A3B8' : COLORS.textLight }]}>
            Digite seu e-mail para receber as instruções de redefinição de senha.
          </Text>

          <Input
            label="E-mail"
            placeholder="Digite seu e-mail"
            value={email}
            onChangeText={setEmail}
          />

          <Button
            title="Enviar link"
            onPress={handleRecoverPassword}
            style={{ marginTop: 16 }}
          />

        </View>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}
