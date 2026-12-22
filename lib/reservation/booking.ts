import "server-only";

import { parseDateTime } from "@internationalized/date";
import { cacheLife, cacheTag } from "next/cache";

import { getSession } from "@/lib/auth/dal";
import { cacheEnabled } from "@/lib/cache";
import { CACHE_TAGS, calculateReservation, listAccessories, listAddons, listAllOffers, type Extra } from "@/lib/rentcarsoft";
import {
  selectedAccessories,
  selectedAddonIds,
  toExtrasView,
  type ExtrasSelection,
  type ExtrasView,
} from "@/lib/reservation/extras";
import { extensionCandidate, type ExtensionHint } from "@/lib/reservation/extend";
import { toOfferCards, type OfferCard, type PlaceFees } from "@/lib/reservation/offers";
import { INSURANCE_TYPE, toProtectionOptions, type ProtectionOption } from "@/lib/reservation/protection";
import { toQuoteView, type QuoteAccessory, type QuoteLineView, type QuoteView } from "@/lib/reservation/quote";
import {
  QUERY_KEYS,
  formatQueryDateTime,
  rentalPeriod,
  toRentCarSoftDateTime,
  type ReservationSearch,
  type ReservationTerm,
} from "@/lib/reservation/search";

/**
 * Server steps shared by the booking page, the quote endpoint and the
 * "Rezerwuj" Server Action, so all three ask RentCarSoft the same way.
 */

/** Which rental a search query describes: a month count means monthly rental. */
export function termOfQuery(query: URLSearchParams | Record<string, unknown>): ReservationTerm {
  const months = query instanceof URLSearchParams ? query.get(QUERY_KEYS.months) : query[QUERY_KEYS.months];
  return months ? "long" : "short";
}

/**
 * Every car of the pickup point for the search: daily prices for the dates,
 * or monthly prices for the months and kilometre limit.
 */
export async function listOfferCards(lang: string, search: ReservationSearch): Promise<OfferCard[]> {
  const { start, end } = rentalPeriod(search);
  return toOfferCards(
    await listAllOffers({
      lang,
      term: search.term,
      servicePointIds: [search.pickup.id],
      pickUpDate: toRentCarSoftDateTime(start),
      returnDate: toRentCarSoftDateTime(end),
      longTermQuote: search.term === "long" ? { months: search.months, monthlyKmLimit: search.km } : undefined,
    }),
  );
}

/**
 * The place fees for a daily search, so the car cards can show the price with
 * delivery ("614 zł, w tym podstawienie 158 zł") instead of a total that jumps
 * on the next step. One `calculateReservation` for the first priced car: the
 * fees follow the places and times, not the car. Null for monthly rental, when
 * nothing is added, or when the quote fails (the cards then show the rent alone,
 * as before).
 */
export async function placeFeesFor(
  lang: string,
  search: ReservationSearch,
  offers: OfferCard[],
): Promise<PlaceFees | null> {
  const probe = search.term === "short" ? offers.find((offer) => offer.totalPrice !== null) : undefined;
  if (!probe) {
    return null;
  }
  const { start, end } = rentalPeriod(search);
  const args = [
    lang,
    probe.id,
    search.pickup.id,
    (search.dropoff ?? search.pickup).id,
    toRentCarSoftDateTime(start),
    toRentCarSoftDateTime(end),
  ] as const;
  const atAddress = search.pickup.address !== null || (search.dropoff ?? search.pickup).address !== null;
  const fees = (cacheEnabled() ? cachedPlaceFees(...args) : quotePlaceFees(...args)).then((found) =>
    found ? { ...found, atAddress } : null,
  );
  // The car list waits for this, so a slow calculate (its own limit is 20 s)
  // gives up early and the cards show the rent alone.
  const timeout = new Promise<null>((resolve) => setTimeout(() => resolve(null), PLACE_FEES_TIMEOUT_MS));
  return Promise.race([fees.catch(() => null), timeout]);
}

const PLACE_FEES_TIMEOUT_MS = 2500;

async function quotePlaceFees(
  lang: string,
  offerId: number,
  pickUpPointId: number,
  returnPointId: number,
  pickUpDate: string,
  returnDate: string,
): Promise<Omit<PlaceFees, "atAddress"> | null> {
  const quote = await calculateReservation({ offerId, pickUpPointId, returnPointId, pickUpDate, returnDate, lang });
  const fees = {
    pickup: quote.pickUpPrice ?? 0,
    return: quote.returnPrice ?? 0,
    relocation: quote.relocationPrice ?? 0,
  };
  const total = Math.round((fees.pickup + fees.return + fees.relocation) * 100) / 100;
  return total > 0 ? { ...fees, total } : null;
}

