import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { C } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import { ASSETS, CAMPUS_DESKS } from '../../data/mockData';
import { CampusItem, ItemCategory } from '../../types';

const CATEGORIES: ItemCategory[] = [
  'Student ID / Cards', 'Electronics', 'Keys', 'Clothing', 'Accessories', 'Books & Notes', 'Other',
];

const PRESET = {
  found: { title: 'Leather Bi-fold Wallet with California Driver License', category: 'Student ID / Cards' as ItemCategory, image: ASSETS.walletId, spot: 'Chemistry Lab 102 under bench row 4' },
  lost: { title: 'Matte Black Apple MacBook Pro 14"', category: 'Electronics' as ItemCategory, image: ASSETS.macbook, spot: 'Main Library 2nd Floor Study Cubicle' },
};

export default function ReportScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ mode?: string }>();
  const { setItems, showToast, selectedZone } = useApp();

  const [type, setType] = useState<'found' | 'lost'>('found');
  const [custody, setCustody] = useState<'desk' | 'finder'>('desk');
  const [deskId, setDeskId] = useState(CAMPUS_DESKS[0].id);
  const [title, setTitle] = useState(PRESET.found.title);
  const [category, setCategory] = useState<ItemCategory>(PRESET.found.category);
  const [image, setImage] = useState(PRESET.found.image);
  const [spot, setSpot] = useState(PRESET.found.spot);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [time, setTime] = useState('14:30');
  const [question, setQuestion] = useState('What specific charm or sticker is on the inside pocket?');
  const [submitting, setSubmitting] = useState(false);

  const applyMode = (m: 'found' | 'lost') => {
    setType(m);
    setTitle(PRESET[m].title);
    setCategory(PRESET[m].category);
    setImage(PRESET[m].image);
    setSpot(PRESET[m].spot);
  };

  useEffect(() => {
    if (params.mode === 'lost' || params.mode === 'found') applyMode(params.mode);
  }, [params.mode]);

  const submit = () => {
    if (!title.trim() || !spot.trim()) {
      showToast('Please fill out the title and location.');
      return;
    }
    setSubmitting(true);
    showToast('Logging item to Central Campus Lost & Found Registry...');
    setTimeout(() => {
      const desk = CAMPUS_DESKS.find((d) => d.id === deskId);
      const newItem: CampusItem = {
        id: `item-${Date.now()}`,
        code: `CF-${Math.floor(10000 + Math.random() * 90000)}`,
        title,
        category,
        status: type,
        description: 'Logged by student Good Samaritan. Verified under safe custody.',
        location: spot,
        zone: selectedZone,
        timeAgo: 'Just now',
        dateFound: 'Today',
        timeFound: time,
        imageUrl: image,
        custodyType: custody,
        custodyHolder: custody === 'desk' ? desk?.name || 'Student Union Desk' : 'Alex Morgan (Finder, Safekeeping)',
        deskName: custody === 'desk' ? desk?.name : undefined,
        verificationQuestion: question,
        verifiedBadge: custody === 'desk' ? 'Safe at Student Desk' : undefined,
      };
      setItems((prev) => [newItem, ...prev]);
      setSubmitting(false);
      router.replace('/(tabs)/browse');
      showToast(
        type === 'found'
          ? '🌟 Found item successfully published! Thank you Good Samaritan!'
          : '🚨 Lost item alert broadcasted across 12 campus desks!'
      );
    }, 900);
  };

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <ScrollView contentContainerStyle={s.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        {/* Type switch */}
        <View style={s.segment}>
          <TouchableOpacity style={[s.segBtn, type === 'found' && { backgroundColor: C.primary }]} onPress={() => applyMode('found')}>
            <Text style={[s.segText, type === 'found' && { color: '#fff' }]}>✨ I Found an Item</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[s.segBtn, type === 'lost' && { backgroundColor: C.tertiary }]} onPress={() => applyMode('lost')}>
            <Text style={[s.segText, type === 'lost' && { color: '#fff' }]}>🚨 I Lost an Item</Text>
          </TouchableOpacity>
        </View>

        {/* Hub header */}
        <View style={s.hub}>
          <View style={s.hubIcon}>
            <Ionicons name="sparkles" size={20} color={C.primaryFixed} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={s.hubTitle}>{type === 'found' ? 'Good Samaritan Hub' : 'Campus Loss Broadcast'}</Text>
            <Text style={s.hubSub}>
              {type === 'found'
                ? 'Avg. return time across North Campus is under 3 hours.'
                : 'Broadcasting to 12 campus circulation and security desks.'}
            </Text>
          </View>
        </View>

        {/* Custody */}
        {type === 'found' && (
          <View style={s.card}>
            <Text style={s.label}>Current Custody Status</Text>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <TouchableOpacity style={[s.custody, custody === 'desk' && s.custodyOn]} onPress={() => setCustody('desk')}>
                <View style={s.custodyTop}>
                  <Ionicons name="business" size={16} color={custody === 'desk' ? C.primary : C.outline} />
                  {custody === 'desk' && <Text style={s.rec}>Recommended</Text>}
                </View>
                <Text style={s.custodyTitle}>Official Campus Desk</Text>
                <Text style={s.custodySub}>Highest trust & verified intake</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[s.custody, custody === 'finder' && s.custodyOn]} onPress={() => setCustody('finder')}>
                <View style={s.custodyTop}>
                  <Ionicons name="person" size={16} color={custody === 'finder' ? C.primary : C.outline} />
                </View>
                <Text style={s.custodyTitle}>Holding it with me</Text>
                <Text style={s.custodySub}>Safekeeping in dorm/bag</Text>
              </TouchableOpacity>
            </View>

            {custody === 'desk' && (
              <View style={{ gap: 6, marginTop: 4 }}>
                <Text style={s.smallLabel}>Select Official Campus Desk that Received Item:</Text>
                {CAMPUS_DESKS.map((d) => (
                  <TouchableOpacity key={d.id} style={[s.deskOpt, deskId === d.id && s.deskOptOn]} onPress={() => setDeskId(d.id)}>
                    <View style={{ flex: 1 }}>
                      <Text style={[s.deskOptName, deskId === d.id && { color: '#fff' }]}>{d.name}</Text>
                      <Text style={[s.deskOptHours, deskId === d.id && { color: 'rgba(255,255,255,0.8)' }]}>{d.hours}</Text>
                    </View>
                    {deskId === d.id && <Ionicons name="checkmark" size={16} color={C.primaryFixed} />}
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        )}

        {/* Title */}
        <View style={s.card}>
          <Text style={s.label}>{type === 'found' ? 'Found Item Title' : 'Lost Item Title'}</Text>
          <TextInput
            style={s.input}
            value={title}
            onChangeText={setTitle}
            placeholder="e.g. Hydro Flask, Apple Watch, Sony Headphones..."
            placeholderTextColor={C.outline}
          />
        </View>

        {/* Category */}
        <View style={s.card}>
          <Text style={s.label}>Category</Text>
          <View style={s.chips}>
            {CATEGORIES.map((c) => (
              <TouchableOpacity key={c} style={[s.chip, category === c && s.chipOn]} onPress={() => setCategory(c)}>
                <Text style={[s.chipText, category === c && { color: '#fff' }]}>{c}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Photo */}
        <View style={s.card}>
          <View style={s.rowBetween}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Ionicons name="camera" size={16} color={C.primary} />
              <Text style={s.label}>Photo Verification</Text>
            </View>
            <View style={s.aiPill}>
              <Ionicons name="sparkles" size={12} color={C.primary} />
              <Text style={s.aiPillText}>AI Redaction Active</Text>
            </View>
          </View>
          <View style={s.photo}>
            <Image source={{ uri: image }} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
            <View style={s.tags}>
              <View style={s.tag}>
                <Ionicons name="eye-off" size={12} color={C.primaryFixed} />
                <Text style={s.tagText}>1 Sensitive Field Blurred</Text>
              </View>
              {category === 'Student ID / Cards' && (
                <View style={s.tag}>
                  <Text style={[s.tagText, { color: C.primaryFixed }]}>Student ID # Obscured</Text>
                </View>
              )}
            </View>
            <View style={s.photoBtns}>
              <TouchableOpacity
                style={s.retake}
                onPress={() => showToast('Photo uploaded! CampFind AI scanned and redacted sensitive identity fields.')}
              >
                <Ionicons name="camera" size={14} color={C.primary} />
                <Text style={s.retakeText}>Retake</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={s.upload}
                onPress={() => showToast('Photo uploaded! CampFind AI scanned and redacted sensitive identity fields.')}
              >
                <Ionicons name="cloud-upload" size={14} color="#fff" />
                <Text style={s.uploadText}>Upload</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Spot */}
        <View style={s.card}>
          <Text style={s.label}>Exact Campus Spot {type === 'found' ? 'Found' : 'Lost'}</Text>
          <View style={s.inputIcon}>
            <Ionicons name="location" size={16} color={C.primary} />
            <TextInput
              style={s.inputInner}
              value={spot}
              onChangeText={setSpot}
              placeholder="e.g. Chemistry Lab 102 under bench row 4"
              placeholderTextColor={C.outline}
            />
          </View>
        </View>

        {/* Date / time */}
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <View style={[s.card, { flex: 1 }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Ionicons name="calendar" size={14} color={C.primary} />
              <Text style={s.smallLabel}>Date</Text>
            </View>
            <TextInput style={s.input} value={date} onChangeText={setDate} placeholder="YYYY-MM-DD" placeholderTextColor={C.outline} />
          </View>
          <View style={[s.card, { flex: 1 }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Ionicons name="time" size={14} color={C.primary} />
              <Text style={s.smallLabel}>Estimated Time</Text>
            </View>
            <TextInput style={s.input} value={time} onChangeText={setTime} placeholder="HH:MM" placeholderTextColor={C.outline} />
          </View>
        </View>

        {/* Anti theft */}
        <View style={[s.card, { backgroundColor: C.low }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Ionicons name="help-circle" size={16} color={C.secondary} />
            <Text style={[s.label, { flex: 1 }]}>Anti-Theft Secret Verification Question for Claimants</Text>
          </View>
          <Text style={s.hint}>
            Only the real owner will know the answer. The student claiming must answer this question before pickup details or custody release is approved.
          </Text>
          <TextInput
            style={[s.input, { backgroundColor: '#fff' }]}
            value={question}
            onChangeText={setQuestion}
            placeholder="e.g. What specific charm or sticker is on the inside pocket?"
            placeholderTextColor={C.outline}
          />
        </View>

        {/* Submit */}
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <TouchableOpacity style={s.cancel} onPress={() => router.replace('/(tabs)/home')}>
            <Text style={s.cancelText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[s.submit, submitting && { opacity: 0.7 }]} onPress={submit} disabled={submitting}>
            <Text style={s.submitText} numberOfLines={1}>
              {submitting ? 'Broadcasting to Desks...' : type === 'found' ? 'Post Found Item to Campus Board' : 'Publish Lost Item Alert'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.surface },
  scroll: { padding: 16, paddingBottom: 40, gap: 14, maxWidth: 600, width: '100%', alignSelf: 'center' },
  segment: { flexDirection: 'row', backgroundColor: C.container, padding: 4, borderRadius: 28 },
  segBtn: { flex: 1, paddingVertical: 10, borderRadius: 24, alignItems: 'center' },
  segText: { fontSize: 12, fontWeight: '700', color: C.textVariant },
  hub: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: C.primary, borderRadius: 22, padding: 16 },
  hubIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  hubTitle: { color: '#fff', fontSize: 15, fontWeight: '700' },
  hubSub: { color: 'rgba(255,255,255,0.85)', fontSize: 12, marginTop: 2 },
  card: { backgroundColor: '#fff', borderRadius: 22, padding: 14, gap: 8, borderWidth: StyleSheet.hairlineWidth, borderColor: C.highest },
  label: { fontSize: 12, fontWeight: '700', color: C.text },
  smallLabel: { fontSize: 11, fontWeight: '700', color: C.textVariant },
  hint: { fontSize: 11, color: C.textVariant, lineHeight: 15 },
  input: { backgroundColor: C.low, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 10, fontSize: 14, color: C.text, borderWidth: StyleSheet.hairlineWidth, borderColor: C.highest },
  inputIcon: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: C.low, borderRadius: 14, paddingHorizontal: 12, borderWidth: StyleSheet.hairlineWidth, borderColor: C.highest },
  inputInner: { flex: 1, paddingVertical: 10, fontSize: 14, color: C.text },
  custody: { flex: 1, padding: 12, borderRadius: 16, borderWidth: 1, borderColor: C.highest, backgroundColor: '#fff', gap: 4 },
  custodyOn: { borderColor: C.primary, backgroundColor: '#f2fdf7' },
  custodyTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  rec: { fontSize: 9, fontWeight: '700', color: '#fff', backgroundColor: C.primary, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 8, overflow: 'hidden' },
  custodyTitle: { fontSize: 12, fontWeight: '700', color: C.text },
  custodySub: { fontSize: 10, color: C.textVariant },
  deskOpt: { flexDirection: 'row', alignItems: 'center', padding: 11, borderRadius: 14, backgroundColor: C.low, borderWidth: StyleSheet.hairlineWidth, borderColor: C.highest },
  deskOptOn: { backgroundColor: C.primary, borderColor: C.primary },
  deskOptName: { fontSize: 12, fontWeight: '700', color: C.text },
  deskOptHours: { fontSize: 10, color: C.textVariant, marginTop: 1 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { backgroundColor: C.low, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 999 },
  chipOn: { backgroundColor: C.primary },
  chipText: { fontSize: 12, fontWeight: '600', color: C.textVariant },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  aiPill: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: 'rgba(133,248,196,0.5)', paddingHorizontal: 9, paddingVertical: 3, borderRadius: 12 },
  aiPillText: { fontSize: 10, fontWeight: '700', color: '#002114' },
  photo: { height: 190, borderRadius: 18, overflow: 'hidden', backgroundColor: C.container, borderWidth: 1, borderColor: C.highest },
  tags: { position: 'absolute', top: 8, left: 8, gap: 6 },
  tag: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: 'rgba(0,0,0,0.75)', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6, alignSelf: 'flex-start' },
  tagText: { color: '#fff', fontSize: 10 },
  photoBtns: { position: 'absolute', bottom: 8, right: 8, flexDirection: 'row', gap: 8 },
  retake: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: 'rgba(255,255,255,0.92)', paddingHorizontal: 12, paddingVertical: 7, borderRadius: 16 },
  retakeText: { fontSize: 12, fontWeight: '700', color: C.text },
  upload: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: 'rgba(0,0,0,0.7)', paddingHorizontal: 12, paddingVertical: 7, borderRadius: 16 },
  uploadText: { fontSize: 12, fontWeight: '700', color: '#fff' },
  cancel: { flex: 1, backgroundColor: C.container, borderRadius: 26, paddingVertical: 14, alignItems: 'center' },
  cancelText: { fontSize: 12, fontWeight: '700', color: C.text },
  submit: { flex: 2, backgroundColor: C.primary, borderRadius: 26, paddingVertical: 14, alignItems: 'center', paddingHorizontal: 8 },
  submitText: { fontSize: 12, fontWeight: '700', color: '#fff' },
});