# 0009. Performance budget and mobile first

- Status: Accepted
- Date: 13 November 2026

## Context

80–90% of traffic and bookings come from phones, and the new site replaces mobicars.pl without losing search traffic. Priorities in order: PageSpeed, SEO, mobile first, consistent and attractive design.

## Decision

- Every visual change is judged on a 375 px phone first.
- Lighthouse mobile, median of 3 runs, before accepting a visual change.
- Layout shift (CLS) is measured at both 375 px and 1280 px: a lazy island once scored 0 on a phone and 0.42 on desktop.
- Images only through `next/image` with `sizes`; no new client JavaScript where server components or CSS work.
- SEO: canonical, hreflang, structured data; old URLs redirect (308) to new ones (`../redesign/redirects-map.md`).
