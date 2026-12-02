# 0010. Reservation changes go through the office

- Status: Accepted
- Date: 13 November 2026

## Context

The RentCarSoft API cannot cancel or change a reservation, even for a signed-in client.

## Decision

The client panel shows reservations and directs changes and cancellations to the office (phone, e-mail), quoting the terms: cancellation more than 72 h ahead, extension at least 12 h before the end.
