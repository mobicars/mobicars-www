# 0015. A price-list promotion and a discount code add up

- Status: Accepted
- Date: 21 December 2026 (recorded 22 December 2026)
- Decided by: Karol (MobiCars), by phone on 21 December 2026. Written confirmation: none yet.

## Context

A car can have a promotion in the RentCarSoft price list while the customer also enters a discount code. The two can be combined in two ways, and RentCarSoft returned both in one `reservation_calculate` answer.

Live API, 14 December 2026: offer 4560, point 479, 14–17 December (3 days), regular price 777 zł, promotion −40%, code BLACKMOBI −10% on the daily price.

| Way | Amount | RentCarSoft field |
| --- | --- | --- |
| Percentages added: 40% + 10% = 50% of the regular price | 388.50 zł | `prices.rent`, `prices.total` |
| One after the other: −40%, then −10% of the reduced price | 419.58 zł | `vehicle.priceDiscounted` |

## Decision

The percentages add up, both counted from the regular price: a 40% promotion and a 10% code give 50% off.

## Consequences

- No code change: the site already shows `prices.rent` and `prices.total` and subtracts nothing itself. The old site (`mobicars-pl`) uses the same fields.
- `vehicle.priceDiscounted` does not follow this rule. Do not show it as the price with a code.
- The code takes more off the promotional price than its name says: here 466.20 → 388.50 zł, about 17%.
- Open with the RentCarSoft author: `priceDiscounted` should follow the same rule, and the amount stored in the reservation should be confirmed to equal `prices.total`. Not checked on our side.
