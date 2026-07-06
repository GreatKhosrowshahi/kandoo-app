export type UserRole = 'manager' | 'resident'

export type PaymentStatus = 'paid' | 'pending' | 'overdue'

export type MaintenanceStatus = 'new' | 'in_progress' | 'resolved'

export interface User {
  id: string
  name: string
  phone: string
  role: UserRole
  unit?: string
  avatar?: string
}

export interface Charge {
  id: string
  month: string
  amount: number
  dueDate: string
  paidDate?: string
  status: PaymentStatus
  description: string
  unitId?: string
  unitLabel?: string
}

export interface MaintenanceRequest {
  id: string
  title: string
  description: string
  category: string
  status: MaintenanceStatus
  submittedBy: string
  unit: string
  createdAt: string
  updatedAt: string
  hasPhoto?: boolean
}

export interface Announcement {
  id: string
  title: string
  body: string
  author: string
  createdAt: string
  priority: 'normal' | 'urgent'
  isRead?: boolean
}

export interface Unit {
  id: string
  number: string
  floor: number
  resident?: string
  phone?: string
  area: number
  monthlyCharge: number
  status: 'occupied' | 'vacant'
}

export interface Facility {
  id: string
  name: string
  icon: string
  available: boolean
  nextAvailable?: string
}

export interface Reservation {
  id: string
  facilityId: string
  facilityName: string
  date: string
  timeSlot: string
  status: 'confirmed' | 'pending' | 'cancelled'
}
