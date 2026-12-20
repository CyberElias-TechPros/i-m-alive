# Governance — WellMe / I'm Alive (Open Wellness & Nature Commons)

WellMe is being replanned as a **free, collaborative, nature-centred whole-life
wellness commons**: a public resource people can learn from, use, improve and
contribute to, while keeping their personal health and wellness information private.

> **Name note:** "WellMe" is the working name used in the current codebase. The
> replanned vision also uses "I'm Alive". Both are **provisional** until name and
> trademark checks are completed. See the naming section below.

## Mission & vision

- **Mission:** Make reliable, practical knowledge about healthy living accessible
  to everyone, regardless of income, location, age, experience or ability.
- **Vision:** A global, community-maintained library and set of tools that help
  people understand their bodies, eat well, move, rest, reconnect with nature,
  and learn from credible research and qualified professionals.

## Guiding principles

1. **Whole-person wellness** — physical, mental, emotional, social and
   environmental wellbeing are connected.
2. **Nature connection** — nature is part of the learning and lifestyle approach,
   not just a background theme.
3. **Evidence before popularity** — community contributions welcome, but popular
   claims are not automatically health guidance.
4. **Accessible to everyone** — free core access, low-bandwidth, mobile-first,
   plain language, inclusive.
5. **Personal privacy** — personal wellness records are private by default.
6. **Open collaboration** — contribute knowledge, code, translations, research.
7. **No unnecessary commercialisation** — no paywall for essential knowledge or
   basic tools.
8. **Cultural and ecological respect** — local foods, environments and traditions
   recognised; tradition is not presented as scientific proof.

## Standing constraints (project owner decisions)

These override any older planning note and apply to every contribution and phase:

1. **Nature-based sourcing.** Content comes from nature-connected research,
   open-access environmental & planetary-health science, and open nature-technology
   projects — not pharmaceutical or clinical-treatment sources (a general health
   authority is cited only where it directly supports a nature-based point).
   See CONTENT_POLICY.md.
2. **No API keys, no quotas.** The app runs local-first and offline. Biodiversity
   platforms (GBIF, iNaturalist, Pl@ntNet, POWO, OSM) are link-outs only; their live
   APIs are never called from the app. See DATA_SOURCES.md.
3. **Account optional, everything free.** Every feature works with no account, on
   the device, for free. An account profile is an opt-in reserved for future
   cross-device access; it must never gate any feature.
4. **AGPL-3.0-or-later** for code (adopted), open for collaboration.

## Roles & permissions

A person may hold more than one role, but roles are granted deliberately. A
contributor does not automatically become a reviewer.

| Role               | Permissions                                                                    |
| ------------------ | ------------------------------------------------------------------------------ |
| Visitor            | Browse public content, use public learning materials and local wellness tools  |
| Registered member  | Save preferences, follow learning paths, participate in discussions            |
| Contributor        | Submit articles, recipes, translations, resources and corrections              |
| Subject specialist | Provide professional/specialist reviews within verified scope                  |
| Content reviewer   | Review submissions for quality, safety, accuracy and licensing                |
| Domain editor      | Maintain an assigned subject area and coordinate its content                  |
| Moderator          | Handle reports, abuse, spam and community conduct                             |
| Administrator      | Manage users, roles, settings and security                                    |
| Project owner      | Governance, releases, high-level administration and direction                  |

### Permission matrix (summary)

| Capability                | Visitor | Member | Contributor | Reviewer | Moderator | Admin |
| ------------------------- | ------- | ------ | ----------- | -------- | --------- | ----- |
| Read public content       | Yes     | Yes    | Yes         | Yes      | Yes       | Yes   |
| Use private local tools   | Yes     | Yes    | Yes         | Yes      | Yes       | Yes   |
| Submit public content     | No      | Limited| Yes         | Yes      | Yes       | Yes   |
| Publish public content    | No      | No     | No          | Approved | No        | Yes   |
| Review health claims      | No      | No     | No          | In scope | No        | Yes   |
| Moderate discussions      | No      | No     | No          | No       | Yes       | Yes   |
| Suspend accounts          | No      | No     | No          | No       | Limited   | Yes   |
| Grant staff roles         | No      | No     | No          | No       | No        | Yes   |

A specialist may only review within their verified competence (e.g. a nutrition
professional may not certify unrelated clinical claims).

## Contribution workflow

1. **Submit** — article, correction, recipe, observation, resource or translation.
2. **Automated checks** — required fields, duplicates, spam, source links,
   licensing, prohibited claims.
3. **Editorial review** — clarity, relevance, evidence, attribution.
4. **Specialist review** (when required) — health/nutrition/exercise content goes
   to a qualified reviewer.
5. **Approval & publication** — with attribution, sources and version history.
6. **Ongoing maintenance** — readers report errors; editors update or withdraw.

## Content risk classification

| Level      | Examples                                                              | Required review                      |
| ---------- | --------------------------------------------------------------------- | ----------------------------------- |
| Low        | Nature journaling, gardening experiences, lifestyle reflections       | Editorial                           |
| Moderate   | Exercise routines, general nutrition, sleep guidance                  | Editorial + relevant specialist     |
| High       | Disease-prevention, supplement, pregnancy, therapeutic-diet claims    | Qualified professional review        |
| Prohibited | Diagnosis, prescriptions, cures, unsafe plant-use claims               | Reject or remove                    |

## Community protection

