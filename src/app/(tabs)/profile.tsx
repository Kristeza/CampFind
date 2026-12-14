import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CampusDesksModal from '../../components/modals/CampusDesksModal';
import { C } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import { CampusItem } from '../../types';

type Tab = 'lost' | 'found' | 'claims' | 'returned';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, items, showToast } = useApp();
  const [tab, setTab] = useState<Tab>('lost');
  const [desksOpen, setDesksOpen] = useState(false);

  const lost = items.filter((i) => i.status === 'lost');
  const found = items.filter((i) => i.status === 'found');

  const tabs: { id: Tab; label: string }[] = [
    { id: 'lost', label: `My Lost (${lost.length})` },
    { id: 'found', label: `Found (${found.length})` },
    { id: 'claims', label: 'Claims (4)' },
    { id: 'returned', label: 'Returned (6)' },
  ];

  const menu: { icon: keyof typeof Ionicons.glyphMap; color: string; title: string; sub: string; subColor?: string; onPress: () => void; trailing?: string; external?: boolean }[] = [
    { icon: 'business', color: C.secondary, title: 'Connected Campus ID & SSO', sub: `● Active: alex.morgan@campus.edu`, subColor: C.primary, onPress: () => showToast('Student SSO session verified with University Shibboleth') },
    { icon: 'location', color: C.primary, title: 'Drop-Off & Pickup Desks Directory', sub: '12 staffed intake locations across campus', onPress: () => setDesksOpen(true) },
    { icon: 'notifications', color: C.tertiaryContainer, title: 'Notification Preferences', sub: 'Push alerts, High-probability AI matches, SMS', onPress: () => showToast('Instant notifications enabled for SMS, Push & Email') },
    { icon: 'eye-off', color: C.textVariant, title: 'Privacy & Anonymous Shield', sub: 'Student number and personal details masked', trailing: 'Enabled', onPress: () => showToast('Anonymous shield hides phone number until desk handover') },
    { icon: 'call', color: C.tertiary, title: 'Help, Safety & Campus Police', sub: 'Emergency desk: 555-CAMPUS-SAFE', subColor: C.tertiary, external: true, onPress: () => showToast('Campus Safety Hotline: 555-CAMPUS-SAFE') },
  ];

  const row = (item: CampusItem, status: string, statusColor: string, boost?: boolean) => (
    <TouchableOpacity key={item.id} style={s.itemRow} onPress={() => router.push(`/item/${item.id}`)} activeOpacity={0.9}>
      <Image source={{ uri: item.imageUrl }} style={s.itemImg} />
      <View style={{ flex: 1 }}>
        <Text style={s.itemTitle} numberOfLines={1}>{item.title}</Text>
        <Text style={s.itemLoc} numberOfLines={1}>📍 {item.location}</Text>
        <Text style={[s.itemStatus, { color: statusColor }]}>{status}</Text>
      </View>
      {boost && (
        <TouchableOpacity style={s.boost} onPress={() => showToast('Lost item boosted across 12 desks!')}>
          <Text style={s.boostText}>Boost</Text>
        </TouchableOpacity>
      )}
      <Ionicons name="chevron-forward" size={16} color={C.outline} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        {/* Header card */}
        <View style={s.card}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
            <View>
              <Image source={{ uri: user.avatarUrl }} style={s.avatar} />
              <View style={s.check}>
                <Ionicons name="checkmark" size={12} color="#fff" />
              </View>
            </View>
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Text style={s.name} numberOfLines={1}>{user.name}</Text>
                <View style={s.active}>
                  <Text style={s.activeText}>Active Student</Text>
                </View>
              </View>
              <Text style={s.meta}>ID: {user.studentId} • {user.classYear}</Text>
              <Text style={s.major} numberOfLines={1}>{user.major}</Text>
            </View>
          </View>

          <View style={s.karma}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Ionicons name="ribbon" size={20} color={C.primary} />
              <View>
                <Text style={s.karmaLevel}>{user.level}</Text>
                <Text style={s.karmaSub}>Trusted campus recovery partner</Text>
              </View>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={s.karmaPts}>{user.karmaPoints} pts</Text>
              <Text style={s.karmaTop}>Top 5% Samaritans</Text>
            </View>
          </View>

          <View style={s.statsRow}>
            <View style={s.stat}>
              <Text style={[s.statNum, { color: C.tertiary }]}>{user.itemsLostCount}</Text>
              <Text style={s.statLabel}>Items Lost</Text>
            </View>
            <View style={s.stat}>
              <Text style={[s.statNum, { color: C.primary }]}>{user.itemsFoundCount}</Text>
              <Text style={s.statLabel}>Found & Returned</Text>
            </View>
            <View style={s.stat}>
              <Text style={[s.statNum, { color: C.secondary }]}>{user.returnSuccessRate}</Text>
              <Text style={s.statLabel}>Return Success</Text>
            </View>
          </View>
        </View>

        {/* Tabs */}
        <View style={s.segment}>
          {tabs.map((t) => (
            <TouchableOpacity key={t.id} style={[s.segBtn, tab === t.id && s.segOn]} onPress={() => setTab(t.id)}>
              <Text style={[s.segText, tab === t.id && { color: C.text }]} numberOfLines={1}>{t.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ gap: 10 }}>
          {tab === 'lost' && lost.map((i) => row(i, '● Active Search Alert', C.tertiary, true))}
          {tab === 'found' && found.map((i) => row(i, '● In Verified Custody', C.primary))}
          {(tab === 'claims' || tab === 'returned') && (
            <View style={s.doneCard}>
              <Ionicons name="checkmark-circle" size={32} color={C.primary} />
              <Text style={s.doneTitle}>All Past Handoffs Verified & Signed Off</Text>
              <Text style={s.doneSub}>Your physical item custody transfers are protected by university badge credentials.</Text>
            </View>
          )}
        </View>

        {/* Menu */}
        <View style={s.menu}>
          <View style={s.menuHeader}>
            <Text style={s.menuHeaderText}>CAMPUS SERVICES & SETTINGS</Text>
          </View>
          {menu.map((m, idx) => (
            <TouchableOpacity key={m.title} style={[s.menuRow, idx > 0 && s.menuBorder]} onPress={m.onPress}>
              <Ionicons name={m.icon} size={18} color={m.color} />
              <View style={{ flex: 1 }}>
                <Text style={s.menuTitle}>{m.title}</Text>
                <Text style={[s.menuSub, m.subColor ? { color: m.subColor, fontWeight: '600' } : null]}>{m.sub}</Text>
              </View>
              {m.trailing ? (
                <Text style={s.trailing}>{m.trailing}</Text>
              ) : (
                <Ionicons name={m.external ? 'open-outline' : 'chevron-forward'} size={16} color={C.outline} />
              )}
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={s.signOut}
          onPress={() => {
            router.replace('/');
            showToast('Signed out of campus network.');
          }}
        >
          <Ionicons name="log-out" size={16} color={C.tertiary} />
          <Text style={s.signOutText}>Sign Out of Campus Network</Text>
        </TouchableOpacity>
      </ScrollView>

      <CampusDesksModal isOpen={desksOpen} onClose={() => setDesksOpen(false)} />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.surface },
  scroll: { padding: 16, paddingBottom: 40, gap: 16, maxWidth: 600, width: '100%', alignSelf: 'center' },
  card: { backgroundColor: '#fff', borderRadius: 24, padding: 18, gap: 14, borderWidth: StyleSheet.hairlineWidth, borderColor: C.highest },
  avatar: { width: 64, height: 64, borderRadius: 32, borderWidth: 4, borderColor: C.high },
  check: { position: 'absolute', bottom: 0, right: 0, backgroundColor: C.primary, borderRadius: 10, width: 20, height: 20, alignItems: 'center', justifyContent: 'center' },
  name: { flexShrink: 1, fontSize: 20, fontWeight: '700', color: C.text },
  active: { backgroundColor: 'rgba(133,248,196,0.6)', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 },
  activeText: { fontSize: 10, fontWeight: '700', color: '#002114' },
  meta: { fontSize: 12, color: C.outline, marginTop: 2 },
  major: { fontSize: 11, color: C.textVariant },
  karma: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: C.container, borderRadius: 16, padding: 12, borderWidth: StyleSheet.hairlineWidth, borderColor: C.highest },
  karmaLevel: { fontSize: 12, fontWeight: '700', color: C.text },
  karmaSub: { fontSize: 10, color: C.textVariant },
  karmaPts: { fontSize: 14, fontWeight: '700', color: C.primary },
  karmaTop: { fontSize: 10, fontWeight: '600', color: C.secondary },
  statsRow: { flexDirection: 'row', gap: 8, paddingTop: 12, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: C.highest },
  stat: { flex: 1, alignItems: 'center', padding: 8, borderRadius: 12, backgroundColor: C.surface },
  statNum: { fontSize: 18, fontWeight: '700' },
  statLabel: { fontSize: 10, color: C.outline, fontWeight: '500', textAlign: 'center' },
  segment: { flexDirection: 'row', backgroundColor: C.container, padding: 4, borderRadius: 28 },
  segBtn: { flex: 1, paddingVertical: 8, borderRadius: 24, alignItems: 'center', paddingHorizontal: 2 },
  segOn: { backgroundColor: '#fff' },
  segText: { fontSize: 10, fontWeight: '700', color: C.textVariant },
  itemRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 18, backgroundColor: '#fff', borderWidth: StyleSheet.hairlineWidth, borderColor: C.highest },
  itemImg: { width: 48, height: 48, borderRadius: 12, backgroundColor: C.container },
  itemTitle: { fontSize: 12, fontWeight: '700', color: C.text },
  itemLoc: { fontSize: 11, color: C.outline },
  itemStatus: { fontSize: 10, fontWeight: '600', marginTop: 1 },
  boost: { backgroundColor: C.high, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 12 },
  boostText: { fontSize: 11, fontWeight: '700', color: C.secondary },
  doneCard: { backgroundColor: '#fff', borderRadius: 18, padding: 18, alignItems: 'center', gap: 4, borderWidth: StyleSheet.hairlineWidth, borderColor: C.highest },
  doneTitle: { fontSize: 12, fontWeight: '700', color: C.text, textAlign: 'center' },
  doneSub: { fontSize: 11, color: C.textVariant, textAlign: 'center' },
  menu: { backgroundColor: '#fff', borderRadius: 24, overflow: 'hidden', borderWidth: StyleSheet.hairlineWidth, borderColor: C.highest },
  menuHeader: { padding: 14, backgroundColor: C.surface },
  menuHeaderText: { fontSize: 11, fontWeight: '700', color: C.outline, letterSpacing: 0.6 },
  menuRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16 },
  menuBorder: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: C.highest },
  menuTitle: { fontSize: 12, fontWeight: '700', color: C.text },
  menuSub: { fontSize: 10, color: C.textVariant, marginTop: 1 },
  trailing: { fontSize: 12, fontWeight: '700', color: C.primary },
  signOut: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: C.tertiaryFixed, borderRadius: 26, paddingVertical: 13 },
  signOutText: { fontSize: 12, fontWeight: '700', color: C.tertiary },
});