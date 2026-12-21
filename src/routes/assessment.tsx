import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { ArrowLeft, ArrowRight, Check, Sparkles } from 'lucide-react'
import { useMemo, useState } from 'react'
import { toast } from 'sonner'

import { AppPage } from '@/components/tadbir/shell'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  LEVEL_LABELS,
  MUWASAFAT,
  MUWASAFAT_BY_ID,
  RATING_LABELS,
  SCOPES,
  type MuwasafatId,
  type Scope,
} from '@/lib/muwasafat'
import {
  currentLevel,
  generatePlan,
  rankByGap,
  savePlan,
  suggestedPriorities,
  usePlan,
  type Answers,
} from '@/lib/plan'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/assessment')({
  head: () => ({ meta: [{ title: 'Muhasabah · Tadbir' }] }),
  component: Assessment,
})

type Step = 'intro' | number | 'review'

type Draft = {
  scope: Scope | null
  name: string
  intention: string
  ratings: Partial<Record<MuwasafatId, [number | null, number | null]>>
  targets: Partial<Record<MuwasafatId, number>>
}

const MIN_PRIORITIES = 2
const MAX_PRIORITIES = 5

function Assessment() {
  const [step, setStep] = useState<Step>('intro')
  const [draft, setDraft] = useState<Draft>({
    scope: null,
    name: '',
    intention: '',
    ratings: {},
    targets: {},
  })
  const [priorities, setPriorities] = useState<MuwasafatId[] | null>(null)

  const goTo = (s: Step) => {
    setStep(s)
    window.scrollTo({ top: 0 })
  }

  return (
    <AppPage>
      <div className="bg-khatam border-b border-border">
        <div className="mx-auto max-w-content px-4 py-6 sm:px-6">
          <StepRail step={step} draft={draft} onJump={goTo} />
        </div>
      </div>
      {step === 'intro' && (
        <Intro draft={draft} setDraft={setDraft} onNext={() => goTo(0)} />
      )}
      {typeof step === 'number' && (
        <QuestionStep
          key={step}
          index={step}
          draft={draft}
          setDraft={setDraft}
          onBack={() => goTo(step === 0 ? 'intro' : step - 1)}
          onNext={() => goTo(step === 9 ? 'review' : step + 1)}
        />
      )}
      {step === 'review' && draft.scope && (
        <Review
          draft={draft as Draft & { scope: Scope }}
          priorities={priorities}
          setPriorities={setPriorities}
          onBack={() => goTo(9)}
        />
      )}
    </AppPage>
  )
}

/* ------------------------------------------------------------------ */

function isAnswered(draft: Draft, id: MuwasafatId) {
  const r = draft.ratings[id]
  return !!r && r[0] !== null && r[1] !== null && !!draft.targets[id]
}

function StepRail({
  step,
  draft,
  onJump,
}: {
  step: Step
  draft: Draft
  onJump: (s: Step) => void
}) {
  const answered = MUWASAFAT.filter((m) => isAnswered(draft, m.id)).length
  return (
    <div>
      <div className="flex items-center justify-between gap-4 text-xs font-semibold uppercase tracking-[0.16em]">
        <span className="text-gold">Muhasabah</span>
        <span className="text-muted-foreground tabular-nums">
          {answered} of 10 reflected
        </span>
      </div>
      <ol className="mt-3 grid grid-cols-10 gap-1.5" aria-label="Progress">
        {MUWASAFAT.map((m, i) => {
          const done = isAnswered(draft, m.id)
          const active = step === i
          const reachable = !!draft.scope && (done || i <= answered)
          return (
            <li key={m.id}>
              <button
                type="button"
                disabled={!reachable}
                onClick={() => onJump(i)}
                aria-current={active ? 'step' : undefined}
                aria-label={`${m.number}. ${m.name}${done ? ', answered' : ''}`}
                className={cn(
                  'block h-1.5 w-full rounded-full transition-colors motion-reduce:transition-none disabled:cursor-not-allowed',
                  active
                    ? 'bg-gold'
                    : done
                      ? 'bg-primary hover:bg-primary/80'
                      : 'bg-muted-foreground/20',
                )}
              />
            </li>
          )
        })}
      </ol>
    </div>
  )
}

