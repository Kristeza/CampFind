import { Ionicons } from '@expo/vector-icons';
import { Modal, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { C } from '../../constants/theme';
import { CAMPUS_ZONES } from '../../data/mockData';

type Props = {
  isOpen: boolean;
  onClose: () => void;
  selectedZone: string;
  onSelectZone: (zone: string) => void;
};

export default function ZoneSelectModal({ isOpen, onClose, selectedZone, onSelectZone }: Props) {
  return (
    <Modal visible={isOpen} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={s.backdrop} onPress={onClose}>
        <Pressable style={s.sheet} onPress={() => {}}>
          <View style={s.header}>
            <View style={s.headerLeft}>
              <Ionicons name="location" size={20} color={C.primary} />
              <Text style={s.title}>Select Campus Quad / Zone</Text>
            </View>
            <TouchableOpacity style={s.close} onPress={onClose}>
              <Ionicons name="close" size={16} color={C.textVariant} />
            </TouchableOpacity>
          </View>

          <View style={{ gap: 8, paddingTop: 12 }}>
            {CAMPUS_ZONES.map((zone) => {
              const selected = zone === selectedZone;
              return (
                <TouchableOpacity
                  key={zone}
                  style={[s.option, selected && s.optionOn]}
                  onPress={() => {
                    onSelectZone(zone);
                    onClose();
                  }}
                >
                  <Text style={[s.optionText, selected && { color: '#fff' }]}>{zone}</Text>
                  {selected && <Ionicons name="checkmark" size={16} color={C.primaryFixed} />}
                </TouchableOpacity>
              );
            })}
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const s = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', padding: 16 },
  sheet: { backgroundColor: '#fff', borderRadius: 24, padding: 18, width: '100%', maxWidth: 400, alignSelf: 'center' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 12, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: C.highest },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 },
  title: { fontSize: 15, fontWeight: '700', color: C.text },
  close: { width: 32, height: 32, borderRadius: 16, backgroundColor: C.low, alignItems: 'center', justifyContent: 'center' },
  option: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 13, borderRadius: 16, backgroundColor: C.surface, borderWidth: StyleSheet.hairlineWidth, borderColor: C.highest },
  optionOn: { backgroundColor: C.primary, borderColor: C.primary },
  optionText: { flex: 1, fontSize: 12, fontWeight: '600', color: C.text },
});