# Architecture decision records

One file per decision that is not obvious from the code: what was decided, why, and what follows. Newest number last. A decision that changes gets a new record that supersedes the old one; the old one stays, marked "Superseded by …".

Format: `NNNN-short-title.md` with Status, Date, Context, Decision, Consequences. Background for the November 2026 decisions: `../redesign/PLAN.md`. CMS-side decisions: `mobicars-cms/docs/adr/`.

| # | Decision | Status |
| --- | --- | --- |
| [0001](0001-brand-promises-verbatim.md) | Brand promises stay in the client's words | Accepted |
| [0002](0002-content-from-cms-or-rcs.md) | Content and data come from the CMS or RentCarSoft | Accepted |
| [0003](0003-site-reads-only-sections.md) | The site reads only `sections`; no legacy adapter | Accepted |
| [0004](0004-missing-language-is-404.md) | A missing language version is a 404 | Accepted |
| [0005](0005-pickup-point-is-a-page-field.md) | The pickup point is a page field | Accepted |
| [0006](0006-reviews-entered-by-hand.md) | Reviews are entered by hand, no sync | Accepted |
| [0007](0007-from-prices.md) | How "od X zł" prices are computed | Accepted |
| [0008](0008-react-aria-first.md) | React Aria first for interactive UI | Accepted |
| [0009](0009-performance-and-mobile-first.md) | Performance budget and mobile first | Accepted |
| [0010](0010-reservation-changes-through-office.md) | Reservation changes go through the office | Accepted |
| [0011](0011-rcs-long-term-flag.md) | RentCarSoft `longTerm` is sent only as `true` | Accepted |
| [0012](0012-section-carousels.md) | One carousel behaviour for all sections | Accepted |
| [0013](0013-cache-lifetimes.md) | Every cached read sets its lifetime; pages follow RentCarSoft | Accepted |
| [0014](0014-real-404-from-proxy.md) | A real 404 comes from the proxy, not from the page | Accepted, not yet working on Vercel |
| [0015](0015-promotion-and-code-add-up.md) | A price-list promotion and a discount code add up | Accepted |
