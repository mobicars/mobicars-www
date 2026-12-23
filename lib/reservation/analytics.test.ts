import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";

import { pageTypeOf, publicLocation } from "@/lib/analytics/page";
import { track, trackEcommerce } from "@/lib/analytics/track";

import { bookingParams, choiceParams, quoteItems, termOfSearchQuery, trackExtrasChange, trackPlacedBooking } from "./analytics";
import type { ExtraOption, ExtrasSelection, ExtrasView } from "./extras";

/** A browser stand-in: `track` only needs `window.dataLayer`. */
const fakeWindow = globalThis as unknown as { window?: { dataLayer?: unknown[] } };

function events() {
  return fakeWindow.window?.dataLayer ?? [];
}

function option(id: number, name: string, kind: ExtraOption["kind"] = "toggle"): ExtraOption {
  return { id, name, kind, price: 10, periodPrice: 30 } as ExtraOption;
}

const view = {
  zones: [option(10, "Strefa 1"), option(11, "Strefa 2")],
  groups: [{ id: "kids", items: [option(147, "Fotelik", "quantity")] }, { id: "other", items: [option(2754, "CarPlay")] }],
} as unknown as ExtrasView;

function selection(zone: number | null, addons: number[], accessories: [number, number][] = []): ExtrasSelection {
  return { zone, addons, accessories: new Map(accessories) };
}

