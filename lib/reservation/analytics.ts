import { useEffect, useEffectEvent } from "react";

import { track, trackEcommerce, type AnalyticsItem, type EventParams } from "@/lib/analytics/track";
import type { ExtraGroupId, ExtraOption, ExtrasSelection, ExtrasView } from "@/lib/reservation/extras";
import type { OfferCard } from "@/lib/reservation/offers";
import type { QuoteLineView, QuoteView } from "@/lib/reservation/quote";
import { QUERY_KEYS, type ReservationTerm } from "@/lib/reservation/search";

/**
 * The booking's events, on top of `lib/analytics/track.ts`. The whole list
 * with parameters is in `docs/analytics.md`: change both together.
 *
 * The placed booking is `generate_lead`, not `purchase`: the team still
 * confirms it and nothing is paid yet.
 */
export type BookingStep = "car" | "vehicle" | "protection" | "extras" | "details" | "confirmation";

export const CURRENCY = "PLN";

const DAY_MS = 24 * 60 * 60 * 1000;

/** Daily or monthly from a search's query string (`months` means monthly). */
export function termOfSearchQuery(searchQuery: string): ReservationTerm {
  return new URLSearchParams(searchQuery).has("months") ? "long" : "short";
}

/**
 * The search as event parameters. Every booking event sends all of them,
 * `null` when empty: GTM keeps a parameter's last value until it is sent again.
 * A customer's own address is only said to be one.
 */
export function bookingParams(searchQuery: string, now = Date.now()): EventParams {
  const query = new URLSearchParams(searchQuery);
  const start = wallTime(query.get(QUERY_KEYS.start));
  const end = wallTime(query.get(QUERY_KEYS.end));
  const months = Number(query.get(QUERY_KEYS.months)) || null;
  const pickup = query.get(QUERY_KEYS.pickup);
  const dropoff = query.get(QUERY_KEYS.dropoff);
  return {
    term: termOfSearchQuery(searchQuery),
    pickup_id: pickup,
    dropoff_id: dropoff ?? pickup,
    different_return: dropoff !== null,
    pickup_at_address: query.has(QUERY_KEYS.pickupAddress),
    dropoff_at_address: query.has(QUERY_KEYS.dropoffAddress),
    start_date: query.get(QUERY_KEYS.start)?.slice(0, 10) ?? null,
    end_date: query.get(QUERY_KEYS.end)?.slice(0, 10) ?? null,
    rental_days: months === null && start !== null && end !== null ? Math.ceil((end - start) / DAY_MS) : null,
    rental_months: months,
    km_limit: Number(query.get(QUERY_KEYS.km)) || null,
    lead_days: start === null ? null : Math.max(0, Math.floor((start - now) / DAY_MS)),
    coupon: query.get(QUERY_KEYS.promo),
  };
}

/** `YYYY-MM-DDTHH:mm` as a number to subtract; the hour of a clock change does not matter for whole days. */
function wallTime(value: string | null): number | null {
  const time = value ? Date.parse(`${value}Z`) : NaN;
  return Number.isNaN(time) ? null : time;
}

/** A car on a list: its price for the whole search, or for one month. */
export function offerItem(offer: OfferCard, term: ReservationTerm, index?: number): AnalyticsItem {
  const price = term === "long" ? offer.monthlyPrice : (offer.totalPrice ?? offer.dailyPrice);
  return {
    item_id: String(offer.id),
    item_name: offer.name,
    item_category: offer.segment,
    item_variant: term,
    ...(price === null ? {} : { price }),
    quantity: 1,
    ...(index === undefined ? {} : { index }),
  };
}

/** What was booked, from the quote's lines: the car, its protection and the extras, each for the whole rental. */
export function quoteItems(
  car: { id: number | null; name: string; segment: string },
  term: ReservationTerm,
  quote: Pick<QuoteView, "lines" | "monthly">,
): AnalyticsItem[] {
  const months = quote.monthly?.months ?? 1;
  const all: { line: QuoteLineView; times: number }[] = [
    ...quote.lines.map((line) => ({ line, times: months })),
    ...(quote.monthly?.oneTimeLines ?? []).map((line) => ({ line, times: 1 })),
  ];
  const rent = all.find(({ line }) => line.kind === "rent" || line.kind === "monthlyRent");
  return [
    {
      ...(car.id === null ? {} : { item_id: String(car.id) }),
      item_name: car.name,
      item_category: car.segment,
      item_variant: term,
      ...(rent ? { price: money(rent.line.amount * rent.times) } : {}),
      quantity: 1,
    },
    ...all
      .filter(({ line }) => line.kind === "item")
      .map(({ line, times }) => ({
        item_name: line.name ?? "",
        item_category: line.group ?? "extra",
        item_variant: term,
        price: money((line.unitAmount ?? line.amount) * times),
        quantity: line.quantity ?? 1,
      })),
  ];
}

/** Delivery, collection and one-way fees: part of the total that belongs to no item. */
export function placeFees(quote: Pick<QuoteView, "lines" | "monthly">): number {
  const once = quote.monthly ? quote.monthly.oneTimeLines : quote.lines;
  return money(once.filter((line) => ["pickup", "return", "relocation"].includes(line.kind)).reduce((sum, line) => sum + line.amount, 0));
}

const money = (amount: number) => Math.round(amount * 100) / 100;

