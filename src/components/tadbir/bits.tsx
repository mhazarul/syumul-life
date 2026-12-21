import { Link } from '@tanstack/react-router'
import { Compass, Sparkles } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { MUWASAFAT_BY_ID, type MuwasafatId } from '@/lib/muwasafat'
import { savePlan } from '@/lib/plan'
import { buildSamplePlan } from '@/lib/sample'
import { cn } from '@/lib/utils'

export function MuwasafatTag({
  id,
  className,
}: {
  id: MuwasafatId
  className?: string
}) {
  const m = MUWASAFAT_BY_ID[id]
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <span className="grid size-9 shrink-0 place-items-center rounded-full border border-gold/50 font-display text-lg text-gold">
        {m.number}
      </span>
      <div className="min-w-0 leading-tight">
        <div className="truncate text-sm font-semibold">{m.name}</div>
        <div className="truncate text-xs text-muted-foreground">
          {m.meaning}
        </div>
      </div>
      <span
        lang="ar"
        dir="rtl"
        className="font-arabic ml-auto hidden text-xl text-primary/70 sm:block"
      >
        {m.arabic}
      </span>
    </div>
  )
}

export function ProgressRing({
  value,
  size = 56,
  stroke = 5,
  label,
  className,
}: {
  value: number
  size?: number
  stroke?: number
  label: string
  className?: string
}) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const pct = Math.max(0, Math.min(1, value))
  return (
    <div
      className={cn('relative inline-grid place-items-center', className)}
      style={{ width: size, height: size }}
      role="img"
      aria-label={`${label}: ${Math.round(pct * 100)}%`}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          className="text-muted"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
          className="text-primary transition-[stroke-dashoffset] duration-500 motion-reduce:transition-none"
        />
      </svg>
      <span className="absolute text-xs font-semibold tabular-nums">
        {Math.round(pct * 100)}%
      </span>
    </div>
  )
}

export function PlanSkeleton() {
  return (
    <div className="mx-auto max-w-content space-y-6 px-4 py-12 sm:px-6">
      <Skeleton className="h-10 w-2/3 max-w-lg" />
      <Skeleton className="h-5 w-1/2 max-w-md" />
      <div className="grid gap-4 md:grid-cols-3">
        <Skeleton className="h-28" />
        <Skeleton className="h-28" />
        <Skeleton className="h-28" />
      </div>
      <Skeleton className="h-64" />
      <Skeleton className="h-64" />
    </div>
  )
}

export function NoPlan({ title }: { title: string }) {
  return (
    <div className="mx-auto max-w-content px-4 py-16 sm:px-6 sm:py-24">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 sm:p-12">
        <div className="bg-khatam pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-70 [mask-image:linear-gradient(to_left,black,transparent)]" />
        <div className="relative max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            Nothing planned yet
          </p>
          <h1 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-muted-foreground">
            Your plan grows from a short muhasabah: twenty reflections across
            the 10 Muwasafat. It takes about eight minutes, and you can change
            every goal afterwards.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/assessment">
                <Compass /> Begin the muhasabah
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => savePlan(buildSamplePlan())}
            >
              <Sparkles /> Explore a sample family plan
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
