import React from 'react';
import { Modal, Pressable, View, Text, FlatList, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext'; // <-- IMPORTANDO O TEMA
import { COLORS } from '../../theme/colors';
import { styles } from './styles';

export default function SelectionModal({ visible, onClose, title, options, onSelect, currentSelections }) {
  const { theme, isDark } = useTheme(); // <-- PUXANDO O TEMA

  // Cor de destaque dinâmica para garantir a leitura no modo escuro
  const highlightColor = isDark ? COLORS.secondary : COLORS.primary;

  return (
    <Modal animationType="slide" transparent={true} visible={visible} onRequestClose={onClose}>
      <Pressable style={styles.modalOverlay} onPress={onClose}>
        <View style={[styles.modalContent, { backgroundColor: theme.card }]}>
          <View style={[styles.modalDragIndicator, { backgroundColor: theme.border }]} />
          <Text style={[styles.modalTitle, { color: theme.text }]}>{title}</Text>

          <FlatList
            data={options}
            keyExtractor={(item) => item}
            renderItem={({ item }) => {
              const isSelected = currentSelections.includes(item);

              return (
                <TouchableOpacity
                  style={[styles.modalOption, { borderBottomColor: theme.border }]}
                  onPress={() => onSelect(item)}
                >
                  <Text style={[
                    styles.modalOptionText,
                    { color: theme.text },
                    isSelected && { color: highlightColor, fontWeight: 'bold' }
                  ]}>
                    {item}
                  </Text>
                  {isSelected && <Ionicons name="checkmark" size={20} color={highlightColor} />}
                </TouchableOpacity>
              );
            }}
          />
        </View>
      </Pressable>
    </Modal>
  );
}
