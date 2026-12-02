# 0011. RentCarSoft `longTerm` is sent only as `true`

- Status: Accepted
- Date: 25 November 2026

## Context

Since API 1.0.12, `longTerm` / `loadLongTerm` on `/addons.json` and `/accessories.json` filter on the panel's "long-term" field: `true` returns items marked yes that have a monthly price, `false` returns only items marked no. The old site sent `false` for daily rentals and lost most extras.

## Decision

The flag is sent only for the monthly list, as `true`; for daily rentals it is left out. Both sites do this.

## Consequences

An extra missing from the monthly list is a data issue: in RentCarSoft it must be marked long-term and have a monthly price. Details: `lib/rentcarsoft/docs/quirks.md`.
