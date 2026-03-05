import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Text, TouchableOpacity } from 'react-native';
import { useTheme } from '../../theme/ThemeContext'; // <-- IMPORTANDO O TEMA
import { styles } from './styles';
import { COLORS } from '../../theme/colors';

export function DetailDropdown({ value, onPress, isBeach }) {
  const { theme, isDark } = useTheme(); // <-- PUXANDO O TEMA

  // Lógica de cores dinâmicas
  const bgColor = isDark
    ? (isBeach ? '#334155' : theme.background)
    : (isBeach ? COLORS.chatBubble : COLORS.primary);

  const borderColor = isDark ? theme.border : COLORS.chatBubble;
  const textColor = isDark ? theme.text : COLORS.card;

  return (
    <TouchableOpacity
      style={[
        styles.container,
        { backgroundColor: bgColor, borderColor: borderColor }
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[styles.text, { color: textColor }]}>{value}</Text>
      <Ionicons name="chevron-down" size={16} color={textColor} />
    </TouchableOpacity>
  );
}
