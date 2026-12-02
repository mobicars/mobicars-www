# Uwagi do API RentCarSoft (MobiCars)

Stan na 24 listopada 2026, porównanie z OpenAPI 1.0.11 i z odpowiedziami produkcyjnego API.

## 1. Dodatki jednorazowe: `calculatedPrice` mnożone przez dni

`GET /addons.json` i `GET /accessories.json` z datami: dla pozycji z `oneTimeFee: true` pole `calculatedPrice` to `price × liczba dni`, choć opłata jest pobierana raz.

- Przykład: dodatek 2909 „Pełny Bak na Start”, `price` 405, 6 dni → `calculatedPrice` 2430. Kalkulacja rezerwacji nalicza poprawnie 405 (`isOneTime: true`).
- To samo dla strefy wyjazdu 1007: `price` 150 → `calculatedPrice` 900.
- Specyfikacja (od 1.0.8) opisuje to jako znane zachowanie („użyj `price`”, „użyj `priceDiscounted`”), więc klient musi to obchodzić.

**Prośba:** żeby `calculatedPrice` i `discountedCalculatedPrice` dla `oneTimeFee: true` zwracały faktyczną kwotę za cały najem (równą `price` / `priceDiscounted`). Wtedy jedno pole znaczyłoby zawsze „ile klient zapłaci za okres”, tak jak w kalkulacji.

## 2. Specyfikacja niezgodna z odpowiedziami API

| Miejsce | Specyfikacja 1.0.11 | API |
|---|---|---|
| Oferta: `mark` / `model` | `mark` = marka, `model` = model | odwrotnie (`mark: "Aygo"`, `model: "Toyota"`) |
| Kalkulacja: ilość akcesorium | `quantity` | czytane jest tylko `ilosc`; z `quantity` linia ma cenę 0 |
| Kalkulacja: linie akcesoriów z `ilosc` | `id` = id akcesorium | `id` zawiera cenę linii |
| Lista dodatków długoterminowych | `loadLongTerm` | dodatki reagują tylko na `longTerm=true` (akcesoria na `loadLongTerm`) |
| Rezerwacja: `createdAt` | string | obiekt daty PHP |
| Rezerwacja: `currency`, `language` | są w schemacie | brak w odpowiedzi |
| Lista ofert: parametr `order` | integer | wartości tekstowe (np. `default`) |

## 3. Zachowania nieopisane w specyfikacji

- **Weryfikacja kodu promocyjnego:** błędny kod zwraca HTTP 200 z `{ success: "false", kod: null }`. Brak opisu tej odpowiedzi.
- **Kalkulacja długoterminowa:** `longTerm=1` zwraca dodatkowe pola (`cena_miesieczna_najmu`, `razem_jednorazowo`, `razem_miesiecznie_najem_akcesoria_dodatki` i inne), których nie ma w schemacie 200.
- **`longTerm=1` bez `iloscMiesiecy`:** zwraca cenę miesięczną 0 i sumę 0 zamiast błędu.
- **Lista ofert:** API czyta parametry `longTermKalukator`, `okresLongTerm` i `limitLongTerm`, których nie ma w specyfikacji.
- **`onlyAvailable=true` bez dat:** zwraca pustą listę zamiast błędu, choć specyfikacja wymaga obu dat.

## 4. Pytania

1. **`POST /reservation.json`:** czy ilość akcesorium to `quantity` czy `ilosc`? Kalkulacja czyta `ilosc`.
2. **`GET /reservations/{clientId}`:** co zwraca dla klienta bez rezerwacji, pustą tablicę czy 404?
3. **`createReservation`:** czy `paymentMethod` jest wymagane?
