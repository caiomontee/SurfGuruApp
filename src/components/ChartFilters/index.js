import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { styles } from './styles';

export default function ChartFilters({ options, activeFilter, onSelect }) {
  const { theme, isDark } = useTheme();

  return (
    <View style={styles.container}>
      {options.map((option, index) => {
        const isActive = activeFilter === option;

        // Cores dinâmicas: Azul quando ativo, cinza/chumbo quando inativo
        const bgColor = isActive ? (isDark ? '#4A8BB2' : '#1C4A78') : (isDark ? '#2C2C2E' : '#E2E8F0');
        const textColor = isActive ? '#FFF' : (isDark ? theme.textLight : '#64748B');

        return (
          <TouchableOpacity
            key={index}
            style={[
              styles.filterButton,
              { backgroundColor: bgColor, borderColor: theme.border },
              index === 0 && styles.firstButton,
              index === options.length - 1 && styles.lastButton,
              isActive && styles.activeButton // Tira a borda se estiver ativo para ficar mais limpo
            ]}
            onPress={() => onSelect(option)}
            activeOpacity={0.8}
          >
            <Text style={[styles.filterText, { color: textColor, fontWeight: isActive ? 'bold' : '600' }]}>
              {option}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
