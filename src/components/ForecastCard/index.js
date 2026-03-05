import { Ionicons } from '@expo/vector-icons';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../theme/ThemeContext'; // <-- IMPORTANDO O TEMA
import { COLORS } from '../../theme/colors';
import { styles } from './styles';

export default function ForecastCard() {
  const { theme, isDark } = useTheme(); // <-- PUXANDO O TEMA

  // Cores dinâmicas
  const primaryElementColor = isDark ? theme.text : COLORS.primary;
  const headerBgColor = isDark ? '#1C1C1E' : theme.background;
  const tableHeaderBgColor = isDark ? '#334155' : COLORS.primary;
  const tableHeaderTextColor = isDark ? theme.text : COLORS.card;
  const subRowBgColor = isDark ? '#1C1C1E' : theme.background;

  return (
    <View style={[styles.card, { backgroundColor: theme.card }]}>

      <View style={[styles.header, { backgroundColor: headerBgColor, borderBottomColor: theme.border }]}>
        <TouchableOpacity style={styles.arrowButton}>
          <Ionicons name="chevron-back" size={24} color={primaryElementColor} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: primaryElementColor }]}>SEX / 27 - MANHÃ</Text>
        <TouchableOpacity style={styles.arrowButton}>
          <Ionicons name="chevron-forward" size={24} color={primaryElementColor} />
        </TouchableOpacity>
      </View>

      <View style={styles.table}>
        <View style={[styles.tableHeaderRow, { backgroundColor: tableHeaderBgColor }]}>
          <Text style={[styles.tableHeader, { color: tableHeaderTextColor }]}>ALTURA</Text>
          <Text style={[styles.tableHeader, { color: tableHeaderTextColor }]}>PERÍODO</Text>
          <Text style={[styles.tableHeader, { color: tableHeaderTextColor }]}>VENTO</Text>
          <Text style={[styles.tableHeader, { color: tableHeaderTextColor }]}>MARÉ</Text>
        </View>

        <View style={styles.mainDataRow}>
          <Text style={[styles.mainDataText, { color: theme.text }]}>1.8 m</Text>
          <View style={styles.iconData}>
            <Text style={[styles.mainDataText, { color: theme.text }]}>NE </Text>
            <Ionicons name="arrow-down-circle" size={16} color={primaryElementColor} />
          </View>
          <View style={styles.iconData}>
            <Text style={[styles.mainDataText, { color: theme.text }]}>SO </Text>
            <Ionicons name="arrow-up-circle" size={16} color={primaryElementColor} />
          </View>
          <Text style={[styles.mainDataText, { color: theme.text }]}>6:57h</Text>
        </View>

        <View style={[styles.subDataRow, { backgroundColor: subRowBgColor }]}>
          <Text style={[styles.subDataText, { color: theme.textLight }]}>0.9 m</Text>
          <Text style={[styles.subDataText, { color: theme.textLight }]}>8 s</Text>
          <Text style={[styles.subDataText, { color: theme.textLight }]}>17 km/h</Text>
          <Text style={[styles.subDataText, { color: theme.textLight }]}>0.6 m</Text>
        </View>
      </View>

    </View>
  );
}
