# Backlog

Work the user has agreed to but that is not done yet. Remove an item when it ships.

- **Real 404 on Vercel** (ADR 0014). Unknown CMS and blog paths answer 200 + noindex on production. Make the proxy wait for the route index for crawlers only (at most 2 s), make `/api/route-index/{lang}` come from the cache, then measure new paths as a browser and as Googlebot.
- **Car-sale list section.** The site has no section that lists ads from `api::sale.sale`. The old site appends that list in code on `/pl/sprzedaz-samochodow`; after the move to `sections` (24 November 2026) the page has only a hero and text. Build a `sections.*` component (CMS schema + renderer here) and put it on that page.
- **Free extras.** Extras with no price (e.g. app pickup) are hidden, as on the old site. Decide whether to show them as "w cenie".
- **Reservation create with `quantity`.** Calculate sends accessory `quantity` since API 1.0.12; verify a live reservation create with it.
- **Home page proposal.** `/pl/homepage-redesign` (local CMS, draft) holds the redesign copy in sections; review it and decide what moves to the real home page.
- Earlier ideas, not started: login modal, schema.org, social URLs, menu and footer review, `clientPanelUrl` in the CMS.
