# Roadmap — Open Wellness & Nature Commons

Built in stages; avoid releasing every feature at once. The foundation (governance,
privacy, content quality) comes first.

## Standing constraints (decided by the project owner)

These rules govern every phase and override older planning notes:

1. **Nature-based, not pharmaceutical.** Content is sourced from nature-connected
   research, open-access environmental & planetary-health science, and open
   nature-technology projects — never pharmaceutical or clinical-treatment sources,
   except where a general health authority directly supports a nature-based point.
   See CONTENT_POLICY.md.
2. **No API keys, no quotas.** The app is local-first and fully offline. Nature
   platforms (GBIF, iNaturalist, Pl@ntNet, POWO, OpenStreetMap) are link-outs and
   learning references only — their live APIs are never called. See DATA_SOURCES.md.
3. **Account optional, everything free.** Every feature works with no account, on
   the device, for free. An account profile is an opt-in for future cross-device
   access only; it never gates features. See GOVERNANCE.md.
4. **AGPL-3.0-or-later**, open for collaboration (decided).

## Phase 1 — Foundation & governance
- ✅ Finalise requirements and architecture.
- ✅ Establish the open repository; apply chosen licences and contribution policies.
- 🟡 Implement account & permission structures (when collaboration begins) — an
  optional local account profile exists now; roles/permissions need the backend.
- ✅ Separate personal and public data (local-first by default).
- 🟡 Build reviewer/administrator workflows (needs the collaboration backend).
- ✅ Establish editorial & health-safety policies (CONTENT_POLICY, EDITORIAL_POLICY).
- **Deliverable:** a secure, governed base ready for real contributions.

## Phase 2 — Core wellness experience (local-first)
- ✅ Personal dashboard ("My Life").
- ✅ Routines, habits, personal goals.
- ✅ Private journal & reflection tools.
- ✅ Nutrition & food education; movement & exercise education; sleep & recovery
  (bundled USDA-FDC CC0 foods, MoveKit exercises).
- ✅ First learning pathways (Learn & Discover, curated local library).
- **Deliverable:** a useful free wellness product for everyday users.

## Phase 3 — Nature & environment
- ✅ Nature explorer (quick-log of nature moments) + activities from bundled
  open datasets.
- ✅ Plant/tree knowledge: local planting calendar (tropical/West-Africa seasons,
  FAO/extension-sourced).
- ✅ Gardening & food growing (Grow & Garden with planting calendar).
- ✅ Nature-centred learning content (nature connectedness, green exercise, blue
  spaces, forest bathing, planetary health).
- 🔁 GBIF / iNaturalist / Pl@ntNet integration — **re-scoped as no-key link-outs
  only** (standing constraint 2). Identification features deferred until they can
  run offline without keys, with "suggestion, not safety advice" labelling.
- **Deliverable:** a genuine nature-centred wellness platform.

## Phase 4 — Open knowledge commons
- ✅ Contribution workspace (local propose → export/import JSON, reviewed before
  shipping — see Commons).
- ✅ Optional cross-device sync is **LIVE** (opt-in): email OTP sign-in,
  push/pull of the Settings-export dump, RLS schema
  (`supabase/migrations/0001_init.sql`) applied automatically at build time by
  `scripts/apply-migration.mjs` using the Vercel Supabase integration's
  connection string (build log: `[migrate] applied ... OK`). The app stays 100%
  local unless a user signs in and taps Back up.
- 🟡 Content review queues; specialist verification (schema ready in the
  migration — `contributions.status` workflow; reviewer UI pending).
- 🟡 Public knowledge library & content packs (bundled datasets live; community
  packs pending review queues).
- 🟡 Community translations (i18n scaffold live: EN/FR UI strings; Commons
  contribution flow ready for content localisation).
- 🟡 Version history & corrections (contribution corrections supported locally;
  history pending backend).
- 🟡 Community discussion & moderation (pending backend).
- **Deliverable:** a community-maintained knowledge platform.

## Phase 5 — Advanced capabilities
- ✅ Personalised learning recommendations (local, rules-based).
- ✅ Meal & exercise reference + offline library export/import.
- 🟡 Programme builders (first programmes bundled; builders pending).
- 🟡 Nature discovery maps (needs offline map data without API keys — deferred).
- ✅ Offline learning packs (bundled datasets + service-worker precache).
- 🟡 More languages (EN/FR fully covers nav + all page headers/subtitles;
  body copy and further locales come via the Commons contribution flow).
- 🟡 Native Android/iOS; research & institutional partnerships.
- **Deliverable:** a mature, extensible wellness ecosystem.

## Launch readiness checklist (before public launch)
- ✅ Privacy & data separation tested (local-first, no server for personal data).
- 🟡 Role permissions tested against unauthorised access (pending backend).
- 🟡 Reviewer/administrator workflows operational (pending backend).
- 🟡 Contribution approval/rejection working; audit logs available (pending backend).
- ✅ Every public article has appropriate sources (curated + attributed).
- ✅ High-risk content has specialist review policy in place (CONTENT_POLICY).
- ✅ Third-party data/media attribution implemented (ATTRIBUTIONS, DATA_SOURCES).
- ✅ Accessibility basics: skip link, aria-labels, theme-color, focus states
  (full audit still pending).
- ✅ Backup, export, deletion procedures tested.
- ✅ Security reporting & incident procedures published.
- ✅ Public source repository & project policies available.

## Current status
- ✅ Local-first PWA (React + Vite + TS, MUI, Dexie/IndexedDB, PWA) — free,
  offline-capable, no account required.
- ✅ AGPL-3.0-or-later licence decided; ATTRIBUTIONS, CONTRIBUTING, governance and
  policy docs drafted and current.
- ✅ Nature-based content reorientation complete: pharma sources removed; no-key
  sources only (see DATA_SOURCES.md, ATTRIBUTIONS.md, CONTENT_POLICY.md).
- ✅ Optional account (local profile only) — see Settings.
- ✅ Contribution workspace in The Commons (local propose/export/import).
- ✅ Health Education page with nature-based, open-access topics.
- ✅ i18n (EN/FR): nav, dashboard quick links, all 15 page headers/subtitles and
  greetings are translated; long-form body copy stays English until the Commons
  localises it.
- ✅ Vercel deployment config (`vercel.json`) — static build, SPA rewrites.
  **Deploy pending:** the Vercel GitHub connection must include
  CyberElias-TechPros/i-m-alive (owner to fix, then say "deploy it").
- ✅ Cross-device sync live (opt-in) — schema applied on deploy; see Phase 4.
- 🟡 Backend collaboration remainder: roles/reviewer UI/content packs remain
  Phase 4 work.
- 🟡 Formal accessibility & mobile usability audit (automated/code-level pass
  done: labels, focus management, reduced motion, lang sync; device testing
  still pending).
- 🟡 Trademark/name check — **survey done, risk found**: "I'm Alive" collides with
  at least two active check-in/safety apps (see GOVERNANCE.md naming section).
  **Owner decision (Dec 2026):** keep both names provisional; no domains,
  listings or marketing until a professional search and final choice.
