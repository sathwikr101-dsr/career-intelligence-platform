import { cn } from '@/lib/utils'

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn('h-9 w-9 shrink-0', className)} aria-hidden="true">
      <defs>
        <linearGradient id="brand-coral" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff9b7a" />
          <stop offset="100%" stopColor="#e86545" />
        </linearGradient>
      </defs>
      <path d="M20 2.5 35 11.25v17.5L20 37.5 5 28.75v-17.5L20 2.5Z" fill="url(#brand-coral)" />
      <path d="M24.5 13.5a8.5 8.5 0 1 0 0 13" fill="none" stroke="#0b1220" strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="24.5" cy="20" r="2.2" fill="#0b1220" />
    </svg>
  )
}

export function Brand({
  className,
  markClassName,
  textClassName,
  subtitle,
}: {
  className?: string
  markClassName?: string
  textClassName?: string
  subtitle?: string
}) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <BrandMark className={markClassName} />
      <span className="flex flex-col leading-none">
        <span className={cn('text-[17px] font-bold tracking-tight text-foreground', textClassName)}>
          CareerTech<span className="text-primary">.AI</span>
        </span>
        {subtitle && (
          <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            {subtitle}
          </span>
        )}
      </span>
    </span>
  )
}
