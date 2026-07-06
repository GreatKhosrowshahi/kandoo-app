import { useAppStore } from '@/store/app-store'
import { StatCard } from '@/components/kandoo/stat-card'
import { formatToman, toPersianNums } from '@/lib/persian'
import { mockFinancialData, mockMaintenance, mockUnits } from '@/lib/mock-data'
import {
  TrendingUp, TrendingDown, Percent, Wrench, Users,
  ChevronLeft, Bell, AlertCircle, ArrowUpRight
} from 'lucide-react'
import { AreaChart, Area, XAxis, ResponsiveContainer, Tooltip } from 'recharts'
import { cn } from '@/lib/utils'

export function ManagerDashboard() {
  const currentUser = useAppStore(s => s.currentUser)
  const announcements = useAppStore(s => s.announcements)
  const unreadCount = announcements.filter(a => !a.isRead).length
  const newMaintenance = mockMaintenance.filter(r => r.status === 'new').length
  const setActiveTab = useAppStore(s => s.setActiveTab)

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
                مدیر ساختمان الهیه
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

        {/* Balance hero card */}
        <div className="relative rounded-3xl p-5 noise-overlay"
          style={{
            background: 'oklch(1 0 0 / 12%)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid oklch(1 0 0 / 18%)',
          }}>
          <div className="flex items-start justify-between mb-3">
            <div>
              <p className="text-white/70 text-xs mb-1">موجودی صندوق</p>
              <p className="text-3xl font-black text-white tracking-tight">{formatToman(mockFinancialData.balance)}</p>
            </div>
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
              style={{ background: 'oklch(1 0 0 / 15%)' }}>
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-1 rounded-full px-2 py-0.5"
              style={{ background: 'oklch(0.62 0.16 162 / 25%)' }}>
              <ArrowUpRight className="w-3 h-3 text-green-200" />
              <span className="text-xs text-green-200 font-semibold">+{toPersianNums('12')}٪</span>
            </div>
            <span className="text-xs text-white/60">نسبت به ماه قبل</span>
          </div>
        </div>
      </div>

      <div className="px-5 pt-5 space-y-5">

        {/* ── Stat cards ── */}
        <div className="grid grid-cols-2 gap-3">
          <StatCard label="درآمد تیر" value={formatToman(mockFinancialData.monthlyIncome)}
            icon={<TrendingUp className="w-4 h-4" />} color="success" animDelay={50} />
          <StatCard label="هزینه تیر" value={formatToman(mockFinancialData.monthlyExpenses)}
            icon={<TrendingDown className="w-4 h-4" />} color="warning" animDelay={100} />
          <StatCard label="نرخ وصول" value={`${toPersianNums(mockFinancialData.collectionRate)}٪`}
            subValue="از مجموع واحدها"
            icon={<Percent className="w-4 h-4" />} color="indigo" animDelay={150} />
          <StatCard label="کل واحدها" value={toPersianNums(mockUnits.length)}
            subValue={`${toPersianNums(mockUnits.filter(u => u.status === 'occupied').length)} اشغال`}
            icon={<Users className="w-4 h-4" />} color="default" animDelay={200} />
        </div>

        {/* ── Alert banner ── */}
        {newMaintenance > 0 && (
          <button
            onClick={() => setActiveTab('maintenance')}
            className="w-full rounded-2xl p-4 flex items-center gap-3 press-scale animate-card animate-card-delay-3 relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, oklch(0.7 0.17 72 / 12%), oklch(0.68 0.15 70 / 6%))',
              border: '1px solid oklch(0.7 0.17 72 / 25%)',
            }}>
            <div className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, oklch(0.7 0.17 72), oklch(0.65 0.2 60))' }}>
              <AlertCircle className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 text-right">
              <p className="text-sm font-bold text-foreground">{toPersianNums(newMaintenance)} درخواست تعمیراتی جدید</p>
              <p className="text-xs text-muted-foreground">نیاز به بررسی دارد</p>
            </div>
            <ChevronLeft className="w-4 h-4 text-muted-foreground rtl:rotate-180" />
          </button>
        )}

        {/* ── Income area chart ── */}
        <div className="glass-card rounded-3xl p-5 animate-card animate-card-delay-3 relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-foreground">روند مالی</h3>
              <p className="text-xs text-muted-foreground mt-0.5">درآمد و هزینه ۴ ماه اخیر</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-sm" style={{ background: 'var(--success)' }} />
                <span className="text-xs text-muted-foreground">درآمد</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-sm" style={{ background: 'var(--warning)' }} />
                <span className="text-xs text-muted-foreground">هزینه</span>
              </div>
            </div>
          </div>
          <div className="h-40 -mx-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockFinancialData.monthlyData} margin={{ top: 5, right: 5, left: 5, bottom: 0 }}>
                <defs>
                  <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--success)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="var(--success)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--warning)" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="var(--warning)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" tick={{ fontSize: 10, fontFamily: 'Vazirmatn Variable', fill: 'var(--muted-foreground)' }}
                  axisLine={false} tickLine={false} dy={8} />
                <Tooltip
                  contentStyle={{
                    fontFamily: 'Vazirmatn Variable', fontSize: 11, borderRadius: 16,
                    border: '1px solid var(--border)', background: 'var(--popover)',
                    color: 'var(--popover-foreground)', boxShadow: '0 8px 24px oklch(0 0 0 / 12%)',
                  }}
                  formatter={(v) => [formatToman(Number(v ?? 0)), '']}
                />
                <Area type="monotone" dataKey="income" stroke="var(--success)" strokeWidth={2.5}
                  fill="url(#incomeGrad)" dot={false} />
                <Area type="monotone" dataKey="expense" stroke="var(--warning)" strokeWidth={2.5}
                  fill="url(#expenseGrad)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ── Recent maintenance ── */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-foreground">درخواست‌های اخیر</h3>
            <button onClick={() => setActiveTab('maintenance')}
              className="text-xs text-primary press-scale flex items-center gap-1">
              همه
              <ChevronLeft className="w-3 h-3 rtl:rotate-180" />
            </button>
          </div>
          <div className="space-y-2.5">
            {mockMaintenance.slice(0, 3).map((req, i) => (
              <div key={req.id}
                className={cn('glass-card rounded-2xl p-4 flex items-start gap-3 animate-card', `animate-card-delay-${i + 2}`)}>
                <div className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, oklch(0.52 0.24 275 / 12%), oklch(0.5 0.26 295 / 8%))' }}>
                  <Wrench className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-foreground truncate">{req.title}</p>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">واحد {req.unit}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className={cn(
                      'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold',
                      req.status === 'new' && 'status-pending',
                      req.status === 'in_progress' && 'status-pending',
                      req.status === 'resolved' && 'status-paid',
                    )}>
                      {req.status === 'new' ? 'جدید' : req.status === 'in_progress' ? 'در حال بررسی' : 'حل شده'}
                    </span>
                    <span className="text-xs text-muted-foreground">{req.createdAt}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Units ── */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-foreground">وضعیت واحدها</h3>
            <button className="text-xs text-primary press-scale flex items-center gap-1">
              مشاهده همه
              <ChevronLeft className="w-3 h-3 rtl:rotate-180" />
            </button>
          </div>
          <div className="glass-card rounded-3xl divide-y divide-border overflow-hidden">
            {mockUnits.slice(0, 4).map((unit, i) => {
              const status = unit.status === 'vacant' ? 'pending' : i % 3 === 0 ? 'overdue' : 'paid'
              return (
                <div key={unit.id} className="p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, oklch(0.52 0.24 275 / 12%), oklch(0.5 0.26 295 / 8%))' }}>
                    <span className="text-xs font-black text-primary">{unit.number}</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-foreground">{unit.resident ?? 'خالی'}</p>
                    <p className="text-xs text-muted-foreground">طبقه {toPersianNums(unit.floor)} • {toPersianNums(unit.area)} متر</p>
                  </div>
                  <span className={cn(
                    'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold',
                    status === 'paid' && 'status-paid',
                    status === 'pending' && 'status-pending',
                    status === 'overdue' && 'status-overdue',
                  )}>
                    <span className={cn(
                      'w-1.5 h-1.5 rounded-full',
                      status === 'paid' && 'bg-success',
                      status === 'pending' && 'bg-warning',
                      status === 'overdue' && 'bg-destructive',
                    )} />
                    {status === 'paid' ? 'پرداخت شده' : status === 'pending' ? 'در انتظار' : 'معوق'}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
