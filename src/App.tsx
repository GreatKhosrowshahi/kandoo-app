import { useAppStore } from '@/store/app-store'
import { LoginScreen } from '@/screens/login'
import { ManagerDashboard } from '@/screens/manager-dashboard'
import { ResidentDashboard } from '@/screens/resident-dashboard'
import { ChargesScreen } from '@/screens/charges'
import { MaintenanceScreen } from '@/screens/maintenance'
import { AnnouncementsScreen } from '@/screens/announcements'
import { ProfileScreen } from '@/screens/profile'
import { BottomNav } from '@/components/kandoo/bottom-nav'

export default function App() {
  const { isAuthenticated, currentUser, activeTab } = useAppStore()

  if (!isAuthenticated) {
    return <LoginScreen />
  }

  function renderScreen() {
    switch (activeTab) {
      case 'dashboard':
        return currentUser?.role === 'manager'
          ? <ManagerDashboard />
          : <ResidentDashboard />
      case 'charges':
        return <ChargesScreen />
      case 'maintenance':
        return <MaintenanceScreen />
      case 'announcements':
        return <AnnouncementsScreen />
      case 'profile':
        return <ProfileScreen />
      default:
        return currentUser?.role === 'manager'
          ? <ManagerDashboard />
          : <ResidentDashboard />
    }
  }

  return (
    <div className="relative max-w-md mx-auto min-h-screen bg-background overflow-x-hidden">
      <div className="overflow-y-auto">
        {renderScreen()}
      </div>
      <BottomNav />
    </div>
  )
}
