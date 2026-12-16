# Data sources, APIs & attribution

WellMe integrates, references and learns from mature open projects rather than
recreating them. Every source carries its **own** licence and attribution
requirements — the app's licence never overrides a third party's.

## Software & projects (research/integration shortlist)

| Area            | Project            | Resource                                              | Licence to verify        |
| --------------- | ------------------ | ----------------------------------------------------- | ------------------------ |
| Fitness/workout | wger               | github.com/wger-project/wger                           | AGPL-3.0 (verify)        |
| Food data       | Open Food Facts    | openfoodfacts.org · API                                | Data: ODbL; per-repo     |
| Health data     | Open mHealth       | github.com/openmhealth                                | Check each repo          |
| Personal health | OpenVitals         | github.com/Hale-MTU/OpenVitals                         | AGPL-3.0-or-later        |
| Nature obs.      | iNaturalist        | inaturalist.org · API                                 | Per-record; ~60 req/min  |
| Plant ID        | Pl@ntNet           | my.plantnet.org                                       | Free quota (verify)      |
| Biodiversity    | GBIF               | gbif.org · API                                         | CC0 / CC BY / CC BY-NC   |
| Maps            | OpenStreetMap      | openstreetmap.org                                     | ODbL (attribution)       |
| Botany          | Plants of the World Online | powo.science.kew.org                            | Check reuse terms        |
| Design          | Penpot             | github.com/penpot/penpot                              | MPL-2.0                  |
| Analytics       | Umami              | github.com/mikecao/umami                              | MIT                      |

Other candidates: OHDSI (Apache-2.0), OpenMRS (MPL/GPL), QGIS (GPL), Discourse
(GPL), Docusaurus (MIT), Zotero, axe-core (MPL-2.0), OWASP ASVS.

## Open knowledge & datasets

- **Nutrition:** USDA FoodData Central (CC0), Open Food Facts (ODbL), WHO healthy
  diet, FAO.
- **Exercise:** WHO activity guidelines, CDC physical activity, Compendium of
  Physical Activities (open access), free-exercise-db / MoveKit (CC BY 4.0).
- **Mental wellbeing:** WHO mental health, NIMH, NHS.
- **Sleep:** NHLBI, Sleep Foundation.
- **Evidence:** Cochrane Library, PubMed, WHO.
- **Nature & biodiversity:** GBIF, iNaturalist, IUCN, Plants of the World Online,
  World Flora Online.
- **Environment:** UNEP, IPCC.
- **Regional (Nigeria/Africa):** WHO Afro, Nigeria CDC, Nigeria Federal Ministry of
  Health, local whole-food composition data.

## Attribution rules

1. Link to and name every source used in app content (see ATTRIBUTIONS.md).
2. Respect **image** licences separately from data licences (e.g. Pl@ntNet image
   licences differ from observation metadata).
3. Do **not** copy full research articles; link and summarise.
4. Filter integrations to licences that permit your use (avoid NC/ND for any
   commercial tier).
5. Keep a human-readable attribution log for every outside asset.

## Integration principle

Start with searchable, linkable profiles and curated content. Add identification and
live APIs only after API credentials, quota controls, attribution, and safety
warnings are in place. Identification results must be labelled as *suggestions*,
never as safety or edibility proof.
