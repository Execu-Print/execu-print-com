# Service-area pages (parked)

Town landing pages ("printing & signs near Merton, WI") for nearby communities.
**Status: parked on the `service-area-work` branch, not merged to main.**
The pieces that were useful on their own were split out and merged separately:
the mobile banner call button, the webp favicon, the mobile footer layout and some type and typo fixes.

---

## Why it's parked

The plan was location pages to help the site rank in nearby towns. The catch is that the shop has no
real per-town content: same services, same shop, no difference by area. Without that, these pages
are what Google's spam policies call **doorway pages / scaled content abuse**: many near-identical
pages that swap the town name and lead to the same business. At best they're ignored. At worst they
drag down the whole site.

What works better for local visibility, roughly in order:
1. **Google Business Profile.** Set service areas to these towns, keep categories and photos current, and collect reviews (ideally ones that mention towns).
2. **Distance.** Google favors nearby businesses, and that can't be changed.
3. **Location pages with real local content** (jobs done in that town, local customer testimonials, installs there). Only worth building where that content exists.

If this is picked back up, measure in Google Search Console (impressions for "vehicle wraps waukesha"-style queries).

---

## What's on the branch

- `src/service-area.json`: towns in distance bands, with driving distances and directions-map embeds
- `src/lib/service-area.ts`: slugs, `placeReferral()`, `BUILD_BANDS` (which bands get pages, currently only `0_10_miles`), static paths
- `src/lib/service-area-subsite-nav.ts`: footer nav for area pages (Home + 6 sections)
- Routes: `/service-area/[slug]/` (home) plus `printing`, `apparel`, `signs-banners`, `vehicle`, `design`, `contact-us`; index at `/service-areas/`
- `src/layouts/AreaServicePage.astro`: wraps shared page bodies with area-specific meta, contact form, Turnstile
- `src/components/service-area/AreaHomeContent.astro`: home-page clone with a templated area intro
- Page bodies extracted to `src/page-content/bodies/*.body.mdx`, shared by main and area pages (content unchanged). `contact-us.md` → `.mdx`.
- Footer split into `FooterShell` / `FooterSocial` / `FooterArea` (per-area map + nav). A "Service Areas" link was added to every page's footer.
- `Nav.scss` scoped to `nav.site-nav` so the footer `<nav>` doesn't inherit main-nav styles

## Data

Distances are **driving miles from the shop** (597 Progress Dr), measured with OSRM routing and
Google Maps place coordinates. They were spot-checked against Google's own route distances (within about 1–1.5 mi).
The original numbers were unreliable (e.g. Delafield was listed at 11 mi; it's about 5.5).

| Band | Towns | Maps |
|---|---|---|
| `0_10_miles` (built) | 11 | 10 (Hartland uses the default shop map) |
| `10_20_miles` | 13 | 13 |
| `20_30_miles` | 11 | 11 |
| `30_40_miles` | 9 | none |
| `40_50_miles` | 2 | none |
| `50_plus_miles` | 7 | none |

Maps are Google directions embeds (town → shop) in the same `pb` format as Share → Embed, generated
from each town's Google place ID. All return 200. First-band maps were checked visually and show the
route. Band 2 and 3 maps were not checked visually, and some are zoomed out a long way
(about 186–373 km viewport). If one looks wrong, replace it with a hand-made Share → Embed URL.

Things to know:
- Pewaukee (11 mi) and Sussex (12 mi) fall just outside the first band.
- Boundary cases where a mile changes the band: Elm Grove (20), Jefferson (30), Lake Geneva (40), Kewaskum (42), Beaver Dam (44).
- "Pewaukee" is typed `city`, but its map points to the village center.

---

## If this is picked back up

- [ ] **Decide on the six sub-pages per town.** They're straight copies of the main pages, the most doorway-like part. Either drop them (link the area footer to the main pages) or add `<link rel="canonical">` pointing at the main page and leave them out of the sitemap (`@astrojs/sitemap` `filter`).
- [ ] **Unique content for each area home page**, and only build towns that have it. For example, an optional `src/page-content/areas/<slug>.mdx` per town, with the build skipping towns that don't have one, instead of building by distance band.
- [ ] **Area pages link to the main site.** The service cards in `AreaHomeContent.astro` go to `/apparel` etc., the banner "Call now" goes to `/contact-us`, and the top nav is the main-site nav. Decide whether that's intended.
- [ ] The "Service Areas" footer link shows on every page, so drop it if the pages aren't going live.
- [ ] Check a few band 2/3 maps in a real browser before building those bands.
- [ ] Minor: the Turnstile sitekey is hard-coded in `AreaServicePage.astro` (duplicated from elsewhere).
