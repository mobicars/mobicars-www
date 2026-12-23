import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { getRentCarSoftConfig } from "./internal/config";
import { formatRentCarSoftDateTime } from "./internal/dates";
import {
  parseClientReservation,
  parseClientReservations,
  parseCreatedReservation,
  parseExtra,
  parseOffer,
  parsePriceGroup,
  parseReservationQuote,
  collectSegments,
  countLocations,
  localizeCities,
  splitAddress,
  parseServicePoint,
} from "./internal/entities";
import { RentCarSoftError } from "./internal/errors";
import { rentCarSoftRequest } from "./internal/http";
import { ACTIVE_SERVICE_POINT_STATUS_VALUE } from "./internal/labels";
import {
  buildCalculateQuery,
  buildLoginBody,
  buildOfferQuery,
  buildPasswordRecoveryBody,
  buildReservationBody,
  isCatalogOfferQuery,
} from "./internal/params";
import { normalizeClient, normalizePromoCode } from "./internal/parse";
import { serializeQuery } from "./internal/query";

const config = {
  baseUrl: "https://rcs.example.test/api/v4",
  apiKey: "test-key-should-not-leak",
};

describe("serializeQuery", () => {
  it("adds dataType and encodes arrays and accessory objects", () => {
    const query = serializeQuery({
      lang: "pl",
      keys: [2, 3],
      accessories: [{ id: 9, quantity: 2 }],
      empty: undefined,
      skipped: null,
    });

    assert.match(query, /(^|&)dataType=json(&|$)/);
    assert.match(query, /keys(?:%5B%5D|\[\])=2/);
    assert.match(query, /keys(?:%5B%5D|\[\])=3/);
    assert.match(query, /accessories(?:%5B0%5D|\[0\])(?:%5Bid%5D|\[id\])=9/);
    assert.match(
      query,
      /accessories(?:%5B0%5D|\[0\])(?:%5Bquantity%5D|\[quantity\])=2/,
    );
    assert.equal(query.includes("empty"), false);
    assert.equal(query.includes("skipped"), false);
    assert.equal(query.includes("pozycja"), false);
  });

  it("serializes booleans and the verified long-term calculate flag", () => {
    const query = serializeQuery({
      mileageLimit: true,
      longTerm: 1,
    });
    assert.match(query, /mileageLimit=true/);
    assert.match(query, /longTerm=1/);
  });
});

