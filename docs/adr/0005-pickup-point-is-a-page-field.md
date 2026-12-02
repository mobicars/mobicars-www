# 0005. The pickup point is a page field

- Status: Accepted
- Date: 13 November 2026

## Context

The RentCarSoft pickup point was a field of the hero component, but the fleet and location sections of the same page need it too.

## Decision

City and local pages have a page-level RentCarSoft pickup point. The page uses it as the default start point in the search widgets and to fetch the cars and data of that location. Pages with no matching point leave it empty.

## Consequences

The hero no longer has its own pickup point. Details: `../redesign/page-pickup-point.md`.
