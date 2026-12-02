# RentCarSoft – analiza możliwości API pod decyzje klienta

Autor: analityk integracji. Data: 13 listopada 2026.
Źródła: `tmp-spec/spec-newest.php` (OpenAPI **1.0.10**), `tmp-spec/openapi.json` i `spec.php` (1.0.8), most `mobicars-www/lib/rentcarsoft` (README + docs), `lib/reservation`, `lib/fleet`, stary front `mobicars-pl`.
Weryfikacja na żywo: wyłącznie `GET` na `https://mobicars.rentcarsoft.pl/api/v4` (13.11.2026): `languages`, `currencies`, `payment_types`, `departments`, `service_points`(+keys), `price_groups`(+keys), `offers` (krótki, długi, kalkulator długoterminowy, `searchWith`, `priceSegment`, `excludeSegment`), `offer_keys`, `addons`, `client_keys`, `client_driver_keys`, `reservation_calculate` (GET, bez zapisu). Żadnego POST/PUT/DELETE, żadnej rezerwacji, żadnego odczytu danych klientów. Dane osobowe (e-maile, telefony, właściciele punktów) zanonimizowane.

## Spec: openapi.json vs spec-newest.php

`spec-newest.php` = 1.0.10 (22.10.2026), `openapi.json`/`spec.php` = 1.0.8. Jedyna merytoryczna różnica: nowy tag „Blokady pojazdów” (`GET/POST /vehicle_blockades/{identyfikator}.json`, `PUT/DELETE /vehicle_blockade/{id}.json`) i pole `activeBlockade` w `/fleet.json`. Nic z tego nie dotyczy decyzji 1–7 (to zarządzanie flotą). Most już to opisuje w `docs/api-coverage.md`. Wszystkie odczyty niżej są w obu wersjach identyczne.

---

## 1. Cena „od” (dni i miesiące)

### Odpowiedź
Da się ją policzyć w 100% z API, ale **inaczej dla dni i dla miesięcy**, i trzeba zdefiniować, co znaczy „najniższa”.

**Dni.** Ceny dobowe są per **segment cenowy (= klasa)**, nie per auto: wszystkie auta jednego segmentu mają ten sam `cennik`. Cennik ma 6 progów dniowych (`czasy`): 1 / 2–3 / 4–7 / 8–14 / 15–29 / 30+ dni. Cena maleje z długością najmu, więc absolutne minimum to cena progu **30+ dni**.

Na żywo (13.11.2026, 34 auta, 23 segmenty):

| Klasa (segmentId) | 1 doba | 30+ dni (min) |
|---|---|---|
| Klasa A (1462) | 179 | **89** |
| Klasa B (1463) | — | 109 |
| Klasa SUV (1472) | 369 | 199 |
| Klasa Cargo XL (8550) | 379 | 199 |
| Klasa BUS 9 os. (1473) | — | 299 |

Globalne minimum dniowe = **89 zł/doba (Klasa A, tylko przy najmie ≥ 30 dni)**; najtańsza 1 doba = **179 zł**. Potwierdzone kalkulacją: Aygo w punkcie 479, 31 dni → `rent` 2759 = 89 × 31; 1 doba → 179.

**Miesiące.** Są **dwie różne liczby** i to jest najważniejsza pułapka:

| Źródło | Klasa A | Klasa B | C+ Kombi | Crossover | EV |
|---|---|---|---|---|---|
| `cennik[seg].monthly_price` (lista bez dat) = `price_groups.monthlyInfo.monthlyPrice` | 1500 | 1500 | 2650 | 2700 | 2700 |
| Kalkulator długoterminowy (`offers` z `longTermKalukator`, 1 mies., 1000 km) = `reservation_calculate` `cena_miesieczna_najmu` | **1900** | **2200** | 2850 | 3250 | 3600 |

Kalkulacja GET dla Aygo 1 mies./1000 km zwróciła `cena_miesieczna_najmu: 1900`, a nie 1500. Czyli `monthly_price` **nie jest ceną, za którą klient wynajmie auto**. Dziś pokazuje ją `lib/fleet` („od 1 500 zł / mies.”, `FleetCard.monthlyFrom`) i to jest niezgodne z decyzją klienta.

Kalkulator zależy od (miesiące × km). Minimum po klasach dla wybranych kombinacji (punkt 479, na żywo):

| Miesiące \ km | 1000 | 2000 | 3000 | 6000 |
|---|---|---|---|---|
| 1 | 1900 (16 aut) | 1950 | 2150 | 2849 |
| 3 | 2600 (14 aut, brak Klasy A i B) | 2650 | 2850 | 3549 |
| 6 | 1900 | 1950 | 2150 | 2849 |
| 12 | 1900 (7 aut) | 1950 | 2150 | 2849 |
| 24 | 3550 (3 auta) | 3600 | … | 4499 |
| 36 | 3600 (4 auta) | 3650 | … | 4549 |

Wnioski: realne „od X zł/mies.” globalnie = **1900 zł** (1 mies. lub 6/12, 1000 km). Klasy znikają dla niektórych okresów (Klasa A nie ma ceny dla 3 miesięcy, Klasa B tylko dla 1–2 miesięcy, Klasa E nie ma 1 miesiąca) – to wygląda na luki w konfiguracji cenników długoterminowych w RCS; **do zgłoszenia klientowi**.

