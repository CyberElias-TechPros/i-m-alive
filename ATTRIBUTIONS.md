# Attributions & open-content credits

I'm Alive is an **open wellness & nature commons**. Its code is released under the
[GNU AGPL-3.0-or-later](LICENSE). The *knowledge* surfaced in the app is original,
plain-language summarisation and linking — **not reproduction** — of publicly
available, open-access material. We credit those sources here and encourage you to
read the originals.

> ⚠️ Licensing note: open-access does not mean "no licence." Each source below has
> its own terms. WellMe only *links to* and *summarises* third-party works; if you
> intend to **redistribute, translate, or adapt** any source content, verify the
> specific licence with the publisher first.

| Source | What we draw on | Openness / licence (verify before reuse) |
| --- | --- | --- |
| **University of Derby — Nature Connectedness** | Research on nature contact & wellbeing | Open-access research |
| **The Lancet / Planetary Health** | Nature, environment & human health evidence | Open-access articles (CC) |
| **IPBES** | Biodiversity & ecosystem-services assessments | Open-access |
| **FAO** | Seasonal / whole-food nutrition & agricultural extension | Open-access |
| **RHS / open horticulture** | Gardening & food-growing for wellbeing | Open-access (summarised) |
| **GBIF** | Open biodiversity knowledge (link-out) | CC0 / CC BY / CC BY-NC |
| **iNaturalist** | Community nature observation (link-out) | Open data |
| **Plants of the World Online (Kew)** | Open botany reference (link-out) | Check reuse terms |
| **OpenStreetMap** | Open map data (link-out) | ODbL (attribution) |
| **Open mHealth** | Open health-data standards & tooling | Apache-2.0 / CC |
| **wger** | Open fitness / workout data & tools | AGPL-3.0 (verify) |
| **U.S. Department of Agriculture — FoodData Central (USDA FDC)** | Curated offline food reference (per-100g nutrition) | CC0 (public domain) |
| **MoveKit (github.com/mshrisr/MoveKit)** | Inspiration for the offline bodyweight exercise library | CC BY 4.0 |

> **Sourcing policy:** I'm Alive is nature-based. We deliberately avoid pharmaceutical,
> clinical-trial and treatment-oriented sources. A general health authority is cited
> only where it directly supports a nature-based point (e.g. physical activity in
> nature, planetary health). See CONTENT_POLICY.md.
| **U.S. Department of Agriculture — FoodData Central (USDA FDC)** | Curated offline food reference (per-100g nutrition) | CC0 (public domain) |
| **MoveKit (github.com/mshrisr/MoveKit)** | Inspiration for the offline bodyweight exercise library | CC BY 4.0 |

## Bundled offline datasets

Two reference datasets ship **inside the app** so the food and exercise libraries
work with no network connection:

- **Food reference** (`src/lib/datasets/foods.ts`) — approximate per-100g nutrition
  values modelled on the *structure* of USDA FoodData Central, which is released
  under **CC0**. This is a small, curated sample, not the full USDA database; values
  are reference figures, not a substitute for the complete dataset.
- **Exercise library** (`src/lib/datasets/exercises.ts`) — bodyweight, no-equipment
  movements described in original, plain-language summaries inspired by the **MoveKit**
  dataset (**CC BY 4.0**). Descriptions are summaries, not verbatim reproduction.
- **Seasonal planting calendar** (`src/lib/datasets/planting.ts`) — a generalised,
  tropical-oriented guide drawn from open-access agricultural extension and gardening
  guidance (e.g. **FAO** and national agricultural extension services). Educational
  only; planting windows vary by location and practice.

Both are seeded into the local IndexedDB on first launch and are fully offline.

## Content principles

1. **Summarise, don't copy.** App text is our own wording; we link to the source.
2. **Attribute everything.** Every learning item names its source and licence.
3. **No medical claims.** Content supports self-tracking and education only.
4. **Open by default.** New content must come from open-access / openly-licensed
   material, or be original to this project.

See [CONTRIBUTING.md](CONTRIBUTING.md) for how to add or correct content.
