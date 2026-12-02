# 0012. One carousel behaviour for all sections

- Status: Accepted
- Date: 26 November 2026

## Decision

Section carousels (cars, car classes, features, cards, reviews) use the shared `components/ui/carousel.tsx` the same way: centred (`align="center"`), `spotlight` (slides not fully in view are dimmed, slightly smaller and blurred), `bleed`, one slide (85%) on phones and two on tablets. Desktop shows three, or four for car classes and four-card layouts.

## Consequences

A new carousel copies these settings. The car gallery and the chip and extras rows are different patterns and are not section carousels.