### Endpointy i pola
- `GET /offers.json?shortTerm=true` (bez dat): `minPrice`, `maxPrice`, `discountedMinPrice`, `cennik[segmentId].czasy[] {od, do, cena, cena_bez_limitu, promocja, limit_km}`, `cennik[..].is_promocja`, `promocja_od/do`, `kaucja`, `monthly_price`, `segmentId`, `rentable`, `shortTerm`, `longTerm`.
- `GET /price_groups.json`: `prices.daily[] {from, to, price, priceNoLimit, mileageLimit}`, `monthlyInfo {monthlyPrice, monthlyKmLimit, monthlyPriceNoLimit, monthlyExceedingLimitFee}`, `exceedingLimitFee`, `names`. Uwaga: zwraca **57 grup, z czego tylko 23 mają auta w ofercie**; pozostałe 34 („Seg. A”, „Seg. B, MT”, „SUV AT 4x4”, 6880–6911 itd.) to cenniki pozaofertowe/dedykowane. Nie wolno liczyć minimum po samym `price_groups`.
- `GET /offers.json?longTerm=true&longTermKalukator=true&okresLongTerm={m}&limitLongTerm={km}`: `cennik.cena_miesieczna` per auto (most: `listOffers({ longTermQuote })`).
- `GET /reservation_calculate.json` (GET, nic nie zapisuje): `prices.rent`, `pickUp`, `return`, `total`; długoterminowo `cena_miesieczna_najmu`, `razem_miesiecznie_najem_akcesoria_dodatki`, `razem_jednorazowo`.

### Pułapki
1. **Próg 30+ dni.** „od 89 zł/doba” jest prawdą tylko dla ≥ 30 dni. Proponuję etykietę „od 89 zł/doba przy najmie 30+ dni” albo dwie liczby („od 179 zł/doba, taniej od 2 dni”). Decyzja klienta, którą wybrać.
2. **Opłaty podstawienia/zwrotu.** Punkty „własny adres”, lotniska, dworce mają obowiązkową opłatę za wydanie i zwrot, naliczaną w kalkulacji (`prices.pickUp`, `prices.return`): Lotnisko Chopina 79 + 79, „Warszawa – własny adres” 89 + 89, biuro Górczewska 0. Opłata pozagodzinowa: odbiór o 22:00 w sobotę → +60 zł (Warszawa), +70 (Legionowo), +80 (Kraków Balice). Cena „od” liczona z cennika ich nie zawiera. Globalne „od” powinno zakładać odbiór w biurze w godzinach pracy (0 zł) i to trzeba napisać w przypisie.
3. **Minimalny okres w punkcie.** `ServicePoint.minDays` (pole i klucz 7): np. Rzeszów Lotnisko Jasionka min. **8 dni**, Legionowo/Serock własny adres min. 2. Cena „od” na stronie lokalizacji musi brać próg odpowiadający `minDays` (dla Jasionki najtańszy próg nadal 30+, ale cena 1 doby jest tam nieosiągalna).
4. **Promocje.** `cennik[seg].is_promocja`, `promocja_od`, `promocja_do`, `czasy[].promocja`. Bez dat lista pokazuje cennik bazowy; promocja ma okno dat. Jeśli „od” uwzględnia promocję (`discountedMinPrice`), trzeba ją wyłączyć po `promocja_do` (krótszy cache albo rewalidacja na końcu promocji). Kod promocyjny (`promoCode`) **nie** może obniżać ceny „od”.
5. **Brutto/VAT.** API nie ma pola VAT ani netto/brutto. Ceny są brutto (stary front dzielił `cena_miesieczna` przez 1,23, by pokazać netto). Waluta: tylko PLN w ofercie; `currencies.json` to słownik 30+ walut dla płatności – ceny w API nie są przeliczane.
6. **`rentable: false`.** Np. Skoda Scala (3897), Octavia Kombi (6876): są w katalogu, ale nie do wynajęcia. Wykluczyć z liczenia „od”, chyba że segment ma inne auto `rentable`.
7. **Limit km.** Ceny progów są z limitem 400 km/dobę (`limit_km`), `cena_bez_limitu` dziś równa `cena`. Jeżeli kiedyś będą różne, „od” = cena z limitem.
8. **Kaucja** (`kaucja`/`deposit`) = 0 dla wszystkich aut – nie wpływa na „od”, ale może się zmienić.
9. **Dodatki obowiązkowe.** Sprawdzone: żaden addon nie ma `autoSelected` ani `inalienable` = nie ma obowiązkowych dopłat poza opłatami punktu.
10. **Kalkulator długoterminowy** zwraca też dziwne `days` (np. 20789 przy `pickupDate`) – ignorować.

### Jak często się zmienia
Cenniki zmienia biuro ręcznie w panelu RCS – rzadko (tygodnie), promocje mają daty. Nie ma webhooka ani `updatedAt`. Godzinny cache + ręczna rewalidacja wystarczą.

