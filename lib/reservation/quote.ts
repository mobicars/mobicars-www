import type { QuoteLine, ReservationQuote } from "@/lib/rentcarsoft";

/**
 * The booking summary's prices. They always come from RentCarSoft's
 * `calculateReservation`; the site adds nothing up itself, because only the
 * quote knows the place fees (delivery to an address, return elsewhere).
 */

/**
 * What a line is. Its label is `summary.lines.<kind>` in messages/{lang}.json;
 * `item` lines (protection, extras) show the API's `name` in the page language.
 */
export type QuoteLineKind = "rent" | "monthlyRent" | "pickup" | "return" | "relocation" | "item";

export type QuoteLineView = {
  kind: QuoteLineKind;
  /** `item`: the addon or accessory name from RentCarSoft. */
  name?: string | null;
  /** `item`: protection or an extra. The summary lists rent and fees, then protection, then extras, with a gap between. */
  group?: QuoteItemGroup;
  /** `item` taken more than once: how many, and the price of one (`amount / quantity`), for "2 × 15,00 zł". */
  quantity?: number;
  unitAmount?: number;
  /** `rent`: rental days, for "Wynajem (2 dni)". */
  days?: number | null;
  /**
   * `pickup` / `return`: the customer's own address ("Podstawienie pod adres")
   * rather than a point such as an airport or office ("Opłata za wydanie").
   */
  atAddress?: boolean;
  /** 0 shows "w cenie". */
  amount: number;
  /** Price before a promotion, struck through. */
  regular: number | null;
};

export type QuoteItemGroup = "protection" | "extra";

/** What calculate does not say about its lines: which addons are protection, and the accessory counts sent. */
export type QuoteItems = {
  protectionIds?: ReadonlySet<number>;
  accessories?: readonly QuoteAccessory[];
};

export type QuoteView = {
  /** Daily rental: every line. Monthly rental: the lines charged every month. */
  lines: QuoteLineView[];
  /** The whole rental, as RentCarSoft totals it. */
  total: number;
  deposit: number | null;
  /** Monthly rental only. All amounts come from calculate; nothing is summed here. */
  monthly?: MonthlyQuote;
};

export type MonthlyQuote = {
  months: number;
  /** `razem_miesiecznie_najem_akcesoria_dodatki`: rent plus monthly extras. */
  perMonth: number;
  /** Fees and extras paid once (delivery, one-time addons). */
  oneTimeLines: QuoteLineView[];
  oneTimeTotal: number;
  kmPerMonth: number | null;
  kmTotal: number | null;
  /** Price of each kilometre over the limit. */
  overLimitFee: number | null;
};

/** Query keys of `GET /api/reservation/quote`, next to the search keys. */
export const QUOTE_KEYS = { lang: "lang", offer: "offer", addon: "addon", accessory: "acc", promo: "promo" } as const;

/** Most addon ids, and most accessories, a quote request may carry. */
export const MAX_QUOTE_ITEMS = 15;

export type QuoteAccessory = { id: number; quantity: number };

/**
 * Query for the quote endpoint: the search's own query plus the car, the addon
 * ids (insurance, zone, toggles) and the accessories as `acc=id-quantity`.
 */
export function quoteQuery(
  lang: string,
  searchQuery: string,
  offerId: number,
  addonIds: number[],
  accessories: QuoteAccessory[] = [],
  promoCode: string | null = null,
): string {
  const query = new URLSearchParams(searchQuery);
  if (promoCode) {
    query.set(QUOTE_KEYS.promo, promoCode);
  }
  query.set(QUOTE_KEYS.lang, lang);
  query.set(QUOTE_KEYS.offer, String(offerId));
  for (const id of addonIds) {
    query.append(QUOTE_KEYS.addon, String(id));
  }
  for (const { id, quantity } of accessories) {
    query.append(QUOTE_KEYS.accessory, `${id}-${quantity}`);
  }
  return query.toString();
}

/**
 * Summary lines from a quote. Throws when the quote has no total. `months`:
 * monthly rental; passed in because calculate does not always echo
 * `iloscMiesiecy` (live API, 12 November 2026: missing once a one-time addon
 * was added).
 */
/**
 * The name of a protection or extra line. Calculate sends Polish names
 * whatever `lang` asks for, plus `nameEn`; every other language gets the
 * English one rather than Polish.
 */
function itemName(line: QuoteLine, lang: string): string | null {
  return lang === "pl" ? line.name : (line.nameEn ?? line.name);
}