describe("analytics", () => {
  beforeEach(() => {
    fakeWindow.window = {};
  });

  it("does nothing on the server", () => {
    delete fakeWindow.window;
    assert.doesNotThrow(() => track("booking_step", { step: "car" }));
  });

  it("pushes an event with its params", () => {
    track("booking_step", { step: "extras", term: "short" });
    assert.deepEqual(events(), [{ event: "booking_step", step: "extras", term: "short" }]);
  });

  it("reads the term from a search query", () => {
    assert.equal(termOfSearchQuery("pickup=480&from=2026-11-20T10:00&to=2026-11-23T10:00"), "short");
    assert.equal(termOfSearchQuery("pickup=480&from=2026-11-20T10:00&months=3&km=2000"), "long");
  });

  it("sends one event per changed extra, with names and quantities", () => {
    trackExtrasChange(view, selection(10, [2754], [[147, 1]]), selection(11, [], [[147, 2]]));
    assert.deepEqual(events(), [
      { event: "extra_remove", extra_id: 10, extra_name: "Strefa 1", extra_group: "border", extra_price: 30, quantity: 1 },
      { event: "extra_add", extra_id: 11, extra_name: "Strefa 2", extra_group: "border", extra_price: 30, quantity: 1 },
      { event: "extra_remove", extra_id: 2754, extra_name: "CarPlay", extra_group: "other", extra_price: 30, quantity: 1 },
      { event: "extra_add", extra_id: 147, extra_name: "Fotelik", extra_group: "kids", extra_price: 30, quantity: 2 },
    ]);
  });

  it("sends nothing when the selection is the same", () => {
    trackExtrasChange(view, selection(null, [2754]), selection(null, [2754]));
    assert.deepEqual(events(), []);
  });

  it("reports a removed accessory with quantity 0", () => {
    trackExtrasChange(view, selection(null, [], [[147, 2]]), selection(null, []));
    assert.deepEqual(events(), [{ event: "extra_remove", extra_id: 147, extra_name: "Fotelik", extra_group: "kids", extra_price: 30, quantity: 0 }]);
  });

  it("clears the previous products before an ecommerce event", () => {
    trackEcommerce("select_item", { items: [{ item_name: "Toyota Aygo" }] }, { term: "short" });
    assert.deepEqual(events(), [
      { ecommerce: null },
      { event: "select_item", term: "short", ecommerce: { items: [{ item_name: "Toyota Aygo" }] } },
    ]);
  });

  it("describes a search without the customer's address", () => {
    const params = bookingParams(
      "pickup=480&pickupAddress=Prosta+1&from=2026-11-20T10:00&to=2026-11-23T12:00&promo=ZIMA",
      Date.parse("2026-11-10T09:00Z"),
    );
    assert.deepEqual(params, {
      term: "short",
      pickup_id: "480",
      dropoff_id: "480",
      different_return: false,
      pickup_at_address: true,
      dropoff_at_address: false,
      start_date: "2026-11-20",
      end_date: "2026-11-23",
      rental_days: 4,
      rental_months: null,
      km_limit: null,
      lead_days: 10,
      coupon: "ZIMA",
    });
    assert.ok(!JSON.stringify(params).includes("Prosta"));
  });

  it("lists the car, protection and extras for the whole monthly rental", () => {
    const items = quoteItems({ id: 5, name: "Skoda Fabia", segment: "Klasa B" }, "long", {
      lines: [
        { kind: "monthlyRent", amount: 2000, regular: null },
        { kind: "item", name: "Gold", group: "protection", amount: 300, regular: null },
        { kind: "item", name: "Fotelik", group: "extra", amount: 50, quantity: 2, unitAmount: 25, regular: null },
      ],
      monthly: {
        months: 3,
        perMonth: 2350,
        oneTimeLines: [
          { kind: "pickup", amount: 80, regular: null },
          { kind: "item", name: "Strefa 1", group: "extra", amount: 100, regular: null },
        ],
        oneTimeTotal: 180,
        kmPerMonth: 2000,
        kmTotal: 6000,
        overLimitFee: null,
      },
    });
    assert.deepEqual(
      items.map((item) => [item.item_name, item.item_category, item.price, item.quantity]),
      [
        ["Skoda Fabia", "Klasa B", 6000, 1],
        ["Gold", "protection", 900, 1],
        ["Fotelik", "extra", 75, 2],
        ["Strefa 1", "extra", 100, 1],
      ],
    );
  });

  it("says whether the trip goes abroad and with children", () => {
    assert.deepEqual(
      choiceParams({ protectionId: 7, zone: 10, addons: [2754], accessories: [{ id: 147, quantity: 2 }], kids: [147] }),
      { protection_id: 7, border_trip: true, border_zone_id: 10, with_children: true, extras_ids: "2754,147", extras_count: 3 },
    );
  });

  it("names the page kinds the same in every language", () => {
    assert.equal(pageTypeOf("/pl"), "home");
    assert.equal(pageTypeOf("/pl/flota"), "fleet_list");
    assert.equal(pageTypeOf("/en/fleet/toyota-aygo-1"), "car");
    assert.equal(pageTypeOf("/pl/rezerwacja"), "reservation_short");
    assert.equal(pageTypeOf("/de/buchung/langzeit"), "reservation_long");
    assert.equal(pageTypeOf("/pl/rezerwacja/potwierdzenie"), "reservation_confirmation");
    assert.equal(pageTypeOf("/pl/blog/wpis"), "blog_post");
    assert.equal(pageTypeOf("/pl/kontakt"), "content");
  });

  it("keeps campaign parameters and drops addresses from the page location", () => {
    assert.equal(
      publicLocation("https://mobicars.pl/pl/rezerwacja?pickup=1&pickupAddress=Prosta+1&gclid=abc&dropoffAddress=Inna+2"),
      "https://mobicars.pl/pl/rezerwacja?pickup=1&gclid=abc",
    );
  });

  it("sends the placed booking with its number, amounts and choices, and nothing about the person", () => {
    trackPlacedBooking({
      bookingKey: "98765",
      term: "short",
      car: { name: "Skoda Fabia", segment: "Klasa B" },
      quote: {
        lines: [
          { kind: "rent", days: 3, amount: 507.5, regular: null },
          { kind: "pickup", amount: 158, regular: null },
          { kind: "item", name: "Ochrona Komfort", group: "protection", amount: 207, regular: null },
        ],
        total: 872.5,
      },
      protection: "Ochrona Komfort",
      newClient: true,
      details: {
        search: "pickup=480&pickupAddress=1&from=2026-11-20T10:00&to=2026-11-23T10:00&promo=ZIMA",
        carId: 4457,
        pickup: "Warszawa",
        dropoff: "Warszawa",
        protectionId: 1005,
        zone: null,
        addons: [],
        accessories: [],
        kids: [],
        company: false,
      },
    });
    const names = events().flatMap((entry) => (entry as { event?: string }).event ?? []);
    assert.deepEqual(names, ["booking_step", "generate_lead", "sign_up"]);
    const lead = events().find((entry) => (entry as { event?: string }).event === "generate_lead") as Record<string, unknown>;
    assert.equal(lead.place_fees, 158);
    assert.equal(lead.pickup_at_address, true);
    assert.equal(lead.border_trip, false);
    assert.equal(lead.new_client, true);
    assert.deepEqual(lead.ecommerce, {
      transaction_id: "98765",
      currency: "PLN",
      value: 872.5,
      coupon: "ZIMA",
      items: [
        { item_id: "4457", item_name: "Skoda Fabia", item_category: "Klasa B", item_variant: "short", price: 507.5, quantity: 1 },
        { item_name: "Ochrona Komfort", item_category: "protection", item_variant: "short", price: 207, quantity: 1 },
      ],
    });
  });
});
