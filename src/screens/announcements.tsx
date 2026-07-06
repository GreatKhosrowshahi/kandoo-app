import { useAppStore } from '@/store/app-store'
import { ScreenHeader } from '@/components/kandoo/screen-header'
import { EmptyState } from '@/components/kandoo/empty-state'
import { Bell, Megaphone, AlertTriangle, X, CheckCircle, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { toPersianNums } from '@/lib/persian'

type View = 'list' | 'new' | 'detail'

export function AnnouncementsScreen() {
  const currentUser = useAppStore(s => s.currentUser)
  const announcements = useAppStore(s => s.announcements)
  const markRead = useAppStore(s => s.markAnnouncementRead)
  const isManager = currentUser?.role === 'manager'
  const [view, setView] = useState<View>('list')
  const [selected, setSelected] = useState<string | null>(null)
  const [newTitle, setNewTitle] = useState('')
  const [newBody, setNewBody] = useState('')
  const [urgency, setUrgency] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const selectedAnn = announcements.find(a => a.id === selected)
  const unreadCount = announcements.filter(a => !a.isRead).length

  function handleOpen(id: string) {
    setSelected(id)
    markRead(id)
    setView('detail')
  }

  function handleSend(e: React.FormEvent) {
    e.preventDefault()
    setNewTitle(''); setNewBody(''); setUrgency(false)
    setShowSuccess(true)
    setTimeout(() => { setShowSuccess(false); setView('list') }, 1800)
  }

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center pb-24 px-8">
        <div className="w-24 h-24 rounded-[32px] flex items-center justify-center mb-6 animate-card shadow-2xl"
          style={{ background: 'linear-gradient(135deg, oklch(0.62 0.16 162), oklch(0.55 0.18 150))', boxShadow: '0 12px 40px oklch(0.62 0.16 162 / 40%)' }}>
          <CheckCircle className="w-12 h-12 text-white" />
        </div>
        <h2 className="text-xl font-black text-foreground mb-2 animate-card animate-card-delay-1">اعلان ارسال شد!</h2>
        <p className="text-sm text-muted-foreground text-center animate-card animate-card-delay-2">
          اعلان شما به تمام ساکنین ارسال شد.
        </p>
      </div>
    )
  }

  if (view === 'new') {
    return (
      <div className="flex flex-col min-h-screen bg-background pb-24">
        <ScreenHeader
          title="اعلان جدید"
          subtitle="ارسال به تمام ساکنین"
          right={
            <button onClick={() => setView('list')}
              className="w-10 h-10 rounded-2xl bg-muted flex items-center justify-center press-scale">
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          }
        />
        <form onSubmit={handleSend} className="px-5 space-y-4">
          <div className="space-y-2">
            <Label className="text-sm font-semibold">عنوان اعلان</Label>
            <Input
              value={newTitle}
              onChange={e => setNewTitle(e.target.value)}
              placeholder="مثال: قطعی آب"
              className="h-12 rounded-2xl bg-card text-right border-0"
              required
            />
          </div>
          <div className="space-y-2">
            <Label className="text-sm font-semibold">متن اعلان</Label>
            <Textarea
              value={newBody}
              onChange={e => setNewBody(e.target.value)}
              placeholder="متن اعلان را بنویسید..."
              className="min-h-[160px] rounded-2xl bg-card text-right resize-none border-0"
              rows={7}
              required
            />
          </div>

          <button type="button" onClick={() => setUrgency(!urgency)}
            className={cn(
              'w-full rounded-2xl p-4 flex items-center gap-3 press-scale border transition-all',
              urgency ? 'border-destructive/50' : 'border-border bg-card'
            )}
            style={urgency ? { background: 'oklch(0.577 0.245 27 / 8%)' } : undefined}>
            <div className={cn('w-11 h-11 rounded-2xl flex items-center justify-center',
              urgency ? 'text-white' : 'bg-muted text-muted-foreground')}
              style={urgency ? { background: 'linear-gradient(135deg, oklch(0.577 0.245 27), oklch(0.55 0.22 25))' } : undefined}>
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div className="text-right flex-1">
              <p className={cn('text-sm font-bold', urgency ? 'text-destructive' : 'text-foreground')}>اعلان فوری</p>
              <p className="text-xs text-muted-foreground">با اطلاع‌رسانی فوری به همه ساکنین</p>
            </div>
            <div className={cn(
              'w-12 h-7 rounded-full transition-all flex items-center p-0.5',
              urgency ? 'justify-end bg-destructive' : 'justify-start bg-muted'
            )}>
              <div className="w-6 h-6 bg-white rounded-full shadow-sm" />
            </div>
          </button>

          <Button type="submit" disabled={!newTitle || !newBody}
            className="w-full h-13 rounded-2xl btn-brand-gradient text-white font-bold text-base press-scale border-0 shadow-lg shadow-primary/30"
            style={{ height: '52px' }}>
            <Megaphone className="w-4 h-4 ml-2" />
            ارسال به همه ساکنین
          </Button>
        </form>
      </div>
    )
  }

  if (view === 'detail' && selectedAnn) {
    return (
      <div className="flex flex-col min-h-screen bg-background pb-24">
        <ScreenHeader
          title="جزئیات اعلان"
          right={
            <button onClick={() => setView('list')}
              className="w-10 h-10 rounded-2xl bg-muted flex items-center justify-center press-scale">
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          }
        />
        <div className="px-5">
          <div className="glass-card rounded-3xl p-5 animate-card relative overflow-hidden">
            {selectedAnn.priority === 'urgent' && (
              <div className="flex items-center gap-2 mb-4 p-3 rounded-2xl"
                style={{ background: 'oklch(0.577 0.245 27 / 8%)' }}>
                <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, oklch(0.577 0.245 27), oklch(0.55 0.22 25))' }}>
                  <AlertTriangle className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm text-destructive font-bold">اعلان فوری</span>
              </div>
            )}
            <h2 className="text-xl font-black text-foreground mb-2">{selectedAnn.title}</h2>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-full btn-brand-gradient flex items-center justify-center">
                <Sparkles className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="text-xs text-muted-foreground">{selectedAnn.author}</span>
              <span className="text-muted-foreground">•</span>
              <span className="text-xs text-muted-foreground">{selectedAnn.createdAt}</span>
            </div>
            <p className="text-sm text-foreground leading-loose">{selectedAnn.body}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen bg-background pb-24">
      <ScreenHeader
        title="اعلان‌ها"
        subtitle={unreadCount > 0 ? `${toPersianNums(unreadCount)} پیام خوانده‌نشده` : 'همه خوانده شده'}
        right={
          isManager && (
            <button onClick={() => setView('new')}
              className="h-10 px-3.5 rounded-2xl btn-brand-gradient flex items-center gap-1.5 press-scale shadow-lg shadow-primary/30">
              <Megaphone className="w-4 h-4 text-white" />
              <span className="text-xs text-white font-bold">ارسال</span>
            </button>
          )
        }
      />

      <div className="px-5">
        {announcements.length === 0 ? (
          <EmptyState
            title="هیچ اعلانی وجود ندارد"
            description="اعلان‌های مدیریت اینجا نمایش داده می‌شوند"
            icon={<Bell className="w-7 h-7 text-muted-foreground" />}
          />
        ) : (
          <div className="space-y-3">
            {announcements.map((ann, i) => (
              <button
                key={ann.id}
                onClick={() => handleOpen(ann.id)}
                className={cn(
                  'w-full rounded-3xl p-4 text-right press-scale animate-card transition-all relative overflow-hidden',
                  `animate-card-delay-${Math.min(i + 1, 5)}`,
                  ann.priority === 'urgent'
                    ? 'border-2'
                    : 'glass-card',
                  !ann.isRead && 'border-primary/30'
                )}
                style={ann.priority === 'urgent' ? {
                  background: 'linear-gradient(135deg, oklch(0.577 0.245 27 / 6%), oklch(0.55 0.22 25 / 3%))',
                  borderColor: 'oklch(0.577 0.245 27 / 25%)',
                } : undefined}
              >
                <div className="flex items-start gap-3">
                  <div className={cn(
                    'w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md',
                    ann.priority === 'urgent' ? 'text-white' : 'bg-muted text-muted-foreground'
                  )}
                  style={ann.priority === 'urgent'
                    ? { background: 'linear-gradient(135deg, oklch(0.577 0.245 27), oklch(0.55 0.22 25))' }
                    : undefined}>
                    {ann.priority === 'urgent'
                      ? <AlertTriangle className="w-5 h-5" />
                      : <Bell className="w-5 h-5" />
                    }
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      {!ann.isRead && <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />}
                      <h3 className={cn('text-sm font-semibold text-foreground truncate', !ann.isRead && 'font-bold')}>
                        {ann.title}
                      </h3>
                      {ann.priority === 'urgent' && (
                        <span className="text-[10px] bg-destructive/12 text-destructive px-1.5 py-0.5 rounded-full font-bold flex-shrink-0">فوری</span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">{ann.body}</p>
                    <p className="text-[10px] text-muted-foreground mt-1.5">{ann.createdAt}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
