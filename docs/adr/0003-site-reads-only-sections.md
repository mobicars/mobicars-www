# 0003. The site reads only `sections`; no legacy adapter

- Status: Accepted
- Date: 13 November 2026 (zone renamed from `blocks` to `sections` on 24 November 2026)

## Context

The old site (mobicars-pl) renders pages from the dynamic zones `components` and `extraComponents` built of `shared.*` components. Both sites run on the same Strapi until the domain moves.

## Decision

This site reads only the new page zone (`sections`, components `sections.*`). There is no adapter that maps `shared.*` to new sections. Old content is copied into `sections` by scripts in `mobicars-cms/scripts` (dry run first, database backup, write only to the new zone) or by hand.

## Consequences

- `components`, `extraComponents` and `shared.*` must not be changed or removed while mobicars-pl is live.
- A published page with an empty `sections` zone renders empty here; check that before moving the domain.
