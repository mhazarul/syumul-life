/**
 * Sample data: a family plan a few months in, so every screen can be explored
 * before taking the assessment. All demo data lives in this one module.
 */
import type { MuwasafatId } from '@/lib/muwasafat'
import {
  addDays,
  dailyItems,
  dayKey,
  generatePlan,
  monthKey,
  monthlyItemId,
  weekKey,
  weeklyItemId,
  type Answers,
  type Plan,
} from '@/lib/plan'

export const SAMPLE_ANSWERS: Answers = {
  scope: 'family',
  name: 'Keluarga Haji Rahman',
  intention:
    'To make our home a place where every one of us grows closer to Allah, and to be a blessing to our neighbours.',
  ratings: {
    aqidah: [3, 4],
    ibadah: [3, 2],
    akhlak: [4, 3],
    kasb: [3, 3],
    fikri: [2, 2],
    jismi: [2, 3],
    mujahadah: [2, 3],
    nizam: [2, 2],
    waqt: [3, 2],
    nafi: [3, 4],
  },
  targets: {
    aqidah: 5,
    ibadah: 5,
    akhlak: 5,
    kasb: 4,
    fikri: 4,
    jismi: 4,
    mujahadah: 4,
    nizam: 4,
    waqt: 4,
    nafi: 5,
  },
  priorities: ['ibadah', 'fikri', 'nizam', 'nafi'] satisfies MuwasafatId[],
}

export function buildSamplePlan(now = new Date()): Plan {
  const start = new Date(now.getFullYear(), now.getMonth() - 3, 1)
  const plan = generatePlan(SAMPLE_ANSWERS, start)
  plan.createdAt = start.toISOString()

  // Year-one tasks already finished
  const finished = new Set([
    'ibadah-p1-t1',
    'ibadah-p1-t2',
    'fikri-p1-t1',
    'nizam-p1-t1',
    'nizam-p1-t2',
    'nafi-p1-t1',
  ])
  for (const g of plan.goals)
    for (const p of g.projects)
      for (const t of p.tasks) t.done = finished.has(t.id)

  // Past monthly achievements
  for (let m = 1; m <= 3; m++) {
    const key = monthKey(
      new Date(start.getFullYear(), start.getMonth() + m - 1, 1),
    )
    plan.monthlyLog[key] = plan.goals
      .filter((_, i) => (i + m) % 4 !== 0)
      .map((g) => monthlyItemId(g.id))
  }

  // A realistic, imperfect last week of daily habits
  const items = dailyItems(plan)
  const pattern = [0.9, 0.7, 1, 0.6, 0.8, 0.5]
  pattern.forEach((ratio, i) => {
    const day = addDays(now, -(pattern.length - i))
    const count = Math.round(items.length * ratio)
    plan.dailyLog[dayKey(day)] = items
      .filter((_, idx) => (idx * 7 + i) % items.length < count)
      .map((it) => it.id)
  })
  plan.dailyLog[dayKey(now)] = items.slice(0, 2).map((it) => it.id)

  // This week, one weekly task already done
  plan.weeklyLog[weekKey(now)] = [weeklyItemId('ibadah', 0)]
  plan.reflections[weekKey(addDays(now, -7))] =
    'Maghrib together happened five nights. The children argued over who calls the adhan, so we made a rota.'

  return plan
}
