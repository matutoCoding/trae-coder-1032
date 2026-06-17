import { create } from 'zustand';
import { persist } from 'zustand/middleware';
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
  updateWarningStatus: (id: string, status: WarningRecord['status'], note: string) => void;
  addWarning: (warning: WarningRecord) => void;
}

const fallbackWarnings = mockWarningRecords.filter(w => w.status === 'pending' || w.status === 'processing');

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      currentUser: {
        id: 'u001',
        name: '张教授',
        role: 'expert',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=expert',
        email: 'zhang@culturalheritage.edu.cn',
      },
      sidebarCollapsed: false,
      currentGrotto: mockGrottoes[0],
      warnings: fallbackWarnings,
      unreadWarningCount: fallbackWarnings.filter(w => w.status === 'pending').length,
      theme: 'light',
      
      setCurrentUser: (user) => set({ currentUser: user }),
      toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
      setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
      setCurrentGrotto: (grotto) => set({ currentGrotto: grotto }),
      setTheme: (theme) => set({ theme }),
      
      markWarningAsRead: (id) => set((state) => {
        const target = state.warnings.find(w => w.id === id);
        if (!target) return state;
        const wasPending = target.status === 'pending';
        return {
          warnings: state.warnings.map(w => 
            w.id === id ? { ...w, status: 'processing' as const } : w
          ),
          unreadWarningCount: wasPending ? Math.max(0, state.unreadWarningCount - 1) : state.unreadWarningCount,
        };
      }),
      
      updateWarningStatus: (id, status, note) => set((state) => {
        const target = state.warnings.find(w => w.id === id);
        if (!target) return state;
        const wasPending = target.status === 'pending';
        let countDelta = 0;
        if (status === 'resolved' && wasPending) {
          countDelta = -1;
        }
        return {
          warnings: state.warnings.map(w => 
            w.id === id ? { 
              ...w, 
              status, 
              handleTime: new Date().toISOString(),
              handler: state.currentUser?.name,
              handleNote: note,
            } : w
          ),
          unreadWarningCount: Math.max(0, state.unreadWarningCount + countDelta),
        };
      }),
      
      addWarning: (warning) => set((state) => ({
        warnings: [warning, ...state.warnings],
        unreadWarningCount: warning.status === 'pending' ? state.unreadWarningCount + 1 : state.unreadWarningCount,
      })),
    }),
    {
      name: 'grotto-warning-store',
      partialize: (state) => ({
        warnings: state.warnings,
        unreadWarningCount: state.unreadWarningCount,
      }),
    }
  )
);
