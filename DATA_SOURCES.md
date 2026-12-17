# Data sources, APIs & attribution

I'm Alive is a **nature-based** wellness commons. It learns from mature open projects
and **open-access, nature-connected research** — not pharmaceutical or
clinical-treatment sources. Every source carries its **own** licence and attribution
requirements; the app's licence never overrides a third party's.

## Hard constraint: no API keys, no quotas

The app is local-first and works fully offline. We do **not** use any data source that
requires API keys, quotas, or a server account. The biodiversity/nature platforms
below (GBIF, iNaturalist, Pl@ntNet, Plants of the World Online, OpenStreetMap) are
referenced as **learning resources and link-outs only** — we never call their live
APIs from the app. Identification-style features remain clearly labelled
"suggestions, not safety or edibility proof" and are deferred until they can run
without keys.

## Software & projects (open, nature-centred — research/integration shortlist)

| Area            | Project            | Resource                                              | Licence to verify        |
| --------------- | ------------------ | ----------------------------------------------------- | ------------------------ |
| Fitness/workout | wger               | github.com/wger-project/wger                           | AGPL-3.0 (verify)        |
| Food data       | USDA FoodData Central | fdc.nal.usda.gov (CC0, no key)                     | CC0 (public domain)      |
| Health data     | Open mHealth       | github.com/openmhealth                                | Apache-2.0 / CC          |
| Personal health | OpenVitals         | github.com/Hale-MTU/OpenVitals                         | AGPL-3.0-or-later        |
| Nature learning | iNaturalist        | inaturalist.org (link-out, no API)                    | Per-record; open data    |
| Plant learning  | Pl@ntNet           | my.plantnet.org (link-out, no API)                    | Free, no key to browse   |
| Biodiversity    | GBIF               | gbif.org (link-out, no API)                            | CC0 / CC BY / CC BY-NC   |
| Maps            | OpenStreetMap      | openstreetmap.org (link-out, no API)                   | ODbL (attribution)       |
| Botany          | Plants of the World Online | powo.science.kew.org (link-out)                 | Check reuse terms        |
| Design          | Penpot             | github.com/penpot/penpot                              | MPL-2.0                  |
| Analytics       | Umami              | github.com/mikecao/umami (self-host, no key)          | MIT                      |

Other candidates (all open, no-key where self-hosted): OHDSI (Apache-2.0), QGIS
(GPL), Discourse (GPL), Docusaurus (MIT), Zotero, axe-core (MPL-2.0), OWASP ASVS.

## Open knowledge & datasets (nature-based, no keys)

- **Nutrition:** USDA FoodData Central (CC0, bundled offline sample), FAO seasonal &
  whole-food guidance, open-access public-health nutrition.
- **Exercise:** Compendium of Physical Activities (open access), free-exercise-db /
  MoveKit (CC BY 4.0), open green-exercise research.
- **Mind & nature:** University of Derby Nature Connectedness, open environmental-
  psychology research (forest bathing, blue spaces, green exercise).
- **Sleep & circadian:** open-access sleep & circadian research (natural light, rhythm).
- **Nature & biodiversity:** GBIF, iNaturalist, IUCN, Plants of the World Online,
  World Flora Online (link-outs), IPBES (biodiversity & wellbeing).
- **Environment & planetary health:** The Lancet Planetary Health, UNEP, IPCC.
- **Gardening/growing:** open gardening & horticultural guidance (e.g. RHS, national
  agricultural extension), FAO.
- **Regional (Nigeria/Africa):** open-access agricultural extension, local whole-food
  composition, community & traditional ecological knowledge (attributed, cultural).

> We deliberately avoid pharmaceutical, clinical-trial and treatment-oriented sources
> (e.g. drug databases, clinician guidance) except where a general health authority
> directly supports a nature-based point. See CONTENT_POLICY.md.

## Attribution rules

1. Link to and name every source used in app content (see ATTRIBUTIONS.md).
2. Respect **image** licences separately from data licences.
3. Do **not** copy full research articles; link and summarise.
4. Keep a human-readable attribution log for every outside asset.

## Integration principle

Local-first, offline, no keys. Ship curated, bundled, attributed content and
link-outs to the open projects above. Defer any live API or identification feature
until it can run without keys, with quotas/attribution handled and clear
"suggestion, not safety advice" warnings.
