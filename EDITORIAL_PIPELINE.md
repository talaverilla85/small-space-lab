# Editorial pipeline

Updated: 2026-12-04 08:39 UTC

Phase: research / inventory.
Last verified new article: unknown; verify commit history and public learn index before release. No article published by this initialization.
Candidates: pending roadmap and inventory review.
Evidence: pipeline file was absent (contents API 404).
Next action: fetch CONTENT_ROADMAP.md, app/learn/page.tsx, package.json, sitemap and recent commits; identify existing coverage and research multiple gaps. Persist evidence here before production. Release gate: one new article per rolling 24 hours, preflight and public deployment verification.

## 2026-12-04 09:32 UTC — inventory and demand screening
Phase: research, narrowed candidates; no publication.
Reviewed CONTENT_ROADMAP.md, app/learn/page.tsx, lib/learnArticles.ts, lib/content.ts, lib/layoutVariants.ts, app/sitemap.ts, app/layout.tsx, app/page.tsx and package.json. Public /learn inspected: https://smallspaceplanner.com/learn. Library already covers furniture measuring/delivery, sofa choice, entryway systems, retractable hooks, under-bed storage, seasonal closets, laundry, vacuum, storage audit, and multiple layouts. Tools: sofa fit, furniture clearance, rug size, TV distance. Sitemap excludes 13 held slugs; do not bypass holds. Recent history: initialization fb202e3f849ac479db06b8f3845d3d4fee80f430 is documentary only; previous commit Nov 7. No new article verified in last 24h.
Candidates:
- Sofa delivery route (roadmap phase 6): strong recent discussion Dec 1 https://www.reddit.com/r/LifeProTips/comments/1yac2af/lpt_before_buying_a_couch_for_an_apartment/ and recurring concrete geometry question Feb 9 https://www.reddit.com/r/theydidthemath/comments/1r0ckpr/request_will_a_97_sofa_fit_through_my_entry/. Pending overlap review of furniture-measuring-checklist and sofa-fit-calculator; likely improve existing guide rather than duplicate. No search volume claimed.
- Shoe storage without entryway (phase 3): Dec 1 https://www.reddit.com/r/ApartmentHacks/comments/1ya7q1u/a_small_entryway_gets_messy_faster_than_youd_think/ and Dec 2025 https://www.reddit.com/r/SmallHome/comments/1pmgnve/trying_to_figure_out_entryway_storage_in_320_sq/; reject standalone generic article because existing entryway system directly answers it.
- Luggage storage in studio (phase 3): promising distinct decision (nesting, retrieval envelope, closet vs under-bed), but search batch returned no relevant luggage evidence; pending targeted search and overlap check against under-bed/seasonal closet guides. No candidate approved yet.
Next action: targeted luggage demand search, inspect full existing sofa delivery and calculator coverage, compare candidates; consult Search Console if accessible without cost. Choose only distinct validated intent; draft outside public routes. Preflight commands npm run audit:editorial and npm run build; not yet executed. Public deployment not attempted.