### Rekomendacja implementacji (mobicars-www)
- Nowy moduł w moście `lib/rentcarsoft/modules/pricing.ts` lub w domenie `lib/fleet/price-from.ts` (zgodnie z regułą „most nie liczy logiki biznesowej” – lepiej w `lib/fleet`):
  - `getDailyPriceFrom(lang)`: z `listAllOffers({ term: "short" })` (już cache `rcs:catalog`, `hours`) → filtr `shortTerm && rentable` → grupowanie po `segmentId` → per klasa `{ from1Day: band(od=null|1).cena, fromMin: min(czasy.cena | promocja aktywna w dniu dzisiejszym), minDaysForMin: od progu }` → globalnie min po klasach.
  - `getMonthlyPriceFrom(lang)`: `listOffers({ longTermQuote: { months, monthlyKmLimit } })` dla kombinacji z `reservationConfig.longTermMonthCounts` × najniższy limit km (1000) → min `cena_miesieczna` per segment i globalnie, z informacją dla ilu miesięcy. To 9 zapytań; jako funkcja `use cache` z `cacheLife("hours")`, tag `rcs:catalog` (nie `rcs:search`, bo nie ma dat ani danych klienta). Wymaga zmiany w `caching.md` (dziś `longTermQuote` = 2 min) – zmiana kontraktu mostu, do akceptacji.
  - **Usunąć `monthlyFrom` z `monthly_price`** w `lib/fleet/cars.ts` i zastąpić ceną z kalkulatora (dziś pokazuje 1500 zamiast realnych 1900).
- Cache: `rcs:catalog`, profil `hours`; `POST /api/revalidate {"tags":["rcs:catalog"]}` po zmianie cennika w RCS. Promocja: `cacheLife` nie dłuższy niż do `promocja_do`.
- Copy: „od 89 zł/doba*” z przypisem „*przy najmie 30+ dni, odbiór w biurze”, „od 1900 zł/mies.*” z przypisem „*brutto, 1000 km/mies.”.

### Czego API nie daje
Gotowej „ceny od” z uwzględnieniem opłat punktu; pola VAT/netto; daty ostatniej zmiany cennika; minimalnej ceny miesięcznej bez odpytywania kalkulatora per (miesiące × km).

---

## 2. Oferta na miesiące w całości z API

### Odpowiedź
- **Ceny**: tak, z kalkulatora (`longTermKalukator` na liście albo `reservation_calculate` z `longTerm=1`). Nie z `monthly_price` (pkt 1).
- **Pakiety kilometrów**: **API nie zwraca listy dozwolonych pakietów.** Przyjmuje dowolną liczbę `limitLongTerm`/`limitKmMiesieczny` i liczy cenę (+50 zł za 2000 km, +250 za 3000, +949 za 6000 względem 1000 km). Listę 1000–6000 km trzymają oba fronty w kodzie (`mobicars-pl/components/calculator/distance/distance-picker.tsx`, `mobicars-www/lib/reservation/config.ts: kilometerLimits`). `price_groups.monthlyInfo.monthlyKmLimit` (1000) to bazowy limit, nie lista pakietów. Pole `cennik.limit_km_miesieczny` z kalkulatora („0.00”/„50.00”) – znaczenie niepotwierdzone.
- **Minimalny okres**: brak pola. Okresy 1–6, 12, 24, 36 są w kodzie (`longTermMonthCounts`). Pośrednio: dla okresu bez cennika auto znika z listy kalkulatora (np. Klasa A dla 3 miesięcy). `ServicePoint.minDays` dotyczy dni, nie miesięcy.
- **Dostępne auta**: lista z `longTermKalukator` filtruje auta, które mają cenę dla danego (miesiące, km). Liczba aut: 16 (1 mies.), 14 (3), 16 (6), 7 (12), 3 (24), 3–4 (36). Lista bez kalkulatora (`longTerm=true`) zwraca 34 auta z flagą `longTerm`, w tym takie, których nie da się wycenić. Dostępność terminowa (`available`) w long-term nie jest sprawdzana przez obecne fronty.

### Jak to robią fronty
- **Stary (`mobicars-pl`)**: `cars-long-term.tsx` filtruje `rcsGetOffers` po `car.longTerm === true` (bez wyceny); `car-long-item.tsx` pokazuje `cennik.cena_miesieczna` brutto i `/1.23` netto; okresy i km zahardkodowane; strona `rent-for-months/[slug]` = `rcsGetOffer` + `notFound()` gdy `!longTerm`; „lead” = **zwykła rezerwacja** `POST /reservation.json` z `longTerm: true, calculateLongTerm: true, iloscMiesiecy, ustalonyLimitKm, mileageLimit: 1, statusRez: 1219, paymentMethod: 1` (`components/login/registration.tsx:150–158`).
- **Nowy (`mobicars-www`)**: `/pl/rezerwacja/dlugoterminowa?pickup&from&months&km` → `listOffers({ longTermQuote })` (cache 2 min), karta pokazuje `monthlyPrice` brutto i netto (÷1,23). „Wybierz” tylko zaznacza auto – **nie ma jeszcze kroku wysyłki** (`lib/reservation/README.md`: „the monthly flow has no next step yet”). Most ma gotowe `calculateReservation({ longTerm })` i `createReservation({ longTerm })` (`calculateLongTerm`, `iloscMiesiecy`, `ustalonyLimitKm`), bez domyślnego `statusRez`.

