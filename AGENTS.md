# AGENTS.md

This document describes the project for developers and AI agents working on this codebase.

## Project Overview

Tadbir is a strategic management system for individuals, families and communities, built on the 10 Muwasafat Tarbiyah. The source blueprint (in Malay) is `docs/strategic-management-blueprint.html`.

Core loop: muhasabah questionnaire → 3-year goals with Year 1/2/3 achievements → projects with quarterly tasks → monthly / weekly / daily rhythm.

**Continue from [PLAN.md](PLAN.md).** Milestone 1 (the product surface) is done; the next milestone adds accounts and Netlify Database persistence.

### Product architecture

| Path                        | Purpose                                                                                                                                                                                                                                                                                                         |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/lib/muwasafat.ts`      | The 10 Muwasafat (names, Arabic, meaning) and the content library: for each muwasafat × field (individual, family, community) two reflection statements and a goal template (3 yearly achievements, 2 projects × 3 tasks, monthly achievement per year, weekly tasks, daily amal). All plan wording lives here. |
| `src/lib/plan.ts`           | Plan types, scoring, `generatePlan()`, date helpers (plan month 1–36, quarters 1–12, week keys start Monday), and the browser store (`usePlan`, `savePlan`, `updatePlan`, `toggleLog`, `toggleTask`, `addTask`).                                                                                                |
| `src/lib/sample.ts`         | The only demo data: a sample family plan a few months in.                                                                                                                                                                                                                                                       |
| `src/components/tadbir/`    | `shell.tsx` (header, footer, `AppPage`, `KhatamMark` logo) and `bits.tsx` (`MuwasafatTag`, `ProgressRing`, skeleton and empty plan state).                                                                                                                                                                      |
| `src/routes/index.tsx`      | Landing page.                                                                                                                                                                                                                                                                                                   |
| `src/routes/assessment.tsx` | Muhasabah flow: intro → 10 muwasafat steps → review and priority selection → generate plan.                                                                                                                                                                                                                     |
| `src/routes/plan.tsx`       | 3-year plan view.                                                                                                                                                                                                                                                                                               |
| `src/routes/rhythm.tsx`     | Daily / weekly / monthly tabs.                                                                                                                                                                                                                                                                                  |

### Non-obvious decisions

- **Persistence is browser-only for now.** `usePlan()` uses `useSyncExternalStore` over `localStorage` and returns `{ ready, plan }`; `ready` is false during SSR/hydration so screens render a skeleton instead of a wrong empty state. When moving to Netlify Database, keep this API and swap the internals.
- Rhythm logs are keyed by period (`dailyLog['YYYY-MM-DD']`, `weeklyLog[<Monday YYYY-MM-DD>]`, `monthlyLog['YYYY-MM']`) and hold item ids like `<goalId>:d0`, `<goalId>:w1`, `<goalId>:m`.
- Goal ids equal the muwasafat id (one goal per priority muwasafat per plan).
- Current level = average of the two 1–5 ratings. Default priorities are the three largest target − current gaps; 2–5 can be chosen.
- Project 1 tasks are scheduled in quarters 1, 2, 4 and project 2 in quarters 5, 7, 9; added tasks go into the current quarter.
- The monthly achievement changes with the plan year (`goal.monthly[year - 1]`).
- Tone: the muwasafat are a direction for growth, never a score of iman. Keep that framing in any new copy.

### Design

Deep green ink (`--primary`, `--ink-deep`) with gold accents (`--gold`, `--gold-soft`) on warm paper (`--background`). Headings use Instrument Serif (`font-display`), body Hanken Grotesk, Arabic Amiri (`font-arabic`, always with `lang="ar" dir="rtl"`). `.bg-khatam` / `.bg-khatam-light` add an eight-point star texture; `.rise-in` is the entrance animation (respects reduced motion). UI copy is English with Malay and Arabic terms (Muhasabah, Medan, niyyah, amal).

### Tech Stack

| Layer         | Technology                                          |
| ------------- | --------------------------------------------------- |
| Framework     | TanStack Start                                      |
| Frontend      | React 19, TanStack Router                           |
| Build         | Vite 8                                              |
| Styling       | Tailwind CSS 4, theme variables in `src/styles.css` |
| UI Components | shadcn/ui (Radix UI + Tailwind)                     |
| Toasts        | sonner                                              |
| Icons         | lucide-react                                        |
| Language      | TypeScript 6.0 (strict mode)                        |
| Deployment    | Netlify, via `@netlify/vite-plugin-tanstack-start`  |

## Directory Structure

```
├── public
│   └── favicon.ico
├── src
│   ├── components
│   │   ├── error-pages.tsx # Themed 404 and route error pages with home/retry actions.
│   │   ├── tadbir      # Product shell and shared product components.
│   │   └── ui          # shadcn/ui controls, overlays, feedback, forms, and tables.
│   ├── examples
│   │   └── validated-form.tsx # Unmounted form pattern with validation, pending, error, and success states.
│   ├── lib
│   │   ├── muwasafat.ts # 10 Muwasafat and plan content library.
│   │   ├── plan.ts     # Plan model, generator, date helpers, browser store.
│   │   ├── sample.ts   # Sample family plan (demo data).
│   │   └── utils.ts    # cn() helper for merging Tailwind classes.
│   ├── routes
│   │   ├── __root.tsx  # HTML shell, <head> metadata (siteName, siteDescription), the tooltip provider, and the toast container.
│   │   ├── index.tsx   # Landing page (/).
│   │   ├── assessment.tsx # Muhasabah questionnaire (/assessment).
│   │   ├── plan.tsx    # 3-year plan (/plan).
│   │   └── rhythm.tsx  # Daily / weekly / monthly rhythm (/rhythm).
│   ├── router.tsx      # Creates the router from the generated route tree.
│   └── styles.css      # Tailwind import, theme variables for light and dark mode, base styles.
├── components.json     # shadcn/ui config, used by `npx shadcn add`.
├── netlify.toml        # Build command, publish directory, dev server ports.
├── package.json
├── tsconfig.json
└── vite.config.ts      # Vite path aliases and Tailwind, Netlify, TanStack Start, React plugins.
```

`src/routeTree.gen.ts` is generated by the router plugin when the dev server or build runs. Don't edit it.

Shared framework skill source lives in `frameworks/tanstack-start-react/.claude/skills` in this repository, separate from the standalone starter. Consult the matching framework/Netlify skills when available in a generated app; don't assume the starter contains a `.claude` directory.

## Key Concepts

### File-Based Routing

Route files in `src/routes/` define pages and endpoints:

- `__root.tsx` wraps every page.
- `index.tsx` is `/`.
- `about.tsx` would be `/about`.
- `api.*.ts` files are server API endpoints. See the `tanstack-start-api-routes` skill.

### Theme Variables

Colors and corner radius are CSS variables in `src/styles.css` (`--background`, `--foreground`, `--primary`, `--secondary`, `--muted`, `--accent`, `--destructive`, `--border`, `--radius`, and more), with a second set under `.dark`. Tailwind exposes them as classes such as `bg-primary`, `text-muted-foreground`, and `border-border`.

Set these variables for the product before you build any page. In components, use the variable classes instead of raw colors like `bg-white` or `text-gray-600`, so the whole site changes when a variable changes.

### UI Components

Ready-made components are in `src/components/ui/`. Use them before writing your own, and restyle them through the theme variables or their variants. Add more with `npx shadcn add <name>`. Show a toast by calling `toast()` from `sonner`; the container is already mounted in `__root.tsx`. `TooltipProvider` is mounted there too, so `Tooltip` works anywhere without its own provider.

| Need               | Components                                                         |
| ------------------ | ------------------------------------------------------------------ |
| Actions and status | Button, Badge, Progress, Skeleton, Alert, Sonner                   |
| Forms              | Input, Textarea, Label, Checkbox, RadioGroup, Switch, Select, Form |
| Overlays and menus | Dialog, Sheet, Popover, DropdownMenu, Tooltip                      |
| Content and layout | Card, Tabs, Accordion, Separator, Table                            |

Use `Form` with React Hook Form and the Zod resolver. Start from `src/examples/validated-form.tsx`; it isn't mounted or connected to a backend. Its required `onSubmit` callback must reject on failure. See [the form pattern](docs/forms.md) for HTTP submission and error handling.

Use Sheet for a mobile menu and DropdownMenu for short action lists. Give Dialog and Sheet an accessible title and description. Pair Checkbox, RadioGroup, Switch, and inputs with visible labels. Reserve tables for tabular data and wrap them in their provided scroll container.

### Design Choices

Set the product's palette, heading/body fonts, and layout before building its screens. Use an explicit user design when supplied; otherwise choose defaults that fit the product.

- Set `--font-body` and `--font-heading` in `src/styles.css`. Use `font-display` for headings when the product needs a separate heading font.
- Use `max-w-content` for a page container and `max-w-reading` for long text. Keep consistent horizontal padding, such as `px-4 sm:px-6`, and a small repeated spacing scale, such as `gap-4`, `gap-6`, and `py-12`.
- Keep one main heading per page and a clear heading order. Use muted text for supporting copy, not essential low-contrast labels.
- Preserve focus rings. Give icon-only buttons an accessible name. Ensure actions work with a keyboard and on narrow screens.
- Use short color/opacity transitions. Add `motion-reduce:transition-none` or `motion-reduce:animate-none` when adding motion; don't make essential content depend on animation.
- Provide loading, empty, error, and success states for each data-driven screen. Skeletons should follow the shape of the content they replace.

### Routing and Server Data

Router types are registered in `src/router.tsx`, so use typed `Link` destinations and route parameters. The root route supplies the themed 404 page; the router's default error component supplies the safe retry/home page, including child-route SSR failures. Use `throw notFound()` for absent records; keep unexpected failures on the error path. See [routing conventions](src/routes/README.md).

Start with route loaders and server functions for server data. Validate server-function input with `.validator(...)`, keep secrets on the server, and handle HTTP failures before returning data. See [the data-fetching pattern](docs/data-fetching.md). Add TanStack Query only when client-side caching, mutations, or background refresh are needed.

### Browser Storage

Pages are rendered on the server first, where `window` and `localStorage` don't exist. Read `localStorage` inside `useEffect`, not during render or in a `useState` initializer, or the first render will differ from the server HTML and React will log a hydration error.

## Configuration Files

| File             | Purpose                                                                                          |
| ---------------- | ------------------------------------------------------------------------------------------------ |
| `vite.config.ts` | Vite path aliases and Tailwind, Netlify, TanStack Start, React plugins                           |
| `tsconfig.json`  | Strict TypeScript, with the `@/*` alias for `src/*`                                              |
| `netlify.toml`   | Builds with `vite build`, publishes `dist/client`, dev server on port 8888 proxying Vite on 3000 |

## Development Commands

Use Node 22.13+ on the Node 22 line, Node 24, or Node 26+. The installed lint and test tools set this minimum alongside the framework.

```bash
npm run dev        # Start the Vite dev server on port 3000
npm run build      # Production build
npm run typecheck  # Type-check with tsc; the build doesn't
npm run lint       # Check TypeScript and React Hooks rules
npm run format:check # Check formatting
npm run format     # Format project files
npm test           # Run local form, control, and error page tests
npm run preview    # Preview the production build
```

## Conventions

- Components: PascalCase. Utilities and hooks: camelCase. Route files: kebab-case.
- Import from `src` with the `@/` alias.
- TypeScript fails on unused locals and parameters, so remove what you don't use.
- Use React hooks for state.
- Run the dev server or build once to generate route types before type-checking a fresh copy.
- Run build, typecheck, lint, format:check, and tests before reporting completion. Verify changed user flows locally; a passing build doesn't prove an interaction works.

## Application Name

`siteName` and `siteDescription` in `src/routes/__root.tsx` hold the product name (Tadbir) and description.
