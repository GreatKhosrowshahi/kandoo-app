import { useAppStore } from '@/store/app-store'
import { formatToman, toPersianNums } from '@/lib/persian'
import { mockCharges, mockFacilities } from '@/lib/mock-data'
import { Bell, CreditCard, Wrench, Calendar, ChevronLeft, CheckCircle, Clock, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

export function ResidentDashboard() {
  const currentUser = useAppStore(s => s.currentUser)
  const announcements = useAppStore(s => s.announcements)
  const maintenanceRequests = useAppStore(s => s.maintenanceRequests)
  const setActiveTab = useAppStore(s => s.setActiveTab)
  const unreadCount = announcements.filter(a => !a.isRead).length

  const myCharges = mockCharges.filter(c => c.unitId === 'u304')
  const latestCharge = myCharges[0]
  const myRequests = maintenanceRequests.filter(r => r.unit === '۳۰۴')

  // Payment progress: 2 of 4 paid
  const paidCount = myCharges.filter(c => c.status === 'paid').length
  const totalCount = myCharges.length
  const progressPct = (paidCount / totalCount) * 100
  const circumference = 2 * Math.PI * 28
  const dashOffset = circumference - (progressPct / 100) * circumference

  return (
    <div className="flex flex-col min-h-screen bg-background pb-24">

      {/* ── Hero header ── */}
      <div className="bg-brand-gradient px-5 pt-14 pb-10 relative">
        <div className="absolute top-0 left-0 w-48 h-48 rounded-full bg-white/8 -translate-x-20 -translate-y-20 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-40 h-40 rounded-full bg-white/8 translate-x-16 translate-y-16 pointer-events-none" />

        <div className="relative flex items-start justify-between mb-6">
          <div>
            <p className="text-white/70 text-sm mb-1">سلام،</p>
            <h1 className="text-2xl font-black text-white tracking-tight">{currentUser?.name}</h1>
            <div className="flex items-center gap-2 mt-2">
              <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold"
                style={{ background: 'oklch(1 0 0 / 15%)', color: 'white' }}>
                <span className="w-1.5 h-1.5 rounded-full bg-green-300" />
                واحد {currentUser?.unit} • ساختمان الهیه
              </span>
            </div>
          </div>
          <div className="relative">
            <button onClick={() => setActiveTab('announcements')}
              className="w-11 h-11 rounded-2xl flex items-center justify-center press-scale"
              style={{ background: 'oklch(1 0 0 / 15%)', backdropFilter: 'blur(8px)' }}>
              <Bell className="w-5 h-5 text-white" />
            </button>
            {unreadCount > 0 && (
              <span className="absolute -top-1 -left-1 w-5 h-5 rounded-full bg-warning text-warning-foreground text-[10px] font-bold flex items-center justify-center border-2 border-primary">
                {toPersianNums(unreadCount)}
              </span>
            )}
          </div>
        </div>

        {/* ── Current charge + progress ring ── */}
        {latestCharge && (
          <div className="relative rounded-3xl p-5 noise-overlay flex items-center gap-4"
            style={{
              background: 'oklch(1 0 0 / 12%)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid oklch(1 0 0 / 18%)',
            }}>
            <div className="flex-1 min-w-0">
              <p className="text-white/70 text-xs mb-1">شارج ماه جاری</p>
              <p className="text-2xl font-black text-white tracking-tight">{formatToman(latestCharge.amount)}</p>
              <p className="text-xs text-white/60 mt-1">{latestCharge.month} • سررسید {latestCharge.dueDate}</p>
              {latestCharge.status !== 'paid' && (
                <button onClick={() => setActiveTab('charges')}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold press-scale"
                  style={{ background: 'white', color: 'oklch(0.46 0.26 270)' }}>
                  <CreditCard className="w-3.5 h-3.5" />
                  پرداخت آنلاین
                </button>
              )}
              {latestCharge.status === 'paid' && (
                <div className="mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold"
                  style={{ background: 'oklch(0.62 0.16 162 / 25%)', color: 'oklch(0.85 0.12 162)' }}>
                  <CheckCircle className="w-3.5 h-3.5" />
                  پرداخت شده
                </div>
              )}
            </div>

            {/* Progress ring */}
            <div className="relative w-20 h-20 flex-shrink-0">
              <svg className="w-20 h-20 -rotate-90" viewBox="0 0 64 64">
                <circle cx="32" cy="32" r="28" fill="none" stroke="oklch(1 0 0 / 15%)" strokeWidth="6" />
                <circle cx="32" cy="32" r="28" fill="none" stroke="white" strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  className="progress-ring-circle"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-lg font-black text-white leading-none">{toPersianNums(paidCount)}</span>
                <span className="text-[10px] text-white/60">از {toPersianNums(totalCount)}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="px-5 pt-5 space-y-5">

        {/* ── Quick actions ── */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'پرداخت شارژ', sub: 'ماه جاری', icon: CreditCard, tab: 'charges',
              gradient: 'linear-gradient(135deg, oklch(0.52 0.24 275), oklch(0.48 0.26 295))' },
            { label: 'درخواست تعمیر', sub: 'ثبت خرابی', icon: Wrench, tab: 'maintenance',
              gradient: 'linear-gradient(135deg, oklch(0.52 0.18 162), oklch(0.48 0.16 150))' },
            { label: 'اعلان‌ها', sub: `${toPersianNums(unreadCount)} جدید`, icon: Bell, tab: 'announcements',
              gradient: 'linear-gradient(135deg, oklch(0.7 0.17 72), oklch(0.65 0.2 60))' },
            { label: 'رزرو فضا', sub: 'امکانات مشترک', icon: Calendar, tab: 'facilities',
              gradient: 'linear-gradient(135deg, oklch(0.6 0.2 305), oklch(0.55 0.22 290))' },
          ].map(({ label, sub, icon: Icon, tab, gradient }, i) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                'glass-card rounded-3xl p-4 flex items-center gap-3 press-scale animate-card text-right',
                `animate-card-delay-${i + 1}`
              )}>
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg"
                style={{ background: gradient }}>
                <Icon className="w-6 h-6 text-white" strokeWidth={1.8} />
              </div>
              <div className="min-w-0">
                <p className="font-bold text-sm text-foreground">{label}</p>
                <p className="text-xs text-muted-foreground">{sub}</p>
              </div>
            </button>
          ))}
        </div>

        {/* ── My maintenance requests ── */}
        {myRequests.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-foreground">درخواست‌های من</h3>
              <button onClick={() => setActiveTab('maintenance')}
                className="text-xs text-primary press-scale flex items-center gap-1">
                همه
                <ChevronLeft className="w-3 h-3 rtl:rotate-180" />
              </button>
            </div>
            <div className="space-y-2.5">
              {myRequests.slice(0, 2).map((req, i) => (
                <div key={req.id}
                  className={cn('glass-card rounded-2xl p-4 flex items-center gap-3 animate-card', `animate-card-delay-${i + 2}`)}>
                  <div className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, oklch(0.52 0.18 162 / 12%), oklch(0.48 0.16 150 / 8%))' }}>
                    <Wrench className="w-4 h-4 text-success" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-foreground truncate">{req.title}</p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <Clock className="w-3 h-3 text-muted-foreground" />
                      <p className="text-xs text-muted-foreground">{req.updatedAt}</p>
                    </div>
                  </div>
                  <span className={cn(
                    'rounded-full px-2.5 py-1 text-[11px] font-semibold flex-shrink-0',
                    req.status === 'new' && 'status-pending',
                    req.status === 'in_progress' && 'status-pending',
                    req.status === 'resolved' && 'status-paid',
                  )}>
                    {req.status === 'new' ? 'جدید' : req.status === 'in_progress' ? 'در حال بررسی' : 'حل شده'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Facilities ── */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-foreground">امکانات مشترک</h3>
            <span className="text-xs text-muted-foreground">{toPersianNums(mockFacilities.filter(f => f.available).length)} آزاد</span>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-5 px-5" style={{ scrollbarWidth: 'none' }}>
            {mockFacilities.map((f, i) => (
              <div key={f.id}
                className={cn(
                  'glass-card rounded-3xl p-4 flex-shrink-0 w-32 flex flex-col items-center gap-2.5 animate-card',
                  `animate-card-delay-${i + 1}`
                )}>
                <div className={cn(
                  'w-12 h-12 rounded-2xl flex items-center justify-center shadow-md',
                  f.available
                    ? 'text-white'
                    : 'bg-muted text-muted-foreground'
                )}
                style={f.available ? { background: 'linear-gradient(135deg, oklch(0.52 0.18 162), oklch(0.48 0.16 150))' } : undefined}>
                  <Calendar className="w-6 h-6" strokeWidth={1.8} />
                </div>
                <p className="text-xs font-bold text-foreground text-center leading-tight">{f.name}</p>
                <span className={cn(
                  'text-[10px] rounded-full px-2.5 py-0.5 font-semibold',
                  f.available ? 'status-paid' : 'status-pending'
                )}>
                  {f.available ? 'آزاد' : 'اشغال'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Announcements preview ── */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-foreground flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-primary" />
              آخرین اعلان‌ها
            </h3>
            <button onClick={() => setActiveTab('announcements')}
              className="text-xs text-primary press-scale flex items-center gap-1">
              همه
              <ChevronLeft className="w-3 h-3 rtl:rotate-180" />
            </button>
          </div>
          <div className="space-y-2.5">
            {announcements.slice(0, 2).map((ann, i) => (
              <div key={ann.id}
                className={cn(
                  'glass-card rounded-2xl p-4 flex gap-3 animate-card',
                  `animate-card-delay-${i + 1}`,
                  !ann.isRead && 'border-primary/30'
                )}>
                {!ann.isRead && <div className="w-2 h-2 rounded-full bg-primary mt-1.5 flex-shrink-0" />}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className={cn('text-sm font-semibold text-foreground truncate', !ann.isRead && 'font-bold')}>
                      {ann.title}
                    </p>
                    {ann.priority === 'urgent' && (
                      <span className="text-[10px] bg-destructive/12 text-destructive px-1.5 py-0.5 rounded-full font-bold flex-shrink-0">فوری</span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2 leading-relaxed">{ann.body}</p>
                  <p className="text-[10px] text-muted-foreground mt-1.5">{ann.createdAt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
