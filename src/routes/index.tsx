import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowRight, CalendarDays, Check, Compass, Flag } from 'lucide-react'

import { KhatamMark, SiteFooter, SiteHeader } from '@/components/tadbir/shell'
import { Button } from '@/components/ui/button'
import { MUWASAFAT, SCOPES, type Scope } from '@/lib/muwasafat'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/')({
  component: Home,
})

const CASCADE = [
  {
    span: '3 years',
    label: 'Goal',
    text: 'Make congregational prayer and Quran the rhythm of family life',
  },
  {
    span: 'Year 1',
    label: 'Achievement',
    text: 'Pray Maghrib or Isya in congregation at home every day',
  },
  {
    span: 'This month',
    label: 'Monthly',
    text: 'Hold 25 congregational prayers at home',
  },
  {
    span: 'This week',
    label: 'Weekly',
    text: 'Family Quran recitation session',
  },
  {
    span: 'Today',
    label: 'Daily',
    text: 'One congregational prayer at home',
  },
]

const STEPS = [
  {
    icon: Compass,
    title: 'Muhasabah',
    text: 'Twenty honest reflections, two for each muwasafat, show where you stand today and where you hope to be in three years.',
  },
  {
    icon: Flag,
    title: 'Goals and achievements',
    text: 'Your priority muwasafat become 3-year goals, each with a clear achievement for year one, two and three.',
  },
  {
    icon: Check,
    title: 'Projects and tasks',
    text: 'Every goal is carried by concrete projects, with tasks scheduled quarter by quarter across the 36 months.',
  },
  {
    icon: CalendarDays,
    title: 'Monthly, weekly, daily',
    text: 'The plan turns into a living rhythm: a monthly achievement, weekly tasks with muhasabah, and daily amal to tick off.',
  },
]

const SCOPE_ORDER: Scope[] = ['individual', 'family', 'community']

function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <section className="relative overflow-hidden bg-ink-deep text-primary-foreground">
        <div className="bg-khatam-light absolute inset-0" />
        <div className="absolute -right-40 -top-40 size-[34rem] rounded-full bg-primary/60 blur-3xl" />
        <div className="relative">
          <SiteHeader tone="dark" />
          <div className="mx-auto grid max-w-content items-center gap-12 px-4 pb-20 pt-12 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:pb-28 lg:pt-20">
            <div className="rise-in">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-soft">
                Strategic management · 10 Muwasafat Tarbiyah
              </p>
              <h1 className="mt-5 font-display text-5xl leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
                Live Islam as a whole,
                <span className="italic text-gold-soft">
                  {' '}
                  one day at a time.
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-lg text-primary-foreground/75">
                Tadbir turns an honest muhasabah into a 3-year plan for you,
                your family or your community, then breaks it down into monthly
                achievements, weekly tasks and daily amal.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Button
                  asChild
                  size="lg"
                  className="bg-gold-soft text-ink-deep hover:bg-gold-soft/90"
                >
                  <Link to="/assessment">
                    Begin the muhasabah <ArrowRight />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="ghost"
                  className="text-primary-foreground hover:bg-white/10 hover:text-primary-foreground"
                >
                  <Link to="/plan">Open my plan</Link>
                </Button>
              </div>
              <p
                lang="ar"
                dir="rtl"
                className="font-arabic mt-12 text-2xl text-primary-foreground/50"
              >
                وَالْعَصْرِ ۝ إِنَّ الْإِنسَانَ لَفِي خُسْرٍ
              </p>
            </div>

            <ol
              aria-label="How one goal flows down to today"
              className="relative space-y-2.5"
            >
              {CASCADE.map((c, i) => (
                <li
                  key={c.label}
                  className="rise-in rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-sm"
                  style={{
                    marginLeft: `${i * 1.1}rem`,
                    animationDelay: `${150 + i * 110}ms`,
                  }}
                >
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em]">
                    <span className="text-gold-soft">{c.span}</span>
                    <span className="text-primary-foreground/40">·</span>
                    <span className="text-primary-foreground/60">
                      {c.label}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[15px] leading-snug">{c.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <main className="flex-1">
        <section className="mx-auto max-w-content px-4 py-20 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
            <div className="lg:sticky lg:top-8 lg:self-start">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                The development standard
              </p>
              <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">
                Ten qualities of a complete Muslim
              </h2>
              <p className="mt-4 text-muted-foreground">
                The muwasafat are a direction for growth, not a checklist or a
                score of anyone&apos;s iman. Tadbir uses them to ask better
                questions and to keep every area of life in view.
              </p>
            </div>
            <ol className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
              {MUWASAFAT.map((m) => (
                <li
                  key={m.id}
                  className="group flex gap-4 bg-card p-5 transition-colors hover:bg-secondary/60 motion-reduce:transition-none"
                >
                  <span className="font-display text-3xl leading-none text-gold tabular-nums">
                    {String(m.number).padStart(2, '0')}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-semibold">{m.name}</h3>
                      <span
                        lang="ar"
                        dir="rtl"
                        className="font-arabic shrink-0 text-xl text-primary/70"
                      >
                        {m.arabic}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {m.meaning} · <span className="italic">{m.malay}</span>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-y border-border bg-card/60">
          <div className="mx-auto max-w-content px-4 py-20 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                Three fields, one direction
              </p>
              <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">
                The individual builds themselves, the family builds a
                generation, the community builds the environment.
              </h2>
            </div>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {SCOPE_ORDER.map((s, i) => (
                <div
                  key={s}
                  className={cn(
                    'relative rounded-2xl border border-border bg-background p-6',
                    ['', 'md:mt-6', 'md:mt-12'][i],
                  )}
                >
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                    Medan 0{i + 1} · {SCOPES[s].malay}
                  </span>
                  <h3 className="mt-2 font-display text-3xl">
                    {SCOPES[s].label}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {SCOPES[s].blurb}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-content px-4 py-20 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            How it works
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-4xl leading-tight sm:text-5xl">
            From reflection to today&apos;s amal
          </h2>
          <ol className="mt-12 grid gap-8 md:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.title} className="relative">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-full bg-primary text-primary-foreground">
                    <s.icon className="size-5" />
                  </span>
                  <span className="h-px flex-1 bg-border" />
                  <span className="font-display text-2xl text-gold">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mx-auto max-w-content px-4 pb-24 sm:px-6">
          <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-12 text-primary-foreground sm:px-12">
            <div className="bg-khatam-light absolute inset-0" />
            <div className="relative grid items-center gap-8 md:grid-cols-[auto_1fr_auto]">
              <KhatamMark className="size-16 text-gold-soft" />
              <div>
                <h2 className="font-display text-3xl sm:text-4xl">
                  Start small, stay consistent.
                </h2>
                <p className="mt-2 max-w-xl text-primary-foreground/75">
                  The most beloved deeds to Allah are the most consistent, even
                  if small. Choose two to five priorities and let the rest grow
                  in their time.
                </p>
              </div>
              <Button
                asChild
                size="lg"
                className="bg-gold-soft text-ink-deep hover:bg-gold-soft/90"
              >
                <Link to="/assessment">
                  Begin the muhasabah <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
