# Analytics Dashboard

A responsive analytics dashboard with metric cards and line, bar, and pie charts built from sample data.

**Live demo:** https://analyticsdashboard-mh7y.onrender.com (Render free tier — first load can take ~20 s while it wakes up)

![Screenshot](docs/screenshots/AnalyticsDashboard-screenshot.png)

## What it does

A single-page dashboard showing business metrics at a glance: revenue, users and conversions as metric cards, plus monthly sales as line, bar and pie charts, with a date display.

## Features

- Metric cards with icons (Revenue, Users, Conversions)
- Line, bar, and pie charts (Recharts)
- Responsive layout
- Date display

## Tech stack

- Next.js 13
- React
- Tailwind CSS
- Recharts
- date-fns
- lucide-react (icons)

## Run locally

```bash
git clone https://github.com/yadavshruti6/AnalyticsDashboard.git
cd AnalyticsDashboard
npm install
npm run dev
```

Then open http://localhost:3000.

```bash
npm run build   # production build
npm run start   # start the production build
```

## Status

Small learning project. The charts use sample data defined in the page component — there is no backend or live data source.

## Author

Built by **Shruti Yadav** — B.Tech ECE, IIIT Kota (Class of 2027). [GitHub](https://github.com/yadavshruti6) · [LinkedIn](https://www.linkedin.com/in/shruti-yadav-57108a2a3/)
