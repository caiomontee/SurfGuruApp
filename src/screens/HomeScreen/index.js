import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Image, SafeAreaView, ScrollView, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';

import { styles } from './styles';

import CustomDrawer from '../../components/CustomDrawer';
import FloatingChat from '../../components/FloatingChat';
import NewsCarousel from '../../components/NewsCarousel';
import SelectionModal from '../../components/SelectionModal';
import SummaryTable from '../../components/SummaryTable';

const LOCATIONS_DATA = {
  'Brasil': {
    'Espírito Santo': ['Vila Velha', 'Linhares', 'Aracruz', 'Guarapari', 'Regência'],
    'Rio de Janeiro': ['Rio de Janeiro', 'Saquarema', 'Búzios', 'Arraial do Cabo'],
    'São Paulo': ['Ubatuba', 'Maresias', 'Guarujá', 'Itamambuca'],
    'Santa Catarina': ['Florianópolis', 'Garopaba', 'Imbituba', 'Itajaí']
  },
  'Portugal': {
    'Lisboa': ['Cascais', 'Carcavelos', 'Ericeira'],
    'Faro': ['Albufeira', 'Lagos', 'Sagres'],
    'Leiria': ['Nazaré', 'Peniche']
  },
  'Austrália': {
    'Nova Gales do Sul': ['Sydney', 'Newcastle', 'Byron Bay'],
    'Queensland': ['Gold Coast', 'Sunshine Coast', 'Noosa'],
    'Victoria': ['Melbourne', 'Torquay', 'Bells Beach']
  }
};

// --- MOCK DE DADOS PARA OS PERÍODOS ---
const FORECAST_SHIFTS = [
  {
    label: 'SEX / 27 - MANHÃ',
    altura: '1.8 m', alturaSub: '0.9 m',
    periodo: 'NE', periodoSub: '8 s',
    vento: 'SO', ventoSub: '17 km/h',
    mare: '6:57h', mareSub: '0.6 m'
  },
  {
    label: 'SEX / 27 - TARDE',
    altura: '2.1 m', alturaSub: '1.1 m',
    periodo: 'E', periodoSub: '9 s',
    vento: 'S', ventoSub: '22 km/h',
    mare: '13:12h', mareSub: '0.8 m'
  },
  {
    label: 'SEX / 27 - NOITE',
    altura: '1.5 m', alturaSub: '0.7 m',
    periodo: 'SE', periodoSub: '7 s',
    vento: 'SE', ventoSub: '15 km/h',
    mare: '19:45h', mareSub: '0.5 m'
  }
];

