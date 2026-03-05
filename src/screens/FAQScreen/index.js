import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import CustomHeader from '../../components/CustomHeader';
import { FAQ_DATA } from '../../data/faqData';
import { useTheme } from '../../theme/ThemeContext';

export default function FAQScreen({ navigation }) {
  const { theme, isDark } = useTheme();
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
      <CustomHeader
        onOpenMenu={() => navigation.openDrawer()}
        navigation={navigation}
        showBack={true}
      />

      <ScrollView contentContainerStyle={styles.container}>
        <Text style={[styles.title, { color: theme.text }]}>FAQ - Perguntas Frequentes</Text>
        <Text style={[styles.intro, { color: theme.textLight }]}>
          Aloha! Aqui no Surfguru previsão é coisa séria. Se tiver dúvidas, fale com a gente em aloha@surfguru.com.br
        </Text>

        {FAQ_DATA.map((section) => (
          <View key={section.category} style={styles.section}>
            <Text style={[styles.categoryTitle, { color: isDark ? '#4A8BB2' : '#103054' }]}>
              {section.category}
            </Text>

            {section.questions.map((q) => (
              <View key={q.id} style={[styles.faqItem, { borderBottomColor: theme.border }]}>
                <TouchableOpacity
                  style={styles.questionButton}
                  onPress={() => toggleExpand(q.id)}
                >
                  <Text style={[styles.questionText, { color: theme.text }]}>{q.title}</Text>
                  <Ionicons
                    name={expandedId === q.id ? "chevron-up" : "chevron-down"}
                    size={20}
                    color={theme.textLight}
                  />
                </TouchableOpacity>

                {expandedId === q.id && (
                  <View style={styles.answerContainer}>
                    <Text style={[styles.answerText, { color: theme.textLight }]}>{q.content}</Text>
                  </View>
                )}
              </View>
            ))}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  intro: { fontSize: 14, marginBottom: 25, lineHeight: 20 },
  section: { marginBottom: 30 },
  categoryTitle: { fontSize: 18, fontWeight: '800', marginBottom: 15, letterSpacing: 1 },
  faqItem: { borderBottomWidth: 1, paddingVertical: 15 },
  questionButton: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  questionText: { fontSize: 16, fontWeight: '600', flex: 1, paddingRight: 10 },
  answerContainer: { marginTop: 10, paddingBottom: 5 },
  answerText: { fontSize: 15, lineHeight: 22 }
});
