# World Cup 2026 Bangladesh Calendar

A Next.js 15 website for Bangladesh football fans, optimized for Asia/Dhaka time. Users can select teams, view personalized match schedules, generate calendar files, and explore team-specific pages.

## Features

- Bangladesh-only timezone support (Asia/Dhaka, UTC+6)
- Team selection with search, multi-select, and select/unselect all
- Monthly calendar view, list view, and timeline view
- Personalized `.ics` export
- Google Calendar import link
- Apple/Outlook compatible ICS export
- Match detail pages with countdowns
- Team pages for all sample teams
- Dark mode with persisted preference
- English and Bengali language support
- SEO-friendly routes and JSON-LD structured data

## Project structure

- `app/` - Next.js App Router pages and API route
- `src/data/` - Static team and match dataset
- `src/lib/` - Shared utilities, time conversion, calendar exports, structured data
- `src/components/` - Client-side pages and reusable UI components
- `src/components/ui/` - Design system primitives

## Important routes

- `/` - Home
- `/world-cup-2026-bangladesh-time` - SEO alias homepage
- `/teams/[slug]` - Team schedule pages
- `/match/[id]` - Match detail pages
- `/api/calendar` - ICS export API endpoint

## Setup

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deployment

Deploy to Vercel from this repository. The site is fully static for the home page and team pages, with a server route for ICS calendar generation.

## Notes

- All times are converted to Bangladesh time using `Asia/Dhaka`.
- The dataset is a sample static schedule + team roster for World Cup 2026.
