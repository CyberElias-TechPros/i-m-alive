# Security Policy

## Supported versions

WellMe is under active development. Security fixes are applied to the latest
committed `main` / working branch.

## Reporting a vulnerability

Please report suspected vulnerabilities **privately**:

- Open a **private security advisory** on the GitHub repository, or
- Email the maintainers at **security@wellme.example** (replace with the project's
  real address before launch).

Do **not** open public issues for security vulnerabilities.

We aim to acknowledge reports within 72 hours and to provide a remediation timeline
within 7 days.

## Data-separation principles (non-negotiable)

- **Private personal data** (journal entries, mood, habits, sleep, activity,
  preferences) is stored locally on the user's device by default and is never sent
  to a community backend without an explicit, deliberate action.
- **Server-side enforcement.** The collaboration backend (Supabase/Postgres)
  enforces separation with row-level security on every table plus role checks
  (member/contributor/reviewer/admin); clients cannot read others' rows,
  self-approve, or alter roles — the database refuses it regardless of client
  code. Review decisions and role changes are written to an immutable audit log.
- **Public project data** (articles, recipes, nature observations, translations,
  corrections) is reviewed before publication and clearly separated from personal
  data.
- Health details must **never** be stored in public profiles, analytics events,
  URLs, or error logs.

## Security expectations

- Encryption in transit and at rest for any synced data.
- Least-privilege access and secrets management.
- Dependency and container scanning in CI.
- Rate limiting and input validation on any server-side endpoint.
- A penetration test before public launch and at least yearly thereafter.
- Backups and a documented incident-response plan.

## Local-first caveat

Local storage alone is not a complete security strategy. Users must be warned about
shared devices, device access, and browser-data loss. Provide clear export, backup,
and deletion controls.
