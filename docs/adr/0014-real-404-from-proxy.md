# 0014. A real 404 comes from the proxy, not from the page

- Status: Accepted; not yet working on Vercel for CMS paths (see Consequences)
- Date: 8 December 2026 (the mechanism since 25 November, commit `02cdbd1`)

## Context

With Cache Components a page sends its static shell, and with it a `200`, before its own lookup runs. A `notFound()` in the page then only adds `<meta name="robots" content="noindex">`: a soft 404 (Next docs, `01-app/02-guides/streaming.md`, "The HTTP contract"). The build confirms it: the fallback shell of `/[lang]/[...slug]` has a postponed part (`.next/server/app/pl/[...slug].meta`), while known pages have none and `not-found-page` is stored as a 404.

bioinmed gets a real 404 another way: its pages are wholly in `"use cache"` with no request-time parts, so Vercel renders an unknown path in full before answering (`x-nextjs-prerender: 1`). That needs one lifetime over the whole page, which ADR 0013 rules out here because of RentCarSoft prices.

## Decision

`proxy.ts` decides before the page renders. It checks CMS pages, cities, local pages, blog posts and sale ads against the route index (`lib/seo/route-index.ts`, served by `app/api/route-index/[lang]`), rewrites a miss to `/[lang]/not-found-page` (prerendered as a 404) and redirects a wrongly cased path with a 308. Car and add-on slugs without an offer id get a 404 without the index.

## Consequences

Measured 8 December on production (Next 16.5.1), new paths:

| Path | Browser, Googlebot | Bingbot |
| --- | --- | --- |
| Unknown CMS page, blog post | 200 + noindex | 404 |
| Car slug without an offer id | 404 | 404 |
| Wrongly cased CMS path | 200 (client redirect) | 308 |

Locally (`next build && next start`) the same code answers 404. Bing gets it because Next skips the shell for the user agents in `experimentalBypassFor` (`.next/prerender-manifest.json`); Googlebot is not on that list.

The likely cause on Vercel: a proxy instance without an index yet lets the path through and loads the index in the background (`waitUntil`), and Vercel runs many short-lived instances, so most requests meet an empty one. Also, `/api/route-index/{lang}` answers `MISS` every time although the build lists it as prerendered.

Agreed next step (`docs/backlog.md`): for crawlers (Googlebot, Bingbot and the like, not Lighthouse) the proxy waits for the index, at most 2 s, instead of passing; visitors never wait. Make the index route come from the cache. Then measure again with new paths: status, `x-vercel-cache`, `x-matched-path`.
