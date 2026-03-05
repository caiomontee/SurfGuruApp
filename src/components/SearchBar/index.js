import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { TextInput, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../theme/ThemeContext'; // <-- IMPORTADO O TEMA
import { styles } from './styles';

export default function SearchBar() {
  const { theme } = useTheme(); // <-- PUXANDO O TEMA

  return (
    <View style={[styles.container, { borderColor: theme.border }]}>
      <TextInput
        style={[styles.input, { backgroundColor: theme.card, color: theme.text }]}
        placeholder="Procure uma praia ou cidade"
        placeholderTextColor={theme.textLight}
      />
      <TouchableOpacity style={styles.button}>
        {/* Ícone travado em branco para dar contraste com o fundo azul do botão */}
        <Ionicons name="search" size={20} color="#FFF" />
      </TouchableOpacity>
    </View>
  );
}
