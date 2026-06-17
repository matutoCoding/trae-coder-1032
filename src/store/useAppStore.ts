import { create } from 'zustand';
import type { User, Grotto, WarningRecord } from '@/types';
import { mockWarningRecords, mockGrottoes } from '@/mock';

interface AppState {
  currentUser: User | null;
  sidebarCollapsed: boolean;
  currentGrotto: Grotto | null;
  warnings: WarningRecord[];
  unreadWarningCount: number;
  theme: 'light' | 'dark';
  
  setCurrentUser: (user: User | null) => void;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setCurrentGrotto: (grotto: Grotto | null) => void;
  setTheme: (theme: 'light' | 'dark') => void;
  markWarningAsRead: (id: string) => void;
  updateWarningStatus: (id: string, status: string, note: string) => void;
}

const initialWarnings = mockWarningRecords.filter(w => w.status === 'pending' || w.status === 'processing');

export const useAppStore = create<AppState>((set) => ({
  currentUser: {
    id: 'u001',
    name: '张教授',
    role: 'expert',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=expert',
    email: 'zhang@culturalheritage.edu.cn',
  },
  sidebarCollapsed: false,
  currentGrotto: mockGrottoes[0],
  warnings: initialWarnings,
  unreadWarningCount: initialWarnings.filter(w => w.status === 'pending').length,
  theme: 'light',
  
  setCurrentUser: (user) => set({ currentUser: user }),
  
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
  
  setCurrentGrotto: (grotto) => set({ currentGrotto: grotto }),
  
  setTheme: (theme) => set({ theme }),
  
  markWarningAsRead: (id) => set((state) => ({
    warnings: state.warnings.map(w => 
      w.id === id ? { ...w, status: 'processing' as const } : w
    ),
    unreadWarningCount: state.unreadWarningCount - 1,
  })),
  
  updateWarningStatus: (id, status, note) => set((state) => ({
    warnings: state.warnings.map(w => 
      w.id === id ? { 
        ...w, 
        status: status as any, 
        handleTime: new Date().toISOString(),
        handler: state.currentUser?.name,
        handleNote: note,
      } : w
    ),
  })),
}));
