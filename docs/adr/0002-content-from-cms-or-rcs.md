# 0002. Content and data come from the CMS or RentCarSoft

- Status: Accepted
- Date: 13 November 2026

## Context

The client wants to run the site without a developer, and the old site had texts, prices and links hard-coded.

## Decision

Nothing "z palca": texts, links, section variants and order come from Strapi; cars, prices, extras and pickup points come from RentCarSoft. Code holds only UI microcopy (`messages/{lang}.json`). When a value is missing in the CMS, prefer adding a CMS field over a constant in code.

## Consequences

- Every new section is a `sections.*` component in mobicars-cms plus a renderer here.
- When RentCarSoft is down, sections that need it are left out and the page stays up.
- Data problems are fixed in RentCarSoft or the CMS, not worked around in code (e.g. German class names, Polish-only promotion names).