### Zapytania/rezerwacje długoterminowe przez API
**W API nie ma endpointu „zapytanie/lead”.** Jedyna droga zapisu to `POST /reservation.json`. Opcje:
1. Rezerwacja długoterminowa z wymuszonym statusem „zapytanie” (`statusRez`, pole „Wymuszony status rezerwacji”). API nie ma słownika statusów; `1219` jest niezweryfikowane (statusy widziane na żywo: Oczekująca, Zatwierdzona, Trwająca, Zakończona, Anulowana, Odrzucona, Przekazana – brak „Zapytania”). **Klient/RCS musi podać id statusu**.
2. Rezerwacja ze statusem domyślnym (Oczekująca) + `comment`.
3. Formularz leadu poza RCS (e-mail/CRM) – dla zapytań bez wybranego auta lub > 36 mies.

Rekomendacja: wariant 1 z id statusu potwierdzonym przez RCS, `paymentMethod` nie ustawiany, cena zapisana z kalkulatora; dla zapytań „nie wiem jakie auto/flota” – formularz poza RCS (wspólny z „Dla firm”, pkt 7).

### Rekomendacja implementacji
- Lista miesięczna: zostaje `listOffers({ longTermQuote })`. Dodać krok podsumowania z `calculateReservation({ longTerm: { months, monthlyKmLimit } })` (total = miesięcznie × miesiące + jednorazowo – potwierdzone w `quirks.md`) i wysyłkę `createReservation({ longTerm, forcedStatusId })` dopiero po decyzji o statusie.
- Treści oferty miesięcznej per auto: klucze oferty **127** „Opis pod wynajem długoterminowy” i **134** (EN) – most ich nie pobiera; dodać do `DEFAULT_LONG_TERM_OFFER_KEY_IDS` przy budowie strony.
- Pakiety km i okresy: zostają w `lib/reservation/config.ts` lub przenieść do CMS (ustawienia globalne), bo API ich nie zna. Walidacja: kombinacja bez wyniku = komunikat „brak aut dla tego okresu”.

### Czego API nie daje
Listy pakietów km, listy dozwolonych okresów, min. okresu w miesiącach, endpointu leadu, słownika statusów rezerwacji, tego co zawiera cena miesięczna (serwis, opony, ubezpieczenie – to treść CMS).

---

## 3. Punkty obsługi

### Co zwraca API (realne odpowiedzi)
`GET /service_points.json` – 44 punkty, **32 aktywne** (klucz 2 = 6). `GET /departments.json` – 9 oddziałów.

Przykład (punkt 479, `keys[]` = wszystkie, dane kontaktowe zamaskowane):
```json
{
  "id": 479,
  "name": "Warszawa Biuro - Górczewska 53 (Metro Młynów, PKP Młynów)",
  "names": { "1": "Warszawa Biuro - …", "2": "Warsaw – Office, Górczewska 53 (Młynów metro, Młynów station)",
             "3": "Warschau – Büro, …", "5": "Варшава – офіс, …" },
  "customerInstruction": "Wejście na plac od Al. Prymasa Tysiąclecia",
  "instructions": { "1": "Wejście na plac od Al. Prymasa Tysiąclecia" },
  "department": 219, "marked": false,
  "customAddresses": false, "addressRequired": false, "isAirport": false,
  "latitude": null, "longitude": null,
  "ownerName": null, "ownerPhone": null, "ownerEmail": null, "ownerAvatar": null,
  "minDays": null, "maxDays": null,
  "keys": [
    {"id":1,"value":"Warszawa Biuro - Górczewska 53 (…)"}, {"id":2,"value":"6"},
    {"id":3,"value":"Warszawa "}, {"id":4,"value":"róg ul. Górczewskiej i al. Prymasa Tysiąclecia - od 0 zł"},
    {"id":5,"value":"+48 ***"}, {"id":6,"value":"***@mobicars.pl"}, {"id":7,"value":null}, {"id":8,"value":null},
    {"id":13,"value":"Wejście na plac …"}, {"id":14,"value":"01-401"},
    {"id":18,"value":"52.23…"}, {"id":19,"value":"20.95…"},
    {"id":21,"value":"8"}, {"id":22,"value":"13"}, {"id":24,"value":null}
  ]
}
```
Słownik kluczy (`/service_point_keys.json`): 1 Nazwa, 2 Status (6 Aktywny/7 Nieaktywny), 3 Miejscowość, 4 Adres, 5 Telefon, 6 E-mail, 7 Min. okres, 8 Maks. okres, 13 Instrukcja dla klienta, 14 Kod pocztowy, 18 Szerokość, 19 Długość, 21 Punkt PKP (9 Tak), 22 Punkt Biuro (13 Tak), 24 Nazwa EN.