describe("offer and reservation parameters", () => {
  it("does not send order=pozycja and defaults to order=default", () => {
    const query = buildOfferQuery({ lang: "en" });
    assert.equal(query.order, "default");
    assert.equal(JSON.stringify(query).includes("pozycja"), false);
    assert.equal(query.shortTerm, true);
  });

  it("preserves the verified long-term offer parameters", () => {
    const query = buildOfferQuery({
      term: "long",
      longTermQuote: { months: 12, monthlyKmLimit: 1000 },
    });
    assert.equal(query.longTerm, true);
    assert.equal("shortTerm" in query, false);
    assert.equal(query.longTermKalukator, true);
    assert.equal(query.okresLongTerm, 12);
    assert.equal(query.limitLongTerm, 1000);
  });

  it("does not send shortTerm together with a long-term quote", () => {
    for (const term of [undefined, "short" as const]) {
      const query = buildOfferQuery({
        term,
        longTermQuote: { months: 6, monthlyKmLimit: 1500 },
      });
      assert.equal(query.longTerm, true);
      assert.equal("shortTerm" in query, false);
      assert.equal(query.longTermKalukator, true);
      assert.equal(query.okresLongTerm, 6);
      assert.equal(query.limitLongTerm, 1500);
      assert.equal(
        isCatalogOfferQuery({
          term,
          longTermQuote: { months: 6, monthlyKmLimit: 1500 },
        }),
        false,
      );
    }
  });

  it("rejects availability filters that the spec requires dates for", () => {
    assert.throws(
      () => buildOfferQuery({ onlyAvailable: true }),
      (error: unknown) => {
        assert.ok(error instanceof RentCarSoftError);
        assert.equal(error.code, "invalid_request");
        return true;
      },
    );
    assert.throws(
      () => buildOfferQuery({ onlyAvailableAtLocation: true, servicePointIds: [4] }),
      (error: unknown) => {
        assert.ok(error instanceof RentCarSoftError);
        assert.equal(error.code, "invalid_request");
        return true;
      },
    );

    const query = buildOfferQuery({
      onlyAvailable: true,
      onlyAvailableAtLocation: true,
      servicePointIds: [4],
      pickUpDate: "2026-11-16 10:00",
      returnDate: "2026-11-23 10:00",
    });
    assert.equal(query.onlyAvailable, true);
    assert.equal(query.onlyAvailableAtLocation, true);
    assert.deepEqual(query.servicePoints, [4]);
    assert.equal(
      isCatalogOfferQuery({
        onlyAvailableAtLocation: true,
        servicePointIds: [4],
        pickUpDate: "2026-11-16 10:00",
        returnDate: "2026-11-23 10:00",
      }),
      false,
    );
  });

  it("sends longTerm=1 for a long-term quote", () => {
    const query = buildCalculateQuery({
      offerId: 1,
      pickUpPointId: 2,
      returnPointId: 3,
      pickUpDate: "2026-11-02 10:00",
      returnDate: "2027-11-02 10:00",
      longTerm: { months: 12, monthlyKmLimit: 1500 },
    });
    assert.equal(query.longTerm, 1);
    assert.equal(query.iloscMiesiecy, 12);
    assert.equal(query.limitKmMiesieczny, 1500);
    assert.equal("mileageLimit" in query, false);
  });

  it("sends accessory quantity as quantity on calculate and under both keys on create", () => {
    const accessories = [{ id: 8, quantity: 2 }];
    const calculate = buildCalculateQuery({
      offerId: 1,
      pickUpPointId: 2,
      returnPointId: 3,
      pickUpDate: "2026-11-16 10:00",
      returnDate: "2026-11-23 10:00",
      accessories,
    });
    assert.deepEqual(calculate.accessories, [{ id: 8, quantity: 2 }]);
    const encoded = serializeQuery(calculate);
    assert.match(encoded, /quantity/);
    assert.equal(encoded.includes("ilosc"), false);

    const body = buildReservationBody({
      offerId: 1,
      pickUpPointId: 2,
      returnPointId: 3,
      pickUpDate: "2026-11-16 10:00",
      returnDate: "2026-11-23 10:00",
      clientKeys: [{ id: 1, value: "Ada" }],
      accessories,
      longTerm: { months: 12, monthlyKmLimit: 1500 },
    });
    assert.deepEqual(body.accessories, [{ id: 8, quantity: 2, ilosc: 2 }]);
    assert.equal(body.iloscMiesiecy, 12);
    assert.equal(body.ustalonyLimitKm, 1500);
    assert.equal(body.longTerm, true);
  });

  it("sends statusRez only when the caller forces a status", () => {
    const input = {
      offerId: 1,
      pickUpPointId: 2,
      returnPointId: 3,
      pickUpDate: "2027-01-11 10:00",
      returnDate: "2027-04-11 10:00",
      clientKeys: [{ id: 1, value: "Ada" }],
    };
    assert.equal("statusRez" in buildReservationBody(input), false);
    const body = buildReservationBody({
      ...input,
      forcedStatusId: 1219,
      mileageLimit: true,
      longTerm: { months: 3, monthlyKmLimit: 2000 },
    });
    assert.equal(body.statusRez, 1219);
    assert.equal(body.mileageLimit, true);
    assert.equal(body.iloscMiesiecy, 3);
    assert.equal(body.ustalonyLimitKm, 2000);
  });

  it("sends mileageLimit only when the caller sets it", () => {
    const input = {
      offerId: 1,
      pickUpPointId: 2,
      returnPointId: 3,
      pickUpDate: "2026-11-02 10:00",
      returnDate: "2026-11-09 10:00",
      clientKeys: [{ id: 1, value: "Ada" }],
    };
    assert.equal("mileageLimit" in buildCalculateQuery(input), false);
    assert.equal("mileageLimit" in buildReservationBody(input), false);
    assert.equal(buildCalculateQuery({ ...input, mileageLimit: true }).mileageLimit, true);
    assert.equal(buildCalculateQuery({ ...input, mileageLimit: false }).mileageLimit, false);
    assert.equal(buildReservationBody({ ...input, mileageLimit: true }).mileageLimit, true);
    assert.equal(buildReservationBody({ ...input, mileageLimit: false }).mileageLimit, false);
  });

  it("builds a reservation body with quantity and without unverified defaults", () => {
    const body = buildReservationBody({
      offerId: 4,
      pickUpPointId: 5,
      pickUpDate: "2026-11-02 10:00",
      returnPointId: 5,
      returnDate: "2026-11-09 10:00",
      clientKeys: [{ id: 1, value: "Ada" }],
      accessories: [{ id: 8, quantity: 2 }],
      addonIds: [3],
    });
    assert.deepEqual(body.accessories, [{ id: 8, quantity: 2, ilosc: 2 }]);
    assert.equal("ilosc" in body, false);
    assert.equal("paymentMethod" in body, false);
    assert.equal("statusRez" in body, false);
    assert.equal(JSON.stringify(body).includes("pozycja"), false);
  });

  it("puts login and password changes in JSON bodies", () => {
    assert.deepEqual(buildLoginBody({ email: "a@example.test", password: "secret" }), {
      email: "a@example.test",
      password: "secret",
    });
    assert.deepEqual(buildPasswordRecoveryBody({ email: "a@example.test" }), {
      email: "a@example.test",
    });
    assert.deepEqual(
      buildPasswordRecoveryBody({ email: "a@example.test", password: "next", token: "01234567" }),
      { email: "a@example.test", password: "next", token: "01234567" },
    );
  });
});

