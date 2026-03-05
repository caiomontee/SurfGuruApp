import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Svg, { Line, Rect } from 'react-native-svg';
import { useTheme } from '../../theme/ThemeContext';
import { COLORS } from '../../theme/colors';
import { styles } from './styles';

export default function WindChart({ data }) {
  const { theme, isDark } = useTheme();
  // Estado para controlar a aba ativa (costeiro ou maritimo)
  const [viewMode, setViewMode] = useState('costeiro');

  const gridLines = [60, 45, 30, 15];
  const MAX_HEIGHT = 70;

  if (!data || data.length === 0) return null;
  const barWidth = 100 / data.length;

  // Cores dinâmicas para o toggle button
  const toggleBgActive = isDark ? '#334155' : '#E2E8F0';
  const toggleBgInactive = isDark ? theme.background : '#FFF';
  const toggleBorder = isDark ? theme.border : '#CCC';

  return (
    <View style={styles.container}>
      {/* GRÁFICO E EIXOS (Mantido igual) */}
      <View style={styles.chartArea}>
        <View style={styles.yAxis}>
          {gridLines.map((line, index) => {
            const yPos = 100 - (line / MAX_HEIGHT) * 100;
            return (
              <Text
                key={`text-${index}`}
                style={[
                  styles.yAxisText,
                  { top: `${yPos}%`, transform: [{ translateY: -6 }], color: isDark ? '#94A3B8' : COLORS.textLight }
                ]}
              >
                {line}
              </Text>
            );
          })}
        </View>

        <View style={[styles.svgContainer, { borderBottomColor: theme.border }]}>
          <Svg width="100%" height="100%">
            <Rect x="0" y="0" width="100%" height="100%" fill={isDark ? '#1C1C1E' : '#4A5A71'} />
            {gridLines.map((line, index) => {
              const yPos = `${100 - (line / MAX_HEIGHT) * 100}%`;
              return <Line key={`line-${index}`} x1="0" y1={yPos} x2="100%" y2={yPos} stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1" strokeDasharray="4, 4" />;
            })}
            {data.map((item, i) => {
              let hPercent = (item.gust / MAX_HEIGHT) * 100;
              if (hPercent > 100) hPercent = 100;
              return <Rect key={`gust-${i}`} x={`${i * barWidth}%`} y={`${100 - hPercent}%`} width={`${barWidth}%`} height={`${hPercent}%`} fill="#FFA500" opacity={0.9} />;
            })}
            {data.map((item, i) => {
              let hPercent = (item.speed / MAX_HEIGHT) * 100;
              if (hPercent > 100) hPercent = 100;
              return <Rect key={`wind-${i}`} x={`${i * barWidth}%`} y={`${100 - hPercent}%`} width={`${barWidth}%`} height={`${hPercent}%`} fill="#FFD700" opacity={1} />;
            })}
          </Svg>
        </View>
      </View>

      {/* SETAS DE DIREÇÃO (Mantido igual) */}
      <View style={styles.directionArea}>
        {data.map((item, i) => (
          <View key={`dir-${i}`} style={styles.directionItem}>
            <View style={[styles.arrowCircle, { backgroundColor: item.typeColor || COLORS.primary }]}>
              <Ionicons name="arrow-up" size={14} color="#FFF" style={{ transform: [{ rotate: `${item.degrees || 0}deg` }] }} />
            </View>
            <Text style={[styles.directionText, { color: theme.text }]}>{item.dirText || '---'}</Text>
          </View>
        ))}
      </View>

      {/* --- NOVAS LEGENDAS --- */}
      <View style={styles.legendContainer}>

        {/* Barra de Tipos de Vento */}
        <View style={styles.windTypeBar}>
          <View style={[styles.windTypeItem, { backgroundColor: '#A78BFA' }]}><Text style={styles.windTypeText}>fraco</Text></View>
          <View style={[styles.windTypeItem, { backgroundColor: '#32CD32' }]}><Text style={styles.windTypeText}>terral</Text></View>
          <View style={[styles.windTypeItem, { backgroundColor: '#FFA500' }]}><Text style={styles.windTypeText}>cruzado</Text></View>
          <View style={[styles.windTypeItem, { backgroundColor: '#DC143C' }]}><Text style={styles.windTypeText}>maral</Text></View>
        </View>

        {/* Cores das Barras (Amarelo / Laranja) */}
        <View style={styles.barColorsRow}>
          <Text style={[styles.barColorLabel, { color: theme.text }]}>Cores das barras:</Text>
          <View style={[styles.barColorBox, { backgroundColor: '#FFD700' }]} />
          <Text style={[styles.barColorText, { color: theme.text }]}>vento</Text>
          <View style={[styles.barColorBox, { backgroundColor: '#FFA500' }]} />
          <Text style={[styles.barColorText, { color: theme.text }]}>Rajadas</Text>
        </View>

        {/* Toggle: Costeiro / Marítimo */}
        <View style={styles.toggleContainer}>
          <TouchableOpacity
            style={[
              styles.toggleButton,
              {
                backgroundColor: viewMode === 'costeiro' ? toggleBgActive : toggleBgInactive,
                borderColor: toggleBorder,
                borderTopLeftRadius: 4,
                borderBottomLeftRadius: 4
              }
            ]}
            onPress={() => setViewMode('costeiro')}
          >
            <Text style={[styles.toggleText, { color: theme.text, fontWeight: viewMode === 'costeiro' ? 'bold' : 'normal' }]}>
              costeiro
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.toggleButton,
              {
                backgroundColor: viewMode === 'maritimo' ? toggleBgActive : toggleBgInactive,
                borderColor: toggleBorder,
                borderLeftWidth: 0,
                borderTopRightRadius: 4,
                borderBottomRightRadius: 4
              }
            ]}
            onPress={() => setViewMode('maritimo')}
          >
            <Text style={[styles.toggleText, { color: theme.text, fontWeight: viewMode === 'maritimo' ? 'bold' : 'normal' }]}>
              marítimo
            </Text>
          </TouchableOpacity>
        </View>

      </View>
    </View>
  );
}
