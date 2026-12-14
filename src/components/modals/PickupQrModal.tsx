import { Ionicons } from '@expo/vector-icons';
import { useMemo } from 'react';
import { Modal, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { C } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import { CampusItem } from '../../types';

const N = 15;
const CELL = 9;

function buildGrid(seed: number) {
  let x = seed;
  const rnd = () => {
    x = (x * 1664525 + 1013904223) % 4294967296;
    return x / 4294967296;
  };
  const finder = (lr: number, lc: number) =>
    lr === 0 || lr === 6 || lc === 0 || lc === 6 || (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4);

  const grid: boolean[][] = [];
  for (let r = 0; r < N; r++) {
    const row: boolean[] = [];
    for (let c = 0; c < N; c++) {
      if (r < 7 && c < 7) row.push(finder(r, c));
      else if (r < 7 && c >= N - 7) row.push(finder(r, c - (N - 7)));
      else if (r >= N - 7 && c < 7) row.push(finder(r - (N - 7), c));
      else row.push(rnd() > 0.5);
    }
    grid.push(row);
  }
  return grid;
}

export default function PickupQrModal({
  isOpen,
  onClose,
  item,
}: {
  isOpen: boolean;
  onClose: () => void;
  item?: CampusItem | null;
}) {
  const { showToast } = useApp();
  const code = useMemo(() => Math.floor(1000 + Math.random() * 9000), [isOpen]);
  const grid = useMemo(() => buildGrid(code), [code]);

  return (
    <Modal visible={isOpen} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={s.backdrop} onPress={onClose}>
        <Pressable style={s.sheet} onPress={() => {}}>
          <TouchableOpacity style={s.close} onPress={onClose}>
            <Ionicons name="close" size={16} color={C.textVariant} />
          </TouchableOpacity>

          <View style={{ alignItems: 'center', gap: 10 }}>
            <View style={s.verified}>
              <Ionicons name="shield-checkmark" size={14} color="#173bab" />
              <Text style={s.verifiedText}>Verified Pickup Voucher</Text>
            </View>

            <Text style={s.title}>{item ? item.title : 'Navy Blue Student Lanyard with dorm key #314'}</Text>
            <Text style={s.desc}>
              Present this single-use verified QR code to desk security staff to complete custody handoff.
            </Text>

            <View style={s.qrBox}>
              <View style={s.qrInner}>
                {grid.map((row, r) => (
                  <View key={r} style={{ flexDirection: 'row' }}>
                    {row.map((on, c) => (
                      <View key={c} style={{ width: CELL, height: CELL, backgroundColor: on ? C.text : '#fff' }} />
                    ))}
                  </View>
                ))}
              </View>
              <Text style={s.code}>CODE: CF-CLAIM-{code}</Text>
            </View>

            <View style={s.info}>
              <View style={s.infoRow}>
                <Ionicons name="location" size={14} color={C.primary} />
                <Text style={s.infoBold}>Student Union Desk (Ground Floor, Atrium B)</Text>
              </View>
              <View style={s.infoRow}>
                <Ionicons name="time-outline" size={14} color={C.secondary} />
                <Text style={s.infoText}>Valid until: Today at 9:00 PM (Closing)</Text>
              </View>
            </View>

            <TouchableOpacity
              style={s.btn}
              onPress={() => {
                showToast('Voucher saved to Apple Wallet / Google Wallet!');
                onClose();
              }}
            >
              <Text style={s.btnText}>Add Voucher to Campus Pass Wallet</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const s = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', padding: 16 },
  sheet: { backgroundColor: '#fff', borderRadius: 24, padding: 22, width: '100%', maxWidth: 380, alignSelf: 'center' },
  close: { position: 'absolute', top: 14, right: 14, zIndex: 2, width: 32, height: 32, borderRadius: 16, backgroundColor: C.low, alignItems: 'center', justifyContent: 'center' },
  verified: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: C.secondaryFixed, paddingHorizontal: 12, paddingVertical: 5, borderRadius: 14 },
  verifiedText: { fontSize: 11, fontWeight: '700', color: '#173bab' },
  title: { fontSize: 17, fontWeight: '700', color: C.text, textAlign: 'center' },
  desc: { fontSize: 12, color: C.textVariant, textAlign: 'center' },
  qrBox: { padding: 18, backgroundColor: C.surface, borderRadius: 18, borderWidth: 2, borderStyle: 'dashed', borderColor: 'rgba(0,105,72,0.3)', alignItems: 'center', gap: 8 },
  qrInner: { padding: 10, backgroundColor: '#fff', borderRadius: 12, borderWidth: 1, borderColor: C.highest },
  code: { fontSize: 12, fontWeight: '700', color: C.primary },
  info: { alignSelf: 'stretch', backgroundColor: C.low, borderRadius: 16, padding: 12, gap: 8 },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  infoBold: { flex: 1, fontSize: 12, fontWeight: '700', color: C.text },
  infoText: { flex: 1, fontSize: 12, color: C.textVariant },
  btn: { alignSelf: 'stretch', backgroundColor: C.primary, borderRadius: 26, paddingVertical: 13, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 12, fontWeight: '700' },
});