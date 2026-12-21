import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'
import {
  CalendarDays,
  MoreHorizontal,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react'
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import { MUWASAFAT, SCOPES } from '@/lib/muwasafat'
import {
  addTask,
  formatMonth,
  goalTaskProgress,
  monthFromKey,
  planMonthIndex,
  planQuarter,
  planTaskProgress,
  planYear,
  quarterLabel,
  savePlan,
  toggleTask,
  usePlan,
  type Goal,
  type Plan,
  type Project,
} from '@/lib/plan'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/plan')({
  head: () => ({ meta: [{ title: '3-year plan · Tadbir' }] }),
  component: PlanPage,
})

function PlanPage() {
  const { ready, plan } = usePlan()
  return (
    <AppPage>
      {!ready ? (
        <PlanSkeleton />
      ) : plan ? (
        <PlanView plan={plan} />
      ) : (
        <NoPlan title="Your 3-year plan begins with muhasabah" />
      )}
    </AppPage>
  )
}

function PlanView({ plan }: { plan: Plan }) {
  const navigate = useNavigate()
  const [resetOpen, setResetOpen] = useState(false)
  const month = planMonthIndex(plan)
  const year = planYear(month)
  const quarter = planQuarter(month)
  const start = monthFromKey(plan.startMonth)
  const end = new Date(start.getFullYear(), start.getMonth() + 35, 1)
  const progress = planTaskProgress(plan)

  return (
    <>
      <section className="bg-khatam border-b border-border">
        <div className="mx-auto max-w-content px-4 py-10 sm:px-6 lg:py-14">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="rise-in max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                {SCOPES[plan.scope].label} plan · {formatMonth(start)} –{' '}
                {formatMonth(end)}
              </p>
              <h1 className="mt-3 font-display text-5xl leading-[1.05] sm:text-6xl">
                {plan.name}
              </h1>
              {plan.intention && (
                <p className="mt-4 border-l-2 border-gold pl-4 italic text-muted-foreground">
                  {plan.intention}
                </p>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Button asChild>
                <Link to="/rhythm">
                  <CalendarDays /> Today&apos;s rhythm
                </Link>
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="Plan options"
                  >
                    <MoreHorizontal />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem
                    onSelect={() => void navigate({ to: '/assessment' })}
                  >
                    <RotateCcw /> Retake the muhasabah
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="text-destructive focus:text-destructive"
                    onSelect={() => setResetOpen(true)}
                  >
                    <Trash2 /> Delete this plan
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4">
            <Stat label="Plan month" value={`${month}`} suffix="of 36" />
            <Stat
              label="Current phase"
              value={`Year ${year}`}
              suffix={quarterLabel(quarter)}
            />
            <Stat
              label="Goals"
              value={`${plan.goals.length}`}
              suffix="priority muwasafat"
            />
            <div className="flex items-center gap-4 bg-card p-5">
              <ProgressRing
                value={progress.pct}
                label="Project tasks complete"
              />
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Tasks done
                </dt>
                <dd className="mt-1 text-sm tabular-nums">
                  {progress.done} of {progress.total}
                </dd>
              </div>
            </div>
          </dl>

          <Timeline month={month} start={start} />
        </div>
      </section>

      <div className="mx-auto grid max-w-content gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="space-y-8">
          {plan.goals.map((g, i) => (
            <GoalCard
              key={g.id}
              goal={g}
              year={year}
              quarter={quarter}
              index={i}
            />
          ))}
        </div>
        <Profile plan={plan} />
      </div>

      <Dialog open={resetOpen} onOpenChange={setResetOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete this plan?</DialogTitle>
            <DialogDescription>
              Your goals, tasks and rhythm history for &ldquo;{plan.name}&rdquo;
              will be removed from this device. This can&apos;t be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setResetOpen(false)}>
              Keep plan
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                setResetOpen(false)
                savePlan(null)
                toast('Plan deleted.')
              }}
            >
              Delete plan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

function Stat({
  label,
  value,
  suffix,
}: {
  label: string
  value: string
  suffix: string
}) {
  return (
    <div className="bg-card p-5">
      <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </dt>
      <dd className="mt-1 flex items-baseline gap-2">
        <span className="font-display text-4xl leading-none">{value}</span>
        <span className="text-sm text-muted-foreground">{suffix}</span>
      </dd>
    </div>
  )
}

function Timeline({ month, start }: { month: number; start: Date }) {
  return (
    <div className="mt-8" aria-label={`Month ${month} of 36`} role="img">
      <div className="grid grid-cols-3 gap-3">
        {[1, 2, 3].map((y) => (
          <div key={y}>
            <div className="mb-2 flex justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              <span className={cn(planYear(month) === y && 'text-primary')}>
                Year {y}
              </span>
              <span className="hidden sm:inline">
                {formatMonth(
                  new Date(
                    start.getFullYear(),
                    start.getMonth() + (y - 1) * 12,
                    1,
                  ),
                )}
              </span>
            </div>
            <div className="grid grid-cols-12 gap-0.5">
              {Array.from({ length: 12 }, (_, i) => {
                const idx = (y - 1) * 12 + i + 1
                return (
                  <span
                    key={idx}
                    className={cn(
                      'h-2.5 rounded-[2px]',
                      idx < month
                        ? 'bg-primary/70'
                        : idx === month
                          ? 'bg-gold ring-2 ring-gold/30'
                          : 'bg-muted-foreground/15',
                    )}
                  />
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function GoalCard({
  goal,
  year,
  quarter,
  index,
}: {
  goal: Goal
  year: 1 | 2 | 3
  quarter: number
  index: number
}) {
  const progress = goalTaskProgress(goal)
  return (
    <article
      className="rise-in overflow-hidden rounded-3xl border border-border bg-card"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="flex items-start gap-4 border-b border-border p-6">
        <div className="min-w-0 flex-1">
          <MuwasafatTag id={goal.muwasafatId} />
          <h2 className="mt-4 font-display text-3xl leading-tight">
            {goal.title}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground tabular-nums">
            Level {goal.current} today → {goal.target} by the end of year 3
          </p>
        </div>
        <ProgressRing value={progress.pct} label={`${goal.title} tasks`} />
      </div>

      <div className="grid border-b border-border sm:grid-cols-3">
        {goal.achievements.map((a, i) => {
          const y = i + 1
          const now = y === year
          return (
            <div
              key={a}
              className={cn(
                'relative border-border p-5 sm:border-l sm:first:border-l-0 [&:not(:first-child)]:border-t sm:[&:not(:first-child)]:border-t-0',
                now && 'bg-secondary/70',
                y < year && 'text-muted-foreground',
              )}
            >
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em]">
                <span className="text-gold">Year {y} achievement</span>
                {now && (
                  <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] text-primary-foreground">
                    Now
                  </span>
                )}
              </div>
              <p className="mt-2 text-[15px] leading-snug">{a}</p>
            </div>
          )
        })}
      </div>

      <div className="grid gap-6 p-6 md:grid-cols-2">
        {goal.projects.map((p) => (
          <ProjectBlock key={p.id} project={p} quarter={quarter} />
        ))}
      </div>

      <div className="grid gap-px border-t border-border bg-border sm:grid-cols-3">
        <Cadence label="Monthly achievement" items={[goal.monthly[year - 1]]} />
        <Cadence label="Weekly tasks" items={goal.weekly} />
        <Cadence label="Daily amal" items={goal.daily} />
      </div>
    </article>
  )
}

function Cadence({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="bg-background/60 p-5">
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
        {label}
      </p>
      <ul className="mt-2 space-y-1 text-sm">
        {items.map((it) => (
          <li key={it} className="flex gap-2">
            <span className="mt-2 size-1 shrink-0 rounded-full bg-gold" />
            {it}
          </li>
        ))}
      </ul>
    </div>
  )
}

function ProjectBlock({
  project,
  quarter,
}: {
  project: Project
  quarter: number
}) {
  const [adding, setAdding] = useState(false)
  const [title, setTitle] = useState('')
  const done = project.tasks.filter((t) => t.done).length
  const tasks = [...project.tasks].sort((a, b) => a.quarter - b.quarter)

  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-semibold">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Project ·{' '}
          </span>
          {project.title}
        </h3>
        <span className="text-xs tabular-nums text-muted-foreground">
          {done}/{project.tasks.length}
        </span>
      </div>
      <ul className="mt-3 space-y-1">
        {tasks.map((t) => {
          const overdue = !t.done && t.quarter < quarter
          const due = !t.done && t.quarter === quarter
          return (
            <li key={t.id}>
              <label className="flex cursor-pointer items-start gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-secondary/60 motion-reduce:transition-none">
                <Checkbox
                  checked={t.done}
                  onCheckedChange={() => toggleTask(t.id)}
                  className="mt-0.5 bg-background"
                />
                <span
                  className={cn(
                    'flex-1 text-sm leading-snug',
                    t.done &&
                      'text-muted-foreground line-through decoration-gold/60',
                  )}
                >
                  {t.title}
                </span>
                <span
                  className={cn(
                    'shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold tabular-nums',
                    overdue
                      ? 'bg-destructive/10 text-destructive'
                      : due
                        ? 'bg-accent text-accent-foreground'
                        : 'text-muted-foreground',
                  )}
                >
                  {quarterLabel(t.quarter)}
                </span>
              </label>
            </li>
          )
        })}
      </ul>
      {adding ? (
        <form
          className="mt-2 flex gap-2 px-2"
          onSubmit={(e) => {
            e.preventDefault()
            const value = title.trim()
            if (!value) return
            addTask(project.id, value, quarter)
            setTitle('')
            setAdding(false)
          }}
        >
          <Input
            autoFocus
            value={title}
            maxLength={120}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Escape' && setAdding(false)}
            placeholder="New task for this quarter"
            aria-label={`New task for ${project.title}`}
            className="h-8 bg-background text-sm"
          />
          <Button type="submit" size="sm" disabled={!title.trim()}>
            Add
          </Button>
        </form>
      ) : (
        <Button
          variant="ghost"
          size="sm"
          className="mt-1 text-muted-foreground"
          onClick={() => setAdding(true)}
        >
          <Plus /> Add task
        </Button>
      )}
    </div>
  )
}

function Profile({ plan }: { plan: Plan }) {
  const focus = new Set(plan.goals.map((g) => g.muwasafatId))
  return (
    <aside className="lg:sticky lg:top-8 lg:self-start">
      <div className="rounded-3xl border border-border bg-card p-5">
        <h2 className="font-display text-2xl">Muwasafat profile</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Today and three-year hope, from your muhasabah.
        </p>
        <ul className="mt-5 space-y-3.5">
          {MUWASAFAT.map((m) => {
            const p = plan.profile[m.id]
            const left = ((p.current - 1) / 4) * 100
            const right = ((p.target - 1) / 4) * 100
            return (
              <li key={m.id}>
                <div className="flex items-baseline justify-between gap-2 text-xs">
                  <span
                    className={cn(
                      'truncate',
                      focus.has(m.id)
                        ? 'font-semibold'
                        : 'text-muted-foreground',
                    )}
                  >
                    {m.number}. {m.name}
                  </span>
                  <span className="shrink-0 tabular-nums text-muted-foreground">
                    {p.current} → {p.target}
                  </span>
                </div>
                <div
                  className="relative mt-1.5 h-1.5 rounded-full bg-muted"
                  role="img"
                  aria-label={`${m.name}: today ${p.current}, in three years ${p.target}`}
                >
                  <div
                    className={cn(
                      'absolute inset-y-0 rounded-full',
                      focus.has(m.id) ? 'bg-primary' : 'bg-primary/30',
                    )}
                    style={{
                      left: `${left}%`,
                      width: `${Math.max(2, right - left)}%`,
                    }}
                  />
                </div>
              </li>
            )
          })}
        </ul>
        <p className="mt-5 border-t border-border pt-4 text-xs text-muted-foreground">
          Bold rows are this plan&apos;s priorities.
        </p>
      </div>
    </aside>
  )
}
