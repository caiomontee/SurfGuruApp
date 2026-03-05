import { Ionicons } from '@expo/vector-icons';
import { useEffect, useRef, useState } from 'react';
import { Dimensions, FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../theme/ThemeContext'; // <-- IMPORTADO O TEMA
import { styles } from './styles';

const { width } = Dimensions.get('window');

const NEWS_MOCK = [
  {
    id: '1',
    title: 'Surf Brasil já se prepara para formar a melhor Seleção Brasileira para as Olimpíadas',
    image: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '2',
    title: 'Expression Session#3: Paulo Moura, sua conexão com Noronha e o ciclo olímpico',
    // <-- LINK DA IMAGEM ATUALIZADO AQUI
    image: 'https://images.pexels.com/photos/416676/pexels-photo-416676.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '3',
    title: 'Altas ondas previstas para o final de semana no litoral sudeste',
    image: 'https://images.unsplash.com/photo-1515404929826-76fff9fef6fe?q=80&w=800&auto=format&fit=crop'
  }
];

export default function NewsCarousel() {
  const { theme } = useTheme(); // <-- PUXANDO O TEMA

  const flatListRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const scrollToIndex = (index) => {
    let nextIndex = index;
    if (index >= NEWS_MOCK.length) nextIndex = 0;
    if (index < 0) nextIndex = NEWS_MOCK.length - 1;
    flatListRef.current?.scrollToIndex({ animated: true, index: nextIndex });
    setCurrentIndex(nextIndex);
  };

  useEffect(() => {
    const timer = setInterval(() => scrollToIndex(currentIndex + 1), 5000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  return (
    <View style={styles.newsWrapper}>
      {/* COR DO TÍTULO DINÂMICA AQUI */}
      <Text style={[styles.newsMainTitle, { color: theme.text }]}>Últimas Notícias</Text>
      <View style={styles.carouselContainer}>
        <FlatList
          ref={flatListRef}
          data={NEWS_MOCK}
          keyExtractor={(item) => item.id}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={(event) => setCurrentIndex(Math.round(event.nativeEvent.contentOffset.x / width))}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.newsSlide} activeOpacity={0.9}>
              <Image source={{ uri: item.image }} style={styles.newsImageFull} />
              <View style={styles.newsOverlay}>
                <Text style={styles.newsTitleOverlay} numberOfLines={3}>{item.title}</Text>
                <View style={styles.indicatorContainer}>
                  {NEWS_MOCK.map((_, index) => <View key={index} style={[styles.indicator, currentIndex === index && styles.indicatorActive]} />)}
                </View>
              </View>
            </TouchableOpacity>
          )}
        />
        <TouchableOpacity style={[styles.arrowBtn, { left: 10 }]} onPress={() => scrollToIndex(currentIndex - 1)}>
          <Ionicons name="chevron-back" size={32} color="#FFF" />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.arrowBtn, { right: 10 }]} onPress={() => scrollToIndex(currentIndex + 1)}>
          <Ionicons name="chevron-forward" size={32} color="#FFF" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
