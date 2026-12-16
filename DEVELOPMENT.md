# WellMe — Development

This is the **WellMe** implementation: a free, offline-capable, **nature-based
holistic wellness** PWA, and the working prototype for the replanned **Open Wellness
& Nature Commons** described in `README.md`.

WellMe / **I'm Alive** is **open source** — code under the
[GNU AGPL-3.0-or-later](LICENSE) (see [GOVERNANCE.md](GOVERNANCE.md)), with curated
content drawn from open-access sources credited in [ATTRIBUTIONS.md](ATTRIBUTIONS.md)
and [DATA_SOURCES.md](DATA_SOURCES.md). It is free for anyone to use and to
collaborate on. See [CONTRIBUTING.md](CONTRIBUTING.md).

### Project vision (replanned)
A free, collaborative platform for learning, practising and sharing healthier ways of
living in harmony with ourselves, our communities and the natural world — organised
into ten interconnected domains (My Life, Food & Nutrition, Movement, Rest/Sleep,
Mind & Emotional, Nature & Environment, Growing/Gardening, Health Education, Learn &
Discover, and The Commons). Personal wellness works without an account; collaboration
requires one; professional review requires elevated permissions.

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
