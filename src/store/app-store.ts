import { create } from 'zustand'
import type { User, MaintenanceRequest, Announcement } from '../lib/types'
import { mockUsers, mockMaintenance, mockAnnouncements } from '../lib/mock-data'

interface AppState {
  currentUser: User | null
  isAuthenticated: boolean
  theme: 'light' | 'dark' | 'system'
  maintenanceRequests: MaintenanceRequest[]
  announcements: Announcement[]
  activeTab: string

  login: (userId: string) => void
  logout: () => void
  setTheme: (theme: 'light' | 'dark' | 'system') => void
  setActiveTab: (tab: string) => void
  addMaintenanceRequest: (req: Omit<MaintenanceRequest, 'id' | 'createdAt' | 'updatedAt' | 'status'>) => void
  markAnnouncementRead: (id: string) => void
  updateMaintenanceStatus: (id: string, status: MaintenanceRequest['status']) => void
}

export const useAppStore = create<AppState>((set) => ({
  currentUser: null,
  isAuthenticated: false,
  theme: 'light',
  maintenanceRequests: mockMaintenance,
  announcements: mockAnnouncements,
  activeTab: 'dashboard',

  login: (userId) => {
    const user = mockUsers.find(u => u.id === userId) ?? null
    set({ currentUser: user, isAuthenticated: !!user })
  },

  logout: () => set({ currentUser: null, isAuthenticated: false, activeTab: 'dashboard' }),

  setTheme: (theme) => set({ theme }),

  setActiveTab: (tab) => set({ activeTab: tab }),

  addMaintenanceRequest: (req) => {
    const newReq: MaintenanceRequest = {
      ...req,
      id: `m${Date.now()}`,
      status: 'new',
      createdAt: '۱۴۰۴/۰۴/۱۲',
      updatedAt: '۱۴۰۴/۰۴/۱۲',
    }
    set(state => ({ maintenanceRequests: [newReq, ...state.maintenanceRequests] }))
  },

  markAnnouncementRead: (id) => {
    set(state => ({
      announcements: state.announcements.map(a => a.id === id ? { ...a, isRead: true } : a)
    }))
  },

  updateMaintenanceStatus: (id, status) => {
    set(state => ({
      maintenanceRequests: state.maintenanceRequests.map(r =>
        r.id === id ? { ...r, status, updatedAt: '۱۴۰۴/۰۴/۱۲' } : r
      )
    }))
  },
}))
