# Live Client Dashboard — Peak Performance PT

A single-page performance dashboard built for Sarah Mitchell, owner of Peak
Performance PT (Brisbane). It's designed so a non-technical business owner
can glance at it and understand, in under 10 seconds, whether the business
is on track this month.

## What it shows

- **Overall Health badge** — a single green/amber/red verdict, rolled up from
  three underlying metrics (leads, discovery calls booked, show-up rate).
- **KPI cards** — leads this month vs. target, discovery calls booked vs.
  target, and the overall lead-to-enrolled conversion rate.
- **Pipeline Conversion** — a horizontal funnel showing how leads move
  through New Lead → Contacted → Booked Call → Showed Up → Enrolled, with
  the conversion % labeled at each step.
- **Weekly Leads Trend** — new leads captured each of the last 8 weeks.
- **This Week at a Glance** — new leads, calls booked, upcoming discovery
  calls, and no-shows (flagged for follow-up).

All numbers are illustrative sample data — see [src/data/dummyData.js](src/data/dummyData.js).
The traffic-light health logic (green ≥90% of target, amber 70–90%, red
<70%) lives in [src/utils/health.js](src/utils/health.js) and is shared by
every indicator on the page.

## Running locally

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

## Stack

Vite + React + Tailwind CSS + Recharts. No backend, no auth, no API calls —
everything is self-contained and reads from the local dummy data file.

## Project structure

```
src/
  components/   Dashboard UI pieces (KPI cards, funnel, charts, panels)
  data/         Dummy data (src/data/dummyData.js)
  utils/        Health-check logic (src/utils/health.js)
  App.jsx       Page layout / composition
```
