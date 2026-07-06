import { useState, useEffect } from 'react'
import { useAppStore } from '@/store/app-store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { toPersianNums } from '@/lib/persian'
import { Shield, User, ChevronRight, Hexagon } from 'lucide-react'
import { cn } from '@/lib/utils'

type Step = 'splash' | 'phone' | 'role' | 'otp'

export function LoginScreen() {
  const login = useAppStore(s => s.login)
  const [step, setStep] = useState<Step>('splash')
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [selectedRole, setSelectedRole] = useState<'manager' | 'resident' | null>(null)

  useEffect(() => {
    if (step === 'splash') {
      const t = setTimeout(() => setStep('phone'), 1800)
      return () => clearTimeout(t)
    }
  }, [step])

  function handlePhoneSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (phone.length >= 10) setStep('role')
  }
  function handleRoleSelect(role: 'manager' | 'resident') {
    setSelectedRole(role)
    setStep('otp')
  }
  function handleOtpSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (otp.length >= 4) login(selectedRole === 'manager' ? '1' : '2')
  }

  // ── Splash screen ──
  if (step === 'splash') {
    return (
      <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
        style={{ background: 'linear-gradient(135deg, oklch(0.5 0.14 55) 0%, oklch(0.48 0.16 65) 35%, oklch(0.4 0.18 280) 100%)' }}>

        {/* Honeycomb pattern overlay */}
        <div className="absolute inset-0 honeycomb-pattern opacity-40" />

        {/* Floating hexagons */}
        <div className="absolute top-[15%] right-[20%] w-12 h-12 animate-float" style={{ animationDelay: '0s' }}>
          <Hexagon className="w-full h-full text-white/15" strokeWidth={1} />
        </div>
        <div className="absolute top-[25%] left-[15%] w-8 h-8 animate-float" style={{ animationDelay: '1s' }}>
          <Hexagon className="w-full h-full text-white/10" strokeWidth={1} />
        </div>
        <div className="absolute bottom-[20%] right-[15%] w-10 h-10 animate-float" style={{ animationDelay: '2s' }}>
          <Hexagon className="w-full h-full text-white/12" strokeWidth={1} />
        </div>

        {/* Logo */}
        <div className="relative z-10 flex flex-col items-center">
          <div className="relative mb-6 animate-logo-pulse">
            <div className="absolute inset-[-20px] rounded-[40px] opacity-40"
              style={{ background: 'radial-gradient(ellipse at center, oklch(0.9 0.15 70 / 50%) 0%, transparent 70%)' }} />
            <div className="w-28 h-28 rounded-[32px] flex items-center justify-center relative shadow-2xl"
              style={{
                background: 'linear-gradient(135deg, oklch(0.85 0.12 70) 0%, oklch(0.75 0.16 60) 100%)',
                boxShadow: '0 20px 60px oklch(0.7 0.16 60 / 40%)',
              }}>
              <Hexagon className="w-14 h-14 text-white" strokeWidth={1.2} />
            </div>
          </div>
          <h1 className="text-4xl font-black text-white tracking-tight mb-2">کندو</h1>
          <p className="text-sm text-white/70 font-medium">مدیریت هوشمند ساختمان</p>
        </div>

        {/* Loading dots */}
        <div className="absolute bottom-20 flex gap-2">
          {[0, 1, 2].map(i => (
            <div key={i} className="w-2 h-2 rounded-full bg-white/50"
              style={{
                animation: `floatY 1s ease-in-out ${i * 0.15}s infinite`,
              }} />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="relative min-h-screen flex flex-col overflow-hidden bg-hero-light">

      {/* ── Ambient orbs ── */}
      <div className="orb w-80 h-80 top-[-100px] right-[-80px]"
        style={{ background: 'oklch(0.78 0.14 70 / 30%)' }} />
      <div className="orb w-64 h-64 top-[80px] left-[-60px]"
        style={{ background: 'oklch(0.7 0.12 275 / 15%)' }} />
      <div className="orb w-48 h-48 bottom-[180px] right-[-40px]"
        style={{ background: 'oklch(0.75 0.13 55 / 18%)' }} />

      {/* ── Top branding ── */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 pt-16 pb-6 relative z-10">

        {/* Logo with glow */}
        <div className="relative mb-6">
          <div className="absolute inset-[-12px] rounded-[32px] opacity-25"
            style={{ background: 'radial-gradient(ellipse at center, oklch(0.72 0.16 70) 0%, transparent 70%)' }} />
          <div className="w-20 h-20 rounded-[26px] flex items-center justify-center relative shadow-xl"
            style={{
              background: 'linear-gradient(135deg, oklch(0.78 0.14 70) 0%, oklch(0.7 0.16 60) 100%)',
              boxShadow: '0 12px 40px oklch(0.7 0.16 60 / 30%)',
            }}>
            <Hexagon className="w-10 h-10 text-white" strokeWidth={1.3} />
          </div>
        </div>

        <div className="text-center mb-3">
          <h1 className="text-3xl font-black tracking-tight mb-1.5" style={{ color: 'oklch(0.18 0.02 50)' }}>
            کندو
          </h1>
          <p className="text-sm font-medium" style={{ color: 'oklch(0.5 0.03 60)' }}>
            مدیریت هوشمند ساختمان
          </p>
        </div>

        {/* Feature pills */}
        {step === 'phone' && (
          <div className="flex gap-2 flex-wrap justify-center mt-4 animate-card animate-card-delay-3">
            {['مدیریت مالی', 'تعمیرات', 'اعلان‌ها', 'ساکنین'].map(f => (
              <span key={f} className="glass-card px-3 py-1.5 rounded-full text-xs font-medium"
                style={{ color: 'oklch(0.5 0.03 60)' }}>
                {f}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* ── Bottom sheet ── */}
      <div className="relative z-10 rounded-t-[32px] px-6 pt-7 pb-12"
        style={{
          background: 'oklch(1 0 0 / 90%)',
          backdropFilter: 'blur(28px)',
          WebkitBackdropFilter: 'blur(28px)',
          borderTop: '1px solid oklch(1 0 0 / 60%)',
          boxShadow: '0 -8px 40px oklch(0.5 0.1 60 / 8%)',
        }}>

        {/* Step indicator */}
        <div className="flex justify-center gap-2 mb-6">
          {(['phone', 'role', 'otp'] as Step[]).map((s, i) => {
            const stepIndex = (['phone', 'role', 'otp'] as Step[]).indexOf(step)
            return (
              <div key={s} className={cn(
                'rounded-full transition-all duration-300',
                step === s ? 'w-7 h-2.5' : 'w-2.5 h-2.5',
                stepIndex > i ? 'bg-primary/40' : step === s ? 'bg-primary' : 'bg-border'
              )} />
            )
          })}
        </div>

        {/* ── Step: Phone ── */}
        {step === 'phone' && (
          <form onSubmit={handlePhoneSubmit} className="animate-card space-y-5">
            <div>
              <h2 className="text-2xl font-black mb-1" style={{ color: 'oklch(0.18 0.02 50)' }}>ورود به کندو</h2>
              <p className="text-sm" style={{ color: 'oklch(0.5 0.03 60)' }}>شماره موبایل خود را وارد کنید</p>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-semibold" style={{ color: 'oklch(0.3 0.04 50)' }}>شماره موبایل</label>
              <div className="relative">
                <Input
                  type="tel"
                  placeholder="۰۹۱۲۱۲۳۴۵۶۷"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className="h-13 text-base rounded-2xl border-0 text-right"
                  style={{ background: 'oklch(0.94 0.02 70)', fontSize: '16px', padding: '14px 16px' }}
                  dir="ltr"
                />
              </div>
            </div>
            <Button type="submit"
              className="w-full rounded-2xl btn-brand-gradient text-white font-bold text-base press-scale border-0"
              style={{ height: '52px', color: 'white' }}
              disabled={phone.length < 10}>
              دریافت کد تأیید
            </Button>
            <p className="text-xs text-center" style={{ color: 'oklch(0.6 0.02 60)' }}>
              با ورود، <span style={{ color: 'oklch(0.68 0.16 65)' }}>قوانین و مقررات</span> را می‌پذیرید
            </p>
          </form>
        )}

        {/* ── Step: Role ── */}
        {step === 'role' && (
          <div className="animate-card space-y-5">
            <button onClick={() => setStep('phone')}
              className="flex items-center gap-1 text-sm press-scale mb-1"
              style={{ color: 'oklch(0.5 0.03 60)' }}>
              <ChevronRight className="w-4 h-4" />
              بازگشت
            </button>
            <div>
              <h2 className="text-2xl font-black mb-1" style={{ color: 'oklch(0.18 0.02 50)' }}>نقش شما</h2>
              <p className="text-sm" style={{ color: 'oklch(0.5 0.03 60)' }}>
                شماره {toPersianNums(phone)} تأیید شد
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  role: 'manager' as const,
                  label: 'مدیر ساختمان',
                  sub: 'کنترل کامل',
                  icon: Shield,
                  gradient: 'linear-gradient(135deg, oklch(0.55 0.2 275), oklch(0.5 0.22 290))',
                  glow: 'oklch(0.55 0.2 275 / 18%)',
                },
                {
                  role: 'resident' as const,
                  label: 'ساکن',
                  sub: 'واحد مسکونی',
                  icon: User,
                  gradient: 'linear-gradient(135deg, oklch(0.72 0.16 70), oklch(0.68 0.18 55))',
                  glow: 'oklch(0.72 0.16 70 / 18%)',
                },
              ].map(({ role, label, sub, icon: Icon, gradient, glow }) => (
                <button
                  key={role}
                  onClick={() => handleRoleSelect(role)}
                  className="rounded-3xl p-5 flex flex-col items-center gap-3 press-scale text-center relative overflow-hidden"
                  style={{
                    background: 'oklch(0.96 0.015 70)',
                    border: '1px solid oklch(0.88 0.025 70)',
                    boxShadow: `0 4px 20px ${glow}`,
                  }}>
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg"
                    style={{ background: gradient }}>
                    <Icon className="w-7 h-7 text-white" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-bold text-sm" style={{ color: 'oklch(0.18 0.02 50)' }}>{label}</p>
                    <p className="text-xs mt-0.5" style={{ color: 'oklch(0.55 0.03 60)' }}>{sub}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── Step: OTP ── */}
        {step === 'otp' && (
          <form onSubmit={handleOtpSubmit} className="animate-card space-y-5">
            <button onClick={() => setStep('role')}
              className="flex items-center gap-1 text-sm press-scale mb-1"
              style={{ color: 'oklch(0.5 0.03 60)' }}>
              <ChevronRight className="w-4 h-4" />
              بازگشت
            </button>
            <div>
              <h2 className="text-2xl font-black mb-1" style={{ color: 'oklch(0.18 0.02 50)' }}>کد تأیید</h2>
              <p className="text-sm" style={{ color: 'oklch(0.5 0.03 60)' }}>
                کد ارسال شده به {toPersianNums(phone)} را وارد کنید
              </p>
            </div>

            {/* Role badge */}
            <div className="flex justify-center">
              <div className="inline-flex items-center gap-2 rounded-full px-4 py-2"
                style={{
                  background: selectedRole === 'manager'
                    ? 'oklch(0.55 0.2 275 / 10%)'
                    : 'oklch(0.72 0.16 70 / 10%)',
                  border: `1px solid ${selectedRole === 'manager' ? 'oklch(0.55 0.2 275 / 20%)' : 'oklch(0.72 0.16 70 / 20%)'}`,
                }}>
                {selectedRole === 'manager'
                  ? <Shield className="w-4 h-4" style={{ color: 'oklch(0.55 0.2 275)' }} />
                  : <User className="w-4 h-4" style={{ color: 'oklch(0.68 0.16 65)' }} />
                }
                <span className="text-sm font-semibold"
                  style={{ color: selectedRole === 'manager' ? 'oklch(0.55 0.2 275)' : 'oklch(0.68 0.16 65)' }}>
                  {selectedRole === 'manager' ? 'مدیر ساختمان' : 'ساکن'}
                </span>
              </div>
            </div>

            <Input
              type="number"
              placeholder="• • • • • •"
              value={otp}
              onChange={e => setOtp(e.target.value)}
              className="h-16 text-2xl text-center tracking-[0.6em] rounded-2xl border-0"
              style={{ background: 'oklch(0.94 0.02 70)', fontSize: '24px' }}
              dir="ltr"
              maxLength={6}
            />
            <Button type="submit"
              className="w-full rounded-2xl btn-brand-gradient text-white font-bold text-base press-scale border-0"
              style={{ height: '52px', color: 'white' }}
              disabled={otp.length < 4}>
              ورود به کندو
            </Button>
            <button type="button" className="w-full text-sm text-center py-1 press-scale"
              style={{ color: 'oklch(0.68 0.16 65)' }}>
              ارسال مجدد کد ({toPersianNums('00:48')})
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
