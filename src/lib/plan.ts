import { useSyncExternalStore } from 'react'

import {
  MUWASAFAT,
  MUWASAFAT_BY_ID,
  type MuwasafatId,
  type Scope,
} from '@/lib/muwasafat'

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export interface Answers {
  scope: Scope
  name: string
  intention: string
  /** Two 1–5 ratings per muwasafat */
  ratings: Record<MuwasafatId, [number, number]>
  /** Desired level (1–5) after three years */
  targets: Record<MuwasafatId, number>
  priorities: MuwasafatId[]
}

export interface Task {
  id: string
  title: string
  /** Quarter of the 3-year plan, 1–12 */
  quarter: number
  done: boolean
}

export interface Project {
  id: string
  title: string
  tasks: Task[]
}

export interface Goal {
  id: string
  muwasafatId: MuwasafatId
  title: string
  current: number
  target: number
  achievements: [string, string, string]
  projects: Project[]
  monthly: [string, string, string]
  weekly: string[]
  daily: string[]
}

export interface Plan {
  version: 1
  scope: Scope
  name: string
  intention: string
  createdAt: string
  /** First month of the plan, YYYY-MM */
  startMonth: string
  profile: Record<MuwasafatId, { current: number; target: number }>
  goals: Goal[]
  /** Completed rhythm items, keyed by period then item id */
  dailyLog: Record<string, string[]>
  weeklyLog: Record<string, string[]>
  monthlyLog: Record<string, string[]>
  /** Weekly muhasabah notes keyed by week */
  reflections: Record<string, string>
}

/* ------------------------------------------------------------------ */
/* Scoring                                                             */
/* ------------------------------------------------------------------ */

export function currentLevel(pair: [number, number]) {
  return Math.round(((pair[0] + pair[1]) / 2) * 10) / 10
}

/** Muwasafat ordered by growth gap (largest first), lower current first on ties */
export function rankByGap(answers: Pick<Answers, 'ratings' | 'targets'>) {
  return [...MUWASAFAT]
    .map((m) => {
      const current = currentLevel(answers.ratings[m.id])
      const target = answers.targets[m.id]
      return { id: m.id, current, target, gap: target - current }
    })
    .sort((a, b) => b.gap - a.gap || a.current - b.current)
}

export function suggestedPriorities(
  answers: Pick<Answers, 'ratings' | 'targets'>,
  count = 3,
) {
  return rankByGap(answers)
    .slice(0, count)
    .map((r) => r.id)
}

/* ------------------------------------------------------------------ */
/* Plan generation                                                     */
/* ------------------------------------------------------------------ */

// Project 1 carries year one; project 2 builds through year two and three.
const TASK_QUARTERS = [
  [1, 2, 4],
  [5, 7, 9],
]

export function generatePlan(answers: Answers, now = new Date()): Plan {
  const profile = Object.fromEntries(
    MUWASAFAT.map((m) => [
      m.id,
      {
        current: currentLevel(answers.ratings[m.id]),
        target: answers.targets[m.id],
      },
    ]),
  ) as Plan['profile']

  const goals: Goal[] = answers.priorities.map((id) => {
    const t = MUWASAFAT_BY_ID[id].templates[answers.scope]
    return {
      id,
      muwasafatId: id,
      title: t.goal,
      current: profile[id].current,
      target: profile[id].target,
      achievements: t.years,
      projects: t.projects.map((p, pi) => ({
        id: `${id}-p${pi + 1}`,
        title: p.title,
        tasks: p.tasks.map((title, ti) => ({
          id: `${id}-p${pi + 1}-t${ti + 1}`,
          title,
          quarter: TASK_QUARTERS[pi][ti],
          done: false,
        })),
      })),
      monthly: t.monthly,
      weekly: t.weekly,
      daily: t.daily,
    }
  })

  return {
    version: 1,
    scope: answers.scope,
    name: answers.name.trim(),
    intention: answers.intention.trim(),
    createdAt: now.toISOString(),
    startMonth: monthKey(now),
    profile,
    goals,
    dailyLog: {},
    weeklyLog: {},
    monthlyLog: {},
    reflections: {},
  }
}

/* ------------------------------------------------------------------ */
/* Time helpers                                                        */
/* ------------------------------------------------------------------ */

const pad = (n: number) => String(n).padStart(2, '0')

