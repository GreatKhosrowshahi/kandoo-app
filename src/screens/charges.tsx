import { useAppStore } from '@/store/app-store'
import { mockCharges } from '@/lib/mock-data'
import { formatToman, toPersianNums } from '@/lib/persian'
import { ScreenHeader } from '@/components/kandoo/screen-header'
import { CreditCard, Download, Wallet, CheckCircle, Clock, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useState } from 'react'

export function ChargesScreen() {
  const currentUser = useAppStore(s => s.currentUser)
  const isManager = currentUser?.role === 'manager'

  const charges = isManager ? mockCharges : mockCharges.filter(c => c.unitId === 'u304')

  const totalPaid = charges.filter(c => c.status === 'paid').reduce((s, c) => s + c.amount, 0)
  const totalPending = charges.filter(c => c.status === 'pending').reduce((s, c) => s + c.amount, 0)
  const totalOverdue = charges.filter(c => c.status === 'overdue').reduce((s, c) => s + c.amount, 0)

  const [filter, setFilter] = useState<'all' | 'paid' | 'pending' | 'overdue'>('all')
  const filtered = filter === 'all' ? charges : charges.filter(c => c.status === filter)

  return (
    <div className="flex flex-col min-h-screen bg-background pb-24">
      <ScreenHeader
        title={isManager ? 'گزارش مالی' : 'شارژ و پرداخت'}
        subtitle={isManager ? 'مدیریت مالی ساختمان' : 'واحد ۳۰۴'}
      />

      <div className="px-5 space-y-5">

        {/* ── Summary hero card ── */}
        <div className="rounded-3xl p-5 relative overflow-hidden animate-card animate-card-delay-1 noise-overlay"
          style={{
            background: 'linear-gradient(135deg, oklch(0.46 0.26 270) 0%, oklch(0.42 0.25 300) 100%)',
          }}>
          <div className="absolute top-0 left-0 w-40 h-40 rounded-full bg-white/10 -translate-x-16 -translate-y-16 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-32 h-32 rounded-full bg-white/8 translate-x-12 translate-y-12 pointer-events-none" />

          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-white/70 text-xs mb-1">{isManager ? 'مجموع وصول شده' : 'پرداخت شده'}</p>
                <p className="text-2xl font-black text-white tracking-tight">{formatToman(totalPaid)}</p>
              </div>
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{ background: 'oklch(1 0 0 / 15%)' }}>
                <Wallet className="w-6 h-6 text-white" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-2xl p-3"
                style={{ background: 'oklch(0.7 0.17 72 / 20%)' }}>
                <p className="text-white/70 text-[10px] mb-0.5">در انتظار</p>
                <p className="text-sm font-bold text-white">{formatToman(totalPending)}</p>
              </div>
              <div className="rounded-2xl p-3"
                style={{ background: 'oklch(0.577 0.245 27 / 20%)' }}>
                <p className="text-white/70 text-[10px] mb-0.5">معوق</p>
                <p className="text-sm font-bold text-white">{formatToman(totalOverdue)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Filter tabs ── */}
        <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
          {[
            { key: 'all', label: 'همه', count: charges.length },
            { key: 'paid', label: 'پرداخت شده', count: charges.filter(c => c.status === 'paid').length },
            { key: 'pending', label: 'در انتظار', count: charges.filter(c => c.status === 'pending').length },
            { key: 'overdue', label: 'معوق', count: charges.filter(c => c.status === 'overdue').length },
          ].map(({ key, label, count }) => (
            <button
              key={key}
              onClick={() => setFilter(key as typeof filter)}
              className={cn(
                'px-3.5 py-2 rounded-2xl text-xs font-semibold transition-all press-scale whitespace-nowrap flex items-center gap-1.5',
                filter === key
                  ? 'btn-brand-gradient text-white shadow-lg shadow-primary/30'
                  : 'glass-card text-muted-foreground'
              )}>
              {label}
              <span className={cn(
                'text-[10px] rounded-full px-1.5 py-0.5',
                filter === key ? 'bg-white/20' : 'bg-muted'
              )}>
                {toPersianNums(count)}
              </span>
            </button>
          ))}
        </div>

        {/* ── Charges list ── */}
        <div className="space-y-3">
          {filtered.map((charge, i) => {
            const statusConfig = {
              paid: { icon: CheckCircle, color: 'oklch(0.62 0.16 162)', bg: 'oklch(0.62 0.16 162 / 12%)' },
              pending: { icon: Clock, color: 'oklch(0.7 0.17 72)', bg: 'oklch(0.7 0.17 72 / 12%)' },
              overdue: { icon: AlertCircle, color: 'oklch(0.577 0.245 27)', bg: 'oklch(0.577 0.245 27 / 12%)' },
            }[charge.status]
            const StatusIcon = statusConfig.icon

            return (
              <div key={charge.id}
                className={cn(
                  'glass-card rounded-3xl p-4 animate-card relative overflow-hidden',
                  `animate-card-delay-${Math.min(i + 1, 5)}`
                )}>
                {/* Status accent bar */}
                <div className="absolute top-0 right-0 w-1 h-full" style={{ background: statusConfig.color }} />

                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0"
                      style={{ background: statusConfig.bg }}>
                      <StatusIcon className="w-5 h-5" style={{ color: statusConfig.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-sm text-foreground">{charge.month}</span>
                        {isManager && charge.unitLabel && (
                          <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">{charge.unitLabel}</span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">{charge.description}</p>
                    </div>
                  </div>
                  <span className={cn(
                    'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold flex-shrink-0',
                    charge.status === 'paid' && 'status-paid',
                    charge.status === 'pending' && 'status-pending',
                    charge.status === 'overdue' && 'status-overdue',
                  )}>
                    <span className={cn(
                      'w-1.5 h-1.5 rounded-full',
                      charge.status === 'paid' && 'bg-success',
                      charge.status === 'pending' && 'bg-warning',
                      charge.status === 'overdue' && 'bg-destructive',
                    )} />
                    {charge.status === 'paid' ? 'پرداخت شده' : charge.status === 'pending' ? 'در انتظار' : 'معوق'}
                  </span>
                </div>

                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">مبلغ</p>
                    <p className="text-xl font-black text-foreground">{formatToman(charge.amount)}</p>
                  </div>
                  <div className="text-left">
                    <p className="text-xs text-muted-foreground">سررسید</p>
                    <p className="text-sm font-semibold text-foreground">{charge.dueDate}</p>
                    {charge.paidDate && (
                      <p className="text-xs text-success mt-0.5">پرداخت: {charge.paidDate}</p>
                    )}
                  </div>
                </div>

                {charge.status !== 'paid' && (
                  <div className="mt-3 pt-3 border-t border-border">
                    <Button className="w-full h-11 rounded-2xl btn-brand-gradient text-white text-sm font-bold press-scale border-0">
                      <CreditCard className="w-4 h-4 ml-2" />
                      پرداخت {formatToman(charge.amount)}
                    </Button>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* ── Download report ── */}
        {isManager && (
          <button className="w-full glass-card rounded-2xl p-4 flex items-center justify-center gap-2 press-scale text-muted-foreground hover:text-foreground transition-colors">
            <Download className="w-4 h-4" />
            <span className="text-sm font-medium">دانلود گزارش مالی</span>
          </button>
        )}
      </div>
    </div>
  )
}
