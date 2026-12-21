# Contributing to I'm Alive

I'm Alive is an **open-source, nature-based holistic wellness commons**. We welcome
contributions of all kinds — code, content, design, translation, testing, and ideas.

## How to contribute

**Content (no coding needed):** open the live app → The Commons → write your
proposal → sign in (Settings → Account) → **Submit to the commons**. Reviewers
approve or reject it in the review queue with an audited decision. You can also
export/import contribution bundles as JSON files, and share versioned content
packs with other people.

**Code:**

1. Fork the repo and create a branch from `main`.
2. For code, follow the setup in [DEVELOPMENT.md](DEVELOPMENT.md):
   `npm install`, `npm run dev`, keep `npm run typecheck` and `npm test` green.
3. Open a pull request with a clear description of the change and its motivation.
   Reviewers merge PRs through the same approve/reject discipline as content.

## Licence

By contributing, you agree that your contributions are licensed under the
[GNU AGPL-3.0-or-later](LICENSE) and that you have the right to grant that licence.

## Standing rules (project owner decisions — see GOVERNANCE.md)

1. **Nature-based sources only.** Content comes from nature-connected research,
   open-access environmental & planetary-health science, and open nature-technology
   projects. Do not add pharmaceutical or clinical-treatment sources (a general
   health authority is cited only where it directly supports a nature-based point).
2. **No API keys, no quotas.** The app must stay local-first and offline. Do not
   add integrations that require API keys, quotas, or a server account — GBIF,
   iNaturalist, Pl@ntNet, POWO and OSM are link-outs only.
3. **Account optional, everything free.** Never gate a feature behind an account.
   The full system must work offline, on-device, for free.

## Content contribution rules (important)

I'm Alive is built on **open-access / openly-licensed** knowledge. When you add or
edit learning content, programmes, or nature activities:

- ✅ Use **open-access, nature-based** sources (Derby Nature Connectedness, IPBES,
  The Lancet Planetary Health, FAO, open environmental-psychology research, GBIF /
  iNaturalist / POWO as references, open horticulture guidance, etc.).
- ✅ **Attribute** the source and note its licence in `src/lib/content.ts`
  (the `source` and `license` fields) and, for new publishers, in
  [ATTRIBUTIONS.md](ATTRIBUTIONS.md).
- ✅ Write in **your own words** — summarise and link, never copy-paste large
  passages.
- ❌ Do **not** add paywalled, copyrighted, or unverified medical claims.
- ❌ Do **not** present content as diagnosis or treatment.
- ❌ Do **not** add pharmaceutical/clinical-treatment claims or sources.

## The nature-based angle

I'm Alive frames wellness holistically and through a **connection-with-nature**
lens: movement, nutrition, rest, mood, and habits are all understood as part of a
life that is gently embedded in the natural world. Keep that thread in mind for new
features and copy.

## Community

- Be kind and inclusive. A formal Code of Conduct (Contributor Covenant) applies;
  report issues to the maintainers.
- This is a free tool for personal wellbeing and open collaboration — not a medical
  product.