/** Same lifetime and tag as a dated offer search (`SEARCH_CACHE_LIFE`, `rcs:search`): the list and its fees expire together. */
async function cachedPlaceFees(...args: Parameters<typeof quotePlaceFees>): Promise<Omit<PlaceFees, "atAddress"> | null> {
  "use cache";
  cacheLife({ stale: 30, revalidate: 60, expire: 120 });
  cacheTag(CACHE_TAGS.all, CACHE_TAGS.search);
  return quotePlaceFees(...args);
}

/** A chosen extra with its name, for the last step's review and the receipt. */
export type ChosenExtra = { id: number; name: string; quantity: number };

/**
 * `calculateReservation` for a search, a car and its addons. Throws when the API fails.
 *
 * A signed-in client's id (from the session cookie, never from the request) goes with every quote, so
 * RentCarSoft applies the client's own discounts (`Client.discounts`) as it does on create. Without it a
 * signed-in client was quoted the guest price and the reservation was then priced differently.
 */
export async function quoteFor(
  lang: string,
  search: ReservationSearch,
  offerId: number,
  addonIds: number[],
  accessories: QuoteAccessory[] = [],
  promoCode: string | null = null,
): Promise<QuoteView> {
  const { start, end } = rentalPeriod(search);
  const session = await getSession();
  const [quote, protectionIds] = await Promise.all([
    calculateReservation({
      offerId,
      pickUpPointId: search.pickup.id,
      returnPointId: (search.dropoff ?? search.pickup).id,
      pickUpDate: toRentCarSoftDateTime(start),
      returnDate: toRentCarSoftDateTime(end),
      lang,
      addonIds,
      accessories,
      promoCode: promoCode ?? undefined,
      clientId: session?.clientId,
      // Monthly rental: the calculate call needs the month count and the km limit.
      longTerm: search.term === "long" ? { months: search.months, monthlyKmLimit: search.km } : undefined,
      // The same flag as on create (`placeReservation`), so both price the same rental.
      mileageLimit: search.term === "long" ? true : undefined,
    }),
    addonIds.length > 0 ? protectionAddonIds(lang) : new Set<number>(),
  ]);
  const view = toQuoteView(quote, search.term === "long" ? search.months : null, lang, { protectionIds, accessories });
  return markAddressFees(view, search);
}

/**
 * Ids of the protection packages, so the summary can list them apart from the extras: calculate's lines carry no
 * type. The undated catalogue is cached for hours. Without it the summary still adds up; protection is then
 * listed among the extras.
 */
async function protectionAddonIds(lang: string): Promise<ReadonlySet<number>> {
  try {
    return new Set((await listAddons({ lang })).filter((addon) => addon.type === INSURANCE_TYPE).map((addon) => addon.id));
  } catch {
    return new Set();
  }
}

/** Names the place fees by where the car goes: the customer's address or a point (airport, station, office). */
function markAddressFees(view: QuoteView, search: ReservationSearch): QuoteView {
  const atAddress = { pickup: search.pickup.address !== null, return: (search.dropoff ?? search.pickup).address !== null };
  const mark = (line: QuoteLineView): QuoteLineView =>
    line.kind === "pickup" || line.kind === "return" ? { ...line, atAddress: atAddress[line.kind] } : line;
  return {
    ...view,
    lines: view.lines.map(mark),
    ...(view.monthly ? { monthly: { ...view.monthly, oneTimeLines: view.monthly.oneTimeLines.map(mark) } } : {}),
  };
}

/** A discount code as typed: trimmed and upper-case, or null when empty or not code-like. */
export function normalizePromo(value: unknown): string | null {
  if (typeof value !== "string") {
    return null;
  }
  const code = value.trim().toUpperCase();
  return /^[A-Z0-9_-]{2,40}$/.test(code) ? code : null;
}

/**
 * What can be added to a car for the search: the protection packages and the
 * extras step's view. Addons and accessories are listed in parallel.
 *
 * Daily rental lists them for the dates, priced per day and for the window.
 * Monthly rental lists the long-term catalogue (`longTerm`), priced per month
 * (`monthlyPrice`); see `forMonths`.
 */
