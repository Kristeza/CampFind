import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ItemRow from '../../components/ItemRow';
import { C } from '../../constants/theme';
import { useApp } from '../../context/AppContext';

const CATS = [
  { id: 'all', label: 'All Categories' },
  { id: 'Electronics', label: 'Electronics' },
  { id: 'Student ID / Cards', label: 'IDs & Wallets' },
  { id: 'Keys', label: 'Keys' },
  { id: 'Accessories', label: 'Accessories' },
  { id: 'Clothing', label: 'Clothing' },
];

export default function BrowseScreen() {
  const router = useRouter();
  const { items } = useApp();
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<'all' | 'lost' | 'found'>('all');
  const [cat, setCat] = useState('all');

  const filtered = items.filter((i) => {
    if (status === 'lost' && i.status !== 'lost') return false;
    if (status === 'found' && i.status !== 'found') return false;
    if (cat !== 'all' && i.category !== cat) return false;
    const q = query.trim().toLowerCase();
    if (q) {
      return (
        i.title.toLowerCase().includes(q) ||
        i.location.toLowerCase().includes(q) ||
        i.description.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const lostCount = items.filter((i) => i.status === 'lost').length;
  const foundCount = items.filter((i) => i.status === 'found').length;

  const openReport = (mode: 'lost' | 'found') =>
    router.push({ pathname: '/(tabs)/report', params: { mode } });

  const segs: { id: 'all' | 'lost' | 'found'; label: string; color: string }[] = [
    { id: 'all', label: `All Items (${items.length})`, color: C.text },
    { id: 'lost', label: `🚨 Lost (${lostCount})`, color: C.tertiary },
    { id: 'found', label: `✨ Found (${foundCount})`, color: C.primary },
  ];

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={s.scroll}
        stickyHeaderIndices={[0]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Sticky header */}
        <View style={s.sticky}>
          <View style={s.search}>
            <Ionicons name="search" size={16} color={C.outline} />
            <TextInput
              style={s.searchInput}
              value={query}
              onChangeText={setQuery}
              placeholder="Search items, locations, serials..."
              placeholderTextColor={C.outline}
            />
            {query ? (
              <TouchableOpacity onPress={() => setQuery('')}>
                <Ionicons name="close" size={16} color={C.outline} />
              </TouchableOpacity>
            ) : null}
          </View>

          <View style={s.segment}>
            {segs.map((g) => (
              <TouchableOpacity key={g.id} style={[s.segBtn, status === g.id && s.segOn]} onPress={() => setStatus(g.id)}>
                <Text style={[s.segText, status === g.id && { color: g.color }]} numberOfLines={1}>{g.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
            {CATS.map((c) => (
              <TouchableOpacity key={c.id} style={[s.chip, cat === c.id && s.chipOn]} onPress={() => setCat(c.id)}>
                <Text style={[s.chipText, cat === c.id && { color: '#fff' }]}>{c.label}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Banner */}
        <View style={s.banner}>
          <View style={s.bannerIcon}>
            <Ionicons name="sparkles" size={16} color={C.primaryFixed} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={s.bannerTitle}>92% Recovery Rate on Official Desks</Text>
            <Text style={s.bannerSub} numberOfLines={1}>Items handed to verified staff average under 3 hours to reunite.</Text>
          </View>
          <Text style={s.live}>● Live Feed</Text>
        </View>

        {/* List */}
        <View style={{ gap: 12 }}>
          {filtered.map((item) => (
            <ItemRow key={item.id} item={item} onPress={() => router.push(`/item/${item.id}`)} />
          ))}

          {filtered.length === 0 && (
            <View style={s.emptyCard}>
              <Ionicons name="search" size={40} color={C.outline} style={{ opacity: 0.5 }} />
              <Text style={s.emptyTitle}>No listings matched your search</Text>
              <Text style={s.emptySub}>Try adjusting your filters or post a lost item report to notify campus security.</Text>
              <TouchableOpacity style={s.emptyBtn} onPress={() => openReport('lost')}>
                <Text style={s.emptyBtnText}>Post Lost Item Report</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Assist card */}
        <View style={s.assist}>
          <Text style={s.assistTitle}>Can't spot your belonging yet?</Text>
          <Text style={s.assistSub}>Create a Lost Item alert. CampFind's AI cross-matches newly logged desk items every 15 minutes.</Text>
          <TouchableOpacity style={s.assistBtn} onPress={() => openReport('lost')}>
            <Text style={s.assistBtnText}>Create Lost Item Alert 🚨</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.surface },
  scroll: { paddingHorizontal: 16, paddingBottom: 40, gap: 14, maxWidth: 600, width: '100%', alignSelf: 'center' },
  sticky: { backgroundColor: C.surface, paddingTop: 8, paddingBottom: 6, gap: 10 },
  search: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#fff', borderRadius: 28, paddingHorizontal: 16, height: 48, borderWidth: StyleSheet.hairlineWidth, borderColor: C.highest },
  searchInput: { flex: 1, fontSize: 14, color: C.text, height: '100%' },
  segment: { flexDirection: 'row', backgroundColor: C.container, padding: 4, borderRadius: 28 },
  segBtn: { flex: 1, paddingVertical: 8, borderRadius: 24, alignItems: 'center' },
  segOn: { backgroundColor: '#fff' },
  segText: { fontSize: 11, fontWeight: '700', color: C.textVariant },
  chip: { backgroundColor: '#fff', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, borderWidth: StyleSheet.hairlineWidth, borderColor: C.highest },
  chipOn: { backgroundColor: C.primary, borderColor: C.primary },
  chipText: { fontSize: 12, fontWeight: '600', color: C.textVariant },
  banner: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: C.high, borderRadius: 18, padding: 12, borderWidth: StyleSheet.hairlineWidth, borderColor: C.highest },
  bannerIcon: { width: 32, height: 32, borderRadius: 16, backgroundColor: C.primary, alignItems: 'center', justifyContent: 'center' },
  bannerTitle: { fontSize: 12, fontWeight: '700', color: C.text },
  bannerSub: { fontSize: 11, color: C.textVariant },
  live: { fontSize: 10, fontWeight: '700', color: C.primary },
  emptyCard: { alignItems: 'center', backgroundColor: '#fff', borderRadius: 24, padding: 24, gap: 6, borderWidth: StyleSheet.hairlineWidth, borderColor: C.highest },
  emptyTitle: { fontSize: 15, fontWeight: '700', color: C.text },
  emptySub: { fontSize: 12, color: C.textVariant, textAlign: 'center' },
  emptyBtn: { marginTop: 10, backgroundColor: C.primary, paddingHorizontal: 18, paddingVertical: 10, borderRadius: 22 },
  emptyBtnText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  assist: { backgroundColor: C.container, borderRadius: 22, padding: 16, alignItems: 'center', gap: 6 },
  assistTitle: { fontSize: 14, fontWeight: '700', color: C.text },
  assistSub: { fontSize: 12, color: C.textVariant, textAlign: 'center' },
  assistBtn: { marginTop: 6, backgroundColor: C.tertiary, paddingHorizontal: 18, paddingVertical: 10, borderRadius: 22 },
  assistBtnText: { color: '#fff', fontSize: 12, fontWeight: '700' },
});