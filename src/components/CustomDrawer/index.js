import { Ionicons } from '@expo/vector-icons';
import { useEffect, useRef } from 'react';
import { Animated, Dimensions, Modal, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { styles } from './styles';

const { width } = Dimensions.get('window');

export default function CustomDrawer({ visible, onClose, navigation }) {
  const { theme, isDark } = useTheme();

  // Valor animado que começa fora da tela (à esquerda)
  const slideAnim = useRef(new Animated.Value(-width)).current;

  // Dispara a animação toda vez que o 'visible' muda
  useEffect(() => {
    if (visible) {
      Animated.timing(slideAnim, {
        toValue: 0, // Traz para a tela
        duration: 250, // Velocidade da animação em milissegundos
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: -width, // Esconde para fora da tela
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade" // O fundo escuro aparece em fade
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>

        {/* O Menu em si que desliza */}
        <Animated.View style={[styles.drawer, { backgroundColor: theme.background, transform: [{ translateX: slideAnim }] }]}>

          {/* Cabeçalho do Menu com Avatar */}
          <View style={[styles.header, { borderBottomColor: theme.border }]}>
            <Ionicons name="person-circle" size={70} color={isDark ? '#4A8BB2' : '#1C4A78'} />
            <Text style={[styles.userName, { color: theme.text }]}>Olá, Surfista!</Text>
          </View>

          {/* Opções de Navegação */}
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => { onClose(); navigation.navigate('Home'); }}
          >
            <Ionicons name="home-outline" size={24} color={theme.text} />
            <Text style={[styles.menuText, { color: theme.text }]}>Início</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => { onClose(); navigation.navigate('Details'); }}
          >
            <Ionicons name="water-outline" size={24} color={theme.text} />
            <Text style={[styles.menuText, { color: theme.text }]}>Previsão Detalhada</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => { onClose(); alert('Configurações em breve!'); }}
          >
            <Ionicons name="settings-outline" size={24} color={theme.text} />
            <Text style={[styles.menuText, { color: theme.text }]}>Configurações</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => { onClose(); navigation.navigate('FAQ'); }}
          >
            <Ionicons name="help-circle-outline" size={24} color={theme.text} />
            <Text style={[styles.menuText, { color: theme.text }]}>FAQ / Ajuda</Text>
          </TouchableOpacity>

          {/* Botão de Sair (Footer) */}
          <TouchableOpacity
            style={styles.footer}
            // O reset apaga o histórico e joga o usuário pro Login de novo
            onPress={() => { onClose(); navigation.reset({ index: 0, routes: [{ name: 'Login' }] }); }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="log-out-outline" size={24} color="#FF3B30" />
              <Text style={[styles.menuText, { color: '#FF3B30' }]}>Sair</Text>
            </View>
          </TouchableOpacity>

        </Animated.View>

        {/* Área invisível: Se o usuário clicar aqui, o menu fecha */}
        <TouchableOpacity style={styles.closeArea} activeOpacity={1} onPress={onClose} />

      </View>
    </Modal>
  );
}
