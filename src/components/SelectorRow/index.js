import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../theme/ThemeContext'; // <-- IMPORTANDO O TEMA
import { styles } from './styles';

export default function SelectorRow({ label, value, onPress }) {
  const { theme } = useTheme(); // <-- PUXANDO O TEMA

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <Text style={[styles.label, { color: theme.textLight }]}>{label}</Text>
      <View style={styles.valueContainer}>
        <Text style={[styles.value, { color: theme.text }]}>{value}</Text>
        <Ionicons name="chevron-down" size={18} color={theme.textLight} />
      </View>
    </TouchableOpacity>
  );
}