/* ------------------------------------------------------------------ */

function Intro({
  draft,
  setDraft,
  onNext,
}: {
  draft: Draft
  setDraft: React.Dispatch<React.SetStateAction<Draft>>
  onNext: () => void
}) {
  const [touched, setTouched] = useState(false)
  const nameMissing = draft.name.trim().length === 0
  const scopeMissing = !draft.scope

  return (
    <section className="mx-auto grid max-w-content gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_1.3fr] lg:py-16">
      <div className="rise-in">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
          Before you begin
        </p>
        <h1 className="mt-3 font-display text-5xl leading-[1.05] sm:text-6xl">
          Who is this plan for?
        </h1>
        <p className="mt-5 max-w-md text-muted-foreground">
          You will reflect on two statements for each of the 10 Muwasafat and
          choose where you hope to be in three years. Answer honestly; this is
          between you and Allah, and nothing here measures iman.
        </p>
        <blockquote className="mt-8 border-l-2 border-gold pl-4 text-sm italic text-muted-foreground">
          &ldquo;Take account of yourselves before you are taken to
          account.&rdquo;
          <footer className="mt-1 not-italic">— Umar ibn al-Khattab</footer>
        </blockquote>
      </div>

      <form
        className="space-y-8"
        onSubmit={(e) => {
          e.preventDefault()
          setTouched(true)
          if (!nameMissing && !scopeMissing) onNext()
        }}
      >
        <fieldset>
          <legend className="text-sm font-semibold">Choose a field</legend>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {(Object.keys(SCOPES) as Scope[]).map((s) => {
              const selected = draft.scope === s
              return (
                <label
                  key={s}
                  className={cn(
                    'relative cursor-pointer rounded-2xl border bg-card p-4 transition-all focus-within:ring-2 focus-within:ring-ring motion-reduce:transition-none',
                    selected
                      ? 'border-primary shadow-[0_0_0_1px_var(--primary)]'
                      : 'border-border hover:border-primary/40',
                  )}
                >
                  <input
                    type="radio"
                    name="scope"
                    value={s}
                    checked={selected}
                    onChange={() => setDraft((d) => ({ ...d, scope: s }))}
                    className="sr-only"
                  />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                    {SCOPES[s].malay}
                  </span>
                  <span className="mt-1 block font-display text-2xl">
                    {SCOPES[s].label}
                  </span>
                  <span className="mt-1 block text-xs text-muted-foreground">
                    {SCOPES[s].blurb}
                  </span>
                  {selected && (
                    <Check className="absolute right-3 top-3 size-4 text-primary" />
                  )}
                </label>
              )
            })}
          </div>
          {touched && scopeMissing && (
            <p className="mt-2 text-sm text-destructive">
              Choose individual, family or community to continue.
            </p>
          )}
        </fieldset>

        <div className="space-y-2">
          <Label htmlFor="plan-name">
            Name of the person, family or community
          </Label>
          <Input
            id="plan-name"
            value={draft.name}
            maxLength={80}
            placeholder={
              draft.scope
                ? SCOPES[draft.scope].example
                : 'e.g. Keluarga Haji Rahman'
            }
            aria-invalid={touched && nameMissing}
            onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
            className="h-11 bg-card"
          />
          {touched && nameMissing && (
            <p className="text-sm text-destructive">Add a name for the plan.</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="plan-intention">
            Niyyah{' '}
            <span className="font-normal text-muted-foreground">
              (optional)
            </span>
          </Label>
          <Textarea
            id="plan-intention"
            value={draft.intention}
            maxLength={400}
            rows={3}
            placeholder="Why do you want to grow? Write it in your own words."
            onChange={(e) =>
              setDraft((d) => ({ ...d, intention: e.target.value }))
            }
            className="bg-card"
          />
        </div>

        <Button type="submit" size="lg">
          Begin with Salimul Aqidah <ArrowRight />
        </Button>
      </form>
    </section>
  )
}

/* ------------------------------------------------------------------ */

function ScalePicker({
  name,
  labels,
  value,
  min = 1,
  onChange,
  legend,
}: {
  name: string
  labels: readonly string[]
  value: number | null | undefined
  min?: number
  onChange: (v: number) => void
  legend: string
}) {
  return (
    <fieldset>
      <legend className="sr-only">{legend}</legend>
      <div className="grid grid-cols-5 gap-1.5">
        {labels.map((label, i) => {
          const v = i + 1
          const selected = value === v
          const disabled = v < min
          return (
            <label
              key={label}
              className={cn(
                'flex cursor-pointer flex-col items-center gap-1 rounded-xl border px-1 py-2.5 text-center transition-all focus-within:ring-2 focus-within:ring-ring motion-reduce:transition-none',
                selected
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card hover:border-primary/40',
                disabled && 'cursor-not-allowed opacity-35 hover:border-border',
              )}
            >
              <input
                type="radio"
                name={name}
                value={v}
                checked={selected}
                disabled={disabled}
                onChange={() => onChange(v)}
                className="sr-only"
              />
              <span className="font-display text-xl leading-none tabular-nums">
                {v}
              </span>
              <span
                className={cn(
                  'text-[10px] leading-tight sm:text-[11px]',
                  selected
                    ? 'text-primary-foreground/80'
                    : 'text-muted-foreground',
                )}
              >
                {label}
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

function QuestionStep({
  index,
  draft,
  setDraft,
  onBack,
  onNext,
}: {
  index: number
  draft: Draft
  setDraft: React.Dispatch<React.SetStateAction<Draft>>
  onBack: () => void
  onNext: () => void
}) {
  const m = MUWASAFAT[index]
  const scope = draft.scope ?? 'individual'
  const t = m.templates[scope]
  const pair = draft.ratings[m.id] ?? [null, null]
  const bothRated = pair[0] !== null && pair[1] !== null
  const current = bothRated ? currentLevel(pair as [number, number]) : null
  const minTarget = current ? Math.min(5, Math.ceil(current)) : 1
  const target = draft.targets[m.id]
  const [touched, setTouched] = useState(false)

  const rate = (qi: 0 | 1, v: number) =>
    setDraft((d) => {
      const prev = d.ratings[m.id] ?? [null, null]
      const next: [number | null, number | null] =
        qi === 0 ? [v, prev[1]] : [prev[0], v]
      const targets = { ...d.targets }
      if (next[0] !== null && next[1] !== null) {
        const c = currentLevel(next as [number, number])
        const floor = Math.min(5, Math.ceil(c))
        if (!targets[m.id] || targets[m.id]! < floor)
          targets[m.id] = Math.min(5, floor + 1)
      }
      return { ...d, ratings: { ...d.ratings, [m.id]: next }, targets }
    })

  const complete = isAnswered(draft, m.id)

  return (
    <section className="mx-auto grid max-w-content gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16 lg:py-16">
      <aside className="rise-in lg:sticky lg:top-8 lg:self-start">
        <div className="flex items-baseline gap-3">
          <span className="font-display text-7xl leading-none text-gold tabular-nums">
            {String(m.number).padStart(2, '0')}
          </span>
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            of 10 · {SCOPES[scope].label}
          </span>
        </div>
        <p
          lang="ar"
          dir="rtl"
          className="font-arabic mt-6 text-right text-5xl leading-snug text-primary sm:text-6xl lg:text-left"
        >
          {m.arabic}
        </p>
        <h1 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
          {m.name}
        </h1>
        <p className="mt-1 text-lg text-muted-foreground">
          {m.meaning} · <span className="italic">{m.malay}</span>
        </p>
        <p className="mt-6 max-w-sm border-l-2 border-gold pl-4 text-sm text-muted-foreground">
          {m.why}
        </p>
      </aside>

      <form
        className="space-y-10"
        onSubmit={(e) => {
          e.preventDefault()
          setTouched(true)
          if (complete) onNext()
        }}
      >
        {t.questions.map((q, qi) => (
          <div
            key={q}
            className="rise-in"
            style={{ animationDelay: `${120 + qi * 90}ms` }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Reflection {qi + 1}
            </p>
            <p className="mt-2 text-xl leading-snug">{q}</p>
            <div className="mt-4">
              <ScalePicker
                name={`${m.id}-q${qi}`}
                legend={q}
                labels={RATING_LABELS}
                value={pair[qi]}
                onChange={(v) => rate(qi as 0 | 1, v)}
              />
            </div>
            {touched && pair[qi] === null && (
              <p className="mt-2 text-sm text-destructive">
                Choose how true this is today.
              </p>
            )}
          </div>
        ))}

        <div
          className={cn(
            'rounded-2xl border border-border bg-card p-5 transition-opacity motion-reduce:transition-none',
            !bothRated && 'opacity-50',
          )}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-xl leading-snug">
              In three years, where do you hope to be?
            </p>
            {current !== null && (
              <span className="text-sm text-muted-foreground">
                Today:{' '}
                <span className="font-semibold text-foreground tabular-nums">
                  {current}
                </span>{' '}
                · {LEVEL_LABELS[Math.round(current) - 1]}
              </span>
            )}
          </div>
          <div className="mt-4">
            {bothRated ? (
              <ScalePicker
                name={`${m.id}-target`}
                legend="Level in three years"
                labels={LEVEL_LABELS}
                value={target}
                min={minTarget}
                onChange={(v) =>
                  setDraft((d) => ({
                    ...d,
                    targets: { ...d.targets, [m.id]: v },
                  }))
                }
              />
            ) : (
              <p className="text-sm text-muted-foreground">
                Answer both reflections first.
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-border pt-6">
          <Button type="button" variant="ghost" onClick={onBack}>
            <ArrowLeft /> Back
          </Button>
          <Button type="submit" size="lg">
            {index === 9
              ? 'See my reflection'
              : `Next: ${MUWASAFAT[index + 1].name}`}
            <ArrowRight />
          </Button>
        </div>
      </form>
    </section>
  )
}

/* ------------------------------------------------------------------ */

function Review({
  draft,
  priorities,
  setPriorities,
  onBack,
}: {
  draft: Draft & { scope: Scope }
  priorities: MuwasafatId[] | null
  setPriorities: (p: MuwasafatId[]) => void
  onBack: () => void
}) {
  const navigate = useNavigate()
  const { plan: existing } = usePlan()
  const [confirmOpen, setConfirmOpen] = useState(false)

  const answers = useMemo(() => {
    const ratings = Object.fromEntries(
      MUWASAFAT.map((m) => [m.id, draft.ratings[m.id] as [number, number]]),
    ) as Answers['ratings']
    const targets = Object.fromEntries(
      MUWASAFAT.map((m) => [m.id, draft.targets[m.id]!]),
    ) as Answers['targets']
    return { ratings, targets }
  }, [draft])

  const ranked = useMemo(() => rankByGap(answers), [answers])
  const selected = priorities ?? suggestedPriorities(answers)
  const suggested = new Set(suggestedPriorities(answers))

  const toggle = (id: MuwasafatId) => {
    if (selected.includes(id)) setPriorities(selected.filter((x) => x !== id))
    else if (selected.length < MAX_PRIORITIES) setPriorities([...selected, id])
    else toast(`Choose at most ${MAX_PRIORITIES} priorities for this plan.`)
  }

  const build = () => {
    const plan = generatePlan({
      scope: draft.scope,
      name: draft.name,
      intention: draft.intention,
      ...answers,
      priorities: MUWASAFAT.map((m) => m.id).filter((id) =>
        selected.includes(id),
      ),
    })
    savePlan(plan)
    toast.success('Your 3-year plan is ready. Bismillah.')
    void navigate({ to: '/plan' })
  }

  const canBuild = selected.length >= MIN_PRIORITIES

  return (
    <section className="mx-auto max-w-content px-4 py-12 sm:px-6 lg:py-16">
      <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="rise-in">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            {SCOPES[draft.scope].label} · {draft.name}
          </p>
          <h1 className="mt-3 font-display text-5xl leading-[1.05] sm:text-6xl">
            Where you stand, where you&apos;re heading
          </h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Choose {MIN_PRIORITIES} to {MAX_PRIORITIES} muwasafat to focus on
            for the next three years. We&apos;ve suggested the three with the
            widest gap; the others stay on your profile and can be added later.
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="size-3 rounded-full border-2 border-gold bg-card" />{' '}
            Today
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-3 rounded-full bg-primary" /> In 3 years
          </span>
        </div>
      </div>

      <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-card">
        <div className="hidden grid-cols-[2.5rem_minmax(0,1.3fr)_minmax(0,2fr)_6rem] gap-4 border-b border-border px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground md:grid">
          <span />
          <span>Muwasafat</span>
          <span className="grid grid-cols-5 text-center">
            {[1, 2, 3, 4, 5].map((n) => (
              <span key={n}>{n}</span>
            ))}
          </span>
          <span className="text-right">Gap</span>
        </div>
        <ul>
          {ranked.map((r) => {
            const m = MUWASAFAT_BY_ID[r.id]
            const isOn = selected.includes(r.id)
            const left = ((r.current - 1) / 4) * 100
            const right = ((r.target - 1) / 4) * 100
            return (
              <li key={r.id} className="border-b border-border last:border-0">
                <label
                  className={cn(
                    'grid cursor-pointer grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-x-4 gap-y-3 px-5 py-4 transition-colors focus-within:bg-secondary/60 hover:bg-secondary/40 motion-reduce:transition-none md:grid-cols-[2.5rem_minmax(0,1.3fr)_minmax(0,2fr)_6rem]',
                    isOn && 'bg-secondary/60',
                  )}
                >
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={isOn}
                    onChange={() => toggle(r.id)}
                  />
                  <span
                    className={cn(
                      'grid size-7 place-items-center rounded-md border transition-colors motion-reduce:transition-none',
                      isOn
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-input bg-background',
                    )}
                  >
                    {isOn && <Check className="size-4" />}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">
                        {m.number}. {m.name}
                      </span>
                      {suggested.has(r.id) && (
                        <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent-foreground">
                          Suggested
                        </span>
                      )}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {m.meaning}
                    </div>
                  </div>
                  <div
                    className="relative col-span-2 h-8 md:col-span-1"
                    role="img"
                    aria-label={`${m.name}: today ${r.current}, in three years ${r.target}`}
                  >
                    <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-border" />
                    <div className="absolute inset-0 grid grid-cols-4">
                      {[0, 1, 2, 3].map((i) => (
                        <span
                          key={i}
                          className="border-l border-dashed border-border/80 first:border-l-0"
                        />
                      ))}
                    </div>
                    <div
                      className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-primary/30"
                      style={{
                        left: `${left}%`,
                        width: `${Math.max(0, right - left)}%`,
                      }}
                    />
                    <span
                      className="absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-gold bg-card"
                      style={{ left: `${left}%` }}
                    />
                    <span
                      className="absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary"
                      style={{ left: `${right}%` }}
                    />
                  </div>
                  <span className="hidden text-right text-sm tabular-nums text-muted-foreground md:block">
                    {r.current} →{' '}
                    <span className="font-semibold text-foreground">
                      {r.target}
                    </span>
                  </span>
                </label>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="mt-8 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="button" variant="ghost" onClick={onBack}>
          <ArrowLeft /> Back to reflections
        </Button>
        <div className="flex flex-col items-start gap-2 sm:items-end">
          <span className="text-sm text-muted-foreground tabular-nums">
            {selected.length} of {MAX_PRIORITIES} priorities chosen
            {!canBuild && ` · choose at least ${MIN_PRIORITIES}`}
          </span>
          <Button
            size="lg"
            disabled={!canBuild}
            onClick={() => (existing ? setConfirmOpen(true) : build())}
          >
            <Sparkles /> Build my 3-year plan
          </Button>
        </div>
      </div>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Replace your current plan?</DialogTitle>
            <DialogDescription>
              &ldquo;{existing?.name}&rdquo; and its progress will be replaced
              by this new plan. This can&apos;t be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmOpen(false)}>
              Keep current plan
            </Button>
            <Button onClick={build}>Replace and build</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  )
}
