import { useState } from 'react'
import { useAppStore } from '@/store/app-store'
import { EmptyState } from '@/components/kandoo/empty-state'
import { ScreenHeader } from '@/components/kandoo/screen-header'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Wrench, Plus, X, Camera, CheckCircle, Droplets, Zap, Cog,
  Building, Users, Package, Clock, CheckCircle2, Circle, ChevronLeft
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { toPersianNums } from '@/lib/persian'

type View = 'list' | 'new' | 'success'

const CATEGORIES = [
  { value: 'لوله‌کشی', icon: Droplets, class: 'cat-plumbing' },
  { value: 'برق', icon: Zap, class: 'cat-electric' },
  { value: 'مکانیکی', icon: Cog, class: 'cat-mechanic' },
  { value: 'عمومی', icon: Building, class: 'cat-public' },
  { value: 'مشترک', icon: Users, class: 'cat-shared' },
  { value: 'سایر', icon: Package, class: 'cat-other' },
]

function getCategoryConfig(category: string) {
  return CATEGORIES.find(c => c.value === category) ?? CATEGORIES[CATEGORIES.length - 1]
}

export function MaintenanceScreen() {
  const currentUser = useAppStore(s => s.currentUser)
  const maintenanceRequests = useAppStore(s => s.maintenanceRequests)
  const addRequest = useAppStore(s => s.addMaintenanceRequest)
  const updateStatus = useAppStore(s => s.updateMaintenanceStatus)

  const isManager = currentUser?.role === 'manager'
  const [view, setView] = useState<View>('list')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('')
  const [filter, setFilter] = useState<'all' | 'new' | 'in_progress' | 'resolved'>('all')

  const myRequests = isManager
    ? maintenanceRequests
    : maintenanceRequests.filter(r => r.unit === '۳۰۴')
  const filtered = filter === 'all' ? myRequests : myRequests.filter(r => r.status === filter)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title || !category) return
    addRequest({
      title, description, category,
      submittedBy: currentUser?.name ?? '',
      unit: currentUser?.unit ?? '۳۰۴',
      hasPhoto: false,
    })
    setTitle(''); setDescription(''); setCategory('')
    setView('success')
    setTimeout(() => setView('list'), 2000)
  }

  if (view === 'success') {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center pb-24 px-8">
        <div className="w-24 h-24 rounded-[32px] flex items-center justify-center mb-6 animate-card shadow-2xl"
          style={{ background: 'linear-gradient(135deg, oklch(0.62 0.16 162), oklch(0.55 0.18 150))', boxShadow: '0 12px 40px oklch(0.62 0.16 162 / 40%)' }}>
          <CheckCircle className="w-12 h-12 text-white" />
        </div>
        <h2 className="text-xl font-black text-foreground mb-2 animate-card animate-card-delay-1">درخواست ثبت شد!</h2>
        <p className="text-sm text-muted-foreground text-center animate-card animate-card-delay-2 leading-relaxed">
          درخواست تعمیراتی شما با موفقیت ثبت شد و در اسرع وقت بررسی خواهد شد.
        </p>
      </div>
    )
  }

  if (view === 'new') {
    return (
      <div className="flex flex-col min-h-screen bg-background pb-24">
        <ScreenHeader
          title="درخواست جدید"
          subtitle="ثبت خرابی یا نقص"
          right={
            <button onClick={() => setView('list')}
              className="w-10 h-10 rounded-2xl bg-muted flex items-center justify-center press-scale">
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          }
        />
        <form onSubmit={handleSubmit} className="px-5 space-y-4">
          <div className="space-y-2">
            <Label className="text-sm font-semibold">عنوان مشکل</Label>
            <Input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="مثال: خرابی آسانسور"
              className="h-12 rounded-2xl bg-card text-right border-0"
              required
            />
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-semibold">دسته‌بندی</Label>
            <div className="grid grid-cols-3 gap-2">
              {CATEGORIES.map(({ value, icon: Icon, class: cls }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setCategory(value)}
                  className={cn(
                    'rounded-2xl p-3 flex flex-col items-center gap-2 press-scale transition-all border',
                    category === value
                      ? 'border-primary shadow-lg shadow-primary/20'
                      : 'border-border bg-card'
                  )}>
                  <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center', cls)}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <span className={cn('text-xs font-medium', category === value ? 'text-primary' : 'text-muted-foreground')}>{value}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-semibold">توضیحات</Label>
            <Textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="توضیح دهید مشکل چیست..."
              className="min-h-[120px] rounded-2xl bg-card text-right resize-none border-0"
              rows={5}
            />
          </div>

          <button type="button"
            className="w-full rounded-2xl p-5 flex flex-col items-center gap-2 border-2 border-dashed border-border press-scale bg-card">
            <div className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center">
              <Camera className="w-6 h-6 text-muted-foreground" />
            </div>
            <span className="text-sm font-medium text-muted-foreground">افزودن عکس (اختیاری)</span>
          </button>

          <Button type="submit" disabled={!title || !category}
            className="w-full h-13 rounded-2xl btn-brand-gradient text-white font-bold text-base press-scale border-0 shadow-lg shadow-primary/30"
            style={{ height: '52px' }}>
            ثبت درخواست
          </Button>
        </form>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen bg-background pb-24">
      <ScreenHeader
        title={isManager ? 'درخواست‌های تعمیراتی' : 'درخواست‌های من'}
        subtitle={isManager ? `${toPersianNums(myRequests.length)} درخواست` : 'پیگیری وضعیت'}
      />

      <div className="px-5 space-y-4">

        {/* ── Filter tabs ── */}
        <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
          {[
            { key: 'all', label: 'همه', count: myRequests.length },
            { key: 'new', label: 'جدید', count: myRequests.filter(r => r.status === 'new').length },
            { key: 'in_progress', label: 'در حال بررسی', count: myRequests.filter(r => r.status === 'in_progress').length },
            { key: 'resolved', label: 'حل شده', count: myRequests.filter(r => r.status === 'resolved').length },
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

        {filtered.length === 0 ? (
          <EmptyState
            title="هنوز درخواستی ثبت نشده"
            description="با زدن دکمه + درخواست تعمیراتی جدید ثبت کنید"
            icon={<Wrench className="w-7 h-7 text-muted-foreground" />}
            action={
              !isManager && (
                <Button onClick={() => setView('new')}
                  className="rounded-2xl btn-brand-gradient text-white font-bold press-scale border-0">
                  درخواست جدید
                </Button>
              )
            }
          />
        ) : (
          <div className="space-y-3">
            {filtered.map((req, i) => {
              const cat = getCategoryConfig(req.category)
              const CatIcon = cat.icon
              const statusConfig = {
                new: { label: 'جدید', icon: Circle, color: 'oklch(0.52 0.24 275)', bg: 'oklch(0.52 0.24 275 / 12%)' },
                in_progress: { label: 'در حال بررسی', icon: Clock, color: 'oklch(0.7 0.17 72)', bg: 'oklch(0.7 0.17 72 / 12%)' },
                resolved: { label: 'حل شده', icon: CheckCircle2, color: 'oklch(0.62 0.16 162)', bg: 'oklch(0.62 0.16 162 / 12%)' },
              }[req.status]
              const StatusIcon = statusConfig.icon

              return (
                <div key={req.id}
                  className={cn('glass-card rounded-3xl p-4 animate-card', `animate-card-delay-${Math.min(i + 1, 5)}`)}>
                  <div className="flex items-start gap-3 mb-3">
                    <div className={cn('w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md', cat.class)}>
                      <CatIcon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-bold text-foreground text-sm">{req.title}</h3>
                        {req.hasPhoto && <Camera className="w-3.5 h-3.5 text-muted-foreground" />}
                      </div>
                      {isManager && (
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {req.submittedBy} • واحد {req.unit}
                        </p>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold flex-shrink-0"
                      style={{ background: statusConfig.bg, color: statusConfig.color }}>
                      <StatusIcon className="w-3 h-3" />
                      {statusConfig.label}
                    </span>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-3">{req.description}</p>

                  <div className="flex items-center justify-between pt-3 border-t border-border">
                    <div className="flex items-center gap-2">
                      <span className="text-xs bg-muted text-muted-foreground px-2.5 py-1 rounded-full font-medium">
                        {req.category}
                      </span>
                      <span className="text-xs text-muted-foreground">{req.createdAt}</span>
                    </div>
                    {isManager && req.status !== 'resolved' && (
                      <button
                        onClick={() => updateStatus(req.id, req.status === 'new' ? 'in_progress' : 'resolved')}
                        className="text-xs text-primary font-bold press-scale flex items-center gap-1">
                        {req.status === 'new' ? 'شروع بررسی' : 'علامت‌گذاری حل شد'}
                        <ChevronLeft className="w-3 h-3 rtl:rotate-180" />
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* FAB for resident */}
        {!isManager && (
          <div className="fixed bottom-24 right-5 z-40">
            <button onClick={() => setView('new')}
              className="w-14 h-14 rounded-2xl btn-brand-gradient flex items-center justify-center press-scale shadow-xl shadow-primary/40">
              <Plus className="w-6 h-6 text-white" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

