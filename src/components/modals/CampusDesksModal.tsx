import { Ionicons } from '@expo/vector-icons';
import {
  Linking,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { C } from '../../constants/theme';
import { Toast, useApp } from '../../context/AppContext';
import { CAMPUS_DESKS } from '../../data/mockData';

export default function CampusDesksModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { showToast } = useApp();

  const call = (name: string, phone: string) => {
    showToast(`Calling ${name} at ${phone}...`);
    Linking.openURL(`tel:${phone.replace(/[^0-9+]/g, '')}`).catch(() => {});
  };

  return (
    <Modal visible={isOpen} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={s.backdrop} onPress={onClose}>
        <Pressable style={s.sheet} onPress={() => {}}>
          <View style={s.header}>
            <View style={s.headerLeft}>
              <View style={s.icon}>
                <Ionicons name="business" size={18} color="#fff" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={s.title}>Campus Lost & Found Intake Desks</Text>
                <Text style={s.sub}>12 verified locations with chain-of-custody lockboxes</Text>
              </View>
            </View>
            <TouchableOpacity style={s.close} onPress={onClose}>
              <Ionicons name="close" size={16} color={C.textVariant} />
            </TouchableOpacity>
          </View>

          <ScrollView style={{ flexGrow: 0 }} contentContainerStyle={{ gap: 12, paddingVertical: 12 }}>
            {CAMPUS_DESKS.map((desk) => {
              const is247 = desk.status === 'Open 24/7';
              return (
                <View key={desk.id} style={s.desk}>
                  <View style={s.deskTop}>
                    <View style={{ flex: 1 }}>
                      <Text style={s.deskName}>{desk.name}</Text>
                      <View style={s.locRow}>
                        <Ionicons name="location" size={14} color={C.primary} />
                        <Text style={s.loc}>{desk.location}</Text>
                      </View>
                    </View>
                    <View style={[s.status, { backgroundColor: is247 ? C.secondaryFixed : 'rgba(133,248,196,0.6)' }]}>
                      <Text style={[s.statusText, { color: is247 ? '#173bab' : '#002114' }]}>● {desk.status}</Text>
                    </View>
                  </View>

                  <View style={s.deskBottom}>
                    <View style={s.hoursRow}>
                      <Ionicons name="time-outline" size={14} color={C.outline} />
                      <Text style={s.hours} numberOfLines={2}>{desk.hours}</Text>
                    </View>
                    <View style={{ flexDirection: 'row', gap: 8 }}>
                      <TouchableOpacity style={s.callBtn} onPress={() => call(desk.name, desk.phone)}>
                        <Ionicons name="call" size={12} color={C.primary} />
                        <Text style={s.callText}>Call</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={s.dirBtn}
                        onPress={() => showToast(`Walking route mapped to ${desk.name} (${desk.coordinates})`)}
                      >
                        <Ionicons name="navigate" size={12} color="#fff" />
                        <Text style={s.dirText}>Directions</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              );
            })}
          </ScrollView>

          <View style={s.footer}>
            <Text style={s.footerText}>
              Lost keys or wallets after hours? Contact Campus Safety 24/7 Dispatch at (555) 226-7877.
            </Text>
          </View>
        </Pressable>
        <Toast />
      </Pressable>
    </Modal>
  );
}

const s = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', padding: 12 },
  sheet: { backgroundColor: '#fff', borderRadius: 24, padding: 18, width: '100%', maxWidth: 520, maxHeight: '88%', alignSelf: 'center' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 12, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: C.highest, gap: 8 },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  icon: { width: 36, height: 36, borderRadius: 14, backgroundColor: C.primary, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 14, fontWeight: '700', color: C.text },
  sub: { fontSize: 11, color: C.textVariant, marginTop: 1 },
  close: { width: 32, height: 32, borderRadius: 16, backgroundColor: C.low, alignItems: 'center', justifyContent: 'center' },
  desk: { padding: 14, borderRadius: 18, backgroundColor: C.surface, borderWidth: StyleSheet.hairlineWidth, borderColor: C.highest, gap: 10 },
  deskTop: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  deskName: { fontSize: 14, fontWeight: '700', color: C.text },
  locRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 3 },
  loc: { flex: 1, fontSize: 11, color: C.textVariant },
  status: { alignSelf: 'flex-start', paddingHorizontal: 9, paddingVertical: 3, borderRadius: 12 },
  statusText: { fontSize: 10, fontWeight: '700' },
  deskBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 8, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: C.highest, gap: 8 },
  hoursRow: { flexDirection: 'row', alignItems: 'center', gap: 4, flex: 1 },
  hours: { flex: 1, fontSize: 11, color: C.outline },
  callBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 14, backgroundColor: '#fff', borderWidth: 1, borderColor: C.highest },
  callText: { fontSize: 11, fontWeight: '700', color: C.text },
  dirBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 14, backgroundColor: C.primary },
  dirText: { fontSize: 11, fontWeight: '700', color: '#fff' },
  footer: { paddingTop: 12, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: C.highest },
  footerText: { fontSize: 11, color: C.outline, textAlign: 'center' },
});