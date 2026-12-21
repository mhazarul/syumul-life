# Tadbir — 10 Muwasafat life system

Tadbir helps individuals, families and communities live Islam as a whole. It starts with a muhasabah built on the 10 Muwasafat Tarbiyah, turns the answers into a 3-year plan of goals, yearly achievements, projects and tasks, and then breaks that plan down into monthly achievements, weekly tasks and daily amal.

## What's in the app

- **Landing page** (`/`): the 10 Muwasafat, the three fields and how the plan cascades.
- **Muhasabah** (`/assessment`): 20 reflections (two per muwasafat) for an individual, family or community, a 3-year target level for each, and a choice of 2–5 priorities.
- **3-year plan** (`/plan`): goals, Year 1/2/3 achievements, projects and quarterly tasks, plus the muwasafat profile and a 36-month timeline.
- **Rhythm** (`/rhythm`): daily amal checklist, weekly tasks and muhasabah journal, monthly achievements and review.

Plans are stored in the browser for now. A sample family plan can be loaded from the empty plan screen.

## Tech

- TanStack Start (React 19, TanStack Router) on Vite
- Tailwind CSS 4 and shadcn/ui components
- Deployed on Netlify

## Run locally

```bash
pnpm install
pnpm dev        # http://localhost:3000
# or, with Netlify platform emulation:
netlify dev
```

## Roadmap

Accounts and Netlify Database persistence, editable plans, family spaces with members, community organisations with shura and reporting, AI-assisted guidance and reminders, and a Bahasa Melayu interface. See [PLAN.md](PLAN.md).
