import { createFileRoute } from '@tanstack/react-router'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'

import {
  MuwasafatTag,
  NoPlan,
  PlanSkeleton,
  ProgressRing,
} from '@/components/tadbir/bits'
import { AppPage } from '@/components/tadbir/shell'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import {
  addDays,
  dailyItemId,
  dailyItems,
  dayKey,
  monthFromKey,
  monthKey,
  monthlyItemId,
  planMonthIndex,
  planQuarter,
  planYear,
  quarterLabel,
  toggleLog,
  toggleTask,
  updatePlan,
  usePlan,
  weekKey,
  weekStart,
  weeklyItemId,
  type Plan,
} from '@/lib/plan'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/rhythm')({
  head: () => ({ meta: [{ title: 'Rhythm · Tadbir' }] }),
  component: RhythmPage,
})

function RhythmPage() {
  const { ready, plan } = usePlan()
  return (
    <AppPage>
      {!ready ? (
        <PlanSkeleton />
      ) : plan ? (
        <Rhythm plan={plan} />
      ) : (
        <NoPlan title="Your daily amal grows from a 3-year plan" />
      )}
    </AppPage>
  )
}

function Rhythm({ plan }: { plan: Plan }) {
  const today = new Date()
  const month = planMonthIndex(plan, today)
  return (
    <div className="mx-auto max-w-content px-4 py-10 sm:px-6 lg:py-14">
      <div className="rise-in flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            {plan.name} · Month {month} of 36 · Year {planYear(month)}
          </p>
          <h1 className="mt-3 font-display text-5xl leading-[1.05] sm:text-6xl">
            Rhythm of amal
          </h1>
        </div>
        <p className="max-w-sm text-sm text-muted-foreground">
          Daily routine, weekly muhasabah, monthly review: small, consistent
          steps toward each 3-year goal.
        </p>
      </div>

      <Tabs defaultValue="daily" className="mt-8">
        <TabsList className="h-11 bg-muted p-1">
          <TabsTrigger value="daily" className="px-5">
            Daily
          </TabsTrigger>
          <TabsTrigger value="weekly" className="px-5">
            Weekly
          </TabsTrigger>
          <TabsTrigger value="monthly" className="px-5">
            Monthly
          </TabsTrigger>
        </TabsList>
        <TabsContent value="daily" className="mt-8">
          <Daily plan={plan} today={today} />
        </TabsContent>
        <TabsContent value="weekly" className="mt-8">
          <Weekly plan={plan} today={today} />
        </TabsContent>
        <TabsContent value="monthly" className="mt-8">
          <Monthly plan={plan} today={today} />
        </TabsContent>
      </Tabs>
    </div>
  )
}

/* ------------------------------------------------------------------ */

function CheckRow({
  checked,
  onToggle,
  children,
  meta,
}: {
  checked: boolean
  onToggle: () => void
  children: React.ReactNode
  meta?: React.ReactNode
}) {
  return (
    <label
      className={cn(
        'flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3 transition-colors motion-reduce:transition-none',
        checked
          ? 'border-primary/30 bg-secondary/70'
          : 'border-border bg-background hover:border-primary/40',
      )}
    >
      <Checkbox
        checked={checked}
        onCheckedChange={onToggle}
        className="mt-0.5 size-5 bg-background"
      />
      <span
        className={cn(
          'flex-1 text-[15px] leading-snug',
          checked && 'text-muted-foreground line-through decoration-gold/60',
        )}
      >
        {children}
      </span>
      {meta}
    </label>
  )
}

const dayRatio = (plan: Plan, key: string, total: number) =>
  total ? (plan.dailyLog[key]?.length ?? 0) / total : 0