Wypełnienie (32 aktywne): nazwa PL/EN/DE/UK – 32/32 (`names`); miasto, adres, telefon, e-mail – 32/32 (klucze 3–6); współrzędne – **32/32 w kluczach 18/19**, ale tylko **2/44 w polach `latitude`/`longitude`**; kod pocztowy – 9; instrukcja – 6 (prawie wyłącznie PL); min. dni – 5; lotnisko (`isAirport`) – 10 (w tym 8 aktywnych); PKP – 11; biuro – 6; dowóz („własny adres”/„okolice miasta”, `customAddresses`) – 9.

Typy punktów (aktywne): biura (479, 1826, 1132, 1403, 1420), lotniska (Chopin, Modlin, Balice, Wrocław, Poznań, Katowice, Łódź, Jasionka), dworce PKP (Centralna, Zachodnia, Legionowo, Ciechanów, Kraków Gł., Wrocław Gł., Radom, Łódź Widzew/Fabryczna, Rzeszów), dowóz pod adres (Warszawa, okolice Warszawy, Legionowo, okolice Legionowa, Serock, Kraków, Wrocław, okolice Wrocławia, Rzeszów). Miasta: Warszawa, Legionowo, Kraków, Wrocław, Poznań, Katowice, Radom, Łódź, Rzeszów, Ciechanów. Uwaga: Ciechanów ma w kluczu 3 „Legionowo”, Modlin – „Warszawa”, a Poznań/Katowice/Łódź należą do oddziału Warszawa (219). Miasto do strony lokalizacji trzeba więc brać z CMS albo z mapy id → miasto.

**Godziny otwarcia**: brak w `service_points`. Są tylko w odpowiedzi `GET /reservation_calculate.json` (`release.from/to`, `return.from/to`) dla konkretnego dnia: Warszawa/Kraków/Rzeszów 08:00–20:00, Legionowo 09:00–18:00, w sobotę Legionowo puste (zamknięte). Poza godzinami naliczana opłata (60–80 zł). Nie da się z tego zbudować tabeli godzin bez 7 kalkulacji na punkt.

**Ceny dowozu/wydania**: tylko jako tekst w adresie („Wpisz adres - od 89 zł”, „od 0 zł”) i liczbowo w kalkulacji (`prices.pickUp`/`return`). Tekst bywa niezgodny z kalkulacją (Kraków Balice „od 0 zł”, a zwrot o 10:00 kosztował 30 zł).

**Strefy dowozu**: brak geometrii. Są tylko dwa punkty-strefy: „{miasto} – własny adres” i „{miasto} – okolice miasta” (inna cena), adres wpisuje klient (`pickUpAddress`). Strefy wyjazdu za granicę to addony (Strefa 1/2) z obrazkiem mapy – to inna rzecz.

**Oddziały** (`/departments.json`): `id, city, address, name, phone (zawsze null), email, fbLink, googleLink`. `googleLink` to link do opinii Google („…/review”) – przydatne dla bloku opinii. Oddziały 994 „Vento Fleet”, 995, 1131 „MobiCargo” to podmioty techniczne/partnerskie, nie lokalizacje.

**Zdjęcia, opisy, języki**: brak zdjęć punktu (`ownerAvatar` to avatar opiekuna, wypełniony w 1 punkcie); brak opisu SEO; nazwy w 4 językach (`names`), instrukcje praktycznie tylko PL; klucz 4 (adres) tylko PL.

### Czy RCS może być źródłem prawdy?
**Tak dla danych operacyjnych**, **nie dla treści**:
- RCS (źródło prawdy): lista aktywnych punktów, id, nazwa w 4 językach, typ (lotnisko/PKP/biuro/dowóz), współrzędne (klucze 18/19), telefon i e-mail punktu, min./maks. dni, `customAddresses`, `department`. Blok lokalizacji i wybór punktu w rezerwacji – w pełni z RCS.
- CMS (musi zostać): strona lokalizacji (slug, H1, opis SEO, FAQ, zdjęcie/mapa statyczna, meta), **godziny otwarcia** (lub decyzja, by liczyć je z kalkulacji), opis dojazdu w EN/DE/UK, grupowanie po mieście (z powodu nieścisłych miast w RCS), cennik dowozu jako treść, kolejność/wyróżnienie (`marked` jest dziś `false` wszędzie).
- Model CMS: strona lokalizacji przechowuje **listę id punktów RCS** (relacja do RCS, nie kopia), a adres/telefon/współrzędne pobiera z API.

### Rekomendacja implementacji
- Most: `DEFAULT_SERVICE_POINT_KEY_IDS = [2, 3, 4, 14, 21, 22]` → dodać **5, 6, 7, 8, 13, 18, 19** i w `parseServicePoint` brać współrzędne z kluczy 18/19, gdy `latitude/longitude` są `null` (dziś 30/32 punktów nie ma współrzędnych w moście). Wystawić `names` (wszystkie tłumaczenia) w `ServicePoint`. To zmiana kontraktu mostu – aktualizacja `README.md` i `docs/quirks.md`.
- Cache: bez zmian (`rcs:catalog`, `hours`), klucz cache zawiera `lang` i listę kluczy.
- Godziny: jeśli klient chce je na stronie – albo pole w CMS, albo funkcja `getOpeningHours(pointId)` licząca 7 kalkulacji GET raz na dobę (`cacheLife("days")`). Rekomenduję CMS.

