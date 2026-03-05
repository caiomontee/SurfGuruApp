import { Dimensions, StyleSheet } from 'react-native';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  newsWrapper: { marginTop: 10 },
  // color removido daqui para vir dinamicamente do index.js
  newsMainTitle: { fontSize: 20, fontWeight: 'bold', marginLeft: 15, marginBottom: 15 },
  carouselContainer: { position: 'relative', width: width },
  newsSlide: { width: width },
  newsImageFull: { width: width, height: 450 },
  newsOverlay: { position: 'absolute', bottom: 0, width: '100%', backgroundColor: 'rgba(0,0,0,0.5)', padding: 20, paddingBottom: 30, alignItems: 'center' },
  newsTitleOverlay: { color: '#FFF', fontSize: 18, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  arrowBtn: { position: 'absolute', top: '40%', backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: 25, width: 50, height: 50, justifyContent: 'center', alignItems: 'center' },
  indicatorContainer: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
  indicator: { width: 35, height: 3, backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: 2 },
  indicatorActive: { backgroundColor: '#FFF' }
});