function Daily({ plan, today }: { plan: Plan; today: Date }) {
  const [offset, setOffset] = useState(0)
  const day = addDays(today, -offset)
  const key = dayKey(day)
  const items = dailyItems(plan)
  const done = new Set(plan.dailyLog[key] ?? [])
  const ratio = items.length ? done.size / items.length : 0
  const last7 = Array.from({ length: 7 }, (_, i) => addDays(today, i - 6))

  return (
    <div className="grid gap-8 lg:grid-cols-[18rem_minmax(0,1fr)]">
      <aside className="space-y-6 lg:sticky lg:top-8 lg:self-start">
        <div className="rounded-3xl border border-border bg-card p-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            {offset === 0
              ? 'Today'
              : day.toLocaleDateString('en-GB', { weekday: 'long' })}
          </p>
          <p className="mt-1 font-display text-3xl">
            {day.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}
          </p>
          <ProgressRing
            value={ratio}
            size={120}
            stroke={9}
            label="Daily amal complete"
            className="mt-5 [&>span]:text-xl"
          />
          <p className="mt-3 text-sm text-muted-foreground tabular-nums">
            {done.size} of {items.length} amal done
          </p>
        </div>

        <div className="rounded-3xl border border-border bg-card p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            Last seven days
          </p>
          <div className="mt-4 grid grid-cols-7 gap-1.5">
            {last7.map((d, i) => {
              const k = dayKey(d)
              const r = dayRatio(plan, k, items.length)
              const sel = 6 - i === offset
              return (
                <button
                  key={k}
                  type="button"
                  onClick={() => setOffset(6 - i)}
                  aria-pressed={sel}
                  aria-label={`${d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short' })}: ${Math.round(r * 100)}% done`}
                  className={cn(
                    'flex flex-col items-center gap-1.5 rounded-lg py-1.5 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none',
                    sel ? 'bg-secondary' : 'hover:bg-secondary/60',
                  )}
                >
                  <span className="relative h-14 w-3 overflow-hidden rounded-full bg-muted">
                    <span
                      className="absolute inset-x-0 bottom-0 rounded-full bg-primary"
                      style={{ height: `${r * 100}%` }}
                    />
                  </span>
                  <span className="text-[10px] font-semibold uppercase text-muted-foreground">
                    {d.toLocaleDateString('en-GB', { weekday: 'narrow' })}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </aside>

      <div className="space-y-6">
        {plan.goals.map((g) => (
          <section
            key={g.id}
            className="rounded-3xl border border-border bg-card p-5 sm:p-6"
          >
            <MuwasafatTag id={g.muwasafatId} />
            <div className="mt-4 space-y-2">
              {g.daily.map((title, i) => {
                const id = dailyItemId(g.id, i)
                return (
                  <CheckRow
                    key={id}
                    checked={done.has(id)}
                    onToggle={() => toggleLog('dailyLog', key, id)}
                  >
                    {title}
                  </CheckRow>
                )
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */

function Weekly({ plan, today }: { plan: Plan; today: Date }) {
  const [offset, setOffset] = useState(0)
  const start = addDays(weekStart(today), -7 * offset)
  const key = weekKey(start)
  const end = addDays(start, 6)
  const done = new Set(plan.weeklyLog[key] ?? [])
  const weeklyTotal = plan.goals.reduce((n, g) => n + g.weekly.length, 0)
  const quarter = planQuarter(planMonthIndex(plan, start))
  const dueTasks = plan.goals.flatMap((g) =>
    g.projects.flatMap((p) =>
      p.tasks
        .filter((t) => t.quarter <= quarter)
        .map((t) => ({ ...t, project: p.title, goal: g })),
    ),
  )
  const openDue = dueTasks.filter((t) => !t.done)
  const items = dailyItems(plan)
  const range = `${start.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })} – ${end.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}`

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card px-5 py-4">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon-sm"
            aria-label="Previous week"
            disabled={offset >= 12}
            onClick={() => setOffset((o) => o + 1)}
          >
            <ChevronLeft />
          </Button>
          <Button
            variant="outline"
            size="icon-sm"
            aria-label="Next week"
            disabled={offset === 0}
            onClick={() => setOffset((o) => o - 1)}
          >
            <ChevronRight />
          </Button>
          <span className="ml-2 font-semibold">
            {offset === 0 ? 'This week' : range}
          </span>
          {offset === 0 && (
            <span className="text-sm text-muted-foreground">{range}</span>
          )}
        </div>
        <div
          className="flex items-center gap-1.5"
          aria-label="Daily amal this week"
        >
          {Array.from({ length: 7 }, (_, i) => {
            const d = addDays(start, i)
            const r = dayRatio(plan, dayKey(d), items.length)
            return (
              <span
                key={i}
                title={`${d.toLocaleDateString('en-GB', { weekday: 'short' })}: ${Math.round(r * 100)}%`}
                className="size-6 rounded-md border border-border"
                style={{
                  background: `color-mix(in oklab, var(--primary) ${Math.round(r * 100)}%, var(--background))`,
                }}
              />
            )
          })}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="space-y-6">
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-3xl">Weekly tasks</h2>
            <span className="text-sm tabular-nums text-muted-foreground">
              {done.size} of {weeklyTotal}
            </span>
          </div>
          {plan.goals.map((g) => (
            <section
              key={g.id}
              className="rounded-3xl border border-border bg-card p-5 sm:p-6"
            >
              <MuwasafatTag id={g.muwasafatId} />
              <div className="mt-4 space-y-2">
                {g.weekly.map((title, i) => {
                  const id = weeklyItemId(g.id, i)
                  return (
                    <CheckRow
                      key={id}
                      checked={done.has(id)}
                      onToggle={() => toggleLog('weeklyLog', key, id)}
                    >
                      {title}
                    </CheckRow>
                  )
                })}
              </div>
            </section>
          ))}
        </div>

        <div className="space-y-6">
          <section className="rounded-3xl border border-border bg-card p-5 sm:p-6">
            <h2 className="font-display text-2xl">Project tasks due</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Open tasks scheduled up to {quarterLabel(quarter)}.
            </p>
            {openDue.length === 0 ? (
              <p className="mt-5 rounded-xl bg-secondary/60 px-4 py-6 text-center text-sm text-muted-foreground">
                Alhamdulillah, nothing due. Every task up to this quarter is
                done.
              </p>
            ) : (
              <div className="mt-4 space-y-2">
                {openDue.map((t) => (
                  <CheckRow
                    key={t.id}
                    checked={t.done}
                    onToggle={() => toggleTask(t.id)}
                    meta={
                      <span
                        className={cn(
                          'shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold tabular-nums',
                          t.quarter < quarter
                            ? 'bg-destructive/10 text-destructive'
                            : 'bg-accent text-accent-foreground',
                        )}
                      >
                        {quarterLabel(t.quarter)}
                      </span>
                    }
                  >
                    {t.title}
                    <span className="mt-0.5 block text-xs text-muted-foreground">
                      {t.project}
                    </span>
                  </CheckRow>
                ))}
              </div>
            )}
          </section>

          <Reflection key={key} plan={plan} weekKey={key} />
        </div>
      </div>
    </div>
  )
}

function Reflection({ plan, weekKey: key }: { plan: Plan; weekKey: string }) {
  const saved = plan.reflections[key] ?? ''
  const [text, setText] = useState(saved)
  const dirty = text.trim() !== saved.trim()
  return (
    <section className="rounded-3xl border border-border bg-primary p-5 text-primary-foreground sm:p-6">
      <h2 className="font-display text-2xl">Weekly muhasabah</h2>
      <ul className="mt-2 space-y-1 text-sm text-primary-foreground/75">
        <li>What went well, and what should I thank Allah for?</li>
        <li>Where did I fall short, and what got in the way?</li>
        <li>One thing to change next week.</li>
      </ul>
      <form
        className="mt-4 space-y-3"
        onSubmit={(e) => {
          e.preventDefault()
          updatePlan((p) => {
            p.reflections[key] = text.trim()
            return p
          })
          toast.success('Muhasabah saved.')
        }}
      >
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={5}
          maxLength={2000}
          aria-label="Weekly muhasabah notes"
          placeholder="Write a few honest lines…"
          className="border-white/15 bg-white/10 text-primary-foreground placeholder:text-primary-foreground/50"
        />
        <Button
          type="submit"
          disabled={!dirty}
          className="bg-gold-soft text-ink-deep hover:bg-gold-soft/90"
        >
          Save muhasabah
        </Button>
      </form>
    </section>
  )
}

/* ------------------------------------------------------------------ */

function Monthly({ plan, today }: { plan: Plan; today: Date }) {
  const key = monthKey(today)
  const month = planMonthIndex(plan, today)
  const year = planYear(month)
  const done = new Set(plan.monthlyLog[key] ?? [])
  const start = monthFromKey(plan.startMonth)
  const monthName = today.toLocaleDateString('en-GB', {
    month: 'long',
    year: 'numeric',
  })

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <div className="space-y-6">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-3xl">{monthName}</h2>
          <span className="text-sm tabular-nums text-muted-foreground">
            {done.size} of {plan.goals.length} achieved
          </span>
        </div>
        {plan.goals.map((g) => {
          const id = monthlyItemId(g.id)
          return (
            <section
              key={g.id}
              className="rounded-3xl border border-border bg-card p-5 sm:p-6"
            >
              <MuwasafatTag id={g.muwasafatId} />
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                Toward year {year}: {g.achievements[year - 1]}
              </p>
              <div className="mt-3">
                <CheckRow
                  checked={done.has(id)}
                  onToggle={() => toggleLog('monthlyLog', key, id)}
                >
                  {g.monthly[year - 1]}
                </CheckRow>
              </div>
            </section>
          )
        })}
      </div>

      <div className="space-y-6">
        <section className="rounded-3xl border border-border bg-card p-5 sm:p-6">
          <h2 className="font-display text-2xl">36 months at a glance</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Share of monthly achievements reached each month.
          </p>
          <div className="mt-5 space-y-3">
            {[1, 2, 3].map((y) => (
              <div key={y} className="flex items-center gap-3">
                <span className="w-12 shrink-0 text-xs font-semibold text-muted-foreground">
                  Year {y}
                </span>
                <div className="grid flex-1 grid-cols-12 gap-1">
                  {Array.from({ length: 12 }, (_, i) => {
                    const idx = (y - 1) * 12 + i + 1
                    const d = new Date(
                      start.getFullYear(),
                      start.getMonth() + idx - 1,
                      1,
                    )
                    const r = plan.goals.length
                      ? (plan.monthlyLog[monthKey(d)]?.length ?? 0) /
                        plan.goals.length
                      : 0
                    const future = idx > month
                    return (
                      <span
                        key={idx}
                        title={`${d.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}${future ? '' : `: ${Math.round(r * 100)}%`}`}
                        className={cn(
                          'aspect-square rounded-[3px] border',
                          idx === month ? 'border-gold' : 'border-transparent',
                          future && 'bg-muted-foreground/10',
                        )}
                        style={
                          future
                            ? undefined
                            : {
                                background: `color-mix(in oklab, var(--primary) ${Math.round(15 + r * 85)}%, var(--background))`,
                              }
                        }
                      />
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-border bg-accent/60 p-5 sm:p-6">
          <h2 className="font-display text-2xl">Monthly review</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Sit together at the end of the month, as a person, family or team.
          </p>
          <ol className="mt-4 space-y-3 text-sm">
            {[
              ['Goals', 'Which monthly achievements did we reach?'],
              [
                'Obstacles',
                'What got in the way, and what is within our control?',
              ],
              [
                'Resources',
                'What time, money, people or knowledge do we need?',
              ],
              [
                'Progress',
                'Is the year achievement still realistic? Adjust with shura.',
              ],
            ].map(([t, q], i) => (
              <li key={t} className="flex gap-3">
                <span className="font-display text-xl leading-none text-gold">
                  {i + 1}
                </span>
                <span>
                  <span className="font-semibold">{t}.</span> {q}
                </span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  )
}
