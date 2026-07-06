import { cn } from '@/lib/utils'
import React from 'react'

interface ScreenHeaderProps {
  title: string
  subtitle?: string
  right?: React.ReactNode
  className?: string
}

export function ScreenHeader({ title, subtitle, right, className }: ScreenHeaderProps) {
  return (
    <div className={cn('flex items-center justify-between px-5 pt-14 pb-4', className)}>
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">{title}</h1>
        {subtitle && <p className="text-sm text-muted-foreground mt-0.5">{subtitle}</p>}
      </div>
      {right && <div>{right}</div>}
    </div>
  )
}