Terms of use, privacy policy, code of conduct, contributor agreement, copyright/
licence declaration, reporting & appeals, conflict-of-interest declarations for
reviewers, editorial independence, version history and correction records, and a
clear distinction between community and professionally reviewed content.

## Licensing model (proposed)

| Material                              | Proposed licence                        |
| ------------------------------------- | -------------------------------------- |
| Application source code               | AGPL-3.0-or-later *(adopted)*           |
| Original articles & guides            | CC BY-SA 4.0                          |
| Original illustrations & media        | CC BY-SA 4.0 where appropriate         |
| Project-created datasets             | Explicit dataset licence (post-review) |
| Personal journals & wellness records  | Private; never auto-published          |
| Third-party software / data / media  | Retain each upstream licence           |
| Community contributions              | Contributor chooses from permitted licences |

> **Adopted:** the code is released under the **GNU AGPL-3.0-or-later** (full text in
> [LICENSE](LICENSE)). This keeps the commons free even when the app is hosted as a
> network service.

## Naming

The project is labelled **"I'm Alive"** as its working name (provisional). The name
remains subject to trademark checks before any public release, domain purchase, or
app-store listing. The codebase may still reference "WellMe" internally; both are
provisional pending that check.

### Name-collision survey (December 2026 — not legal advice)

A web search for app-store and trademark conflicts found **significant collisions
for "I'm Alive" in exactly our category**:

| Conflict | What it is | Risk |
| --- | --- | --- |
| **I'm Alive — Daily Check-In** (imalive.co, Mendios Technologies / WebMobi, India) | Active safety check-in app on the App Store (id6758555169, v2.6.x) and Google Play; its ToS asserts ownership of "trademarks, service marks and logos" | **High** — same category (health/wellness mobile app), actively shipped, asserts marks |
| **I'm Alive — IA** (Google Play, I'M ALIVE LLC, US) | Active welfare-monitoring/check-in app | **High** — same category, same name |
| **I'm Alive** (CANSA/MyLife, South Africa) | 2022 fundraising campaign name | Medium — marketing use, not software |
| **I'M ALIVE!** (US reg. 3377828, Florida Aquatic Nurseries) | Live aquarium plants (class 31) — **cancelled** 2014 | Low — different class, dead mark |
| **WellMe: Track & Boost Wellness** (App Store) | Existing wellness tracker using our former working name | High for "WellMe" |

**Conclusion:** both provisional names carry real app-store collision risk. Do
**not** purchase domains, publish app-store listings, or print marketing under
either name until (a) a professional trademark search is completed and (b) the
project owner selects a distinct, available name. This survey is informational,
not legal advice.

**Owner decision (December 2026):** keep both names provisional for now. Ship and
develop under "I'm Alive"; no domains, listings, or marketing until a
professional search and a final decision.

## Current status & open items

Done (see ROADMAP.md for the full phase view):
- ✅ Governance, editorial, privacy, security and content policies published.
- ✅ Local-first PWA: full wellness system (dashboard, moods, habits, journal,
  nutrition, sleep, movement, nature, garden, health education, learn, commons,
  programmes, progress, settings) — free, offline, **no account required**.
- ✅ Nature-based content reorientation; no-key sources only; attributions current.
- ✅ Optional local account profile + opt-in cross-device sync (email OTP,
  push/pull dump).
- ✅ Cross-device sync **live and opt-in**: RLS schema applied automatically on
  every deploy (`scripts/apply-migration.mjs`, build log
  `[migrate] applied ... OK`) against the integration-provisioned Supabase
  project. The app remains 100% local unless the user signs in and taps
  Back up; credentials stay integration-managed (never stored in the repo).
- ✅ Contribution workspace (propose → local first → submit online → reviewed
  before shipping; export/import JSON bundles).
- ✅ Roles & permissions **enforced** (`profiles.role`: member / contributor /
  reviewer / admin; RLS + server-side guards; the first account to sign in on a
  fresh database becomes the admin; every role change is audited).
- ✅ Review queue, approval/rejection with decision notes, audit log
  (`/review`, reviewer/admin only — hidden from the nav otherwise).
- ✅ Per-entry consent: share ONE contribution with a named email, revoke any
  time (the "consent flow"); grantee reads it only after signing in.
- ✅ Version history: every content edit auto-snapshots the previous version
  (`contribution_revisions`), visible per submission.
- ✅ Community discussion & moderation (comments on approved content; reviewers
  can hide/unhide; everything auditable).
- ✅ Content packs: versioned `im-alive-content-pack` export from approved
  content + de-duplicating import into the local library.
- ✅ i18n (EN/FR/DE/ES at full UI key parity), PWA icons, local notifications,
  error boundary.
- ✅ Offline nature places map (personal pins, schematic SVG — no tiles, no
  API keys, works offline).

Open:
- 🟡 End-to-end verification by the owner: sign in → submit → review →
  approve; set the Supabase auth `site_url` to
  https://i-m-alive.vercel.app (OTP codes work without it).
- 🟡 Formal accessibility & mobile usability audit (code-level pass done;
  device testing pending).
- 🟡 Name decision — see the name-collision survey above; both provisional names
  carry app-store risk. Professional search + owner selection required before
  public launch.
- 🟡 Native Android/iOS store builds and partnership/funding outreach —
  non-code work (needs store accounts, native toolchains and owner outreach);
  the PWA is already installable on both platforms.
