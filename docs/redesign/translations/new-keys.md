# Klucze do tłumaczenia (de, uk)

Prowadzi Worker C (teksty `messages/pl.json` i `en.json`). Tłumacze: po przetłumaczeniu zaznaczcie `[x]`.

## Nowe klucze – w de.json i uk.json jest na razie tekst EN

- [x] `account.reservationHelp.title`, `.text`, `.cancel`, `.extend` – panel, szczegóły rezerwacji: zmiana i anulowanie przez kontakt, odwołanie > 72 h, przedłużenie ≥ 12 h (SWU 22) – DE ✓ UK ✓ (2026-11-13)
- [x] `confirmation.accountNotice` – „Rezerwację zobaczysz w Moje rezerwacje po zalogowaniu.” – DE ✓ UK ✓ (2026-11-13)
- [x] `extras.borderBanned` – zakaz wjazdu do Rosji, Białorusi i Ukrainy (SWU 20) – DE ✓ UK ✓ (2026-11-13)
- [x] `blocks.reviewsOutOf` – „{rating} na 5” – DE ✓ UK ✓ (2026-11-13)
- [x] `blocks.reviewsCount.one/few/many/other` – „{count} opinia/opinie/opinii” (uk: 3 formy jak w PL; de: one/other) – DE ✓ UK ✓ (2026-11-13)
- [x] `blocks.readMore` – „Czytaj dalej” – DE ✓ UK ✓ (2026-11-13)
- [x] `upsell.confirmCar`, `upsell.confirmProtection` – „Tak, zmień auto” / „Tak, zmień pakiet” (przyciski dialogów) – DE ✓ UK ✓ (2026-11-13)
- [x] `dates.laterReturnExtraDay` – „Zwrot o późniejszej godzinie niż odbiór dolicza kolejną dobę.” – DE ✓ UK ✓ (2026-11-13)
- [x] `quoteLines.pickupAddress`, `quoteLines.returnAddress`, `cars.placeFeesAddress` – opłaty przy adresie klienta: „Podstawienie pod adres” / „Odbiór spod adresu” / „w tym podstawienie pod adres {amount}” – DE ✓ UK ✓ (2026-11-13)
- [x] `fleet.oneDayPrice`, `fleet.placeFeeNote` – de/uk od Workera D (do przejrzenia) – DE ✓ UK ✓ (2026-11-13)

- [ ] `fleet.promotionUntilGeneric` – „Promocja do {date}” (tabela cen floty poza PL, bo RCS nazywa promocje tylko po polsku)

- [ ] `blocks.locations.mapLabel` (4 języki), `blocks.locations.bookLabel` (DE) – nazwa dostępna musi zaczynać się od widocznego tekstu (`map` / `book`), WCAG 2.5.3; DE/UK wpisał Worker C – proszę przejrzeć

## Zmienione w PL/EN – de/uk mają starą treść, proszę zaktualizować