/** The chosen protection and extras, by id: the ids are the same in every language, the names are not. */
export function choiceParams(choices: {
  protectionId: number | null;
  zone: number | null;
  addons: readonly number[];
  accessories: readonly { id: number; quantity: number }[];
  /** Ids of the children's extras (`kidsIds` in `extras.ts`). */
  kids: readonly number[];
}): EventParams {
  const extras = [...choices.addons, ...choices.accessories.map((item) => item.id)];
  return {
    protection_id: choices.protectionId,
    border_trip: choices.zone !== null,
    border_zone_id: choices.zone,
    with_children: extras.some((id) => choices.kids.includes(id)),
    extras_ids: extras.join(",") || null,
    extras_count: extras.length + (choices.zone === null ? 0 : 1),
  };
}

let lastStep: string | null = null;

/**
 * `booking_step` when a step is shown, then what `also` sends for that step.
 * Not again for the same step of the same booking (signing in reloads the form).
 */
export function useBookingStep(step: BookingStep, searchQuery: string, car: OfferCard | null, also?: () => void): void {
  const send = useEffectEvent(() => {
    const key = `${step}|${searchQuery}|${car?.id ?? ""}`;
    if (key === lastStep) {
      return;
    }
    lastStep = key;
    track("booking_step", { step, ...bookingParams(searchQuery), car_id: car ? String(car.id) : null, car_name: car?.name ?? null });
    also?.();
  });
  useEffect(() => {
    send();
  }, [step]);
}

/** Kept in the receipt cookie for the thank-you page: ids and the search, nothing about the person. */
export type ReceiptAnalytics = {
  /** The canonical search query with "1" in place of a customer's own address. */
  search: string;
  carId: number;
  pickup: string | null;
  dropoff: string | null;
  protectionId: number | null;
  zone: number | null;
  addons: number[];
  accessories: { id: number; quantity: number }[];
  /** Which of them are for children. */
  kids: number[];
  company: boolean;
};

/** What the thank-you page knows about the booking just placed. */
export type PlacedBooking = {
  /** The reservation id, or the car, pickup and total when create returned none. */
  bookingKey: string;
  term: ReservationTerm;
  car: { name: string; segment: string };
  quote: Pick<QuoteView, "lines" | "monthly" | "total">;
  protection: string | null;
  /** Booked as a guest: the booking opened an account. */
  newClient: boolean;
  /** Missing only in a receipt written before this version. */
  details: ReceiptAnalytics | null;
};

/** The conversion: the last `booking_step`, `generate_lead` with the whole booking and, for a guest, `sign_up`. */
export function trackPlacedBooking({ bookingKey, term, car, quote, protection, newClient, details }: PlacedBooking): void {
  const booking = details ? bookingParams(details.search) : { term };
  track("booking_step", { step: "confirmation", ...booking, car_id: details ? String(details.carId) : null, car_name: car.name });
  trackEcommerce(
    "generate_lead",
    {
      transaction_id: bookingKey,
      currency: CURRENCY,
      value: quote.total,
      coupon: details ? (new URLSearchParams(details.search).get(QUERY_KEYS.promo) ?? undefined) : undefined,
      items: quoteItems({ id: details?.carId ?? null, ...car }, term, quote),
    },
    {
      ...booking,
      ...(details
        ? {
            ...choiceParams(details),
            pickup_name: details.pickup,
            dropoff_name: details.dropoff,
            customer_type: details.company ? "company" : "individual",
          }
        : {}),
      protection_name: protection,
      place_fees: placeFees(quote),
      new_client: newClient,
      logged_in: !newClient,
    },
  );
  if (newClient) {
    track("sign_up", { method: "booking" });
  }
}

/** The first cars of the list; GA4 takes a limited event, and nobody compares the fiftieth. */
const LISTED = 20;

export function trackOfferList(offers: OfferCard[], term: ReservationTerm): void {
  trackEcommerce(
    "view_item_list",
    { item_list_name: listName(term), currency: CURRENCY, items: offers.slice(0, LISTED).map((offer, index) => offerItem(offer, term, index + 1)) },
    { results_count: offers.length },
  );
}

export const listName = (term: ReservationTerm) => (term === "long" ? "booking_monthly" : "booking_daily");

/** `extra_add` / `extra_remove` for what differs between two extras selections. */
export function trackExtrasChange(view: ExtrasView, before: ExtrasSelection, after: ExtrasSelection): void {
  const known = new Map<number, { group: "border" | ExtraGroupId; option: ExtraOption }>();
  for (const option of view.zones) {
    known.set(option.id, { group: "border", option });
  }
  for (const group of view.groups) {
    for (const option of group.items) {
      known.set(option.id, { group: group.id, option });
    }
  }
  const send = (added: boolean, id: number, quantity = 1) => {
    const extra = known.get(id);
    track(added ? "extra_add" : "extra_remove", {
      extra_id: id,
      extra_name: extra?.option.name ?? null,
      extra_group: extra?.group ?? null,
      // One piece for the whole rental, as the extras step shows it.
      extra_price: extra?.option.periodPrice ?? extra?.option.price ?? null,
      quantity,
    });
  };

  if (before.zone !== after.zone) {
    if (before.zone !== null) {
      send(false, before.zone);
    }
    if (after.zone !== null) {
      send(true, after.zone);
    }
  }
  for (const id of after.addons.filter((addon) => !before.addons.includes(addon))) {
    send(true, id);
  }
  for (const id of before.addons.filter((addon) => !after.addons.includes(addon))) {
    send(false, id);
  }
  for (const id of new Set([...before.accessories.keys(), ...after.accessories.keys()])) {
    const was = before.accessories.get(id) ?? 0;
    const now = after.accessories.get(id) ?? 0;
    if (now !== was) {
      send(now > was, id, now);
    }
  }
}
