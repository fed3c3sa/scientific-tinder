# Scientific Tinder — Match.science

A static MVP of a swipe/feed platform that pairs investors with deep-tech researchers. Built on Next.js 15 with `output: 'export'` so the whole thing runs as plain HTML/CSS/JS — no server, no database. State (current profile, saved projects, swipes, meeting requests) lives in the browser's `localStorage`.

**Live demo:** https://fed3c3sa.github.io/scientific-tinder/

## Local dev

```bash
npm install --legacy-peer-deps
npm run dev          # http://localhost:3000
```

## Pages

- `/` — investor picker (sets your profile in localStorage)
- `/researchers-picker` — pick a researcher to view their dashboard instead
- `/discover` — feed of researcher cards + sticky right-side detail panel
- `/tinder` — drag right = like, left = pass, ★ = save
- `/saved?tab=saved|interested|meetings` — pipeline tabs
- `/researcher/[id]` — full project page (pre-rendered for all 20 researchers)
- `/me` — researcher dashboard ("My project", "Who's interested", AI advisory)

## Score model

Sub-scores (all 0–100) are derived deterministically from researcher fields at build time:

```
TISS = 40 + patent_count*5 + min(publications,60)*0.5
FTMS = 20 + trl_level*9
MAS  = 45 + tech_tag_count*7 + hash%15
LALS = 40 + (industry+app_tag_count)*8 + hash%12
CPS  = MAS*0.30 + TISS*0.25 + FTMS*0.20 + LALS*0.25
```

## Build & deploy to GitHub Pages

```bash
GITHUB_PAGES=1 npm run build      # outputs to ./out/
npm run preview                   # serves the static build locally
```

Pushing to `main` triggers `.github/workflows/deploy.yml`, which runs the static build with `GITHUB_PAGES=1` (sets `basePath: /scientific-tinder`) and publishes `out/` to GitHub Pages.

**One-time GitHub setup:** repository → Settings → Pages → Source: **GitHub Actions**.

## Reset state

In the browser console:
```js
localStorage.removeItem('matchscience.v1')
```

Or click "← Switch profile" in the sidebar.

## Stack

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind 3 · framer-motion · Inter font.

Seed data (45 users, 20 researchers, 10 investors, 36 tags) imported from `src/data/seed/*.json` at build time. No runtime fetches — everything is bundled.