### Czego API nie daje
Godzin otwarcia (poza kalkulacją), zdjęć, opisów SEO, geometrii stref dowozu, strukturalnej ceny dowozu, tłumaczeń adresu/instrukcji, poprawnego miasta dla każdego punktu, telefonu oddziału.

---

## 4. Klasy / segmenty floty

### Klasyfikacje w API
| Klasyfikacja | Gdzie | Wartości (na żywo) | Stabilny id |
|---|---|---|---|
| **Segment cenowy = klasa** | `Offer.segmentId`, `segment`, `segmentNames` (1/2/3/5); `price_groups` | 23 w ofercie: 1462 Klasa A, 1463 B, 3883 B Automat, 3553 B+ Cross, 8474 B+ Cross Automat, 6328 EV Elektryczne, 1465 C, 6776 C Automat, 1467 C+ Kombi automat, 1468 Crossover, 1470 D Automat, 9205 D Kombi Automat, 2710 E Automat, 1472 SUV, 6206 SUV+ (7 os.), 2699 VAN (7 os.), 7337 VAN Automat (7 os.), 1473 BUS 9 os., 9343 BUS 9 os. Automat, 7054 M, 8550 Cargo XL, 8476 Cargo XXL, 8477 Cargo XXL Automat | `segmentId` (int) |
| Nadwozie | klucz oferty 2 (select) | 2 Kombi, 4 Hatchback, 6 Minivan, 8 Sedan, 9 SUV, 10 VAN, 24 Dostawczy, 27 Minibus, Liftback… | id wartości |
| Paliwo | klucz 9 | 15 benzyna, 16 diesel, 17 LPG, 18 hybryda, 102 hybryda+LPG, **110 elektryczny**, 202 plug-in | id wartości |
| Dostawczy | klucz 131 | 182 Tak / 181 Nie | id wartości |
| Skrzynia | klucz 8 | 13 manualna, 14 automat | id wartości |
| Liczba miejsc | klucz 3 (number) | 3, 4, 5, 7, 9 | wartość |
| Kategorie marketingowe | klucze 72–75 (małe/kompaktowe/duże/eko), 70 „Kategoria dodatkowa” (75 Popularne, 76 Do miasta, 77 W trasę, 78 Rodzinne, 79 Eko), 71 Popularne, 15 „Oferta cenowa” | id wartości |
| Typ oferty | `shortTerm`, `longTerm`, `subscription` (wszędzie `false`) | bool |

Filtrowanie po stronie API działa (sprawdzone): `priceSegment[]=1472&priceSegment[]=6328` → 5 aut; `searchWith[0][id]=131&searchWith[0][value]=182` → 4 dostawcze; `searchWith[0][id]=9&searchWith[0][value]=110` → 1 EV; `condition=in` z tablicą `[110,202]` → 2 auta; `excludeSegment[]` działa.

### Stabilne identyfikatory do CMS
- **Zapisywać `segmentId` (liczba), nie nazwę.** Nazwy są tłumaczone (`Klasa A`/`A Class`/`A-Klasse`/`Клас A`) i bywają zmieniane w panelu („Ev Elektryczne”). Id segmentu jest kluczem cennika w RCS.
- Ryzyko: segmenty też się zmieniają – stary front ma zahardkodowane `priceSegment: [6328, 6317]` dla EV, a **6317 już nie istnieje**. CMS musi więc: (a) pobierać listę opcji z API (Custom Field z wartościami z `/offers.json` lub `/price_groups.json` przefiltrowanymi do segmentów z autami), (b) przy renderze ignorować id, których nie ma w ofercie, i logować ostrzeżenie (edytor widzi „segment usunięty w RCS”).
- Alternatywa odporniejsza na reorganizację klas: zapisywać **filtr cech** zamiast segmentów (`fuel: 110`, `delivery: 182`, `seatsMin: 7`) – id wartości słownikowych są trwalsze niż segmenty. Rekomenduję obsłużyć oba: tryb „klasy” (wielokrotny wybór `segmentId`) i tryb „kategoria” (predefiniowane: elektryczne, dostawcze, 7+ miejsc, automat).

### Mapowanie bloku floty na endpointy (bez duplikowania aut)
- „Wszystkie auta”: `listAllOffers({ term })` – jedna, już cache’owana lista (`rcs:catalog`, `hours`). Blok filtruje ją w pamięci po `segmentId` / cechach. **Nie wysyłać osobnego zapytania z `priceSegment` dla każdego bloku** – lepiej jedna wspólna lista i filtr w RSC (zero duplikacji danych, jeden wpis cache na język i term).
- „Wybrane klasy”: ta sama lista, filtr `segmentId ∈ CMS.segments`. Widok „jedna karta na klasę” = grupowanie po `segmentId` + cena „od” z pkt 1 + zdjęcie auta `isPopular`/pierwszego.
- CMS przechowuje tylko: tryb, `segmentIds[]` lub kategorię, term (dni/miesiące), układ, limit. Żadnych nazw, cen, zdjęć aut.
- Custom Field w Strapi: endpoint w mobicars-www (np. `GET /api/cms/rcs-segments`, chroniony sekretem CMS) zwracający `[{ id, name_pl, carsCount, terms }]` z `listAllOffers` – Strapi nie powinien mieć klucza RCS.

