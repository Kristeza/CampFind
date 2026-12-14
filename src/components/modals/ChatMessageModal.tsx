import { Ionicons } from '@expo/vector-icons';
import { useRef, useState } from 'react';
import {
    Image,
    KeyboardAvoidingView,
    Modal,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { C } from '../../constants/theme';
import { ASSETS } from '../../data/mockData';
import { CampusItem } from '../../types';

type Msg = { text: string; time: string; isMe: boolean };

export default function ChatMessageModal({
  isOpen,
  onClose,
  item,
}: {
  isOpen: boolean;
  onClose: () => void;
  item?: CampusItem | null;
}) {
  const [messages, setMessages] = useState<Msg[]>([
    { text: 'Hey! I found your Chemistry lab notebook and turned the physical book into the Library Front Desk.', time: '2:15 PM', isMe: false },
    { text: 'I can also meet you outside the Science Cafe after 4 PM if you want your study flashcards right away!', time: '2:16 PM', isMe: false },
  ]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<ScrollView>(null);

  const send = () => {
    if (!input.trim()) return;
    setMessages((p) => [...p, { text: input.trim(), time: 'Just now', isMe: true }]);
    setInput('');
    setTimeout(() => {
      setMessages((p) => [
        ...p,
        { text: 'Awesome, see you at the cafe entrance! I will be wearing a green campus hoodie.', time: 'Just now', isMe: false },
      ]);
    }, 1200);
  };

  return (
    <Modal visible={isOpen} transparent animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView style={s.backdrop} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={s.sheet}>
          <View style={s.header}>
            <View style={s.headerLeft}>
              <Image source={{ uri: ASSETS.mayaAvatar }} style={s.avatar} />
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Text style={s.name}>Maya S.</Text>
                  <View style={s.verified}>
                    <Text style={s.verifiedText}>Verified Student</Text>
                  </View>
                </View>
                <Text style={s.sub} numberOfLines={1}>
                  Finder • Re: {item ? item.title : 'Chemistry Lab Notebook'}
                </Text>
              </View>
            </View>
            <TouchableOpacity style={s.close} onPress={onClose}>
              <Ionicons name="close" size={16} color={C.textVariant} />
            </TouchableOpacity>
          </View>

          <View style={s.notice}>
            <Ionicons name="shield-checkmark" size={14} color={C.primary} />
            <Text style={s.noticeText}>Always meet in public campus zones (e.g. Dining Hall, Library, Cafe).</Text>
          </View>

          <ScrollView
            ref={scrollRef}
            style={{ flex: 1 }}
            contentContainerStyle={{ gap: 12, paddingVertical: 8 }}
            onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
          >
            {messages.map((m, i) => (
              <View key={i} style={{ alignItems: m.isMe ? 'flex-end' : 'flex-start' }}>
                <View style={[s.bubble, m.isMe ? s.bubbleMe : s.bubbleThem]}>
                  <Text style={{ fontSize: 12, lineHeight: 18, color: m.isMe ? '#fff' : C.text }}>{m.text}</Text>
                </View>
                <Text style={s.time}>{m.time}</Text>
              </View>
            ))}
          </ScrollView>

          <View style={s.inputRow}>
            <TextInput
              style={s.input}
              value={input}
              onChangeText={setInput}
              placeholder="Type your message to Maya..."
              placeholderTextColor={C.outline}
              onSubmitEditing={send}
              returnKeyType="send"
            />
            <TouchableOpacity style={s.sendBtn} onPress={send}>
              <Ionicons name="send" size={16} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const s = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: '#fff', borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 18, height: '80%' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 12, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: C.highest, gap: 8 },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  avatar: { width: 40, height: 40, borderRadius: 20, borderWidth: 2, borderColor: C.primary },
  name: { fontSize: 14, fontWeight: '700', color: C.text },
  verified: { backgroundColor: 'rgba(133,248,196,0.6)', paddingHorizontal: 7, paddingVertical: 2, borderRadius: 10 },
  verifiedText: { fontSize: 10, fontWeight: '700', color: '#002114' },
  sub: { fontSize: 11, color: C.textVariant },
  close: { width: 32, height: 32, borderRadius: 16, backgroundColor: C.low, alignItems: 'center', justifyContent: 'center' },
  notice: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: C.container, padding: 10, borderRadius: 12, marginVertical: 8 },
  noticeText: { flex: 1, fontSize: 11, color: C.secondary },
  bubble: { maxWidth: '80%', padding: 12, borderRadius: 18 },
  bubbleMe: { backgroundColor: C.primary, borderBottomRightRadius: 4 },
  bubbleThem: { backgroundColor: C.low, borderBottomLeftRadius: 4, borderWidth: StyleSheet.hairlineWidth, borderColor: C.highest },
  time: { fontSize: 10, color: C.outline, marginTop: 2, paddingHorizontal: 4 },
  inputRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingTop: 10, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: C.highest },
  input: { flex: 1, backgroundColor: C.low, borderRadius: 22, paddingHorizontal: 16, paddingVertical: 10, fontSize: 13, color: C.text },
  sendBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: C.primary, alignItems: 'center', justifyContent: 'center' },
});