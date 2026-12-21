# Tadbir roadmap

Tadbir is a strategic management system that helps individuals, families and communities live Islam as a whole, using the 10 Muwasafat Tarbiyah as the development standard (see `docs/strategic-management-blueprint.html`). The core loop is: **muhasabah → 3-year goals and yearly achievements → projects and tasks → monthly, weekly and daily rhythm → review**.

The product is being built in small, self-contained milestones. Each one leaves the product usable.

## Milestone 1 — Product surface ✅

- Landing page explaining the 10 Muwasafat, the three fields (individual, family, community) and how the plan cascades.
- Muhasabah questionnaire (`/assessment`): choose a field, name and niyyah; two reflections per muwasafat rated 1–5; a 3-year target level; a review of today vs. target; choose 2–5 priorities; generate the plan.
- 3-year plan (`/plan`): goals per priority muwasafat with Year 1/2/3 achievements, projects with tasks scheduled by quarter, add-task, task completion, 36-month timeline and muwasafat profile.
- Rhythm (`/rhythm`): daily amal checklist with 7-day history, weekly tasks with due project tasks and a weekly muhasabah journal, monthly achievements with a 36-month heatmap and review prompts.
- Plan content library for all 10 muwasafat × 3 fields in `src/lib/muwasafat.ts`.
- Data is kept in the browser (`localStorage`) behind one store API in `src/lib/plan.ts`. A sample family plan lives in `src/lib/sample.ts`.

## Milestone 2 — Accounts and saved plans

- Netlify Identity sign-up and login (email plus Google).
- Netlify Database schema: users, plans, goals, projects, tasks, rhythm log entries, reflections.
- Server routes replacing the `localStorage` store; keep the `usePlan` / `updatePlan` / `toggleLog` API so screens barely change.
- Import an existing browser plan into the account on first login.

## Milestone 3 — Editable plans

- Edit goal titles, achievements, monthly/weekly/daily items; add and remove projects.
- Add or drop priority muwasafat mid-plan; record why (learning log).
- Re-run the muhasabah each year and compare profiles over time.

## Milestone 4 — Families

- A family space with members and roles (parent, child, guardian).
- Shared family plan plus each member's personal plan; assign tasks and daily amal to members.
- Age-appropriate child view for daily amal and the prayer chart.
- Weekly family meeting agenda generated from the plan.

## Milestone 5 — Communities

- Community organisations (surau, masjid, NGO, usrah) with shura, coordinators, naqib and volunteers.
- Programme projects with owners, resources and volunteer rosters.
- Monthly reporting and quarterly evaluation (input, output, outcome, learning), following the blueprint.
- Privacy controls: individual and family data is never visible to the community without consent.

## Milestone 6 — Guidance and reminders

- AI-assisted personalisation (Netlify AI Gateway): adapt goal templates to a person's context and suggest next steps from the weekly muhasabah, always marked as suggestions to review with a teacher.
- Prayer-time aware daily schedule by location.
- Email or push reminders for daily amal, the weekly muhasabah and the monthly review (scheduled functions).

## Milestone 7 — Content governance and language

- Admin tools for a shura or naqib to review and adapt the content library (dalil, fiqh, age and context; wajib vs. sunat).
- Bahasa Melayu interface alongside English.
- 90-day starter programme from the blueprint (Establish direction → Build the system → Execute and evaluate).
