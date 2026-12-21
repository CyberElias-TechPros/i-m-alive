# Privacy Policy (commitments)

I'm Alive is a **free, open wellness and nature commons**. These are our privacy
commitments. A full legal policy must be completed and reviewed by a lawyer before
launch.

## What we commit to

- **Local-first by default.** Your personal wellness records (mood, journal, habits,
  sleep, movement, nutrition logs) are stored on your own device. They are not sent
  to our servers unless you explicitly choose to contribute or sync.
- **No account required.** Every feature works with no account, for free, on your
  device. An optional account profile exists only so you can reach your data from
  another device; it never gates any feature.
- **No keys, no quotas, no third-party calls.** The app makes no calls to external
  APIs (no API keys, no quotas). Nature platforms (GBIF, iNaturalist, Pl@ntNet, OSM)
  are plain links you choose to open.
- **Sync only when you ask for it.** Cross-device sync is opt-in: you request an
  email sign-in code, then explicitly tap "Back up now". The backup is the same
  JSON as a Settings export, stored in a personal, row-level-security-protected
  table (Supabase/Postgres) that only your signed-in account can read. "Restore"
  replaces the current device's data and warns you first; **"Delete backup"**
  removes the server copy entirely. Signing out stops all uploads; the app
  continues to work locally.

## What is stored server-side (and only when you sign in)

Nothing leaves your device unless you sign in **and** take an explicit action:

| Data | When it reaches the server | Who can see it |
| --- | --- | --- |
| Full backup snapshot | Only when you tap "Back up now" | Only your account (RLS); deletable via "Delete backup" |
| Contributions you submit to the commons | Only when you tap "Submit to the commons" | You, reviewers/admins; approved ones are public |
| Your role (member/contributor/reviewer/admin) | On first sign-in | Reviewers (for the review queue) |
| Audit entries for your review/role actions | When you act as reviewer/admin | Reviewers/admins |
| Shares you grant or receive (email addresses) | When you share one entry | You and the named person |
| Comments you post | When you post | Everyone (moderators can hide) |

Your mood, journal, habits, sleep, nutrition, places and imported content packs
stay **local-only** unless they are inside a backup you choose to create.
- **No surveillance business model.** We do not run ad networks and we do not sell
  personal data. Free means free, not ad-supported.
- **Minimal collection.** We collect only what a feature needs, and we explain why.
- **Your data is yours.** You can export all of your personal data at any time and
  delete it completely, including your account.
- **Aggregate, not personal.** Any analytics we use are privacy-preserving and
  aggregated; they never contain health details.
- **Transparent sources.** Curated content credits its open-access sources
  (see ATTRIBUTIONS.md and DATA_SOURCES.md).

## What we do not do

- We do not diagnose, prescribe, or present the app as a replacement for a
  healthcare professional.
- We do not store health details in public profiles, analytics, URLs, or logs.
- We do not share personal information with third parties for advertising.

## Regional compliance

The project will comply with the **Nigeria Data Protection Act 2023 (NDPA)** and,
where relevant, the **GDPR** (EU/UK). A Data Protection Impact Assessment is required
because the app handles mood- and health-related data.

## Your controls

- Export / import your data (JSON) from Settings.
- Delete individual entries or your entire local record.
- Sign in → **Back up / Restore / Delete backup** for the server copy.
- **Revoke** any per-entry share at any time (The Commons → your contributions).
- Withdraw your own submissions while they are still pending review.
- Request account deletion where accounts exist.

> This document is a statement of intent for an open project, not legal advice.