/**
 * Protection and extras lines, protection first. `amount` is the line as the summary shows it (the whole period,
 * or one month). Calculate prices an accessory for its quantity and sends no count back (live API, 2 December
 * 2026: vest 154 × 2 for 3 days → `price` 30, `itemPrice` 5), so the count is the one we sent.
 */
function itemLines(lines: QuoteLine[], lang: string, items: QuoteItems, amount: (line: QuoteLine) => number, accessoryLines: ReadonlySet<QuoteLine>): QuoteLineView[] {
  const views = lines.map((line): QuoteLineView => {
    const value = amount(line);
    const group: QuoteItemGroup = line.id !== null && !accessoryLines.has(line) && items.protectionIds?.has(line.id) ? "protection" : "extra";
    const quantity = accessoryLines.has(line) ? (items.accessories?.find((item) => item.id === line.id)?.quantity ?? 1) : 1;
    return {
      kind: "item",
      name: itemName(line, lang),
      group,
      amount: value,
      regular: null,
      ...(quantity > 1 ? { quantity, unitAmount: Math.round((value / quantity) * 100) / 100 } : {}),
    };
  });
  return [...views.filter((line) => line.group === "protection"), ...views.filter((line) => line.group !== "protection")];
}

export function toQuoteView(quote: ReservationQuote, months: number | null = null, lang = "pl", items: QuoteItems = {}): QuoteView {
  if (quote.total === null) {
    throw new Error("Quote without a total.");
  }
  const monthCount = months ?? (quote.term === "long" ? quote.months : null);
  if (monthCount) {
    return toMonthlyView(quote, quote.total, monthCount, lang, items);
  }
  const rent = quote.rent ?? quote.priceDiscounted ?? quote.price ?? 0;
  const regular = quote.priceWithoutDiscount;
  const lines: QuoteLineView[] = [
    {
      kind: "rent",
      days: quote.days,
      amount: rent,
      regular: regular !== null && regular > rent ? regular : null,
    },
  ];
  const fees: [number | null, QuoteLineKind][] = [
    [quote.pickUpPrice, "pickup"],
    [quote.returnPrice, "return"],
    [quote.relocationPrice, "relocation"],
  ];
  for (const [amount, kind] of fees) {
    if (amount) {
      lines.push({ kind, amount, regular: null });
    }
  }
  lines.push(...itemLines([...quote.addons, ...quote.accessories], lang, items, (line) => line.price ?? 0, new Set(quote.accessories)));
  return { lines, total: quote.total, deposit: quote.deposit };
}

/**
 * Monthly rental. Live API, 12 November 2026 (offer 5196, 3 months): addon
 * and accessory lines carry the whole-period `price` and `isOneTime`;
 * `total` 8950 = `razem_miesiecznie…` 2950 × 3 + `razem_jednorazowo` 100.
 */
function toMonthlyView(quote: ReservationQuote, total: number, months: number, lang: string, items: QuoteItems): QuoteView {
  const monthly: QuoteLineView[] = [{ kind: "monthlyRent", amount: quote.monthlyRent ?? 0, regular: null }];
  const oneTime: QuoteLineView[] = [];
  const fees: [number | null, QuoteLineKind][] = [
    [quote.pickUpPrice, "pickup"],
    [quote.returnPrice, "return"],
    [quote.relocationPrice, "relocation"],
  ];
  for (const [amount, kind] of fees) {
    if (amount) {
      oneTime.push({ kind, amount, regular: null });
    }
  }
  const all = [...quote.addons, ...quote.accessories];
  const accessories = new Set(quote.accessories);
  oneTime.push(...itemLines(all.filter((line) => line.isOneTime), lang, items, (line) => line.price ?? 0, accessories));
  monthly.push(...itemLines(all.filter((line) => !line.isOneTime), lang, items, (line) => Math.round(((line.price ?? 0) / months) * 100) / 100, accessories));
  return {
    lines: monthly,
    total,
    deposit: quote.deposit,
    monthly: {
      months,
      perMonth: quote.monthlyWithExtras ?? quote.monthlyRent ?? 0,
      oneTimeLines: oneTime,
      oneTimeTotal: quote.oneTimeTotal ?? 0,
      kmPerMonth: quote.monthlyKmLimit,
      kmTotal: quote.totalKmLimit,
      overLimitFee: quote.mileageLimitFee,
    },
  };
}
