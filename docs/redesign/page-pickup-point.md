# Punkt odbioru na poziomie strony (city i local-page)

2026-11-13 · decyzja użytkownika · spisał Worker C

## Decyzja

Punkt odbioru RentCarSoft jest polem **strony**, nie komponentu hero. Dotyczy typów **local-page i city**. Na jego podstawie strona:
1. ustawia domyślny punkt startowy w wyszukiwarce / kalendarzu (hero i inne widżety rezerwacji);
2. pobiera auta i inne dane tej lokalizacji (blok aut, blok lokalizacji, ewentualnie dane strukturalne).

`blocks.hero.reservationPickupPoint` znika z hero.

## Stan dziś (lokalny CMS, opublikowane)

- `blocks.hero.reservationPickupPoint` (custom field `plugin::rcs-fields.rcs-point`): ustawiony na wszystkich 16 stronach lokalnych (pl+en) i na 27 z 39 stron miast. Pusty na 12 stronach miast (8 pl, 4 en; to m.in. miasta bez punktu w RCS: Gdańsk, Kielce, Lublin, Toruń, Serock). Użyte punkty: 479, 480, 481, 485, 489, 490, 494, 501, 505, 524, 635, 1132, 1403, 1420, 1826, 1925.
- Front: `mobicars-www/lib/strapi/internal/entities.ts:789`: hero → `reservation.pickupId`, tylko domyślny punkt w wyszukiwarce hero.
- `blocks.locations.city` (custom field `rcs-city`, string): przy `filter: "city"` blok lokalizacji pokazuje tylko punkty z tego miasta RCS. Wpisane ręcznie na wszystkich 16 stronach lokalnych („Warszawa” 8, „Wrocław” 6, …) i na 31 stronach miast; 8 stron miast ma `filter: all`.

## Zmiana

**CMS (sesja Strapi):**
1. Nowe pole w `api::city.city` i `api::local-page.local-page`: `pickupPoint`, `customField: plugin::rcs-fields.rcs-point` (integer, opcjonalne, lokalizowane jak reszta – pl i en mają ten sam punkt; jeśli plugin pozwala, `i18n.localized: false`).
2. Migracja (dry-run → --apply, idempotentna, publikacja tylko przy draft = published): wartość z `blocks[hero].reservationPickupPoint` → `pickupPoint` tej samej wersji językowej. Jeśli pl i en różnią się – zgłosić, nie zgadywać.
3. Usunięcie `reservationPickupPoint` z `blocks.hero` dopiero po przepięciu frontu (inaczej znika domyślny punkt na podglądach). Hero na stronach niebędących city/local-page (homepage, page) – sprawdzić, czy ktoś go używa; jeśli tak, decyzja DK.

**Front (lib/strapi – Worker B; bloki – Worker A):**
4. GraphQL i mapowanie: `pickupPoint` strony → kontekst strony (np. `page.pickupId`).
5. Hero: domyślny punkt wyszukiwarki = `page.pickupId` (nie z bloku).
6. Blok lokalizacji: przy braku `locations.city` i istniejącym `page.pickupId` filtr = miasto tego punktu z RCS (`ServicePoint.city`). Ręczne `locations.city` zostaje tylko jako nadpisanie (np. strona miasta bez punktu); po wdrożeniu można je wyczyścić na stronach z `pickupPoint`, żeby nie było dwóch źródeł prawdy.
7. Blok aut: auta dostępne w punkcie `page.pickupId` (ten sam punkt, co w wyszukiwarce), `segmentIds` jako opcjonalne zawężenie.
8. Strony miast bez punktu: zachowanie jak dziś (wyszukiwarka bez domyślnego punktu, lokalizacje `all` lub ręczne miasto).

## Pytania (do DK / klienta, nie blokują 1–5)

- Strony miast z kilkoma punktami (np. Warszawa: biuro, lotniska, dworce): który punkt jest „punktem strony”? Dziś Warszawa ma 479 (biuro Górczewska). Do potwierdzenia przy migracji.
- Czy dla 12 stron miast bez punktu wybrać najbliższy punkt (np. Serock → 1455 „własny adres”) czy zostawić puste?

## Koordynacja

Worker C (poprawki treści city/local-page, skrypt `fix-city-copy.js`) wstrzymuje rundę 2 na czas migracji pola i zmiany schematu, żeby dwa skrypty nie pisały jednocześnie do tych samych wpisów. Skrypt Workera C przenosi wszystkie pola bloków bez zmian (sprawdzone: 554 bloki, pola nietekstowe identyczne przed i po).
