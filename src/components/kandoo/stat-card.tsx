import { cn } from '@/lib/utils'

interface StatCardProps {
  label: string
  value: string
  subValue?: string
  icon: React.ReactNode
  color?: 'brand' | 'success' | 'warning' | 'indigo' | 'default'
  className?: string
  animDelay?: number
}

export function StatCard({ label, value, subValue, icon, color = 'default', className, animDelay = 0 }: StatCardProps) {
  return (
    <div
      className={cn(
        'rounded-3xl p-4 flex flex-col gap-3 relative overflow-hidden animate-card',
        color === 'brand' && 'stat-card-brand',
        color === 'success' && 'stat-card-success',
        color === 'warning' && 'stat-card-warning',
        color === 'indigo' && 'stat-card-indigo',
        color === 'default' && 'glass-card',
        className
      )}
      style={{ animationDelay: `${animDelay}ms`, opacity: 0 }}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-muted-foreground">{label}</span>
        <div className={cn(
          'w-10 h-10 rounded-2xl flex items-center justify-center shadow-sm',
          color === 'brand' && 'btn-brand-gradient text-white',
          color === 'success' && 'text-white',
          color === 'warning' && 'text-white',
          color === 'indigo' && 'text-white',
          color === 'default' && 'bg-muted text-muted-foreground',
        )}
        style={
          color === 'success' ? { background: 'linear-gradient(135deg, oklch(0.6 0.14 165), oklch(0.55 0.16 155))' }
          : color === 'warning' ? { background: 'linear-gradient(135deg, oklch(0.7 0.17 55), oklch(0.68 0.18 45))' }
          : color === 'indigo' ? { background: 'linear-gradient(135deg, oklch(0.55 0.2 275), oklch(0.5 0.22 290))' }
          : undefined
        }>
          {icon}
        </div>
      </div>
      <div>
        <p className="text-xl font-black tracking-tight text-foreground leading-tight">{value}</p>
        {subValue && <p className="text-xs text-muted-foreground mt-1">{subValue}</p>}
      </div>
    </div>
  )
}