export function dayKey(d: Date) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export function monthKey(d: Date) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`
}

/** Monday of the week containing d */
export function weekStart(d: Date) {
  const s = new Date(d.getFullYear(), d.getMonth(), d.getDate())
  const offset = (s.getDay() + 6) % 7
  s.setDate(s.getDate() - offset)
  return s
}

export function weekKey(d: Date) {
  return dayKey(weekStart(d))
}

export function addDays(d: Date, n: number) {
  const c = new Date(d)
  c.setDate(c.getDate() + n)
  return c
}

export function monthFromKey(key: string) {
  const [y, m] = key.split('-').map(Number)
  return new Date(y, m - 1, 1)
}

/** 1-based month index within the 36-month plan, clamped to 1–36 */
export function planMonthIndex(plan: Plan, now = new Date()) {
  const start = monthFromKey(plan.startMonth)
  const diff =
    (now.getFullYear() - start.getFullYear()) * 12 +
    (now.getMonth() - start.getMonth())
  return Math.min(36, Math.max(1, diff + 1))
}

export function planYear(monthIndex: number) {
  return Math.ceil(monthIndex / 12) as 1 | 2 | 3
}

export function planQuarter(monthIndex: number) {
  return Math.ceil(monthIndex / 3)
}

export function quarterLabel(q: number) {
  const year = Math.ceil(q / 4)
  const inYear = ((q - 1) % 4) + 1
  return `Y${year} · Q${inYear}`
}

export function formatMonth(d: Date, opts: Intl.DateTimeFormatOptions = {}) {
  return d.toLocaleDateString('en-GB', {
    month: 'short',
    year: 'numeric',
    ...opts,
  })
}

/* ------------------------------------------------------------------ */
/* Progress                                                            */
/* ------------------------------------------------------------------ */

export function goalTaskProgress(goal: Goal) {
  const tasks = goal.projects.flatMap((p) => p.tasks)
  const done = tasks.filter((t) => t.done).length
  return {
    done,
    total: tasks.length,
    pct: tasks.length ? done / tasks.length : 0,
  }
}

export function planTaskProgress(plan: Plan) {
  const tasks = plan.goals.flatMap((g) => g.projects.flatMap((p) => p.tasks))
  const done = tasks.filter((t) => t.done).length
  return {
    done,
    total: tasks.length,
    pct: tasks.length ? done / tasks.length : 0,
  }
}

export const dailyItemId = (goalId: string, i: number) => `${goalId}:d${i}`
export const weeklyItemId = (goalId: string, i: number) => `${goalId}:w${i}`
export const monthlyItemId = (goalId: string) => `${goalId}:m`

export function dailyItems(plan: Plan) {
  return plan.goals.flatMap((g) =>
    g.daily.map((title, i) => ({ id: dailyItemId(g.id, i), title, goal: g })),
  )
}

/* ------------------------------------------------------------------ */
/* Browser store (localStorage)                                        */
/* Swap for Netlify Database in a later milestone; keep this API.      */
/* ------------------------------------------------------------------ */

const STORAGE_KEY = 'tadbir.plan.v1'
const CHANGE_EVENT = 'tadbir:plan-change'

let cachedRaw: string | null | undefined
let cachedPlan: Plan | null = null

function readPlan(): Plan | null {
  const raw = window.localStorage.getItem(STORAGE_KEY)
  if (raw !== cachedRaw) {
    cachedRaw = raw
    try {
      cachedPlan = raw ? (JSON.parse(raw) as Plan) : null
    } catch {
      cachedPlan = null
    }
  }
  return cachedPlan
}

function subscribe(cb: () => void) {
  window.addEventListener('storage', cb)
  window.addEventListener(CHANGE_EVENT, cb)
  return () => {
    window.removeEventListener('storage', cb)
    window.removeEventListener(CHANGE_EVENT, cb)
  }
}

const noopSubscribe = () => () => {}

export function savePlan(plan: Plan | null) {
  if (plan) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(plan))
  else window.localStorage.removeItem(STORAGE_KEY)
  window.dispatchEvent(new Event(CHANGE_EVENT))
}

export function updatePlan(fn: (plan: Plan) => Plan) {
  const current = readPlan()
  if (current) savePlan(fn(structuredClone(current)))
}

/** Toggle an id inside one of the plan's period logs */
export function toggleLog(
  log: 'dailyLog' | 'weeklyLog' | 'monthlyLog',
  period: string,
  id: string,
) {
  updatePlan((p) => {
    const list = new Set(p[log][period] ?? [])
    if (list.has(id)) list.delete(id)
    else list.add(id)
    p[log][period] = [...list]
    return p
  })
}

export function toggleTask(taskId: string) {
  updatePlan((p) => {
    for (const g of p.goals)
      for (const pr of g.projects)
        for (const t of pr.tasks) if (t.id === taskId) t.done = !t.done
    return p
  })
}

export function addTask(projectId: string, title: string, quarter: number) {
  updatePlan((p) => {
    for (const g of p.goals)
      for (const pr of g.projects)
        if (pr.id === projectId)
          pr.tasks.push({
            id: `${projectId}-c${Date.now().toString(36)}`,
            title,
            quarter,
            done: false,
          })
    return p
  })
}

/**
 * Returns `{ ready, plan }`. `ready` is false during server render and
 * hydration, so screens can show a skeleton instead of a wrong empty state.
 */
export function usePlan() {
  const ready = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  )
  const plan = useSyncExternalStore(subscribe, readPlan, () => null)
  return { ready, plan }
}
