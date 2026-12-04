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


## 2026-12-04 11:31 UTC — research decision and draft
Phase: production, draft below (internal only).
Luggage storage is an evergreen roadmap candidate, not a verified rising trend. Demand proxy: Apartment Therapy addressed this exact problem in 2012 (https://www.apartmenttherapy.com/suitcase-storage-168532), 2017 (https://www.apartmenttherapy.com/10-clever-ways-to-store-and-use-your-luggage-at-home-241591), and again in 2026 (https://www.apartmenttherapy.com/suitcase-clothes-storage-37559761). Recent competing coverage https://smallhomerhythm.com/articles/store-suitcases-travel-gear-small-apartment/ and https://www.wallstowonder.com/design-idea/suitcase-storage-ideas-apartments-without-store-room show the generic advice is already crowded. No volume or growth claim. Reviewed lib/learnArticles.ts titles and luggage mentions: no dedicated luggage title in that registry; under-bed storage and storage audit are adjacent. Other registries still need checking before release. Sofa delivery: prefer improving existing measuring guide; shoe storage: reject duplicate. Select luggage provisionally for a quantitative retrieval-space worksheet, not another list of hiding places.

### Internal English draft: Where to store suitcases in a small apartment: a fit-and-access worksheet
A suitcase needs two spaces: somewhere to live between trips, and enough room to get it out. Start with the bags you own, not a new storage purchase. Compare the smallest usable opening, the stored footprint and the clear withdrawal path.

**Measure three things.** Record each case's outside length, width and depth, including wheels and handles. Measure the narrowest opening of each storage location, not just its interior. Finally measure the clear floor area in front of it with doors open. Check the actual case in the proposed orientation; a rectangular calculation is a screening test, not a guarantee of fit.

**Worked example (hypothetical dimensions, not product specifications).** Three cases measure 75 × 50 × 30 cm, 65 × 43 × 26 cm and 55 × 35 × 23 cm. Stored flat and separately, their combined rectangular footprint is 3,750 + 2,795 + 1,925 = 8,470 cm². If they physically nest without force, the largest case alone occupies 3,750 cm², a reduction of 4,720 cm² (about 56%). External dimensions alone cannot establish nesting compatibility; test the actual interiors. Keeping the smallest case separate for frequent trips raises the footprint to 5,675 cm², still about 33% below separate storage. These are footprint comparisons, not guaranteed reclaimed usable floor area.

**Compare two locations.** A bed cavity 80 × 60 cm with a 28 cm opening fails the 30 cm thickness of the large case despite sufficient floor area. A low closet compartment 55 cm wide, 35 cm deep and 80 cm high can nominally hold that case upright (50 × 30 cm footprint), provided the actual door opening and withdrawal route work. For a straight horizontal pull of a 75 cm long case from under a bed, a 60 cm clear aisle is insufficient to withdraw it completely without changing direction. Test the actual maneuver rather than assuming it will turn.

**Your worksheet.** For each location write: opening W × H; internal W × D × H; bag orientation; clear withdrawal distance; number of other items to move; pass/fail after a physical trial. Reject locations that fail fit or block doors or walking routes. Among passing locations, favor the one that requires fewer unrelated items to be moved. Keep frequently used bags accessible. If using a suitcase to hold household items, record where those items will go while traveling; otherwise the apparent storage gain disappears on departure day.

**Next step.** Mark the stored footprint and withdrawal area in the planner before buying a cabinet or changing the room layout. Related reading: under-bed-storage-that-stays-usable and small-apartment-storage-audit. Use a simple original dimension diagram or text table, no third-party photography.

Next action: verify other content registries and full adjacent guides; confirm exact planner route and article schema; consult Search Console if accessible; check policy sources and any safety claims, then integrate in a non-public branch and run npm run audit:editorial and npm run build before release. No preflight or deployment attempted in this run. No new article published or verified. Last verified publication remains unknown; recheck history and live index before integration.
