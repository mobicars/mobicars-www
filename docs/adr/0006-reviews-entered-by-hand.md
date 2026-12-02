# 0006. Reviews are entered by hand, no sync

- Status: Accepted
- Date: 16 November 2026

## Context

A Google Business Profile and Facebook sync was designed and partly built.

## Decision

The client gave up the sync. Editors copy reviews by hand into the localised `Rating` collection. `sections.reviews` shows reviews in the page's language; with none, the section is left out. No invented ratings or counts.

## Consequences

The sync code was removed (it is in the CMS git history, commit `2aacdbc`). The design is archived in `../redesign/archive/`.