- [x] `details.afterSubmit.confirm`, `confirmation.lead`, `confirmation.leadNoEmail` – czas potwierdzenia wg REG 3.2 (2 h / 24 h): poprawione przez Workera C we wszystkich językach na polecenie dyrektora, proszę tylko przejrzeć – DE ✓ UK ✓ (2026-11-13)
- [x] `details.afterSubmit.payment`, `confirmation.nextSteps.email` – zaliczka **15% wartości rezerwacji, min. 100 zł** (REG 3.1) – DE ✓ UK ✓ (2026-11-13)
- [x] `confirmation.nextSteps.pay` – odwołanie bez kosztów do 72 h przed odbiorem, później zaliczka przepada (REG 5.1) – DE ✓ UK ✓ (2026-11-13)
- [x] `fleet.dailyFromNote` – teraz z `{days}`: PL „przy najmie od {days} dni”; propozycje Workera D: DE „bei Miete ab {days} Tagen”, UK „при оренді від {days} днів” (de/uk dziś mają „30” na sztywno) – DE ✓ UK ✓ (2026-11-13)
- [x] `fleet.metaDescriptionFallback` – cena „od” zawsze z warunkiem: po cenie dopisać „przy najmie od {days} dni” w brzmieniu `dailyFromNote` (nowy placeholder `{days}`) – DE ✓ UK ✓ (2026-11-13)
- [x] `quoteLines.pickup`, `quoteLines.return` – teraz opłaty w punkcie (lotnisko, dworzec, biuro): „Opłata za wydanie” / „Opłata za zwrot”; `cars.placeFees` – „w tym opłaty za wydanie i zwrot {amount}” – DE ✓ UK ✓ (2026-11-13)
- [x] `search.submit`, `search.restartText` – „Szukaj” → „Pokaż auta” (EN „Show cars”) – DE ✓ UK ✓ (2026-11-13)
- [x] `search.tabShort`, `search.tabLong`, `booking.badgeShort`, `booking.badgeLong` – sentence case zamiast WERSALIKÓW (de: „TAGEWEISE” → „Tageweise” itd.; uk już OK) – DE ✓ UK ✓ (2026-11-13)

## Do przejrzenia – przetłumaczone przez Workera C przed przekazaniem de/uk tłumaczom (13.11)

Teksty z przebudowy ścieżki rezerwacji wg `copy.md`; de/uk napisał Worker C, warto przeczytać natywnie:

- [x] `cars.next`, `protection.next`, `extras.next` („Dalej: …”), `cars.promotionUntil`, `cars.promotionDiscount`, `cars.placeFees` – DE ✓ UK ✓ (2026-11-13)
- [x] `protection.downgradeText`, `protection.cancel`, `protection.confirmDowngrade`, `upsell.confirmTitle`, `upsell.cancel`, `upsell.confirm`, `extras.upgrade.*`, `booking.extend.cost`, `booking.extend.confirmTitle`, `booking.chooseCarIntro`, `booking.monthlyHint.text`, `extras.quantity` – DE ✓ UK ✓ (2026-11-13)
- [x] `details.*`: `title`, `description`, `contactPersonHint`, `passwordHint`, `comment`, `documents`, `submit`, `submitting`, `errors.*`, `submitErrors.*` – DE ✓ UK ✓ (2026-11-13)
- [x] `details.consents.*` – **czekają też na akceptację zarządu** (PL) – DE ✓ UK ✓ (2026-11-13)
- [x] `confirmation.*`: `metaTitle`, `title`, `nextTitle`, `nextSteps.pickup`, `orderNumber`, `calendar.description` – DE ✓ UK ✓ (2026-11-13)
- [x] `fleet.checkAvailability`, `fleet.allCars`, `fleet.breadcrumbLabel`, `fleet.monthlyFromNote`, `fleet.dailyFromNote` (prośba Workera D) – DE ✓ UK ✓ (2026-11-13)

## Nowe klucze 13.11 – „Pobierz dane” przy NIP (Worker C)

DE i UK mają na razie tekst EN:

- [ ] `auth.company.*`: `street`, `postalCode`, `city`, `fetch`, `fetchLabel` (nazwa dostępna musi zaczynać się od tekstu `fetch`), `fetching`, `hint`, `badTaxId`, `filled`, `notFound`, `invalid`, `limit`, `error` – DE ☐ UK ☐

## Uwagi tłumacza DE/UK (2026-11-13)