### Czego API nie daje
Hierarchii klas (np. „SUV” jako grupa obejmująca SUV i SUV+), opisów marketingowych klas, zdjęcia klasy, kodu ACRISS, stałego „slug” klasy.

---

## 5. Zarządzanie rezerwacją

### Odpowiedź
Wszystkie endpointy API uwierzytelnia **tylko klucz API (Bearer)** – po stronie RCS nie ma sesji klienta. Logowanie klienta (`POST /client/login.json` → `{ clientId }`) jedynie weryfikuje e-mail+hasło. Konsekwencje:
- `GET /reservation/{id}.json` zwraca **dowolną** rezerwację po id, a obiekt nie zawiera id klienta (`client: { keys: [] }`, `quirks.md`). `GET /reservations/{clientId}.json` zwraca rezerwacje dowolnego klienta. Bez własnej warstwy uwierzytelnienia na serwerze www (sesja po loginie, sprawdzanie własności przez listę klienta) nie da się bezpiecznie udostępnić rezerwacji. **Potwierdzone: „Zarządzaj rezerwacją” bez logowania (np. numer + nazwisko) nie jest możliwe przez API w bezpieczny sposób** – nie ma endpointu wyszukania po numerze i nazwisku/e-mailu, a id rezerwacji jest sekwencyjne (zgadywalne). Ewentualny wariant „numer + e-mail” wymagałby pobrania `reservationsall.json` (wszystkie rezerwacje, out of scope, dane wszystkich klientów) – odradzam.
- `pickupCode` w rezerwacji był `null` we wszystkich 244 sprawdzonych – nie nadaje się jako sekret do linku.

### Co może zalogowany klient (przez API)
| Akcja | API | Stan w mobicars-www |
|---|---|---|
| Lista rezerwacji | `GET /reservations/{clientId}.json` | jest (`getMyReservations`, `lib/auth/dal.ts`) |
| Szczegóły | `GET /reservation/{id}.json` + kontrola własności | jest (`getMyReservation`) |
| Anulowanie | **brak** (nie ma PUT/DELETE rezerwacji) | – |
| Zmiana terminu/auta/dodatków | **brak** | – |
| Płatność | `paymentUrl` tylko przy tworzeniu | – |
| Dane konta | `GET/PUT /client/{id}.json`, zmiana hasła, odzyskiwanie | jest (PUT niezweryfikowany na żywo) |
| Kierowcy, reprezentanci | `/client_drivers/*`, `/client_representatives/*` (CRUD) | poza zakresem |

Anulowanie i zmiana muszą iść kanałem kontaktu (formularz „Prośba o zmianę/anulowanie” → e-mail do biura z id rezerwacji z sesji) – API tego nie obsługuje.

### Rekomendacja
Zostawić obecny model: login → sesja (szyfrowane cookie) → `clientId` z sesji → odczyty. Przycisk „Zarządzaj rezerwacją” w headerze prowadzi do logowania/panelu; dla gości – link „ustaw hasło” (odzyskiwanie hasła na e-mail z rezerwacji). Nigdy nie przyjmować id rezerwacji z URL bez sprawdzenia przez `listClientReservations`. Anulowanie = formularz kontaktowy z panelu.

---

## 6. Języki

### Odpowiedź
`GET /languages.json`: `pl` (1), `en` (2), `de` (3), `uk` (5) – wszystkie aktywne. Wszystkie odczyty mają `lang` (kod lub id). `lang=ua` nie zwraca błędu, tylko PL – trasa `/ua` musi mapować na `uk` (most to opisuje).

| Treść | PL | EN | DE | UK | Uwagi |
|---|---|---|---|---|---|
| Nazwa klasy (`segment`, `segmentNames`, `price_groups.names`) | ✔ | ✔ | ✔ | ✔ | wszystkie 23 segmenty |
| Wartości słowników (nadwozie, paliwo, skrzynia…) | ✔ | ✔ | ✔ | ✔ | przez `/offer_keys.json?lang=` |
| Nazwy kluczy (etykiety „Skrzynia biegów”) | ✔ | ✘ | ✘ | ✘ | etykiety w `messages/*.json` |
| Opis auta (klucz 10), meta (79, 80) | ✔ | częściowo | częściowo | częściowo | brak tłumaczenia = cichy fallback na PL |
| Wyposażenie `details` | ✔ | ✘ | ✘ | ✘ | tylko PL |
| Nazwa punktu (`names`) | ✔ | ✔ | ✔ | ✔ | 32/32 aktywnych |
| Instrukcja punktu, adres (klucz 4) | ✔ | ✘ (1 punkt) | ✘ | ✘ | |
| Dodatki/ubezpieczenia (`names`, `descriptions`) | ✔ | ✔ | ✘ | ✘ | 26/27 addonów ma tylko 1 i 2; `lang=de` zwraca PL |
| Opis długoterminowy (127, 134 EN) | ✔ | ✔ (osobny klucz) | ✘ | ✘ | |

