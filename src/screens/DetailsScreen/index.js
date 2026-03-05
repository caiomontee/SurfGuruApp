import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react'; // <-- Adicionado useEffect
import { SafeAreaView, ScrollView, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { styles } from './styles';

// Componentes
import ChartFilters from '../../components/ChartFilters';
import CustomDrawer from '../../components/CustomDrawer';
import CustomHeader from '../../components/CustomHeader';
import { DetailDropdown } from '../../components/DetailDropdown';
import EnergyChart from '../../components/EnergyChart';
import MapSpectrum from '../../components/MapSpectrum';
import SearchBar from '../../components/SearchBar';
import SelectionModal from '../../components/SelectionModal';
import SummaryTable from '../../components/SummaryTable';
import WaveChart from '../../components/WaveChart';
import WindChart from '../../components/WindChart';

// 1. BANCO DE DADOS DE LOCAIS
const LOCATIONS_DATA = {
  'Brasil': {
    'Espírito Santo': {
      'Vila Velha': ['Praia da Costa', 'Itaparica', 'Barra do Jucu'],
      'Linhares': ['Regência', 'Povoação'],
      'Guarapari': ['Setiba', 'Praia do Morro']
    },
    'Rio de Janeiro': {
      'Rio de Janeiro': ['Arpoador', 'Barra da Tijuca', 'Copacabana'],
      'Saquarema': ['Itaúna', 'Vila']
    }
  },
  'Portugal': {
    'Lisboa': {
      'Cascais': ['Carcavelos', 'Guincho'],
      'Ericeira': ['Ribeira d\'Ilhas', 'Coxos']
    }
  }
};

// =========================================================
// 2. SIMULADOR DE API (O que não te atrapalhará no futuro)
// No futuro, você trocará o conteúdo dessas funções por chamadas ao seu banco.
// =========================================================

const fetchWaveData = (beach, filter) => {
  // Simulando que praias diferentes ou filtros diferentes trazem alturas diferentes
  const baseHeight = beach.length % 2 === 0 ? 0.5 : 1.2;
  const multiplier = filter === 'Total' ? 1.5 : 0.8;

  return [
    { height: baseHeight * multiplier, color: '#32CD32', degrees: 225, dirText: 'ENE' },
    { height: (baseHeight + 0.3) * multiplier, color: '#32CD32', degrees: 225, dirText: 'ENE' },
    { height: (baseHeight + 0.8) * multiplier, color: '#FF4500', degrees: 0, dirText: 'S' },
    { height: (baseHeight + 0.5) * multiplier, color: '#FFD700', degrees: 0, dirText: 'S' },
    { height: baseHeight * multiplier, color: '#32CD32', degrees: 315, dirText: 'SSE' },
    { height: (baseHeight - 0.2) * multiplier, color: '#32CD32', degrees: 315, dirText: 'SSE' },
  ];
};

const fetchWindData = (beach, unit) => {
  const speedBase = unit === 'Nós' ? 10 : 20;
  return [
    { speed: speedBase, gust: speedBase + 5, degrees: 200, dirText: 'SSO', typeColor: '#32CD32' },
    { speed: speedBase + 10, gust: speedBase + 15, degrees: 180, dirText: 'S', typeColor: '#FFA500' },
    { speed: speedBase + 5, gust: speedBase + 8, degrees: 180, dirText: 'S', typeColor: '#FF4500' },
    { speed: speedBase - 2, gust: speedBase + 2, degrees: 200, dirText: 'SSO', typeColor: '#32CD32' },
  ];
};

const fetchEnergyData = (beach, filter) => {
  const val = filter === 'Energia' ? 400 : 800;
  return [
    { joules: val, color: '#4169E1' },
    { joules: val + 200, color: '#00BFFF' },
    { joules: val + 500, color: '#00FFFF' },
    { joules: val + 100, color: '#4169E1' },
  ];
};

// =========================================================

const WIND_UNITS = ['Nós', 'Km p / hora', 'Milhas p/ hora', 'Metros p/ seg'];
const WAVE_FILTERS = ['Total', 'Vagas', 'Swell 1', 'Swell 2'];
const ENERGY_FILTERS = ['Energia', 'Potência'];

// MOCK DE SHIFTS (MANHÃ/TARDE/NOITE)
const FORECAST_SHIFTS = [
  { label: 'SEX / 27 - MANHÃ', altura: '1.8 m', alturaSub: '0.9 m', periodo: 'NE', periodoSub: '8 s', vento: 'SO', ventoSub: '17 km/h', mare: '6:57h', mareSub: '0.6 m' },
  { label: 'SEX / 27 - TARDE', altura: '2.1 m', alturaSub: '1.1 m', periodo: 'E', periodoSub: '9 s', vento: 'S', ventoSub: '22 km/h', mare: '13:12h', mareSub: '0.8 m' },
  { label: 'SEX / 27 - NOITE', altura: '1.5 m', alturaSub: '0.7 m', periodo: 'SE', periodoSub: '7 s', vento: 'SE', ventoSub: '15 km/h', mare: '19:45h', mareSub: '0.5 m' }
];

export default function DetailsScreen({ route, navigation }) {
  const { theme, isDark } = useTheme();

  // Estados de Localização
  const [country, setCountry] = useState(route.params?.country || 'Brasil');
  const [state, setState] = useState(route.params?.state || 'Espírito Santo');
  const [municipality, setMunicipality] = useState(route.params?.municipality || 'Vila Velha');
  const [beach, setBeach] = useState(LOCATIONS_DATA[country]?.[state]?.[municipality]?.[0] || 'Praia da Costa');

  // Estados de Filtros
  const [waveFilter, setWaveFilter] = useState('Total');
  const [energyFilter, setEnergyFilter] = useState('Energia');
  const [windUnit, setWindUnit] = useState('Km p / hora');
  const [shiftIndex, setShiftIndex] = useState(0);

  // 3. ESTADOS DOS DADOS DOS GRÁFICOS (Agora começam vazios ou com um default)
  const [waveData, setWaveData] = useState([]);
  const [windData, setWindData] = useState([]);
  const [energyData, setEnergyData] = useState([]);

  // 4. O "MOTOR" DE ATUALIZAÇÃO
  // Sempre que a praia OU um filtro mudar, ele "busca" novos dados
  useEffect(() => {
    setWaveData(fetchWaveData(beach, waveFilter));
  }, [beach, waveFilter]);

  useEffect(() => {
    setWindData(fetchWindData(beach, windUnit));
  }, [beach, windUnit]);

  useEffect(() => {
    setEnergyData(fetchEnergyData(beach, energyFilter));
  }, [beach, energyFilter]);


  // Handlers de Modais e Navegação (CASCATA)
  const [modalVisible, setModalVisible] = useState(false);
  const [currentType, setCurrentType] = useState(null);
  const [options, setOptions] = useState([]);
  const [modalTitle, setModalTitle] = useState('');
  const [windModalVisible, setWindModalVisible] = useState(false);
  const [isDrawerVisible, setIsDrawerVisible] = useState(false);

  const handleSelect = (item) => {
    if (currentType === 'country') {
      setCountry(item);
      const fState = Object.keys(LOCATIONS_DATA[item])[0];
      const fMun = Object.keys(LOCATIONS_DATA[item][fState])[0];
      setState(fState); setMunicipality(fMun); setBeach(LOCATIONS_DATA[item][fState][fMun][0]);
    }
    else if (currentType === 'state') {
      setState(item);
      const fMun = Object.keys(LOCATIONS_DATA[country][item])[0];
      setMunicipality(fMun); setBeach(LOCATIONS_DATA[country][item][fMun][0]);
    }
    else if (currentType === 'municipality') {
      setMunicipality(item); setBeach(LOCATIONS_DATA[country][state][item][0]);
    }
    else if (currentType === 'beach') { setBeach(item); }
    setModalVisible(false);
  };

  const openSelection = (type, title) => {
    setCurrentType(type); setModalTitle(title);
    if (type === 'country') setOptions(Object.keys(LOCATIONS_DATA));
    else if (type === 'state') setOptions(Object.keys(LOCATIONS_DATA[country]));
    else if (type === 'municipality') setOptions(Object.keys(LOCATIONS_DATA[country][state]));
    else if (type === 'beach') setOptions(LOCATIONS_DATA[country][state][municipality]);
    setModalVisible(true);
  };

  const boxBackgroundColor = isDark ? '#1C1C1E' : '#103054';
  const titleColor = isDark ? theme.text : '#FFF';
  const actionButtonBg = isDark ? '#2C2C2E' : '#1C4A78';
  const actionButtonText = isDark ? theme.text : '#FFF';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} backgroundColor={theme.background} />
      <CustomHeader onOpenMenu={() => setIsDrawerVisible(true)} navigation={navigation} showBack={true} />

      <ScrollView showsVerticalScrollIndicator={false} style={styles.content}>
        <SearchBar />

        <View style={[styles.selectionBox, { backgroundColor: boxBackgroundColor }]}>
          <Text style={[styles.selectionBoxTitle, { color: titleColor }]}>PREVISÃO</Text>
          <DetailDropdown value={country} onPress={() => openSelection('country', 'País')} />
          <DetailDropdown value={state} onPress={() => openSelection('state', 'Estado')} />
          <DetailDropdown value={municipality} onPress={() => openSelection('municipality', 'Município')} />
          <DetailDropdown value={`praia ${beach}`} onPress={() => openSelection('beach', 'Pico')} isBeach={true} />

          <View style={styles.actionButtonsRow}>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: actionButtonBg }]}><Text style={{ color: actionButtonText }}>Mapa da Área</Text></TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: actionButtonBg }]}><Text style={{ color: actionButtonText }}>Tabelas</Text></TouchableOpacity>
          </View>
        </View>

        {/* SELETOR DE PERÍODOS */}
        <View style={styles.shiftSelector}>
          <TouchableOpacity onPress={() => setShiftIndex(Math.max(0, shiftIndex - 1))}><Ionicons name="chevron-back" size={24} color={theme.text} /></TouchableOpacity>
          <Text style={[styles.shiftText, { color: theme.text }]}>{FORECAST_SHIFTS[shiftIndex].label}</Text>
          <TouchableOpacity onPress={() => setShiftIndex(Math.min(FORECAST_SHIFTS.length - 1, shiftIndex + 1))}><Ionicons name="chevron-forward" size={24} color={theme.text} /></TouchableOpacity>
        </View>

        <SummaryTable data={FORECAST_SHIFTS[shiftIndex]} />

        <View style={[styles.sectionTitleBar, { backgroundColor: boxBackgroundColor, marginTop: 20 }]}><Text style={{ color: titleColor }}>MAPAS E ESPECTRO</Text></View>
        <MapSpectrum />

        <View style={[styles.sectionTitleBar, { backgroundColor: boxBackgroundColor, marginTop: 20 }]}><Text style={{ color: titleColor }}>ALTURA E PERÍODO DAS ONDAS</Text></View>
        <ChartFilters options={WAVE_FILTERS} activeFilter={waveFilter} onSelect={setWaveFilter} />
        {/* PASSANDO O ESTADO DINÂMICO waveData */}
        <WaveChart data={waveData} />

        <View style={[styles.sectionTitleBar, { backgroundColor: boxBackgroundColor, marginTop: 20 }]}>
          <Text style={{ color: titleColor }}>VENTO</Text>
          <TouchableOpacity style={{ backgroundColor: actionButtonBg, padding: 5, borderRadius: 4 }} onPress={() => setWindModalVisible(true)}>
            <Text style={{ color: actionButtonText, fontSize: 10 }}>{windUnit.toUpperCase()} ▼</Text>
          </TouchableOpacity>
        </View>
        {/* PASSANDO O ESTADO DINÂMICO windData */}
        <WindChart data={windData} />

        <View style={[styles.sectionTitleBar, { backgroundColor: boxBackgroundColor, marginTop: 20 }]}><Text style={{ color: titleColor }}>ENERGIA E POTÊNCIA</Text></View>
        <ChartFilters options={ENERGY_FILTERS} activeFilter={energyFilter} onSelect={setEnergyFilter} />
        {/* PASSANDO O ESTADO DINÂMICO energyData */}
        <EnergyChart data={energyData} />

      </ScrollView>

      <CustomDrawer visible={isDrawerVisible} onClose={() => setIsDrawerVisible(false)} navigation={navigation} />
      <SelectionModal visible={modalVisible} onClose={() => setModalVisible(false)} title={modalTitle} options={options} onSelect={handleSelect} currentSelections={[country, state, municipality, beach]} />
      <SelectionModal visible={windModalVisible} onClose={() => setWindModalVisible(false)} title="Unidade de Vento" options={WIND_UNITS} onSelect={(item) => { setWindUnit(item); setWindModalVisible(false); }} currentSelections={[windUnit]} />
    </SafeAreaView>
  );
}
