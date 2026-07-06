import { cn } from '@/lib/utils'
import { useAppStore } from '@/store/app-store'
import { Home, CreditCard, Wrench, Bell, User } from 'lucide-react'

const residentTabs = [
  { id: 'dashboard', label: 'خانه', icon: Home },
  { id: 'charges', label: 'شارژ', icon: CreditCard },
  { id: 'maintenance', label: 'درخواست', icon: Wrench },
  { id: 'announcements', label: 'اعلان‌ها', icon: Bell },
  { id: 'profile', label: 'پروفایل', icon: User },
]

const managerTabs = [
  { id: 'dashboard', label: 'داشبورد', icon: Home },
  { id: 'charges', label: 'مالی', icon: CreditCard },
  { id: 'maintenance', label: 'تعمیرات', icon: Wrench },
  { id: 'announcements', label: 'اعلان‌ها', icon: Bell },
  { id: 'profile', label: 'پروفایل', icon: User },
]

export function BottomNav() {
  const { currentUser, activeTab, setActiveTab } = useAppStore()
  const tabs = currentUser?.role === 'manager' ? managerTabs : residentTabs

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 safe-bottom">
      <div className="bottom-nav-blur">
        <div className="flex items-center justify-center gap-1 px-3 h-[68px] max-w-md mx-auto">

          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'press-scale relative flex flex-col items-center justify-center gap-1 min-w-[48px] min-h-[52px] px-2 rounded-2xl transition-all duration-300',
                  isActive ? 'flex-[1.3]' : 'flex-1'
                )}
              >
                {/* Active background pill */}
                {isActive && (
                  <div className="absolute inset-0 rounded-2xl btn-brand-gradient nav-active-glow"
                    style={{ opacity: 1 }} />
                )}

                <div className="relative z-10 flex flex-col items-center gap-1">
                  <Icon className={cn(
                    'w-5 h-5 transition-all duration-300',
                    isActive ? 'text-white stroke-[2.2px] scale-110' : 'text-muted-foreground stroke-[1.7px]'
                  )} />
                  <span className={cn(
                    'text-[10px] transition-all duration-300',
                    isActive ? 'text-white font-bold' : 'text-muted-foreground font-medium'
                  )}>
                    {tab.label}
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
