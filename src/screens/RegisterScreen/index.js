import { useState } from 'react';
import { Keyboard, KeyboardAvoidingView, Platform, Text, TouchableWithoutFeedback, View } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { COLORS } from '../../theme/colors';
import { styles } from './styles';

import { Button } from '../../ui/Button';
import { Input } from '../../ui/Input';

export default function RegisterScreen({ navigation }) {
  const { theme, isDark } = useTheme();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = () => {
    // Simula ir para a Home após criar a conta
    navigation.navigate('Home');
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView
        style={[styles.container, { backgroundColor: theme.background }]}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.content}>

          <Text style={[styles.title, { color: theme.text }]}>Criar Conta</Text>
          <Text style={[styles.subtitle, { color: isDark ? '#94A3B8' : COLORS.textLight }]}>
            Junte-se ao Surfguru e acompanhe as melhores ondas.
          </Text>

          <Input
            label="Nome"
            placeholder="Digite seu nome"
            value={name}
            onChangeText={setName}
          />

          <Input
            label="E-mail"
            placeholder="Digite seu e-mail"
            value={email}
            onChangeText={setEmail}
          />

          <Input
            label="Senha"
            placeholder="Crie uma senha"
            value={password}
            onChangeText={setPassword}
            isPassword={true}
          />

          <Button
            title="Cadastrar"
            onPress={handleRegister}
            style={{ marginTop: 16 }}
          />

        </View>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}