Rekomendacja: wersje DE/UK potrzebują uzupełnienia tłumaczeń **dodatków** i opisów aut w panelu RCS (zadanie dla klienta) albo nakładki tłumaczeń w CMS po id addonu. Nazwy klas, nazwy punktów i słowniki są gotowe dla 4 języków. Dla stron DE/UK wykrywać fallback porównaniem z `lang=pl` (most już to robi dla aut).

---

## 7. B2B / „Dla firm”

### Co jest w API
- **Klient firmowy**: `Client.isCompany`, `ownPrices` (własny cennik), `discounts { daily, pickUp, return, addons, accessories }`, `vip`, `vipPoints`, `loyaltyCard`. Klucze klienta (`/client_keys.json`): 7 NIP, 9 Nazwa firmy (wymagane), 11 Adres firmy, 13 Miejscowość firmy, 14 Kod pocztowy firmy, 46 Osoba do kontaktu, 85 Faktury zbiorcze (34 Tak), 118 Grupa.
- **Tworzenie rezerwacji jako firma**: `clientType`, `nip`, `fillFromKRS` („NIP do uzupełnienia danych z KRS”) – RCS sam uzupełnia dane firmy z rejestru. Przydatne w formularzu rezerwacji dla firm (wpisz NIP → dane z KRS), niezweryfikowane na żywo.
- **Reprezentanci i kierowcy**: `POST/GET /client_representatives/{clientId}`, `GET/PUT/DELETE /client_representative/{id}`; `/client_drivers/{clientId}.json` – zarządzanie osobami firmy w panelu klienta. Wymagają zalogowanego klienta-firmy.
- **Ceny dedykowane**: `addons.json` / `accessories.json` przyjmują `clientIds` (ceny klienta); `reservation_calculate` przyjmuje `clientId` (rabaty i własny cennik w wycenie). 34 „ukryte” grupy cenowe w `price_groups` (`Seg. A`, `Seg. B, MT`… 6880–6911) to najpewniej cenniki dedykowane/partnerskie – nie wolno ich pokazywać publicznie.
- **Abonament**: `Offer.subscription` istnieje, ale żadne auto go nie ma.

### Czego brakuje
Endpointu zapytania ofertowego/leadu B2B, pola „liczba aut / okres floty”, ofert flotowych. `POST /clients.json` tworzy konto klienta (niezweryfikowane na żywo) – nie jest leadem.

### Rekomendacja
Formularz „Dla firm” = **lead poza RCS** (route handler `/api/contact` → e-mail/CRM, którego dziś brakuje – patrz PLAN.md), z polem NIP walidowanym lokalnie. RCS wykorzystać: (1) w rezerwacji – przełącznik „Firma” + NIP + `fillFromKRS` + faktura; (2) w panelu zalogowanej firmy – ceny z `clientId` w kalkulacji i dodatkach (już nie są cache’owane), reprezentanci/kierowcy jako późniejszy etap (dziś „later” w `api-coverage.md`). Nie zakładać kont firmowych automatycznie z formularza.

---

## Podsumowanie zmian proponowanych w mobicars-www (wszystkie wymagają akceptacji – to zmiany kontraktu mostu)

| # | Zmiana | Plik | Cache |
|---|---|---|---|
| 1 | Cena „od” dniowa per klasa i globalnie (próg 30+, `rentable`, promocje z datą) | `lib/fleet/price-from.ts` (nowy) | z `listAllOffers`, `rcs:catalog`/`hours` |
| 2 | Cena „od” miesięczna z kalkulatora (min po okresach, 1000 km); usunąć `monthly_price` jako „od” | `lib/fleet/cars.ts`, nowa funkcja `use cache` | `rcs:catalog`/`hours` (dziś `longTermQuote` = 2 min) |
| 3 | Punkty: klucze 5, 6, 7, 8, 13, 18, 19; współrzędne z 18/19; `names` | `internal/labels.ts`, `internal/entities.ts` | bez zmian |
| 4 | Endpoint listy segmentów dla Custom Field CMS | `app/api/cms/rcs-segments` | `rcs:catalog` |
| 5 | Blok floty: jedna lista + filtr `segmentId`/cechy w RSC | `components/blocks/fleet*` | wspólny wpis cache |
| 6 | Klucze 127/134 do strony miesięcznej | `DEFAULT_LONG_TERM_OFFER_KEY_IDS` | bez zmian |

## Pytania do klienta / RCS
1. Którą „cenę od” dniową pokazujemy: minimum (30+ dni, 89 zł) z przypisem czy cenę 1 doby (179 zł)?
2. Dlaczego `monthly_price` (1500) różni się od kalkulatora (1900)? Które jest obowiązujące?
3. Luki w cennikach długoterminowych (Klasa A brak 3 mies., Klasa B tylko 1–2 mies., Klasa E brak 1 mies.) – błąd konfiguracji czy celowe?
4. Id statusu RCS dla zapytania długoterminowego (czy `1219` istnieje).
5. Godziny otwarcia punktów – w CMS czy liczone z RCS?
6. Tłumaczenia dodatków i opisów na DE/UK – kto uzupełnia w RCS?
7. Poprawić miasto w kluczu 3 (Ciechanów, Modlin) i oddziały Poznań/Katowice/Łódź?
