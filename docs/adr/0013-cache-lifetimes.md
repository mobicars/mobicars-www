# 0013. Every cached read sets its lifetime; pages follow RentCarSoft

- Status: Accepted
- Date: 8 December 2026

## Context

With Cache Components a page's revalidate time is the shortest lifetime among the cached reads it renders. A `"use cache"` scope that calls no `cacheLife` gets Next.js's `default` profile (15 min revalidate). Until 8 December the footer's place links (`lib/strapi/modules/place-links.ts`) had none on success, so every page was regenerated in the background every 15 minutes, although CMS content is expired by the Strapi webhook anyway.

## Decision

- Every `"use cache"` scope calls `cacheLife` on every path, success and failure.
- CMS reads: `"max"`, expired by tags (`cms`, `cms:<model>`) from the Strapi webhook (`app/api/revalidate`).
- RentCarSoft has no webhook, so its reads expire by time: catalogue `"hours"`, dictionaries `"days"`, fleet prices at most an hour and shortened to the next promotion start or end (`setPriceLife` in `lib/fleet/cars.ts`). Searches with dates and quotes: `SEARCH_CACHE_LIFE` (60 s revalidate, 120 s expire), which makes them request-time parts of the reservation pages only.
- Pages therefore revalidate after 1 h (the fleet prices in the menu are on every page), other routes after 1 day or 30 days. Check the "Revalidate" column of `npm run build` after a cache change: no route should show `15m`.
- A whole page is not wrapped in one `"use cache"` with an explicit lifetime: an explicit outer lifetime replaces the inner ones and would freeze RentCarSoft prices or lose the promotion switch.

## Consequences

The `<Suspense>` boundaries in the header, footer, hero search and lazy carousels hold cached data, so they are filled at build: measured on production on 8 December, HTML, RSC navigations and segment prefetches of known pages are `PRERENDER` or `HIT` with no `x-nextjs-postponed`, so no function runs for them. A plain change of an RCS price reaches the pages within about 2 h at worst (page and data each up to 1 h); promotions switch on time.