describe("normalization", () => {
  it("normalizes a string promo success flag", () => {
    assert.deepEqual(normalizePromoCode({ success: "false", kod: null }), {
      valid: false,
      code: null,
    });
    assert.deepEqual(normalizePromoCode({ success: "true", kod: { kod: "X" } }), {
      valid: true,
      code: { kod: "X" },
    });
  });

  it("accepts a client object or a single-element array", () => {
    const labels = { 1: "firstName" };
    const client = {
      id: 9,
      isCompany: false,
      keys: [{ id: 1, value: "Ada" }],
    };
    assert.equal(normalizeClient(client, labels).attributes.firstName?.value, "Ada");
    assert.equal(normalizeClient([client], labels).id, 9);
    assert.throws(() => normalizeClient([client, client], labels), RentCarSoftError);
  });

  it("marks popular cars and active service points", () => {
    const offer = parseOffer({
      id: 1,
      mark: "Test",
      model: "Car",
      offerKeys: [{ id: 71, value: "81" }],
    });
    assert.equal(offer.isPopular, true);
    assert.equal(offer.monthlyPrice, null);
    assert.equal(offer.isDiscounted, false);

    const gallery = parseOffer({
      id: 4,
      gallery: [
        { cover: true, urls: { 512: { webp: "cover.webp" } } },
        { default: true, urls: { 512: { webp: "main.webp" } } },
      ],
    }).gallery;
    assert.deepEqual(
      gallery.map((image) => [image.webp, image.main, image.cover]),
      [["cover.webp", false, true], ["main.webp", true, false]],
    );
    assert.equal(offer.promotion, null);

    const promoted = parseOffer({
      id: 1218,
      segmentId: 1462,
      isDiscounted: true,
      calculatedPrice: 417,
      discountedCalculatedPrice: 375.3,
      days: 3,
      cennik: {
        1462: {
          is_promocja: 1,
          promocja_nazwa: " Jesień z Mobicars ",
          promocja_od: "2026-10-05 00:00:00",
          promocja_do: "2026-12-15 23:55:00",
          czasy: [
            { od: null, do: "1", cena: "179.00", promocja: "161.10000000" },
            { od: "2", do: "3", cena: "139.00", promocja: "125.10000000" },
            { od: "4", do: "7", cena: "119.00", promocja: "95.20000000" },
          ],
        },
      },
    });
    assert.equal(promoted.discountedCalculatedPrice, 375.3);
    assert.equal(promoted.days, 3);
    assert.deepEqual(promoted.promotion, {
      name: "Jesień z Mobicars",
      startsAt: "2026-10-05 00:00:00",
      endsAt: "2026-12-15 23:55:00",
      dailyPrice: 125.1,
    });
    assert.equal(
      parseOffer({ id: 3, segmentId: 1462, cennik: { 1462: { is_promocja: 0 } } }).promotion,
      null,
    );
    assert.equal(
      parseOffer({ id: 2, cennik: { cena_miesieczna: 2650, limit_km_miesieczny: "50.00" } }).monthlyPrice,
      2650,
    );

    const single = parseOffer({
      id: 1219,
      minPrice: 109,
      maxPrice: "199",
      details: [" Bluetooth ", "", { fk_oferta: 1219, nazwa: "Tempomat" }],
      gallery: [{ urls: { 512: { webp: "s.webp" }, original: { webp: "o.webp", standard: "o.png" } } }],
      cennik: {
        1463: {
          kaucja: "0.00",
          monthly_price: "1500.00",
          is_promocja: 0,
          czasy: [
            { od: "2", do: "3", cena: "149.00", promocja: null },
            { od: null, do: "1", cena: "199.00", promocja: "199.00" },
            { od: "30", do: null, cena: "109.00", promocja: "99.00" },
          ],
        },
      },
    });
    assert.equal(single.minPrice, 109);
    assert.equal(single.maxPrice, 199);
    assert.deepEqual(single.details, ["Bluetooth", "Tempomat"]);
    assert.deepEqual([single.gallery[0].largeWebp, single.gallery[0].largeStandard], ["o.webp", "o.png"]);
    assert.deepEqual(single.priceList, {
      deposit: 0,
      monthlyFrom: 1500,
      bands: [
        { from: null, to: 1, price: 199, promotionalPrice: null },
        { from: 2, to: 3, price: 149, promotionalPrice: null },
        { from: 30, to: null, price: 109, promotionalPrice: 99 },
      ],
    });
    assert.equal(
      parseOffer({ id: 2, cennik: { cena_miesieczna: 2650 } }).priceList,
      null,
    );

    const fuelDictionary = [
      {
        id: 9,
        name: "Rodzaj paliwa",
        values: [{ id: 15, name: "Benzyna" }],
      },
    ];
    const polishFuel = parseOffer(
      {
        id: 1218,
        mark: "Aygo",
        model: "Toyota",
        offerKeys: [{ id: 9, value: "15" }],
      },
      fuelDictionary,
    );
    assert.equal(polishFuel.attributes.fuelType?.value, "Benzyna");
    assert.equal(polishFuel.attributes.fuelType?.valueId, 15);

    const englishFuel = parseOffer(
      {
        id: 1218,
        mark: "Aygo",
        model: "Toyota",
        offerKeys: [{ id: 9, value: "15", label: "Petrol" }],
      },
      fuelDictionary,
    );
    assert.equal(englishFuel.attributes.fuelType?.value, "Petrol");
    assert.equal(englishFuel.attributes.fuelType?.valueId, 15);

    const blankLabel = parseOffer(
      {
        id: 1218,
        mark: "Aygo",
        model: "Toyota",
        offerKeys: [{ id: 9, value: "15", label: "  " }],
      },
      fuelDictionary,
    );
    assert.equal(blankLabel.attributes.fuelType?.value, "Benzyna");

    const point = parseServicePoint({
      id: 4,
      name: "Office",
      customAddresses: true,
      keys: [{ id: 2, value: ACTIVE_SERVICE_POINT_STATUS_VALUE }],
    });
    assert.equal(point.active, true);
    assert.equal(point.customAddresses, true);
    assert.equal(
      parseServicePoint({ id: 7, name: "Desk" }).customAddresses,
      false,
    );
    const labeled = parseServicePoint(
      {
        id: 6,
        name: "Office",
        keys: [{ id: 2, value: ACTIVE_SERVICE_POINT_STATUS_VALUE }],
      },
      [{ id: 2, name: "Status", values: [{ id: 6, name: "Aktywny" }] }],
    );
    assert.equal(labeled.attributes.status?.value, "Aktywny");
    assert.equal(labeled.active, true);
    assert.equal(
      parseServicePoint({
        id: 5,
        name: "Closed",
        keys: [{ id: 2, value: "7" }],
      }).active,
      false,
    );
  });

  it("collects car segments with names per language and terms", () => {
    const offer = (id: number, segmentId: string | null, segmentName: string) =>
      ({ ...parseOffer({ id, mark: "M", model: "X" }), segmentId, segmentName });
    const segments = collectSegments(
      {
        pl: [offer(1, "1462", "Klasa A"), offer(2, "1462", "Klasa A"), offer(3, "1472", "SUV"), offer(9, null, "?")],
        en: [offer(1, "1462", "A Class")],
      },
      [offer(4, "1472", "SUV"), offer(5, "2699", "VAN (7 os.)")],
    );
    assert.deepEqual(segments, [
      { id: 1462, names: { pl: "Klasa A", en: "A Class", de: "Klasa A", uk: "Klasa A" }, cars: 2, terms: ["short"] },
      { id: 1472, names: { pl: "SUV", en: "SUV", de: "SUV", uk: "SUV" }, cars: 1, terms: ["short", "long"] },
      { id: 2699, names: { pl: "VAN (7 os.)", en: "VAN (7 os.)", de: "VAN (7 os.)", uk: "VAN (7 os.)" }, cars: 0, terms: ["long"] },
    ]);
  });

  it("counts fixed pickup points, towns and airports", () => {
    const point = (id: number, keys: { id: number; value: string }[], extra: Record<string, unknown> = {}) =>
      parseServicePoint({ id, name: `P${id}`, keys: [{ id: 2, value: ACTIVE_SERVICE_POINT_STATUS_VALUE }, ...keys], ...extra });
    const stats = countLocations([
      point(1, [{ id: 3, value: "Warszawa" }]),
      point(2, [{ id: 3, value: " warszawa " }], { isAirport: true }),
      point(3, [{ id: 3, value: "Kraków" }], { isAirport: true }),
      point(4, [{ id: 3, value: "Wrocław" }], { customAddresses: true }),
      parseServicePoint({ id: 5, name: "Closed", keys: [{ id: 2, value: "7" }, { id: 3, value: "Radom" }] }),
      point(6, []),
    ]);
    assert.deepEqual(stats, { points: 4, cities: 2, airports: 2 });
  });

  it("names each town in the list's language from its points' names", () => {
    const point = (city: string, name: string) => ({ city, cityName: city, name });
    const points = [
      point("Warszawa", "Warschau – Flughafen Chopin"),
      point("Warszawa", "Warschau – Büro"),
      point("Legionowo", "Legionowo – Büro"),
      point("Legionowo", "Legionowo – Wunschadresse"),
      point("Legionowo", "Serock – Wunschadresse"),
      point("Radom", "Radom Hauptbahnhof"),
    ];
    assert.deepEqual(
      localizeCities(points, "de").map((each) => each.cityName),
      ["Warschau", "Warschau", "Legionowo", "Legionowo", "Legionowo", "Radom"],
    );
    assert.deepEqual(localizeCities([point("Warszawa", "Warszawa - Lotnisko")], "pl")[0].cityName, "Warszawa");
  });

  it("splits a point's address into directions and the fee", () => {
    assert.deepEqual(splitAddress("Parking P2 - wjazd obok Renaissance Hotel - od 79 zł"), {
      addressNote: "Parking P2 - wjazd obok Renaissance Hotel",
      fee: { amount: 79, from: true },
    });
    assert.deepEqual(splitAddress("od 49 zł"), { addressNote: null, fee: { amount: 49, from: true } });
    assert.deepEqual(splitAddress("-  od 0 zł"), { addressNote: null, fee: { amount: 0, from: true } });
    assert.deepEqual(splitAddress("Wpisz adres - 60 zł"), { addressNote: null, fee: { amount: 60, from: false } });
    assert.deepEqual(splitAddress("Garaż podziemny/ naziemny osiedla"), {
      addressNote: "Garaż podziemny/ naziemny osiedla",
      fee: null,
    });
    assert.deepEqual(splitAddress(null), { addressNote: null, fee: null });
  });

  it("reads service-point contact, coordinates, limits and names", () => {
    const point = parseServicePoint({
      id: 479,
      name: "Warszawa Biuro",
      names: { "1": "Warszawa Biuro", "2": "Warsaw Office", "3": " ", "5": "Варшава – офіс", "9": "Other" },
      latitude: null,
      longitude: null,
      customerInstruction: null,
      minDays: null,
      keys: [
        { id: 5, value: " +48 600 000 000 " },
        { id: 6, value: "biuro@example.com" },
        { id: 7, value: "3" },
        { id: 8, value: null },
        { id: 13, value: "Wejście od ulicy" },
        { id: 18, value: "52,2297" },
        { id: 19, value: "20.9512" },
      ],
    });
    assert.equal(point.phone, "+48 600 000 000");
    assert.equal(point.email, "biuro@example.com");
    assert.equal(point.latitude, 52.2297);
    assert.equal(point.longitude, 20.9512);
    assert.equal(point.minDays, 3);
    assert.equal(point.maxDays, null);
    assert.equal(point.instruction, "Wejście od ulicy");
    assert.deepEqual(point.names, { pl: "Warszawa Biuro", en: "Warsaw Office", uk: "Варшава – офіс" });

    const fields = parseServicePoint({
      id: 2,
      name: "Airport",
      latitude: 50.1,
      longitude: 19.8,
      keys: [
        { id: 18, value: "1" },
        { id: 19, value: "not a number" },
      ],
    });
    assert.equal(fields.latitude, 50.1);
    assert.equal(fields.longitude, 19.8);
    assert.deepEqual(fields.names, {});
    assert.equal(fields.phone, null);
    assert.equal(
      parseServicePoint({ id: 3, name: "X", keys: [{ id: 19, value: "abc" }] }).longitude,
      null,
    );
  });

  it("reads service-point place text and yes/no selects", () => {
    const point = parseServicePoint({
      id: 8,
      name: "Station",
      isAirport: false,
      keys: [
        { id: 3, value: "  Wrocław " },
        { id: 4, value: "  " },
        { id: 21, value: "9" },
        { id: 22, value: "12" },
      ],
    });
    assert.equal(point.city, "Wrocław");
    assert.equal(point.address, null);
    assert.equal(point.trainStation, true);
    assert.equal(point.office, false);
    assert.equal(point.airport, false);

    const labeled = parseServicePoint(
      {
        id: 9,
        name: "Desk",
        isAirport: true,
        keys: [
          { id: 22, value: "13" },
          { id: 21, value: "8" },
        ],
      },
      [
        {
          id: 22,
          name: "Biuro",
          values: [
            { id: 12, name: "Nie" },
            { id: 13, name: "Tak" },
          ],
        },
        {
          id: 21,
          name: "Dworzec PKP",
          values: [
            { id: 8, name: "Nie" },
            { id: 9, name: "Tak" },
          ],
        },
      ],
    );
    assert.equal(labeled.office, true);
    assert.equal(labeled.trainStation, false);
    assert.equal(labeled.airport, true);
    assert.equal(labeled.city, null);
    assert.equal(labeled.attributes.isOffice?.value, "Tak");
  });

  it("reads verified long-term quote fields and does not invent a payment url on create", () => {
    const quote = parseReservationQuote({
      iloscMiesiecy: 12,
      limitKmMiesieczny: 1500,
      release: { name: "A", data: "2026-11-02 10:00" },
      return: { name: "B", data: "2027-11-02 10:00" },
      vehicle: { id: "8", name: "Car", deposit: "100.50", imageWebp: "car.webp" },
      prices: {
        total: 10,
        addons: [
          {
            id: 3,
            price: 40,
            suggested: 50,
            itemPrice: 10,
            isOneTime: false,
            name: "OC",
            nameEn: "Liability",
          },
        ],
        accessories: [],
        cena_miesieczna_najmu: 20,
        razem_jednorazowo: 5,
        razem_miesiecznie_najem_akcesoria_dodatki: 25,
        limitKmMonth: 1500,
        limitKmTotal: 18000,
        days: "365",
      },
    });
    assert.equal(quote.term, "long");
    assert.equal(quote.monthlyRent, 20);
    assert.equal(quote.oneTimeTotal, 5);
    assert.equal(quote.monthlyWithExtras, 25);
    assert.equal(quote.days, 365);
    assert.equal(quote.deposit, 100.5);
    assert.equal(quote.price, null);
    assert.equal(quote.priceDiscounted, null);
    assert.equal(quote.priceWithoutDiscount, null);
    assert.equal(quote.mileageLimit, null);
    assert.equal(quote.mileageLimitFee, null);
    assert.deepEqual(quote.addons, [
      {
        id: 3,
        price: 40,
        suggested: 50,
        itemPrice: 10,
        isOneTime: false,
        name: "OC",
        nameEn: "Liability",
      },
    ]);
    assert.deepEqual(quote.accessories, []);
    assert.equal("itemPriceMoi" in quote.addons[0], false);

    const priced = parseReservationQuote({
      release: { name: "A", data: "2026-11-16 10:00" },
      return: { name: "B", data: "2026-11-23 10:00" },
      vehicle: {
        id: "8",
        name: "Car",
        deposit: "0.00",
        isAvailable: true,
        price: "833.00000000",
        priceDiscounted: "700.50",
        priceWithoutDiscount: "833.00",
        mileageLimit: "400",
        mileageLimitFee: "0.50",
      },
      prices: { total: 700.5, rent: 700.5, days: "7", addons: [], accessories: [] },
    });
    assert.equal(priced.term, "short");
    assert.equal(priced.price, 833);
    assert.equal(priced.priceDiscounted, 700.5);
    assert.equal(priced.priceWithoutDiscount, 833);
    assert.equal(priced.mileageLimit, 400);
    assert.equal(priced.mileageLimitFee, 0.5);
    assert.equal(priced.available, true);

    const created = parseCreatedReservation({
      id: 3,
      success: true,
      unique: true,
      paymentUrl: null,
    });
    assert.equal(created.success, true);
    assert.equal(created.paymentUrl, null);
    assert.throws(() => parseCreatedReservation({ id: 3 }), RentCarSoftError);
  });

  it("reads price-group monthly info and addon presentation", () => {
    const group = parsePriceGroup({
      id: 2,
      monthlyInfo: {
        monthlyPrice: 900,
        monthlyPriceNoLimit: 1100,
        monthlyKmLimit: 1500,
        monthlyExceedingLimitFee: 0.5,
      },
    });
    assert.deepEqual(group.monthlyInfo, {
      monthlyPrice: 900,
      monthlyPriceNoLimit: 1100,
      monthlyKmLimit: 1500,
      monthlyExceedingLimitFee: 0.5,
    });

    const addon = parseExtra({
      id: 4,
      name: "Guard",
      presentation: { glassDamage: "1000", theft: null },
    });
    assert.equal(addon.presentation?.glassDamage, "1000");
    assert.equal(addon.presentation?.theft, null);
    assert.equal(parseExtra({ id: 5, name: "Seat" }).presentation, null);

    const insurance = parseExtra({
      id: 1005,
      name: "Ochrona Komfort",
      additionalType: 1,
      price: 69,
      calculatedPrice: 207,
      discountedCalculatedPrice: 207,
      isDiscounted: false,
    });
    assert.equal(insurance.type, 1);
    assert.equal(insurance.calculatedPrice, 207);
    assert.equal(insurance.discountedCalculatedPrice, 207);
    assert.equal(insurance.isDiscounted, false);
    assert.equal(parseExtra({ id: 6, name: "Seat" }).type, null);
  });

  it("formats pickup dates in local time", () => {
    const date = new Date(2026, 9, 8, 0, 5);
    assert.equal(formatRentCarSoftDateTime(date), "2026-10-08 00:05");
  });
});