export async function loadBookingChoices(
  lang: string,
  search: ReservationSearch,
  car: OfferCard,
): Promise<{ options: ProtectionOption[]; extrasView: ExtrasView }> {
  const priceSegmentIds = car.segmentId ? [Number(car.segmentId)] : undefined;
  if (search.term === "long") {
    const input = { lang, priceSegmentIds, longTerm: true };
    const [addons, accessories] = await Promise.all([listAddons(input), listAccessories(input)]);
    const monthlyAddons = forMonths(addons, search.months);
    return {
      options: toProtectionOptions(monthlyAddons, "month"),
      extrasView: toExtrasView(monthlyAddons, forMonths(accessories, search.months), "month"),
    };
  }
  const { start, end } = rentalPeriod(search);
  const input = {
    lang,
    priceSegmentIds,
    pickUpDate: toRentCarSoftDateTime(start),
    returnDate: toRentCarSoftDateTime(end),
  };
  const [addons, accessories] = await Promise.all([listAddons(input), listAccessories(input)]);
  return { options: toProtectionOptions(addons), extrasView: toExtrasView(addons, accessories) };
}

/**
 * The long-term catalogue in the shape the daily views read: `monthlyPrice`
 * becomes the price (per month, or once with `oneTimeFee`), and the whole
 * rental is that price times the months. Items without a monthly price are
 * daily-only (e.g. the zones "limit 400 km/ doba") and are left out, as on the
 * old site. Live API, 12 November 2026: calculate charged exactly these sums.
 */
function forMonths(extras: Extra[], months: number): Extra[] {
  return extras.flatMap((extra) => {
    if (extra.monthlyPrice === null) {
      return [];
    }
    const whole = extra.oneTimeFee ? extra.monthlyPrice : extra.monthlyPrice * months;
    return [
      {
        ...extra,
        price: extra.monthlyPrice,
        isDiscounted: false,
        priceDiscounted: null,
        calculatedPrice: whole,
        discountedCalculatedPrice: null,
      },
    ];
  });
}

/** The selected addons, then the accessories, with their names; `fallback` for one without a name. */
export function chosenExtras(selection: ExtrasSelection, view: ExtrasView, fallback: string): ChosenExtra[] {
  const names = new Map(
    [...view.zones, ...view.groups.flatMap((group) => group.items)].map((item) => [item.id, item.name]),
  );
  return [
    ...selectedAddonIds(selection).map((id) => ({ id, name: names.get(id) ?? fallback, quantity: 1 })),
    ...selectedAccessories(selection).map(({ id, quantity }) => ({ id, name: names.get(id) ?? fallback, quantity })),
  ];
}

/**
 * Daily rental only. Picks the length with `extensionCandidate`, then quotes
 * the car alone for the current and the longer window, so the extra cost is
 * RentCarSoft's, place fees and promotions included. Null when there is no
 * cheaper band within reach or a quote fails (the hint is optional).
 */
export async function extensionHint(
  lang: string,
  search: ReservationSearch,
  car: OfferCard,
  promoCode: string | null,
): Promise<ExtensionHint | null> {
  if (search.term !== "short") {
    return null;
  }
  const candidate = extensionCandidate(car);
  if (!candidate) {
    return null;
  }
  const end = formatQueryDateTime(parseDateTime(search.end).add({ days: candidate.addDays }));
  try {
    const [now, longer] = await Promise.all([
      quoteFor(lang, search, car.id, [], [], promoCode),
      quoteFor(lang, { ...search, end }, car.id, [], [], promoCode),
    ]);
    // The per-day prices shown are the quotes' rent over their days, so they
    // always agree with the cost; the bands only chose the length. A band can
    // differ from the quote (live API, 12 November 2026: 119.20 band, 124.20 quoted).
    const perDay = (view: QuoteView, days: number) => {
      const rent = view.lines.find((line) => line.kind === "rent");
      return rent ? Math.round((rent.amount / days) * 100) / 100 : null;
    };
    const dailyBefore = perDay(now, car.days!);
    const dailyAfter = perDay(longer, candidate.days);
    if (dailyBefore === null || dailyAfter === null || dailyAfter >= dailyBefore) {
      return null;
    }
    return { ...candidate, dailyBefore, dailyAfter, end, extraCost: Math.round((longer.total - now.total) * 100) / 100 };
  } catch {
    return null;
  }
}
