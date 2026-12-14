import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, ScrollView, Share, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ChatMessageModal from '../../components/modals/ChatMessageModal';
import PickupQrModal from '../../components/modals/PickupQrModal';
import { C } from '../../constants/theme';
import { useApp } from '../../context/AppContext';

export default function ItemDetails() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { items, showToast } = useApp();
  const item = items.find((i) => i.id === id);

  const [photo, setPhoto] = useState(0);
  const [answer, setAnswer] = useState('');
  const [qrOpen, setQrOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  if (!item) {
    return (
      <SafeAreaView style={[s.safe, { alignItems: 'center', justifyContent: 'center' }]}>
        <Text style={{ color: C.text, fontWeight: '700' }}>Item not found</Text>
        <TouchableOpacity style={[s.back, { marginTop: 12 }]} onPress={() => router.back()}>
          <Text style={s.backText}>Back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const gallery = item.galleryImages && item.galleryImages.length > 0 ? item.galleryImages : [item.imageUrl];

  const share = () => Share.share({ message: `CampFind: ${item.title} (${item.code}) — ${item.location}` });

  const claim = () => {
    if (item.verificationQuestion && !answer.trim()) {
      showToast('Please provide your answer to the anti-theft verification question.');
      return;
    }
    setQrOpen(true);
    showToast('Pickup voucher generated with single-use QR code!');
  };

  return (
    <SafeAreaView style={s.safe}>
      <ScrollView contentContainerStyle={s.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        {/* Top bar */}
        <View style={s.topBar}>
          <TouchableOpacity style={s.back} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={16} color={C.text} />
            <Text style={s.backText}>Back</Text>
          </TouchableOpacity>
          <Text style={s.code}>{item.code} • {item.timeAgo}</Text>
          <View style={{ flexDirection: 'row', gap: 6 }}>
            <TouchableOpacity style={s.round} onPress={share}>
              <Ionicons name="share-social" size={14} color={C.textVariant} />
            </TouchableOpacity>
            <TouchableOpacity style={s.round} onPress={() => showToast('Listing flagged for campus safety review.')}>
              <Ionicons name="flag" size={14} color={C.outline} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Match banner */}
        {item.matchScore && item.matchScore > 90 ? (
          <View style={s.match}>
            <View style={s.matchIcon}>
              <Ionicons name="sparkles" size={16} color="#002114" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.matchTitle}>{item.matchScore}% High Probability Match!</Text>
              <Text style={s.matchSub}>Matches your lost report filed in North Campus earlier today.</Text>
            </View>
            <View style={s.matchPill}>
              <Text style={s.matchPillText}>VERIFIED</Text>
            </View>
          </View>
        ) : null}

        {/* Gallery */}
        <View style={s.hero}>
          <Image source={{ uri: gallery[photo] }} style={s.heroImg} resizeMode="cover" />
          <View style={s.heroBadge}>
            <Ionicons name="shield-checkmark" size={14} color={C.primaryFixed} />
            <Text style={s.heroBadgeText}>{item.verifiedBadge || 'Safe at Student Desk'}</Text>
          </View>
          <View style={s.counter}>
            <Text style={s.counterText}>{photo + 1} of {gallery.length}</Text>
          </View>
        </View>

        {gallery.length > 1 && (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
            {gallery.map((uri, i) => (
              <TouchableOpacity key={i} onPress={() => setPhoto(i)} style={[s.thumb, photo === i && s.thumbOn]}>
                <Image source={{ uri }} style={{ width: '100%', height: '100%', opacity: photo === i ? 1 : 0.7 }} />
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        {/* Title card */}
        <View style={s.card}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
            <Text style={s.title}>{item.title}</Text>
            <View style={[s.status, { backgroundColor: item.status === 'lost' ? C.tertiary : C.primary }]}>
              <Text style={s.statusText}>{item.status.toUpperCase()}</Text>
            </View>
          </View>
          <Text style={s.desc}>{item.description}</Text>
          <View style={s.tags}>
            <View style={[s.tag, { backgroundColor: C.container }]}>
              <Text style={[s.tagText, { color: C.secondary }]}>{item.category}</Text>
            </View>
            {item.reward ? (
              <View style={[s.tag, { backgroundColor: C.tertiaryFixed }]}>
                <Text style={[s.tagText, { color: C.tertiary, fontWeight: '700' }]}>{item.reward}</Text>
              </View>
            ) : null}
            {item.batteryState ? (
              <View style={[s.tag, { backgroundColor: 'rgba(133,248,196,0.4)' }]}>
                <Ionicons name="battery-charging" size={14} color={C.primary} />
                <Text style={[s.tagText, { color: '#002114' }]}>{item.batteryState}</Text>
              </View>
            ) : null}
            {item.storageLock ? (
              <View style={[s.tag, { backgroundColor: C.low }]}>
                <Ionicons name="pricetag" size={12} color={C.secondary} />
                <Text style={[s.tagText, { color: C.textVariant }]}>{item.storageLock}</Text>
              </View>
            ) : null}
          </View>
        </View>

        {/* Custody trail */}
        <View style={s.card}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Ionicons name="business" size={16} color={C.primary} />
              <Text style={s.cardTitle}>Custody & Location Trail</Text>
            </View>
          </View>
          <Text style={s.verifiedText}>✓ Chain of Custody Verified</Text>

          <View style={s.trail}>
            <View style={s.step}>
              <View style={[s.stepDot, { backgroundColor: C.primaryFixed, borderColor: C.primary }]} />
              <Text style={s.stepLabel}>DISCOVERED AT</Text>
              <Text style={s.stepValue}>{item.location}</Text>
            </View>
            <View style={s.step}>
              <View style={[s.stepDot, { backgroundColor: C.secondaryFixed, borderColor: C.secondary }]} />
              <Text style={s.stepLabel}>RECEIVED BY</Text>
              <Text style={s.stepValue}>{item.custodyHolder}</Text>
            </View>
            <View style={s.step}>
              <View style={[s.stepDot, { backgroundColor: C.primary, borderColor: '#fff' }]} />
              <Text style={[s.stepLabel, { color: C.primary }]}>CURRENT LOCATION (PICKUP POINT)</Text>
              <Text style={[s.stepValue, { fontWeight: '700' }]}>{item.deskName || item.location}</Text>
            </View>
          </View>
        </View>

        {/* Marks */}
        {item.distinguishingMarks ? (
          <View style={[s.card, { backgroundColor: C.low }]}>
            <Text style={s.cardTitle}>Special Distinguishing Marks (Staff Intake Notes)</Text>
            <Text style={s.desc}>{item.distinguishingMarks}</Text>
          </View>
        ) : null}

        {/* Verification */}
        {item.verificationQuestion ? (
          <View style={s.card}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Ionicons name="help-circle" size={16} color={C.tertiary} />
              <Text style={s.cardTitle}>Anti-Theft Verification Prompt</Text>
            </View>
            <Text style={s.question}>"{item.verificationQuestion}"</Text>
            <TextInput
              style={s.input}
              value={answer}
              onChangeText={setAnswer}
              placeholder="Type your verification answer here..."
              placeholderTextColor={C.outline}
            />
          </View>
        ) : null}

        {/* Actions */}
        <View style={{ gap: 10 }}>
          <TouchableOpacity style={s.primary} onPress={claim}>
            <Ionicons name="qr-code" size={16} color="#fff" />
            <Text style={s.primaryText}>I Think This Is Mine / Claim Item</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.secondary} onPress={() => setChatOpen(true)}>
            <Ionicons name="chatbubble" size={16} color={C.secondary} />
            <Text style={s.secondaryText}>Message Desk Coordinator</Text>
          </TouchableOpacity>
        </View>

        <Text style={s.honor}>
          Protected by University Student Honor Code & Campus Safety Policy. False claims result in student conduct referral.
        </Text>
      </ScrollView>

      <PickupQrModal isOpen={qrOpen} onClose={() => setQrOpen(false)} item={item} />
      <ChatMessageModal isOpen={chatOpen} onClose={() => setChatOpen(false)} item={item} />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.surface },
  scroll: { padding: 16, paddingBottom: 40, gap: 14, maxWidth: 600, width: '100%', alignSelf: 'center' },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  back: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: C.container, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 16 },
  backText: { fontSize: 12, fontWeight: '700', color: C.text },
  code: { fontSize: 11, color: C.outline },
  round: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#fff', borderWidth: StyleSheet.hairlineWidth, borderColor: C.highest, alignItems: 'center', justifyContent: 'center' },
  match: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: C.primary, borderRadius: 18, padding: 14 },
  matchIcon: { width: 32, height: 32, borderRadius: 16, backgroundColor: C.primaryFixed, alignItems: 'center', justifyContent: 'center' },
  matchTitle: { color: '#fff', fontSize: 12, fontWeight: '700' },
  matchSub: { color: 'rgba(255,255,255,0.8)', fontSize: 11, marginTop: 2 },
  matchPill: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 9, paddingVertical: 4, borderRadius: 12 },
  matchPillText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  hero: { aspectRatio: 4 / 3, borderRadius: 24, overflow: 'hidden', backgroundColor: C.container, borderWidth: StyleSheet.hairlineWidth, borderColor: C.highest },
  heroImg: { width: '100%', height: '100%' },
  heroBadge: { position: 'absolute', top: 12, left: 12, flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: 'rgba(0,0,0,0.6)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16 },
  heroBadgeText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  counter: { position: 'absolute', top: 12, right: 12, backgroundColor: 'rgba(0,0,0,0.6)', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 14 },
  counterText: { color: '#fff', fontSize: 11 },
  thumb: { width: 64, height: 64, borderRadius: 14, overflow: 'hidden', borderWidth: 2, borderColor: 'transparent' },
  thumbOn: { borderColor: C.primary },
  card: { backgroundColor: '#fff', borderRadius: 22, padding: 16, gap: 8, borderWidth: StyleSheet.hairlineWidth, borderColor: C.highest },
  title: { flex: 1, fontSize: 20, fontWeight: '700', color: C.text, lineHeight: 26 },
  status: { alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 14 },
  statusText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  desc: { fontSize: 12, color: C.textVariant, lineHeight: 18 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 14 },
  tagText: { fontSize: 11, fontWeight: '600' },
  cardTitle: { fontSize: 13, fontWeight: '700', color: C.text },
  verifiedText: { fontSize: 11, fontWeight: '600', color: C.primary },
  trail: { borderLeftWidth: 2, borderLeftColor: C.highest, marginLeft: 8, paddingLeft: 18, gap: 16, marginTop: 6 },
  step: {},
  stepDot: { position: 'absolute', left: -27, top: 2, width: 16, height: 16, borderRadius: 8, borderWidth: 2 },
  stepLabel: { fontSize: 10, fontWeight: '700', color: C.outline, letterSpacing: 0.4 },
  stepValue: { fontSize: 12, fontWeight: '600', color: C.text, marginTop: 1 },
  question: { fontSize: 12, color: C.textVariant, backgroundColor: 'rgba(234,237,255,0.6)', padding: 10, borderRadius: 12 },
  input: { backgroundColor: C.low, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 10, fontSize: 13, color: C.text, borderWidth: 1, borderColor: C.highest },
  primary: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: C.primary, borderRadius: 28, paddingVertical: 15 },
  primaryText: { color: '#fff', fontSize: 14, fontWeight: '700' },
  secondary: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: C.container, borderRadius: 28, paddingVertical: 13 },
  secondaryText: { color: C.text, fontSize: 12, fontWeight: '700' },
  honor: { fontSize: 11, color: C.outline, textAlign: 'center', paddingHorizontal: 12 },
});