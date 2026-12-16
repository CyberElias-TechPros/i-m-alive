# WellMe — Development

This is the **WellMe 1.0** implementation: a free, offline-capable, **nature-based
holistic wellness** PWA, built per the strategy in `README.md`.

WellMe is **open source** — code under the [MIT License](LICENSE), and its curated
content is drawn from open-access sources credited in [ATTRIBUTIONS.md](ATTRIBUTIONS.md).
It is free for anyone to use and to collaborate on. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Stack

- **Vite + React + TypeScript** — app foundation
- **MUI (Material UI) + Framer Motion** — calm, accessible UI with gentle transitions
- **PWA (`vite-plugin-pwa`)** — installable, offline-capable via service worker
- **Dexie (IndexedDB)** — fully local-first data layer, no server or account
- **@mui/x-charts** — on-device trends (mood, habits, sleep)
- **Vitest + Testing Library** — unit & component tests

## Principles (from the blueprint)

- **Local-first:** all data lives in the browser. No mandatory backend, account, or
  paid API. Users can export/import/clear everything from Settings.
- **Offline-capable:** the PWA works without a network connection.
- **Zero-cost to operate:** static build, deployable to Cloudflare Pages / Vercel /
  any static host. Optional cloud sync is intentionally out of scope for 1.0.
- **No AI dependency at MVP:** recommendations are rules-based and curated.

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
```

Other scripts:

```bash
npm run build      # production build + service worker (dist/)
npm run preview    # preview the production build
npm run typecheck  # tsc --noEmit
npm test           # vitest run
```

## Project structure

```
src/
  main.tsx            app entry (ThemeProvider, Router)
  App.tsx             routes
  theme.ts            calm nature-inspired theme
  navigation.tsx      the 10 WellMe modules
  db/
    database.ts       Dexie schema, export/import/clear
    hooks.ts          reactive useLiveQuery wrappers
  lib/
    date.ts           date helpers
    stats.ts          streaks, averages, sleep math
    content.ts        curated local content (nature, learning, programmes)
  components/         layout, bottom nav, shared UI
  pages/              one file per module
src/test/setup.ts    jsdom + fake-indexeddb
```

## Modules

Home · Mind & Mood · Habits · Journal · Nutrition (hydration + meals) · Sleep ·
Movement · Nature · Learn · Programmes · Progress · Settings.

## Tests

`src/lib/stats.test.ts`, `src/db/database.test.ts`, `src/components/MoodPicker.test.tsx`.
CI runs `typecheck`, `test` and `build` on every push/PR (`.github/workflows/ci.yml`).