describe("http client", () => {
  it("sends the bearer token and does not put it in the url", async () => {
    let seenUrl = "";
    let seenAuth = "";
    let seenBody = "";
    await rentCarSoftRequest({
      method: "POST",
      path: "/client/login.json",
      body: { email: "a@example.test", password: "secret" },
      config,
      fetchImpl: async (url, init) => {
        seenUrl = String(url);
        seenAuth = new Headers(init?.headers).get("Authorization") ?? "";
        seenBody = String(init?.body ?? "");
        return new Response(JSON.stringify({ clientId: 1 }), { status: 200 });
      },
    });

    assert.equal(seenAuth, `Bearer ${config.apiKey}`);
    assert.equal(seenUrl.includes(config.apiKey), false);
    assert.equal(seenUrl.includes("email="), false);
    assert.match(seenUrl, /dataType=json/);
    assert.equal(seenBody, JSON.stringify({ email: "a@example.test", password: "secret" }));
  });

  it("maps status codes, timeouts, network failures, and malformed bodies", async () => {
    const cases: Array<{ status?: number; body?: string; error?: Error; code: string }> = [
      { status: 401, body: "401", code: "unauthorized" },
      { status: 400, body: "", code: "invalid_request" },
      { status: 404, body: "", code: "not_found" },
      { status: 500, body: "", code: "api" },
      { status: 200, body: "not-json", code: "malformed_response" },
      { status: 200, body: "eyJaaa.eyJbbb.eyJccc", code: "malformed_response" },
      { status: 200, body: "", code: "malformed_response" },
    ];

    for (const item of cases) {
      await assert.rejects(
        () =>
          rentCarSoftRequest({
            path: "/languages.json",
            config,
            fetchImpl: async () => new Response(item.body ?? "", { status: item.status }),
          }),
        (error: unknown) => {
          assert.ok(error instanceof RentCarSoftError);
          assert.equal(error.code, item.code);
          assert.equal(error.message.includes(config.apiKey), false);
          assert.equal(error.message.includes("eyJ"), false);
          return true;
        },
      );
    }

    await assert.rejects(
      () =>
        rentCarSoftRequest({
          path: "/languages.json",
          config,
          fetchImpl: async () => {
            const error = new Error(`timed out ${config.apiKey}`);
            error.name = "TimeoutError";
            throw error;
          },
        }),
      (error: unknown) => {
        assert.ok(error instanceof RentCarSoftError);
        assert.equal(error.code, "timeout");
        assert.equal(error.message.includes(config.apiKey), false);
        return true;
      },
    );

    await assert.rejects(
      () =>
        rentCarSoftRequest({
          path: "/languages.json",
          config,
          fetchImpl: async () => {
            throw new TypeError(`connect ${config.apiKey}`);
          },
        }),
      (error: unknown) => {
        assert.ok(error instanceof RentCarSoftError);
        assert.equal(error.code, "network");
        assert.equal(error.message.includes(config.apiKey), false);
        return true;
      },
    );
  });

  it("returns undefined for an empty success body", async () => {
    const result = await rentCarSoftRequest({
      method: "POST",
      path: "/client/password/recovery.json",
      body: { email: "a@example.test" },
      config,
      fetchImpl: async () => new Response(null, { status: 204 }),
    });
    assert.equal(result, undefined);
  });

  it("parses JSON even when the content type is text/html", async () => {
    const result = await rentCarSoftRequest({
      path: "/languages.json",
      config,
      fetchImpl: async () =>
        new Response(JSON.stringify([{ id: 1 }]), {
          status: 200,
          headers: { "Content-Type": "text/html; charset=UTF-8" },
        }),
    });
    assert.deepEqual(result, [{ id: 1 }]);
  });
});

