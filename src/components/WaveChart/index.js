import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Rect, Line } from 'react-native-svg';
import { useTheme } from '../../theme/ThemeContext';
import { COLORS } from '../../theme/colors';
import { styles } from './styles';

export default function WaveChart({ data }) {
  const { theme, isDark } = useTheme();

  const gridLines = [2, 1.5, 1, 0.5];
  const MAX_HEIGHT = 2.5;

  if (!data || data.length === 0) return null;

  const barWidth = 100 / data.length;

  return (
    <View style={styles.container}>
      <View style={styles.chartArea}>

        <View style={styles.yAxis}>
          {gridLines.map((line, index) => {
            const yPos = 100 - (line / MAX_HEIGHT) * 100;
            return (
              <Text
                key={`text-${index}`}
                style={[
                  styles.yAxisText,
                  {
                    top: `${yPos}%`,
                    transform: [{ translateY: -6 }],
                    color: isDark ? '#94A3B8' : COLORS.textLight
                  }
                ]}
              >
                {line}m
              </Text>
            );
          })}
        </View>

        <View style={[styles.svgContainer, { borderBottomColor: theme.border }]}>
          <Svg width="100%" height="100%">

            {/* NOVO: Fundo Escuro do Gráfico (estilo Surfguru) */}
            <Rect
              x="0"
              y="0"
              width="100%"
              height="100%"
              fill={isDark ? '#1C1C1E' : '#4A5A71'} // Cinza escuro/azulado
            />

            {/* Linhas tracejadas (agora levemente transparentes e brancas por causa do fundo escuro) */}
            {gridLines.map((line, index) => {
              const yPos = `${100 - (line / MAX_HEIGHT) * 100}%`;
              return (
                <Line
                  key={`line-${index}`}
                  x1="0"
                  y1={yPos}
                  x2="100%"
                  y2={yPos}
                  stroke="rgba(255, 255, 255, 0.2)"
                  strokeWidth="1"
                  strokeDasharray="4, 4"
                />
              );
            })}

            {/* A "massa de água" das ondas */}
            {data.map((item, i) => {
              let heightValue = typeof item.height === 'string'
                ? parseFloat(item.height.replace('%', '')) / 100 * MAX_HEIGHT
                : parseFloat(item.height);

              let hPercent = (heightValue / MAX_HEIGHT) * 100;

              if (hPercent > 100) hPercent = 100;
              if (hPercent < 0 || isNaN(hPercent)) hPercent = 0;

              const xPos = `${i * barWidth}%`;
              const yPos = `${100 - hPercent}%`;

              return (
                <Rect
                  key={`bar-${i}`}
                  x={xPos}
                  y={yPos}
                  width={`${barWidth}%`}
                  height={`${hPercent}%`}
                  fill={item.color || COLORS.primary}
                  opacity={0.9}
                />
              );
            })}
          </Svg>
        </View>
      </View>

      <View style={styles.directionArea}>
        {data.map((item, i) => (
          <View key={`dir-${i}`} style={styles.directionItem}>
            <View style={[styles.arrowCircle, { backgroundColor: isDark ? '#334155' : COLORS.primary }]}>
              <Ionicons
                name="arrow-up"
                size={14}
                color="#FFF"
                style={{ transform: [{ rotate: `${item.degrees || 0}deg` }] }}
              />
            </View>
            <Text style={[styles.directionText, { color: theme.text }]}>
              {item.dirText || '---'}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}
