import React, { createContext, useCallback, useContext, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  CAMPUS_ZONES,
  INITIAL_ITEMS,
  INITIAL_NOTIFICATIONS,
  INITIAL_USER,
} from '../data/mockData';
import { ActivityNotification, CampusItem, UserProfile } from '../types';

type AppCtx = {
  items: CampusItem[];
  setItems: React.Dispatch<React.SetStateAction<CampusItem[]>>;
  notifications: ActivityNotification[];
  setNotifications: React.Dispatch<React.SetStateAction<ActivityNotification[]>>;
  user: UserProfile;
  selectedZone: string;
  setSelectedZone: (z: string) => void;
  toast: string | null;
  showToast: (msg: string) => void;
};

const Ctx = createContext<AppCtx | null>(null);

export const useApp = () => {
  const v = useContext(Ctx);
  if (!v) throw new Error('useApp must be used inside AppProvider');
  return v;
};

export function Toast() {
  const { toast } = useApp();
  if (!toast) return null;
  return (
    <View style={styles.wrap} pointerEvents="none">
      <View style={styles.toast}>
        <Text style={styles.toastText}>{toast}</Text>
      </View>
    </View>
  );
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CampusItem[]>(INITIAL_ITEMS);
  const [notifications, setNotifications] =
    useState<ActivityNotification[]>(INITIAL_NOTIFICATIONS);
  const [user] = useState<UserProfile>(INITIAL_USER);
  const [selectedZone, setSelectedZone] = useState(CAMPUS_ZONES[0]);
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((msg: string) => {
    if (timer.current) clearTimeout(timer.current);
    setToast(msg);
    timer.current = setTimeout(() => setToast(null), 3000);
  }, []);

  return (
    <Ctx.Provider
      value={{
        items,
        setItems,
        notifications,
        setNotifications,
        user,
        selectedZone,
        setSelectedZone,
        toast,
        showToast,
      }}
    >
      {children}
      <Toast />
    </Ctx.Provider>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    bottom: 100,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 999,
    elevation: 999,
  },
  toast: {
    backgroundColor: '#131b2e',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    maxWidth: '90%',
  },
  toastText: { color: '#fff', fontSize: 12, fontWeight: '600' },
});