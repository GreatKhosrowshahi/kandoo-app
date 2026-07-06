import type { PaymentStatus, MaintenanceStatus } from '@/lib/types'
import { cn } from '@/lib/utils'

const paymentLabels: Record<PaymentStatus, string> = {
  paid: 'پرداخت شده',
  pending: 'در انتظار',
  overdue: 'معوق',
}

const maintenanceLabels: Record<MaintenanceStatus, string> = {
  new: 'جدید',
  in_progress: 'در حال بررسی',
  resolved: 'حل شده',
}

export function PaymentBadge({ status }: { status: PaymentStatus }) {
  return (
    <span className={cn(
      'inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold',
      status === 'paid' && 'status-paid',
      status === 'pending' && 'status-pending',
      status === 'overdue' && 'status-overdue',
    )}>
      <span className={cn(
        'h-1.5 w-1.5 rounded-full',
        status === 'paid' && 'bg-success',
        status === 'pending' && 'bg-warning',
        status === 'overdue' && 'bg-destructive',
      )} />
      {paymentLabels[status]}
    </span>
  )
}

export function MaintenanceBadge({ status }: { status: MaintenanceStatus }) {
  return (
    <span className={cn(
      'inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold',
      status === 'new' && 'bg-primary/10 text-primary',
      status === 'in_progress' && 'status-pending',
      status === 'resolved' && 'status-paid',
    )}>
      <span className={cn(
        'h-1.5 w-1.5 rounded-full',
        status === 'new' && 'bg-primary',
        status === 'in_progress' && 'bg-warning',
        status === 'resolved' && 'bg-success',
      )} />
      {maintenanceLabels[status]}
    </span>
  )
}