describe("configuration", () => {
  it("fails before a request when configuration is missing", () => {
    assert.throws(
      () => getRentCarSoftConfig({} as NodeJS.ProcessEnv),
      (error: unknown) => {
        assert.ok(error instanceof RentCarSoftError);
        assert.equal(error.code, "config");
        assert.equal(error.message.includes("RCS_KEY"), false);
        return true;
      },
    );
  });
});

describe("client reservations", () => {
  const live = {
    id: 618,
    number: "REZ/26/10/618",
    createdAt: { date: "2026-10-20 09:15:00.000000", timezone_type: 3, timezone: "Europe/Warsaw" },
    status: { name: "Anulowana", blocks: false, ending: false, cancel: true, received: false },
    pickUp: {
      address: null,
      date: { date: "2026-10-27 04:00:00.000000", timezone_type: 3, timezone: "Europe/Warsaw" },
      point: { id: 3, name: "Kraków" },
    },
    return: {
      address: "  ",
      date: "2026-10-28 04:00:00",
      point: { id: 3, name: "Kraków" },
    },
    mileageLimit: { enabled: true, dailyAmount: 300, totalAmount: 300, fee: 0.5 },
    longTerm: false,
    pickupCode: null,
    accountManager: null,
    payment: {
      paid: false,
      deposit: { type: "", total: 500, paid: 0 },
      chargeSummary: { amountDue: 199, totalPaid: 0, remainingToPay: 199, paidOut: 0, balance: -199 },
    },
    addons: [{ id: 4, name: "Pełne ubezpieczenie" }, { id: 5 }],
    accessories: [],
    client: { keys: [] },
    offer: null,
    fleet: { id: 9, image: null, keys: [] },
  };

  it("reads the live PHP DateTime objects and plain date strings", () => {
    const reservation = parseClientReservation(live);
    assert.equal(reservation.createdAt, "2026-10-20 09:15:00");
    assert.equal(reservation.pickUp.date, "2026-10-27 04:00:00");
    assert.equal(reservation.return.date, "2026-10-28 04:00:00");
    assert.equal(reservation.return.address, null);
    assert.equal(reservation.return.pointName, "Kraków");
  });

  it("maps status flags, payment summary, and named extras", () => {
    const reservation = parseClientReservation(live);
    assert.deepEqual(reservation.status, {
      name: "Anulowana",
      blocksCar: false,
      ending: false,
      cancelled: true,
      pickedUp: false,
    });
    assert.equal(reservation.payment.remainingToPay, 199);
    assert.equal(reservation.payment.depositTotal, 500);
    assert.deepEqual(reservation.addons, [{ id: 4, name: "Pełne ubezpieczenie" }]);
    assert.equal(reservation.offer, null);
    assert.equal(reservation.accountManager, null);
  });

  it("accepts a single reservation wrapped in an array and rejects a missing id", () => {
    assert.equal(parseClientReservation([live]).id, 618);
    assert.equal(parseClientReservations([live, live]).length, 2);
    assert.throws(() => parseClientReservation({ ...live, id: null }), RentCarSoftError);
  });
});
