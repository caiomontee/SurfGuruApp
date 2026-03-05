import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { COLORS } from '../../theme/colors';
import { styles } from './styles';

export function Input({ label, placeholder, value, onChangeText, isPassword }) {
  const { theme, isDark } = useTheme();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  // Lógica de cores baseada no seu tema
  const bgColor = isDark ? '#334155' : '#FFFFFF';
  const borderColor = isDark ? theme.border : COLORS.border;
  const textColor = theme.text;
  const placeholderColor = isDark ? '#94A3B8' : COLORS.textLight;

  return (
    <View style={styles.wrapper}>
      {label && <Text style={[styles.label, { color: textColor }]}>{label}</Text>}

      <View style={[styles.inputContainer, { backgroundColor: bgColor, borderColor: borderColor }]}>
        <TextInput
          style={[styles.input, { color: textColor }]}
          placeholder={placeholder}
          placeholderTextColor={placeholderColor}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={isPassword && !isPasswordVisible}
          autoCapitalize="none"
        />

        {/* Renderiza o olhinho apenas se for um campo de senha */}
        {isPassword && (
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => setIsPasswordVisible(!isPasswordVisible)}
          >
            <Ionicons
              name={isPasswordVisible ? 'eye-off' : 'eye'}
              size={20}
              color={placeholderColor}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}
