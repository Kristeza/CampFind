import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ItemRow from '../../components/ItemRow';
import CampusDesksModal from '../../components/modals/CampusDesksModal';
import ZoneSelectModal from '../../components/modals/ZoneSelectModal';
import { C } from '../../constants/theme';
import { useApp } from '../../context/AppContext';

type ChipId = 'all' | 'lost' | 'found' | 'electronics' | 'wallets';
const CHIPS: { id: ChipId; label: string }[] = [
  { id: 'all', label: 'All Recent' },
  { id: 'lost', label: '🚨 Lost (Urgent)' },
  { id: 'found', label: '✨ Found (Turned In)' },
  { id: 'electronics', label: '💻 Electronics' },
  { id: 'wallets', label: '🪪 Wallets / IDs' },
];

export default function HomeScreen() {
  const router = useRouter();
  const { items, user, selectedZone, setSelectedZone, showToast } = useApp();
  const [chip, setChip] = useState<ChipId>('all');
  const [query, setQuery] = useState('');
  const [showBanner, setShowBanner] = useState(true);
  const [zoneOpen, setZoneOpen] = useState(false);
  const [desksOpen, setDesksOpen] = useState(false);

  const filtered = items.filter((i) => {
    if (chip === 'lost' && i.status !== 'lost') return false;
    if (chip === 'found' && i.status !== 'found') return false;
    if (chip === 'electronics' && i.category !== 'Electronics') return false;
    if (chip === 'wallets' && i.category !== 'Student ID / Cards') return false;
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

  const openReport = (mode: 'lost' | 'found') =>
    router.push({ pathname: '/(tabs)/report', params: { mode } });

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        {/* Greeting */}
        <View style={s.greetRow}>
          <View style={{ flex: 1 }}>
            <Text style={s.greet}>Hey {user.name.split(' ')[0]}! 👋</Text>
            <TouchableOpacity style={s.zoneRow} onPress={() => setZoneOpen(true)}>
              <Ionicons name="location" size={14} color={C.primary} />
              <Text style={s.zoneText} numberOfLines={1}>{selectedZone}</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={s.filterBtn} onPress={() => setZoneOpen(true)}>
            <Ionicons name="options" size={20} color={C.secondary} />
            <View style={s.filterDot} />
          </TouchableOpacity>
        </View>

        {/* AI banner */}
        {showBanner && (
          <View style={s.banner}>
            <View style={s.bannerTop}>
              <View style={s.aiPill}>
                <View style={s.whiteDot} />
                <Text style={s.aiPillText}>AI AUTO-MATCH</Text>
              </View>
              <Text style={s.bannerTime}>15m ago</Text>
            </View>
            <Text style={s.bannerText}>
              A student found a navy lanyard matching your lost report at{' '}
              <Text style={{ textDecorationLine: 'underline' }}>Bio-Sciences Lab 2</Text>!
            </Text>
            <View style={s.bannerActions}>
              <TouchableOpacity
                style={s.reviewBtn}
                onPress={() => router.push('/item/item-sony-wh1000xm5')}
              >
                <Text style={s.reviewText}>Review Match</Text>
                <Ionicons name="arrow-forward" size={16} color={C.tertiary} />
              </TouchableOpacity>
              <TouchableOpacity style={s.dismissBtn} onPress={() => setShowBanner(false)}>
                <Ionicons name="close" size={16} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Search */}
        <View style={s.search}>
          <Ionicons name="search" size={20} color={C.primary} />
          <TextInput
            style={s.searchInput}
            value={query}
            onChangeText={setQuery}
            placeholder="Search lost keys, hydro flasks, IDs..."
            placeholderTextColor={C.outline}
          />
          <TouchableOpacity style={s.micBtn} onPress={() => showToast('Listening for campus search query...')}>
            <Ionicons name="mic" size={16} color={C.textVariant} />
          </TouchableOpacity>
          <TouchableOpacity style={s.filterSmall} onPress={() => router.push('/(tabs)/browse')}>
            <Ionicons name="filter" size={16} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Hero CTAs */}
        <View style={s.heroRow}>
          <TouchableOpacity style={[s.hero, { backgroundColor: C.tertiaryFixed }]} onPress={() => openReport('lost')} activeOpacity={0.9}>
            <View style={s.heroTop}>
              <View style={[s.heroBadge, { backgroundColor: '#fff' }]}>
                <View style={[s.dot, { backgroundColor: C.tertiary }]} />
                <Text style={[s.heroBadgeText, { color: C.tertiary }]}>Lost Item</Text>
              </View>
              <View style={[s.heroIcon, { backgroundColor: 'rgba(187,1,18,0.12)' }]}>
                <Ionicons name="radio" size={16} color={C.tertiary} />
              </View>
            </View>
            <View>
              <Text style={s.heroTitle}>I Lost Something</Text>
              <Text style={s.heroSub}>Create claim alert across 12 desks</Text>
              <Text style={[s.heroLink, { color: C.tertiary }]}>Start report →</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={[s.hero, { backgroundColor: C.primary }]} onPress={() => openReport('found')} activeOpacity={0.9}>
            <View style={s.heroTop}>
              <View style={[s.heroBadge, { backgroundColor: C.primaryContainer }]}>
                <View style={[s.dot, { backgroundColor: C.primaryFixed }]} />
                <Text style={[s.heroBadgeText, { color: '#fff' }]}>Found Item</Text>
              </View>
              <View style={[s.heroIcon, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
                <Ionicons name="hand-left" size={16} color="#fff" />
              </View>
            </View>
            <View>
              <Text style={[s.heroTitle, { color: '#fff' }]}>I Found Something</Text>
              <Text style={[s.heroSub, { color: 'rgba(255,255,255,0.85)' }]}>Help a fellow student reunite</Text>
              <Text style={[s.heroLink, { color: C.primaryFixed }]}>Log item →</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View style={s.stats}>
          <View style={s.stat}>
            <Text style={[s.statNum, { color: C.primary }]}>428</Text>
            <Text style={s.statLabel}>Reunited This Term</Text>
          </View>
          <View style={[s.stat, { backgroundColor: C.container, borderRadius: 12 }]}>
            <Text style={[s.statNum, { color: C.secondary }]}>94% ✓</Text>
            <Text style={s.statLabel}>Recovery Rate</Text>
          </View>
          <View style={s.stat}>
            <Text style={[s.statNum, { color: C.text }]}>12</Text>
            <Text style={s.statLabel}>Active Desks</Text>
          </View>
        </View>

        {/* Feed header */}
        <View style={s.feedHeader}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Text style={s.feedTitle}>Recent Lost & Found</Text>
            <View style={[s.dot, { backgroundColor: C.primary }]} />
          </View>
          <TouchableOpacity onPress={() => router.push('/(tabs)/browse')}>
            <Text style={s.viewAll}>View all →</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
          {CHIPS.map((c) => (
            <TouchableOpacity key={c.id} style={[s.chip, chip === c.id && s.chipOn]} onPress={() => setChip(c.id)}>
              <Text style={[s.chipText, chip === c.id && { color: '#fff' }]}>{c.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={{ gap: 12 }}>
          {filtered.slice(0, 4).map((item) => (
            <ItemRow key={item.id} item={item} onPress={() => router.push(`/item/${item.id}`)} />
          ))}
          {filtered.length === 0 && <Text style={s.empty}>No items match your search.</Text>}
        </View>

        {/* Desks */}
        <View style={s.desks}>
          <View style={s.desksHeader}>
            <View style={s.desksIcon}>
              <Ionicons name="shield-checkmark" size={20} color="#fff" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.desksTitle}>Campus Safety Drop-Offs</Text>
              <Text style={s.desksSub}>Official verified intake stations</Text>
            </View>
            <View style={s.openPill}>
              <Text style={s.openPillText}>● Open Now</Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <View style={s.deskBox}>
              <Text style={s.deskName}>Student Union Desk</Text>
              <Text style={s.deskLoc}>Ground Floor, Atrium B</Text>
              <Text style={[s.deskTime, { color: C.primary }]}>Open till 10:00 PM</Text>
            </View>
            <View style={s.deskBox}>
              <Text style={s.deskName}>Main Library Desk</Text>
              <Text style={s.deskLoc}>1st Floor Circulation</Text>
              <Text style={[s.deskTime, { color: C.secondary }]}>Open 24/7 (Security)</Text>
            </View>
          </View>
          <TouchableOpacity style={s.mapBtn} onPress={() => setDesksOpen(true)}>
            <Ionicons name="map" size={16} color={C.secondary} />
            <Text style={s.mapBtnText}>View Campus Drop-off Map & Desks</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <ZoneSelectModal
        isOpen={zoneOpen}
        onClose={() => setZoneOpen(false)}
        selectedZone={selectedZone}
        onSelectZone={(z) => {
          setSelectedZone(z);
          showToast(`Active zone updated to ${z.split('•')[0]}`);
        }}
      />
      <CampusDesksModal isOpen={desksOpen} onClose={() => setDesksOpen(false)} />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.surface },
  scroll: { padding: 16, paddingBottom: 40, gap: 16, maxWidth: 600, width: '100%', alignSelf: 'center' },
  greetRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  greet: { fontSize: 26, fontWeight: '700', color: C.text, letterSpacing: -0.5 },
  zoneRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 3 },
  zoneText: { flex: 1, fontSize: 12, fontWeight: '600', color: C.textVariant },
  filterBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: C.high, alignItems: 'center', justifyContent: 'center' },
  filterDot: { position: 'absolute', top: 0, right: 0, width: 12, height: 12, borderRadius: 6, backgroundColor: C.primary, borderWidth: 2, borderColor: C.surface },
  banner: { backgroundColor: C.tertiaryContainer, borderRadius: 18, padding: 16, gap: 8 },
  bannerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  aiPill: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: 'rgba(255,255,255,0.22)', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 12 },
  whiteDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#fff' },
  aiPillText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  bannerTime: { color: 'rgba(255,255,255,0.85)', fontSize: 12 },
  bannerText: { color: '#fff', fontSize: 14, fontWeight: '600', lineHeight: 20 },
  bannerActions: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 2 },
  reviewBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, backgroundColor: '#fff', borderRadius: 20, paddingVertical: 9 },
  reviewText: { color: C.tertiary, fontSize: 12, fontWeight: '700' },
  dismissBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.22)', alignItems: 'center', justifyContent: 'center' },
  search: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#fff', borderRadius: 28, paddingLeft: 16, paddingRight: 6, height: 52, borderWidth: StyleSheet.hairlineWidth, borderColor: C.highest },
  searchInput: { flex: 1, fontSize: 14, color: C.text, height: '100%' },
  micBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: C.low, alignItems: 'center', justifyContent: 'center' },
  filterSmall: { width: 36, height: 36, borderRadius: 18, backgroundColor: C.primaryContainer, alignItems: 'center', justifyContent: 'center' },
  heroRow: { flexDirection: 'row', gap: 12 },
  hero: { flex: 1, borderRadius: 22, padding: 14, minHeight: 150, justifyContent: 'space-between' },
  heroTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  heroBadge: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 12 },
  heroBadgeText: { fontSize: 10, fontWeight: '700' },
  dot: { width: 6, height: 6, borderRadius: 3 },
  heroIcon: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  heroTitle: { fontSize: 16, fontWeight: '700', color: C.text },
  heroSub: { fontSize: 11, color: C.textVariant, marginTop: 2 },
  heroLink: { fontSize: 12, fontWeight: '700', marginTop: 8 },
  stats: { flexDirection: 'row', backgroundColor: C.low, borderRadius: 18, padding: 10 },
  stat: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 8 },
  statNum: { fontSize: 20, fontWeight: '700' },
  statLabel: { fontSize: 10, color: C.textVariant, marginTop: 2, fontWeight: '500', textAlign: 'center' },
  feedHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  feedTitle: { fontSize: 18, fontWeight: '700', color: C.text },
  viewAll: { fontSize: 13, fontWeight: '700', color: C.secondary },
  chip: { backgroundColor: '#fff', paddingHorizontal: 14, paddingVertical: 7, borderRadius: 999, borderWidth: StyleSheet.hairlineWidth, borderColor: C.highest },
  chipOn: { backgroundColor: C.primary, borderColor: C.primary },
  chipText: { fontSize: 12, fontWeight: '700', color: C.textVariant },
  empty: { textAlign: 'center', color: C.outline, paddingVertical: 20 },
  desks: { backgroundColor: C.container, borderRadius: 22, padding: 16, gap: 12 },
  desksHeader: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  desksIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: C.secondary, alignItems: 'center', justifyContent: 'center' },
  desksTitle: { fontSize: 15, fontWeight: '700', color: C.text },
  desksSub: { fontSize: 11, color: C.textVariant },
  openPill: { backgroundColor: C.primaryFixed, paddingHorizontal: 9, paddingVertical: 4, borderRadius: 12 },
  openPillText: { fontSize: 10, fontWeight: '700', color: '#002114' },
  deskBox: { flex: 1, backgroundColor: '#fff', borderRadius: 16, padding: 12 },
  deskName: { fontSize: 12, fontWeight: '700', color: C.text },
  deskLoc: { fontSize: 11, color: C.textVariant, marginTop: 2 },
  deskTime: { fontSize: 11, fontWeight: '600', marginTop: 4 },
  mapBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, backgroundColor: '#fff', borderRadius: 24, paddingVertical: 11 },
  mapBtnText: { fontSize: 12, fontWeight: '700', color: C.secondary },
});