- Błędy faktów poprawione w de/uk: czas potwierdzenia „12 Stunden/12 годин” → 2 h w godzinach biura / 24 h poza nimi; zaliczka uzupełniona o 15 % i min. 100 PLN; dopisane bezkosztowe odwołanie do 72 h; `fleet.dailyFromNote` i `metaDescriptionFallback` z `{days}` zamiast sztywnego „30”; `quoteLines.pickup/return` i `cars.placeFees` – opłaty w punkcie (DE Übergabe/Rückgabe, UK видача/повернення) zamiast dotychczasowego podstawienia pod adres; przycisk „Suchen/Шукати” → „Autos anzeigen/Показати авто” (też w `search.restartText`).
- Kwoty w tekście jako „100 PLN” (tak formatuje Intl dla de/uk), procent z twardą spacją „15 %”.
- UK: „за оренди від {days} днів” zamiast proponowanego „при оренді” (kalka); `monthlyFromNote` już tak brzmi.
- UK `booking.extend.confirmTitle` → „Змінити оренду на {days}?” i poza listą `booking.extend.button` → „Взяти {days}”: `formatDayCount` daje mianownik („4 доби”), a po „до” potrzebny dopełniacz („до 4 діб”) – wcześniejsze „Продовжити до {days}” było niegramatyczne.
- UK `details.contactPersonHint` – dopisane wyjaśnienie „(польських реєстрах компаній)”, jak w DE.
- [ ] `fleet.noPromotions`, `fleet.noPromotionsLink` (pusty blok „Auta w promocji”, Worker C 13.11) – DE ☐ UK ☐

## Nowe klucze 13.11 – opinie spotlight (C7) i baner CTA z aplikacją (C8)

DE i UK wpisane od razu (propozycja, proszę przejrzeć natywnie):

- [ ] `blocks.reviewsListLabel` – „Opinie klientów” (nazwa listy opinii, gdy blok nie ma tytułu) – DE „Kundenbewertungen”, UK „Відгуки клієнтів”
- [ ] `blocks.reviewsPrevious`, `blocks.reviewsNext` – „Poprzednia opinia” / „Następna opinia” (strzałki) – DE „Vorherige/Nächste Bewertung”, UK „Попередній/Наступний відгук”
- [ ] `blocks.appStore`, `blocks.googlePlay` – „Pobierz z App Store” / „Pobierz z Google Play” (linki do sklepów; DE wg oficjalnych odznak: „Laden im App Store”, „Jetzt bei Google Play”; UK „Завантажити з App Store/Google Play”)
- [ ] `blocks.locations.citiesLabel`, `blocks.locations.pointCount` (formy: one/few/many/other; lokalizacje compact, Worker C 13.11) – DE ☐ UK ☐
- [ ] `layout.breadcrumbHome` (okruszki PageHero, Worker C 13.11) – DE ☐ UK ☐
- [ ] `blocks.faqCategories`, `blocks.faqOther` (FAQ z kategoriami, Worker C 13.11) – DE ☐ UK ☐
- [ ] `i18n/contact-form.ts` – teksty bloku kontaktu (karta firmy, działy, formularz); DE i UK używają EN (Worker C 13.11) – DE ☐ UK ☐
- [ ] `blocks.trustLabel` (pasek zaufania, Worker C 13.11) – DE ☐ UK ☐
- [ ] `blocks.faqMoreTitle`, `blocks.faqMoreText` (karta „Nie znalazłeś odpowiedzi?” pod FAQ, DK 13.11) – DE ☐ UK ☐
- [ ] `fleet.tabsLabel`, `fleet.tabsAll`, `fleet.tabsSeats7`, `fleet.tabsSeeAll` (zakładki aut C18, Worker C 13.11) – DE ☐ UK ☐
- [ ] `fleet.includedTitle`, `fleet.included[]`, `fleet.sectionsLabel`, `fleet.termsTitle`, `fleet.termsMore`, `fleet.terms[]` (strona auta C28, Worker C 13.11; fakty z regulaminu) – DE ☐ UK ☐
- [ ] `blocks.blogBreadcrumb`, `blocks.readingTime`, `blocks.toc`, `blocks.blogCtaTitle`, `blocks.blogCtaText`, `blocks.blogCtaButton`, `blocks.relatedPosts` (artykuł bloga C31, Worker C 13.11) – DE ☐ UK ☐
