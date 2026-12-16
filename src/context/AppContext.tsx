import React, { createContext, useCallback, useContext, useRef, useState } from 'react';
import {
  CAMPUS_ZONES,
  INITIAL_ITEMS,
  INITIAL_NOTIFICATIONS,
  INITIAL_USER,
} from '../data/mockData';
import { ActivityNotification, CampusItem, UserProfile } from '../types';

export type ModalName = 'qr' | 'chat' | 'desks' | 'zone' | null;

interface AppCtx {
  items: CampusItem[];
  addItem: (item: CampusItem) => void;
  notifications: ActivityNotification[];
  markAllRead: () => void;
  unreadCount: number;
  user: UserProfile;
  selectedZone: string;
  setSelectedZone: (z: string) => void;
  toast: string | null;
  showToast: (msg: string) => void;
  modal: ModalName;
  openModal: (m: ModalName) => void;
  closeModal: () => void;
  selectedItem: CampusItem | null;
  setSelectedItem: (i: CampusItem | null) => void;
}

const Ctx = createContext<AppCtx | null>(null);

export const useApp = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error('useApp must be used inside AppProvider');
  return c;
};

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [items, setItems] = useState<CampusItem[]>(INITIAL_ITEMS);
  const [notifications, setNotifications] = useState<ActivityNotification[]>(INITIAL_NOTIFICATIONS);
  const [selectedZone, setSelectedZone] = useState(CAMPUS_ZONES[0]);
  const [toast, setToast] = useState<string | null>(null);
  const [modal, setModal] = useState<ModalName>(null);
  const [selectedItem, setSelectedItem] = useState<CampusItem | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 3000);
  }, []);

  const value: AppCtx = {
    items,
    addItem: (item) => setItems((p) => [item, ...p]),
    notifications,
    markAllRead: () => {
      setNotifications((p) => p.map((n) => ({ ...n, isUnread: false })));
      showToast('All notifications marked as read.');
    },
    unreadCount: notifications.filter((n) => n.isUnread).length,
    user: INITIAL_USER,
    selectedZone,
    setSelectedZone,
    toast,
    showToast,
    modal,
    openModal: setModal,
    closeModal: () => setModal(null),
    selectedItem,
    setSelectedItem,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};