export default function HomeScreen({ navigation }) {
  const { theme, isDark, toggleTheme } = useTheme();

  const [isDrawerVisible, setIsDrawerVisible] = useState(false);

  // Estados dos Filtros
  const [country, setCountry] = useState('Brasil');
  const [state, setState] = useState('Espírito Santo');
  const [municipality, setMunicipality] = useState('Vila Velha');

  // --- NOVO ESTADO PARA O PERÍODO ---
  const [shiftIndex, setShiftIndex] = useState(0);

  const nextShift = () => {
    if (shiftIndex < FORECAST_SHIFTS.length - 1) setShiftIndex(shiftIndex + 1);
  };

  const prevShift = () => {
    if (shiftIndex > 0) setShiftIndex(shiftIndex - 1);
  };

  const [modalVisible, setModalVisible] = useState(false);
  const [currentType, setCurrentType] = useState(null);
  const [options, setOptions] = useState([]);
  const [modalTitle, setModalTitle] = useState('');

  const handleSelect = (item) => {
    if (currentType === 'country') {
      setCountry(item);
      const firstState = Object.keys(LOCATIONS_DATA[item])[0];
      const firstMun = LOCATIONS_DATA[item][firstState][0];
      setState(firstState);
      setMunicipality(firstMun);
    }
    else if (currentType === 'state') {
      setState(item);
      const firstMun = LOCATIONS_DATA[country][item][0];
      setMunicipality(firstMun);
    }
    else if (currentType === 'municipality') {
      setMunicipality(item);
    }
    setModalVisible(false);
  };

  const openSelection = (type, title) => {
    setCurrentType(type);
    setModalTitle(title);
    if (type === 'country') setOptions(Object.keys(LOCATIONS_DATA));
    else if (type === 'state') setOptions(Object.keys(LOCATIONS_DATA[country]));
    else if (type === 'municipality') setOptions(LOCATIONS_DATA[country][state]);
    setModalVisible(true);
  };

  const boxBackgroundColor = isDark ? '#1C1C1E' : '#103054';
  const titleColor = isDark ? theme.text : '#FFF';
  const dropdownBg = isDark ? theme.background : '#0A1F38';
  const dropdownBorder = isDark ? theme.border : '#1C4A78';
  const dropdownText = isDark ? theme.text : '#FFF';
  const actionButtonBg = isDark ? '#2C2C2E' : '#1C4A78';
  const actionButtonText = isDark ? theme.text : '#FFF';

  const HomeDropdown = ({ value, onPress }) => (
    <TouchableOpacity
      style={[styles.detailDropdown, { backgroundColor: dropdownBg, borderColor: dropdownBorder }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[styles.detailDropdownText, { color: dropdownText }]}>{value}</Text>
      <Ionicons name="chevron-down" size={16} color={dropdownText} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} backgroundColor={theme.background} />

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>

        <View style={styles.header}>
          <TouchableOpacity onPress={() => setIsDrawerVisible(true)} style={{ width: 30, alignItems: 'flex-start' }}>
            <Ionicons name="menu" size={32} color={theme.text} />
          </TouchableOpacity>

          <View style={styles.logoContainer}>
            <Image
              source={isDark ? require('../../../assets/logoguru_white.png') : require('../../../assets/logo.png')}
              style={[styles.logo, isDark && { transform: [{ scale: 1.3 }] }]}
              resizeMode="contain"
            />
            <Text style={[styles.brandName, { color: theme.text }]}>SURFGURU</Text>
          </View>

          <TouchableOpacity onPress={toggleTheme} style={styles.themeBtn}>
            <Ionicons name={isDark ? "moon" : "sunny"} size={24} color={theme.text} />
          </TouchableOpacity>
        </View>

        <View style={[styles.selectionBox, { backgroundColor: boxBackgroundColor }]}>
          <Text style={[styles.selectionBoxTitle, { color: titleColor }]}>PREVISÃO OCEÂNICA</Text>
          <HomeDropdown value={country} onPress={() => openSelection('country', 'Selecione o País')} />
          <HomeDropdown value={state} onPress={() => openSelection('state', 'Selecione o Estado')} />
          <HomeDropdown value={municipality} onPress={() => openSelection('municipality', 'Selecione o Município')} />
          <TouchableOpacity
            style={[styles.detailButton, { backgroundColor: actionButtonBg }]}
            onPress={() => navigation.navigate('Details', { country, state, municipality })}
            activeOpacity={0.8}
          >
            <Text style={[styles.detailButtonText, { color: actionButtonText }]}>Veja a previsão detalhada ►</Text>
          </TouchableOpacity>
        </View>

        {/* --- SELETOR DE PERÍODOS FUNCIONAL --- */}
        <View style={styles.shiftSelector}>
          <TouchableOpacity onPress={prevShift} disabled={shiftIndex === 0}>
            <Ionicons name="chevron-back" size={24} color={shiftIndex === 0 ? '#666' : theme.text} />
          </TouchableOpacity>

          <Text style={[styles.shiftText, { color: theme.text }]}>
            {FORECAST_SHIFTS[shiftIndex].label}
          </Text>

          <TouchableOpacity onPress={nextShift} disabled={shiftIndex === FORECAST_SHIFTS.length - 1}>
            <Ionicons name="chevron-forward" size={24} color={shiftIndex === FORECAST_SHIFTS.length - 1 ? '#666' : theme.text} />
          </TouchableOpacity>
        </View>

        {/* PASSA O DADO DO PERÍODO ATUAL PARA A TABELA */}
        <SummaryTable data={FORECAST_SHIFTS[shiftIndex]} />

        <NewsCarousel />

      </ScrollView>

      <FloatingChat />
      <SelectionModal visible={modalVisible} onClose={() => setModalVisible(false)} title={modalTitle} options={options} onSelect={handleSelect} currentSelections={[country, state, municipality]} />
      <CustomDrawer visible={isDrawerVisible} onClose={() => setIsDrawerVisible(false)} navigation={navigation} />

    </SafeAreaView>
  );
}
