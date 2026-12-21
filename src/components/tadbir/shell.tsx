import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

export function KhatamMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      className={cn('size-8', className)}
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="9" y="9" width="22" height="22" />
        <rect x="9" y="9" width="22" height="22" transform="rotate(45 20 20)" />
        <circle cx="20" cy="20" r="4.5" />
      </g>
    </svg>
  )
}

const NAV = [
  { to: '/assessment', label: 'Muhasabah' },
  { to: '/plan', label: '3-year plan' },
  { to: '/rhythm', label: 'Rhythm' },
] as const

export function SiteHeader({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark'
  return (
    <header
      className={cn(
        'relative z-20 border-b',
        dark
          ? 'border-white/10 text-primary-foreground'
          : 'border-border bg-background/85 backdrop-blur',
      )}
    >
      <div className="mx-auto flex max-w-content items-center gap-4 px-4 py-3 sm:px-6">
        <Link
          to="/"
          className="flex items-center gap-2.5 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <KhatamMark className={dark ? 'text-gold-soft' : 'text-gold'} />
          <span className="font-display text-2xl leading-none tracking-tight">
            Tadbir
          </span>
        </Link>
        <nav
          aria-label="Main"
          className="ml-auto flex items-center gap-1 overflow-x-auto text-sm font-medium"
        >
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                'whitespace-nowrap rounded-full px-3 py-1.5 transition-colors motion-reduce:transition-none',
                dark
                  ? 'text-primary-foreground/80 hover:bg-white/10 hover:text-primary-foreground'
                  : 'text-muted-foreground hover:bg-secondary hover:text-primary',
              )}
              activeProps={{
                className: dark
                  ? 'bg-white/10 text-primary-foreground'
                  : 'bg-secondary text-primary',
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="bg-ink-deep bg-khatam-light text-primary-foreground">
      <div className="mx-auto grid max-w-content gap-6 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <KhatamMark className="text-gold-soft" />
            <span className="font-display text-2xl">Tadbir</span>
          </div>
          <p className="mt-3 max-w-md text-sm text-primary-foreground/70">
            A strategic management system for individuals, families and
            communities, built on the 10 Muwasafat Tarbiyah.
          </p>
        </div>
        <p className="self-end text-sm text-primary-foreground/60 md:text-right">
          The muwasafat describe a direction of growth, not a score of
          anyone&apos;s iman. Adapt every goal with your teachers, your shura
          and your context.
        </p>
      </div>
    </footer>
  )
}

export function AppPage({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  )
}
