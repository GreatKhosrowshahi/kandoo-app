import { useAppStore } from '@/store/app-store'
import { ScreenHeader } from '@/components/kandoo/screen-header'
import { Button } from '@/components/ui/button'
import { toPersianNums } from '@/lib/persian'
import {
  User, Building2, Moon, Sun, Monitor, Bell, Shield, LogOut,
  ChevronLeft, Phone, HelpCircle, Star, Info, Sparkles
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useTheme } from '@/components/theme-provider'

export function ProfileScreen() {
  const { currentUser, logout } = useAppStore()
  const { theme, setTheme } = useTheme()

  const themeOptions: { value: 'light' | 'dark' | 'system'; label: string; icon: typeof Sun }[] = [
    { value: 'light', label: 'روشن', icon: Sun },
    { value: 'dark', label: 'تاریک', icon: Moon },
    { value: 'system', label: 'سیستم', icon: Monitor },
  ]

  const menuItems = [
    { icon: Bell, label: 'اعلان‌ها', sub: 'مدیریت نوتیفیکیشن‌ها', color: 'linear-gradient(135deg, oklch(0.7 0.17 72), oklch(0.65 0.2 60))' },
    { icon: Shield, label: 'امنیت', sub: 'رمز عبور و احراز هویت', color: 'linear-gradient(135deg, oklch(0.52 0.24 275), oklch(0.48 0.26 295))' },
    { icon: Phone, label: 'پشتیبانی', sub: '۰۲۱-۱۲۳۴-۵۶۷۸', color: 'linear-gradient(135deg, oklch(0.52 0.18 162), oklch(0.48 0.16 150))' },
    { icon: HelpCircle, label: 'راهنما', sub: 'سوالات متداول', color: 'linear-gradient(135deg, oklch(0.6 0.2 305), oklch(0.55 0.22 290))' },
    { icon: Star, label: 'امتیاز به اپ', sub: 'نظر شما مهم است', color: 'linear-gradient(135deg, oklch(0.75 0.18 84), oklch(0.7 0.2 70))' },
    { icon: Info, label: 'درباره کندو', sub: 'نسخه ۱.۰.۰', color: 'linear-gradient(135deg, oklch(0.55 0.05 265), oklch(0.5 0.07 275))' },
  ]

  return (
    <div className="flex flex-col min-h-screen bg-background pb-24">
      <ScreenHeader title="پروفایل" />

      <div className="px-5 space-y-5">

        {/* ── User card ── */}
        <div className="rounded-3xl p-5 relative overflow-hidden animate-card animate-card-delay-1 noise-overlay"
          style={{ background: 'linear-gradient(135deg, oklch(0.46 0.26 270) 0%, oklch(0.42 0.25 300) 100%)' }}>
          <div className="absolute top-0 left-0 w-40 h-40 rounded-full bg-white/10 -translate-x-16 -translate-y-16 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-32 h-32 rounded-full bg-white/8 translate-x-12 translate-y-12 pointer-events-none" />

          <div className="relative flex items-center gap-4">
            <div className="w-16 h-16 rounded-3xl flex items-center justify-center shadow-xl flex-shrink-0"
              style={{ background: 'oklch(1 0 0 / 18%)', backdropFilter: 'blur(8px)' }}>
              <User className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-lg font-black text-white">{currentUser?.name}</h2>
              <p className="text-sm text-white/70">{currentUser?.phone}</p>
              <div className="flex items-center gap-2 mt-1.5">
                <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                  style={{ background: 'oklch(1 0 0 / 18%)', color: 'white' }}>
                  <Sparkles className="w-3 h-3" />
                  {currentUser?.role === 'manager' ? 'مدیر ساختمان' : 'ساکن'}
                </span>
                {currentUser?.unit && (
                  <span className="text-[11px] text-white/80 px-2.5 py-0.5 rounded-full"
                    style={{ background: 'oklch(1 0 0 / 12%)' }}>
                    واحد {currentUser.unit}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ── Building info ── */}
        <div className="glass-card rounded-3xl p-4 animate-card animate-card-delay-2 flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, oklch(0.52 0.24 275 / 12%), oklch(0.5 0.26 295 / 8%))' }}>
            <Building2 className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1">
            <p className="font-bold text-foreground text-sm">ساختمان الهیه</p>
            <p className="text-xs text-muted-foreground">{toPersianNums(8)} واحد • {toPersianNums(5)} طبقه</p>
          </div>
        </div>

        {/* ── Theme toggle ── */}
        <div className="glass-card rounded-3xl p-4 animate-card animate-card-delay-3">
          <p className="text-sm font-bold text-foreground mb-3">ظاهر برنامه</p>
          <div className="grid grid-cols-3 gap-2">
            {themeOptions.map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                onClick={() => setTheme(value)}
                className={cn(
                  'flex flex-col items-center gap-2 py-3 px-2 rounded-2xl transition-all press-scale',
                  theme === value
                    ? 'btn-brand-gradient text-white shadow-lg shadow-primary/30'
                    : 'bg-muted text-muted-foreground'
                )}>
                <Icon className="w-4 h-4" />
                <span className="text-xs font-semibold">{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ── Menu items ── */}
        <div className="glass-card rounded-3xl divide-y divide-border animate-card animate-card-delay-4 overflow-hidden">
          {menuItems.map((item, i) => {
            const Icon = item.icon
            return (
              <button
                key={item.label}
                className={cn(
                  'w-full flex items-center gap-3 p-4 press-scale text-right',
                  i === 0 && 'rounded-t-3xl',
                  i === menuItems.length - 1 && 'rounded-b-3xl'
                )}>
                <div className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm"
                  style={{ background: item.color }}>
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-foreground">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.sub}</p>
                </div>
                <ChevronLeft className="w-4 h-4 text-muted-foreground rtl:rotate-180" />
              </button>
            )
          })}
        </div>

        {/* ── Logout ── */}
        <Button onClick={logout} variant="outline"
          className="w-full h-12 rounded-2xl text-destructive border-destructive/30 hover:bg-destructive/8 font-bold press-scale">
          <LogOut className="w-4 h-4 ml-2 rtl:rotate-180" />
          خروج از حساب
        </Button>

        <p className="text-center text-xs text-muted-foreground pb-2">
          کندو — نسخه {toPersianNums('1.0.0')}
        </p>
      </div>
    </div>
  )
}
