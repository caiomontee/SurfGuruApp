import { Ionicons } from '@expo/vector-icons';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';

export default function CustomHeader({ onOpenMenu, navigation, showBack = false }) {
  const { theme, isDark, toggleTheme } = useTheme();

  return (
    <View style={[styles.header, { backgroundColor: theme.background }]}>

      {/* Área da Esquerda: OU Setinha OU Menu Hambúrguer (Nunca os dois juntos) */}
      <View style={styles.leftArea}>
        {showBack ? (
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={30} color={theme.text} />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={onOpenMenu}>
            <Ionicons name="menu" size={32} color={theme.text} />
          </TouchableOpacity>
        )}
      </View>

      {/* Área Central: Logo */}
      <View style={styles.logoContainer}>
        <Image
          source={isDark ? require('../../../assets/logoguru_white.png') : require('../../../assets/logo.png')}
          style={[styles.logo, isDark && { transform: [{ scale: 1.3 }] }]}
          resizeMode="contain"
        />
        <Text style={[styles.brandName, { color: theme.text }]}>SURFGURU</Text>
      </View>

      {/* Área da Direita: Tema */}
      <View style={styles.rightArea}>
        <TouchableOpacity onPress={toggleTheme} style={styles.themeBtn}>
          <Ionicons name={isDark ? "moon" : "sunny"} size={24} color={theme.text} />
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20
  },
  leftArea: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 60 // Ajustado para ficar perfeito
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  logo: {
    width: 40,
    height: 40,
    marginRight: 8
  },
  brandName: {
    fontSize: 24,
    fontWeight: '900',
    fontStyle: 'italic'
  },
  rightArea: {
    width: 60,
    alignItems: 'flex-end'
  },
  themeBtn: {
    padding: 5
  },
});
