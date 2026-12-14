import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ChatMessageModal from '../../components/modals/ChatMessageModal';
import PickupQrModal from '../../components/modals/PickupQrModal';
import { C } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import { ActivityNotification } from '../../types';

type Filter = 'all' | 'aimatches' | 'claimupdates' | 'directmessages';

const BADGE: Record<ActivityNotification['badgeType'], { bg: string; fg: string; icon: keyof typeof Ionicons.glyphMap; ic: string }> = {
  ai: { bg: 'rgba(133,248,196,0.6)', fg: '#002114', icon: 'sparkles', ic: C.primary },
  claim: { bg: C.secondaryFixed, fg: '#173bab', icon: 'checkmark-circle', ic: C.secondary },
  message: { bg: C.container, fg: C.text, icon: 'chatbubble', ic: C.secondary },
  urgent: { bg: C.tertiaryFixed, fg: C.tertiary, icon: 'alert-circle', ic: C.tertiary },
  karma: { bg: 'rgba(133,248,196,0.5)', fg: '#002114', icon: 'gift', ic: C.primary },
};

export default function ActivityScreen() {
  const router = useRouter();
  const { notifications, setNotifications, showToast } = useApp();
  const [filter, setFilter] = useState<Filter>('all');
  const [qrOpen, setQrOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  const unread = notifications.filter((n) => n.isUnread).length;
  const list = notifications.filter((n) => filter === 'all' || n.category === filter);
  const count = (c: Filter) => notifications.filter((n) => n.category === c).length;

  const tabs: { id: Filter; label: string }[] = [
    { id: 'all', label: `All Alerts (${notifications.length})` },
    { id: 'aimatches', label: `✨ AI Matches (${count('aimatches')})` },
    { id: 'claimupdates', label: `✅ Claim Updates (${count('claimupdates')})` },
    { id: 'directmessages', label: `💬 Messages (${count('directmessages')})` },
  ];

  const markAll = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isUnread: false })));
    showToast('All notifications marked as read.');
  };

  const onAction = (n: ActivityNotification) => {
    if (n.badgeType === 'ai') router.push(`/item/${n.itemId || 'item-sony-wh1000xm5'}`);
    else if (n.badgeType === 'claim') setQrOpen(true);
    else if (n.badgeType === 'message') setChatOpen(true);
    else showToast(`Viewing alert details for ${n.title}`);
  };

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={s.header}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 }}>
            <Text style={s.title}>Activity & Alerts</Text>
            {unread > 0 && (
              <View style={s.newPill}>
                <Text style={s.newPillText}>{unread} New</Text>
              </View>
            )}
          </View>
          <TouchableOpacity style={s.markAll} onPress={markAll}>
            <Ionicons name="checkmark-done" size={16} color={C.primary} />
            <Text style={s.markAllText}>Mark all read</Text>
          </TouchableOpacity>
        </View>

        {/* Radar */}
        <View style={s.radar}>
          <View style={s.radarIcon}>
            <Ionicons name="radio" size={16} color={C.primaryFixed} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={s.radarTitle}>Campus AI Radar Active</Text>
            <Text style={s.radarSub}>Scanning 14 campus desks & real-time intake channels</Text>
          </View>
          <View style={s.livePill}>
            <Text style={s.livePillText}>Live</Text>
          </View>
        </View>

        {/* Filters */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
          {tabs.map((t) => (
            <TouchableOpacity key={t.id} style={[s.chip, filter === t.id && s.chipOn]} onPress={() => setFilter(t.id)}>
              <Text style={[s.chipText, filter === t.id && { color: '#fff' }]}>{t.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Notifications */}
        <View style={{ gap: 12 }}>
          {list.map((n) => {
            const b = BADGE[n.badgeType];
            return (
              <View key={n.id} style={[s.card, n.isUnread ? s.cardUnread : { opacity: 0.92 }]}>
                <View style={s.cardTop}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <View style={[s.badge, { backgroundColor: b.bg }]}>
                      <Ionicons name={b.icon} size={12} color={b.ic} />
                      <Text style={[s.badgeText, { color: b.fg }]}>{n.typeBadge}</Text>
                    </View>
                    {n.isUnread && <View style={s.unreadDot} />}
                  </View>
                  <Text style={s.timeAgo}>{n.timeAgo}</Text>
                </View>

                <Text style={s.cardTitle}>{n.title}</Text>
                <Text style={s.cardMsg}>{n.message}</Text>

                {n.quote ? (
                  <View style={s.quote}>
                    {n.finderAvatar ? <Image source={{ uri: n.finderAvatar }} style={s.quoteAvatar} /> : null}
                    <Text style={s.quoteText}>{n.quote}</Text>
                  </View>
                ) : null}

                {n.imageUrl ? (
                  <View style={s.preview}>
                    <Image source={{ uri: n.imageUrl }} style={s.previewImg} />
                    <View style={{ flex: 1 }}>
                      <Text style={s.previewTitle} numberOfLines={1}>Matte Black Sony Headphones</Text>
                      <Text style={s.previewLoc}>📍 {n.location || 'North Library 2F Desk'}</Text>
                    </View>
                  </View>
                ) : null}

                <View style={s.cardFooter}>
                  {n.closesTime ? (
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                      <Ionicons name="time-outline" size={14} color={C.outline} />
                      <Text style={s.footText}>{n.closesTime}</Text>
                    </View>
                  ) : n.karmaPoints ? (
                    <Text style={[s.footText, { color: C.primary, fontWeight: '700', fontSize: 12 }]}>Campus Guardian Tier: Level 3</Text>
                  ) : (
                    <Text style={s.footText}>Verified Campus Notice</Text>
                  )}

                  {n.actionLabel ? (
                    <TouchableOpacity
                      style={[
                        s.action,
                        { backgroundColor: n.badgeType === 'ai' ? C.primary : n.badgeType === 'claim' ? C.secondary : C.container },
                      ]}
                      onPress={() => onAction(n)}
                    >
                      <Text style={[s.actionText, { color: n.badgeType === 'ai' || n.badgeType === 'claim' ? '#fff' : C.text }]}>
                        {n.actionLabel}
                      </Text>
                      <Ionicons
                        name="chevron-forward"
                        size={14}
                        color={n.badgeType === 'ai' || n.badgeType === 'claim' ? '#fff' : C.text}
                      />
                    </TouchableOpacity>
                  ) : null}
                </View>
              </View>
            );
          })}
        </View>

        <View style={s.helper}>
          <Text style={s.helperText}>Need custom alert zones? Adjust notification preferences in your student profile settings.</Text>
        </View>
      </ScrollView>

      <PickupQrModal isOpen={qrOpen} onClose={() => setQrOpen(false)} />
      <ChatMessageModal isOpen={chatOpen} onClose={() => setChatOpen(false)} />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.surface },
  scroll: { padding: 16, paddingBottom: 40, gap: 14, maxWidth: 600, width: '100%', alignSelf: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  title: { fontSize: 22, fontWeight: '700', color: C.text, letterSpacing: -0.4 },
  newPill: { backgroundColor: C.tertiary, paddingHorizontal: 9, paddingVertical: 3, borderRadius: 12 },
  newPillText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  markAll: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  markAllText: { fontSize: 12, fontWeight: '600', color: C.primary },
  radar: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: C.container, borderRadius: 18, padding: 14, borderWidth: StyleSheet.hairlineWidth, borderColor: C.highest },
  radarIcon: { width: 32, height: 32, borderRadius: 16, backgroundColor: C.primary, alignItems: 'center', justifyContent: 'center' },
  radarTitle: { fontSize: 12, fontWeight: '700', color: C.text },
  radarSub: { fontSize: 11, color: C.textVariant },
  livePill: { backgroundColor: C.primaryFixed, paddingHorizontal: 9, paddingVertical: 3, borderRadius: 12 },
  livePillText: { fontSize: 10, fontWeight: '700', color: '#002114' },
  chip: { backgroundColor: '#fff', paddingHorizontal: 12, paddingVertical: 7, borderRadius: 999, borderWidth: StyleSheet.hairlineWidth, borderColor: C.highest },
  chipOn: { backgroundColor: C.primary, borderColor: C.primary },
  chipText: { fontSize: 12, fontWeight: '600', color: C.textVariant },
  card: { backgroundColor: '#fff', borderRadius: 22, padding: 16, borderWidth: 1, borderColor: 'rgba(218,226,253,0.6)', gap: 6 },
  cardUnread: { borderColor: 'rgba(0,105,72,0.4)' },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 9, paddingVertical: 3, borderRadius: 12 },
  badgeText: { fontSize: 10, fontWeight: '700' },
  unreadDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: C.tertiary },
  timeAgo: { fontSize: 11, color: C.outline, fontWeight: '500' },
  cardTitle: { fontSize: 14, fontWeight: '700', color: C.text, lineHeight: 19 },
  cardMsg: { fontSize: 12, color: C.textVariant, lineHeight: 18 },
  quote: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: 16, backgroundColor: C.low, marginTop: 4 },
  quoteAvatar: { width: 32, height: 32, borderRadius: 16 },
  quoteText: { flex: 1, fontSize: 12, fontStyle: 'italic', color: C.text },
  preview: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 10, borderRadius: 16, backgroundColor: C.low, marginTop: 4 },
  previewImg: { width: 48, height: 48, borderRadius: 12, backgroundColor: '#fff' },
  previewTitle: { fontSize: 12, fontWeight: '700', color: C.text },
  previewLoc: { fontSize: 11, color: C.textVariant, marginTop: 2 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8, paddingTop: 10, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: C.highest },
  footText: { fontSize: 11, color: C.outline },
  action: { flexDirection: 'row', alignItems: 'center', gap: 2, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 16 },
  actionText: { fontSize: 12, fontWeight: '700' },
  helper: { backgroundColor: C.low, borderRadius: 22, padding: 16, borderWidth: StyleSheet.hairlineWidth, borderColor: C.highest },
  helperText: { fontSize: 12, color: C.textVariant, textAlign: 'center' },
});