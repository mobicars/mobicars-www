# 0007. How "od X zł" prices are computed

- Status: Accepted
- Date: 13 November 2026

## Context

RentCarSoft has several prices per car, and the cheapest daily rate applies only to long rentals.

## Decision

- Daily "od": the real minimum from RentCarSoft (gross PLN, cars that can be rented, promotions only within their dates), always with its visible condition where the page has room for it.
- Monthly "od": from the RentCarSoft calculator, not the offer's `monthly_price`.
- The home page meta title is the exception: the client's fixed "od 79 zł" (ADR 0001).

## Consequences

Price logic lives in `lib/fleet`; changing it needs the user's approval.
