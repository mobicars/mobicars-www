# Integration

## Environment

`RCS_URL` and `RCS_KEY` are server environment variables. The URL used by MobiCars includes the `/api/v4` prefix. The client trims a trailing slash and sends `Authorization: Bearer <RCS_KEY>`.

Every request also sends `dataType=json`. The live API labels the body as `text/html`; the client still parses JSON.

The default timeout is 15 seconds. Quotes, promo checks, reservations, login, client reads, and password recovery use 20 seconds. Nothing is retried.

## Where to call it

Call the bridge from the server. Do not pass `RCS_KEY`, recovery tokens, or reservation bodies into Client Components.

Dates that go to RentCarSoft should already be strings produced by `formatRentCarSoftDate` or `formatRentCarSoftDateTime`.

## Accounts

`loginClient` posts JSON `{ email, password }`. A missing account is a thrown `not_found` or `unauthorized` error from the API status, not `null`.

`startPasswordRecovery` posts JSON `{ email }` and resolves on HTTP 204.

`completePasswordRecovery` puts JSON `{ email, password, token }` (the code from the e-mail) and resolves on HTTP 204.

The recovery code cannot be read or checked on its own: RentCarSoft checks it in `completePasswordRecovery`, together with the new password (see `quirks.md`).

`getClient` requests the MobiCars field set `1, 2, 4, 5, 7, 9, 44, 46` unless `keyIds` is passed. The payload is not cached.

## Reservations

`createReservation` posts JSON. Required domain fields match the OpenAPI required set: offer, both points, both dates, and `clientKeys`.

Optional pass-through:

- `paymentMethodId` → `paymentMethod`
- `forcedStatusId` → `statusRez`
- `clientType` → `clientType`
- `longTerm.months` → `iloscMiesiecy`
- `longTerm.monthlyKmLimit` → `ustalonyLimitKm`

No default is applied for payment method, forced status, or `mileageLimit`. Omit `mileageLimit` and the API default (`false`) applies on both calculate and create. Pass `true` or `false` from the booking screen when that screen has chosen.

`longTerm`, when set, requires `months` and `monthlyKmLimit` on both calculate and create. Calculate sends `longTerm=1`, `iloscMiesiecy`, and `limitKmMiesieczny`. Create sends `longTerm=true`, `iloscMiesiecy`, and `ustalonyLimitKm`.

Accessory `quantity` is sent as `ilosc` on calculate and as `quantity` on create.

## Offers

`listOffers` returns one page. `page` starts at 0. `perPage` defaults to 100.

`listAllOffers` walks pages until a short page. After 20 full pages it throws `RentCarSoftError` code `api`.

`order` defaults to `default`. Callers can pass `price_asc`, `price_desc`, `name_asc`, or `name_desc`.

`longTermQuote` turns on `longTermKalukator`, `okresLongTerm`, and `limitLongTerm`, and forces the long-term flag. It does not send `shortTerm`, including when `term` is omitted or `"short"`. When `offerKeyIds` is omitted, that also selects the long-term key set. The combination changes prices and can return an empty page. It is not cached.

`onlyAvailableAtLocation` limits list availability to the department of `servicePointIds`. It is omitted unless the caller sets it, and then only together with both dates.

## Extras

Addons send customer filters as `clients`. Accessories send them as `customers`. When `longTerm` is true, addons send `longTerm` and accessories `loadLongTerm` (the live API ignores the other spelling; see `quirks.md`).
