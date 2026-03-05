import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { styles } from './styles';

// Recebe 'data' como prop
export default function SummaryTable({ data }) {
  const { theme, isDark } = useTheme();

  // Caso o dado ainda não tenha carregado (segurança)
  if (!data) return null;

  const head1 = isDark ? '#1C1C1E' : '#103054';
  const head2 = isDark ? '#2C2C2E' : '#2C5E8A';
  const head3 = isDark ? '#3A3A3C' : '#4A8BB2';
  const head4 = isDark ? '#48484A' : '#7FBEE5';

  const iconColor = isDark ? theme.text : '#2C5E8A';

  return (
    <View style={styles.summaryTable}>
      <View style={styles.tableHeader}>
        <View style={[styles.headerCell, { backgroundColor: head1 }]}><Text style={styles.headerText}>ALTURA</Text></View>
        <View style={[styles.headerCell, { backgroundColor: head2 }]}><Text style={styles.headerText}>PERÍODO</Text></View>
        <View style={[styles.headerCell, { backgroundColor: head3 }]}><Text style={styles.headerText}>VENTO</Text></View>
        <View style={[styles.headerCell, { backgroundColor: head4 }]}><Text style={styles.headerText}>MARÉ</Text></View>
      </View>

      <View style={[styles.tableRow, { backgroundColor: theme.card, borderColor: theme.border }]}>
        {/* Coluna Altura */}
        <View style={[styles.tableCell, { borderRightColor: theme.border }]}>
          <Text style={[styles.mainValue, { color: theme.text }]}>{data.altura}</Text>
          <Text style={[styles.subValue, { color: theme.textLight }]}>{data.alturaSub}</Text>
        </View>

        {/* Coluna Período */}
        <View style={[styles.tableCell, { borderRightColor: theme.border }]}>
          <View style={styles.valueWithIcon}>
            <Text style={[styles.mainValue, { color: theme.text }]}>{data.periodo}</Text>
            <Ionicons name="arrow-down-circle" size={16} color={iconColor} />
          </View>
          <Text style={[styles.subValue, { color: theme.textLight }]}>{data.periodoSub}</Text>
        </View>

        {/* Coluna Vento */}
        <View style={[styles.tableCell, { borderRightColor: theme.border }]}>
          <View style={styles.valueWithIcon}>
            <Text style={[styles.mainValue, { color: theme.text }]}>{data.vento}</Text>
            <Ionicons name="arrow-up-circle" size={16} color={iconColor} />
          </View>
          <Text style={[styles.subValue, { color: theme.textLight }]}>{data.ventoSub}</Text>
        </View>

        {/* Coluna Maré */}
        <View style={[styles.tableCell, { borderRightWidth: 0 }]}>
          <Text style={[styles.mainValue, { color: theme.text }]}>{data.mare}</Text>
          <Text style={[styles.subValue, { color: theme.textLight }]}>{data.mareSub}</Text>
        </View>
      </View>
    </View>
  );
}
