import { Text, View } from 'react-native';
import Svg, { Line, Rect } from 'react-native-svg';
import { useTheme } from '../../theme/ThemeContext';
import { COLORS } from '../../theme/colors';
import { styles } from './styles';

export default function EnergyChart({ data }) {
  const { theme, isDark } = useTheme();

  const gridLines = [3500, 3000, 2500, 2000, 1500, 1000, 500];
  const MAX_HEIGHT = 4000;

  if (!data || data.length === 0) return null;
  const barWidth = 100 / data.length;

  const powerScale = [
    { val: '50-', col: '#4169E1' }, { val: '100', col: '#00BFFF' }, { val: '150', col: '#00FFFF' },
    { val: '200', col: '#00FA9A' }, { val: '250', col: '#32CD32' }, { val: '300', col: '#7CFC00' },
    { val: '350', col: '#ADFF2F' }, { val: '400', col: '#FFFF00' }, { val: '450', col: '#FFD700' },
    { val: '500', col: '#FFA500' }, { val: '550', col: '#FF8C00' }, { val: '600', col: '#FF4500' },
    { val: '650', col: '#FF0000' }, { val: '700', col: '#DC143C' }, { val: '750', col: '#B22222' },
    { val: '800', col: '#8B0000' }, { val: '850+', col: '#FF1493' }
  ];

  return (
    <View style={styles.container}>
      <Text style={[styles.headerText, { color: isDark ? '#94A3B8' : '#666' }]}>
        Energia das ondas Joules/m²
      </Text>

      {/* GRÁFICO SVG E EIXO Y */}
      <View style={styles.chartArea}>
        <View style={styles.yAxis}>
          {gridLines.map((line, index) => {
            const yPos = 100 - (line / MAX_HEIGHT) * 100;
            return (
              <View key={`text-${index}`} style={{ position: 'absolute', top: `${yPos}%`, right: 5, transform: [{ translateY: -6 }] }}>
                <Text style={[styles.yAxisText, { color: isDark ? '#94A3B8' : COLORS.textLight }]}>{line}</Text>
                {/* Ajuste: Move "Joules" um pouquinho mais para baixo para não bater no número */}
                {(line === 3000 || line === 1500) && (
                  <Text style={[styles.yAxisText, { top: 12, color: isDark ? '#94A3B8' : COLORS.textLight }]}>Joules</Text>
                )}
              </View>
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
              let hPercent = (item.joules / MAX_HEIGHT) * 100;
              if (hPercent > 100) hPercent = 100;
              return (
                <Rect
                  key={`energy-${i}`}
                  x={`${i * barWidth}%`}
                  y={`${100 - hPercent}%`}
                  width={`${barWidth}%`}
                  height={`${hPercent}%`}
                  fill={item.color || '#4169E1'}
                  opacity={0.9}
                />
              );
            })}
          </Svg>
        </View>
      </View>

      {/* LEGENDA LIMPA (Sem botões duplicados) */}
      <View style={styles.legendContainer}>

        {/* Fundo da legenda agora se adapta ao tema (claro/escuro) em vez de ser preto */}
        <View style={[styles.powerBarWrapper, { backgroundColor: isDark ? '#2C2C2E' : '#F4F6F8' }]}>
          <View style={styles.powerBar}>
            {powerScale.map((item, i) => (
              <View key={i} style={[styles.powerItem, { backgroundColor: item.col }]}>
                {/* Removemos o texto de dentro da barra fininha para não poluir */}
              </View>
            ))}
          </View>
          <Text style={[styles.powerLabel, { color: theme.text }]}>
            Cores do gráfico: Potência das ondas (kW/m)
          </Text>
        </View>

      </View>
    </View>
  );
}
