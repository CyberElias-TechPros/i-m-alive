# I'm Alive — Development

This is the **I'm Alive** implementation (formerly the "WellMe" prototype): a free,
offline-capable, **nature-based holistic wellness** PWA, and the working prototype
for the **Open Wellness & Nature Commons** described in `README.md`.

I'm Alive is **open source** — code under the
[GNU AGPL-3.0-or-later](LICENSE) (see [GOVERNANCE.md](GOVERNANCE.md)), with curated
content drawn from open-access, nature-based sources credited in
[ATTRIBUTIONS.md](ATTRIBUTIONS.md) and [DATA_SOURCES.md](DATA_SOURCES.md). It is
free for anyone to use and to collaborate on. See [CONTRIBUTING.md](CONTRIBUTING.md).

Three standing rules govern the build (see GOVERNANCE.md): nature-based sources
only (no pharmaceutical content), no API keys or quotas anywhere (fully offline),
and no feature ever gated behind an account (the optional local profile is only
for future cross-device access).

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
  main.tsx            app entry (ThemeProvider, Router, ErrorBoundary)
  App.tsx             routes
  theme.ts            calm nature-inspired theme
  navigation.tsx      the 10 modules (nav + labels)
  i18n/
    index.ts          minimal i18n (EN/FR), persisted language, useLanguage
  db/
    database.ts       Dexie schema (v3 + contributions), export/import/clear
    hooks.ts          reactive useLiveQuery wrappers
  lib/
    date.ts           date helpers
    stats.ts          streaks, averages, sleep math
    content.ts        curated local content (nature, learning, programmes)
    rules.ts          wellness rules engine (suggestions)
    recommend.ts      local, rules-based recommendations
    notify.ts         defensive Web Notifications wrapper
    libraryio.ts      offline library export/import
    contribio.ts      contribution export/import (The Commons)
    account.ts        optional local account profile (never gates features)
    datasets/         bundled open data: foods, exercises, planting calendar
  components/         layout, bottom nav, cards, AccountCard, ErrorBoundary
  pages/              one file per module
src/test/setup.ts    jsdom + fake-indexeddb
vercel.json          Vercel static deploy (SPA rewrites, sw.js no-cache)
```

## Modules

My Life (dashboard) · Nature & Environment · Mind & Emotional · Movement ·
Food & Nutrition · Rest & Sleep · Grow & Garden · Health Education ·
Learn & Discover · The Commons (contribution workspace) · Habits & Routines ·
Journal · Programmes · Progress · Settings (export/import, optional account,
language, reminders).

## Tests

10 test files, 56 tests: `src/lib/{stats,rules,recommend,notify,libraryio,contribio,account}.test.ts`,
`src/lib/datasets/datasets.test.ts`, `src/db/database.test.ts`,
`src/components/MoodPicker.test.tsx`.
CI runs `typecheck`, `test` and `build` on every push/PR (`.github/workflows/ci.yml`).
