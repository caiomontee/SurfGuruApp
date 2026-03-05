import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { KeyboardAvoidingView, Modal, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../theme/ThemeContext'; // <-- IMPORTANDO O TEMA
import { COLORS } from '../../theme/colors';
import { styles } from './styles';

export default function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, isDark } = useTheme(); // <-- PUXANDO O TEMA

  // Cores dinâmicas para elementos específicos do chat
  const headerBg = isDark ? '#1C1C1E' : COLORS.chatBubble;
  const bubbleBg = isDark ? '#334155' : COLORS.chatBubble;
  const disabledBtnBg = isDark ? theme.border : COLORS.border;
  const disabledBtnText = isDark ? theme.textLight : COLORS.card;

  return (
    <>
      <TouchableOpacity style={[styles.fab, { backgroundColor: bubbleBg }]} onPress={() => setIsOpen(true)} activeOpacity={0.8}>
        <Ionicons name="chatbubble-ellipses" size={28} color="#FFF" />
      </TouchableOpacity>

      <Modal visible={isOpen} animationType="slide" presentationStyle="pageSheet">
        <KeyboardAvoidingView style={[styles.modalContainer, { backgroundColor: theme.background }]} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>

          <View style={[styles.header, { backgroundColor: headerBg }]}>
            <TouchableOpacity onPress={() => setIsOpen(false)}>
              <Ionicons name="close" size={28} color="#FFF" />
            </TouchableOpacity>
            <View style={styles.headerTextContainer}>
              <Text style={[styles.headerTitle, { color: '#FFF' }]}>Por favor, digite sua mensagem!</Text>
              <Text style={[styles.headerSubtitle, { color: '#E2E8F0' }]}>Há operadores online!</Text>
            </View>
          </View>

          <ScrollView style={[styles.chatBody, { backgroundColor: theme.background }]}>
            <View style={[styles.messageBubble, { backgroundColor: bubbleBg }]}>
              <Text style={[styles.messageText, { color: '#FFF' }]}>Exemplo de conversa</Text>
            </View>

            <Text style={[styles.systemText, { color: theme.textLight }]}>Por favor, apresente-se no chat</Text>

            <View style={[styles.formCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
              <TextInput style={[styles.input, { borderBottomColor: theme.border, color: theme.text }]} placeholder="Nome" value="Seu Nome" placeholderTextColor={theme.textLight} />
              <TextInput style={[styles.input, { borderBottomColor: theme.border, color: theme.text }]} placeholder="Seu email*" value="Seu email" placeholderTextColor={theme.textLight} />
              <TouchableOpacity style={[styles.sendButton, { backgroundColor: disabledBtnBg }]} disabled>
                <Text style={[styles.sendButtonText, { color: disabledBtnText }]}>Obrigado! 🎉</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>

          <View style={[styles.footer, { backgroundColor: theme.card, borderTopColor: theme.border }]}>
            <TextInput style={[styles.footerInput, { backgroundColor: theme.background, color: theme.text }]} placeholder="Digite aqui" placeholderTextColor={theme.textLight} />
            <Ionicons name="send" size={24} color={theme.textLight} />
          </View>

        </KeyboardAvoidingView>
      </Modal>
    </>
  );
}
