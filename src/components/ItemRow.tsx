import { Ionicons } from '@expo/vector-icons';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { C } from '../constants/theme';
import { CampusItem } from '../types';

export default function ItemRow({ item, onPress }: { item: CampusItem; onPress: () => void }) {
  const isLost = item.status === 'lost';
  const isClaimed = item.status === 'claimed';
  const badgeBg = isClaimed ? C.secondary : isLost ? C.tertiary : C.primary;
  const btnBg = isClaimed ? C.highest : isLost ? C.tertiaryContainer : C.primary;
  const btnColor = isClaimed ? C.text : '#fff';

  return (
    <TouchableOpacity activeOpacity={0.9} onPress={onPress} style={[s.card, isClaimed && { opacity: 0.7 }]}>
      <View style={s.row}>
        <View style={s.thumbWrap}>
          <Image source={{ uri: item.imageUrl }} style={s.thumb} />
          <View style={[s.badge, { backgroundColor: badgeBg }]}>
            <Text style={s.badgeText}>{isClaimed ? 'CLAIMED' : isLost ? 'LOST' : 'FOUND'}</Text>
          </View>
        </View>

        <View style={s.info}>
          <View style={s.titleRow}>
            <Text style={s.title} numberOfLines={1}>{item.title}</Text>
            <Text style={s.time}>{item.timeAgo}</Text>
          </View>
          <Text style={s.desc} numberOfLines={1}>{item.description}</Text>
          <View style={s.locRow}>
            <Ionicons name="location" size={14} color={isLost ? C.tertiary : C.primary} />
            <Text style={s.loc} numberOfLines={1}>{item.location}</Text>
          </View>

          <View style={s.footer}>
            <View style={{ flex: 1, marginRight: 8 }}>
              {item.reward ? (
                <View style={[s.pill, { backgroundColor: C.tertiaryFixed }]}>
                  <Text style={[s.pillText, { color: C.tertiary }]}>{item.reward}</Text>
                </View>
              ) : item.verifiedBadge ? (
                <View style={[s.pill, { backgroundColor: 'rgba(133,248,196,0.6)' }]}>
                  <Text style={[s.pillText, { color: '#002114' }]}>✓ {item.verifiedBadge}</Text>
                </View>
              ) : (
                <Text style={s.zone} numberOfLines={1}>Zone: {item.zone.split('•')[0]}</Text>
              )}
            </View>
            <View style={[s.btn, { backgroundColor: btnBg }]}>
              <Text style={[s.btnText, { color: btnColor }]}>
                {isClaimed ? 'View Log' : isLost ? 'I Found This' : 'Claim Item'}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {item.urgentNote ? (
        <View style={s.urgent}>
          <Ionicons name="alert-circle" size={14} color={C.tertiary} />
          <Text style={s.urgentText}>{item.urgentNote}</Text>
        </View>
      ) : null}
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 18, padding: 12, borderWidth: StyleSheet.hairlineWidth, borderColor: C.highest },
  row: { flexDirection: 'row', gap: 12 },
  thumbWrap: { width: 92, height: 92, borderRadius: 14, overflow: 'hidden', backgroundColor: C.container },
  thumb: { width: '100%', height: '100%' },
  badge: { position: 'absolute', top: 6, left: 6, paddingHorizontal: 7, paddingVertical: 2, borderRadius: 10 },
  badgeText: { color: '#fff', fontSize: 9, fontWeight: '800' },
  info: { flex: 1, justifyContent: 'space-between' },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 6 },
  title: { flex: 1, fontSize: 15, fontWeight: '700', color: C.text },
  time: { fontSize: 11, color: C.outline },
  desc: { fontSize: 12, color: C.textVariant, marginTop: 2 },
  locRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  loc: { flex: 1, fontSize: 12, color: C.textVariant },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 },
  pill: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10 },
  pillText: { fontSize: 10, fontWeight: '700' },
  zone: { fontSize: 10, color: C.outline },
  btn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 14 },
  btnText: { fontSize: 11, fontWeight: '700' },
  urgent: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 10, paddingTop: 8, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: C.tertiaryFixed },
  urgentText: { flex: 1, fontSize: 11, fontWeight: '600', color: C.tertiary },
});