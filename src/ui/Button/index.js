import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { styles } from './styles';
import { COLORS } from '../../theme/colors';

export function Button({ title, onPress, style }) {
  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: COLORS.primary }, style]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[styles.text, { color: COLORS.card }]}>{title}</Text>
    </TouchableOpacity>
  );
}
