import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { styles } from './styles';

export default function MapSpectrum() {
  const { theme, isDark } = useTheme();

  const btnBg = isDark ? '#2C2C2E' : '#F4F6F8';
  const borderColor = isDark ? theme.border : '#CCC';
  const textColor = isDark ? theme.text : '#333';

  // Array de cores da legenda do mapa de ondas do Surfguru
  const legendColors = [
    { val: '0.5', col: '#0000CD' }, { val: '1.0', col: '#4169E1' }, { val: '1.5', col: '#00BFFF' },
    { val: '2.0', col: '#20B2AA' }, { val: '2.5', col: '#32CD32' }, { val: '3.0', col: '#9ACD32' },
    { val: '3.5', col: '#FFFF00' }, { val: '4.0', col: '#FFD700' }, { val: '4.5', col: '#FFA500' },
    { val: '5', col: '#FF4500' }, { val: '6', col: '#FF0000' }, { val: '7', col: '#DC143C' },
    { val: '8', col: '#B22222' }, { val: '9', col: '#8B0000' }, { val: '10', col: '#800080' },
    { val: '11', col: '#DA70D6' }, { val: '12', col: '#EE82EE' }, { val: '13', col: '#FFC0CB' }
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>

      {/* Barra de Ícones */}
      <View style={styles.toolbar}>
        <TouchableOpacity style={[styles.iconBtn, { backgroundColor: btnBg, borderColor: borderColor, borderTopLeftRadius: 4, borderBottomLeftRadius: 4 }]}>
          <Ionicons name="water" size={20} color={textColor} />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.iconBtn, { backgroundColor: btnBg, borderColor: borderColor, borderLeftWidth: 0 }]}>
          <Ionicons name="time" size={20} color={textColor} />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.iconBtn, { backgroundColor: btnBg, borderColor: borderColor, borderLeftWidth: 0 }]}>
          <Ionicons name="flag" size={20} color={textColor} />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.iconBtn, { backgroundColor: btnBg, borderColor: borderColor, borderLeftWidth: 0 }]}>
          <Ionicons name="thunderstorm" size={20} color={textColor} />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.iconBtn, { backgroundColor: btnBg, borderColor: borderColor, borderLeftWidth: 0 }]}>
          <Ionicons name="thermometer" size={20} color={textColor} />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.iconBtn, { backgroundColor: btnBg, borderColor: borderColor, borderLeftWidth: 0, borderTopRightRadius: 4, borderBottomRightRadius: 4 }]}>
          <Ionicons name="radio" size={20} color={textColor} />
        </TouchableOpacity>
      </View>

      {/* Controles de Pressão e Zoom */}
      <View style={styles.controlsRow}>
        <TouchableOpacity style={[styles.pressureBtn, { backgroundColor: btnBg, borderColor: borderColor }]}>
          <Text style={[styles.pressureText, { color: textColor }]}>pressão atmosférica</Text>
        </TouchableOpacity>

        <View style={styles.zoomContainer}>
          <TouchableOpacity style={[styles.zoomBtn, { backgroundColor: btnBg, borderColor: borderColor, borderTopLeftRadius: 4, borderBottomLeftRadius: 4 }]}>
            <Text style={[styles.zoomText, { color: textColor }]}>+</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.zoomBtn, { backgroundColor: btnBg, borderColor: borderColor, borderLeftWidth: 0, borderTopRightRadius: 4, borderBottomRightRadius: 4 }]}>
            <Text style={[styles.zoomText, { color: textColor }]}>-</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* --- ÁREA DO MAPA COM IMAGEM LOCAL --- */}
      <View style={styles.mapArea}>
        <Image
          source={require('../../../assets/mapa.png')}
          style={styles.mapImage}
          resizeMode="cover"
        />
      </View>

      {/* Legenda de Altura das Ondas */}
      <View style={styles.legendContainer}>
        <Text style={[styles.legendTitle, { color: textColor }]}>{'>'}Altura Ondas (metros)</Text>
        <View style={styles.colorBarWrapper}>
          {legendColors.map((item, i) => (
            <View key={i} style={[styles.colorBox, { backgroundColor: item.col }]}>
              <Text style={styles.colorText}>{item.val}</Text>
            </View>
          ))}
        </View>
      </View>

    </View>
  );
}
