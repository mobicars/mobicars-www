# Kontrola starych URL przed przełączeniem domeny

Wygenerowane 2026-11-13 13:34 UTC skryptem `redesign/tools/url-check.mjs` na `http://localhost:3001`, 538 URL z `redirects-map.md`. Maks. 4 zapytania naraz, bez śledzenia przekierowań.

Reguły: URL „ten sam” → 200 (dopuszczalny jeden 308 na stronę 200, np. slug auta z kropką); przekierowanie → dokładnie 308 na oczekiwaną ścieżkę z mapy, a cel 200 (bez drugiego skoku). Blog liczony jak każdy inny URL (--strict-blog).

## Podsumowanie

- **OK: 536**
- **Do poprawy: 2**
- **Blog (oczekuje na trasę, sesja Strapi): 0** – działa już 0, statusy: —

| Grupa | URL | OK | Do poprawy | Blog (oczekuje) |
|---|---|---|---|---|
| Przekierowania dokładne | 37 | 35 | 2 | 0 |
| Strony CMS | 33 | 33 | 0 | 0 |
| Flota | 70 | 70 | 0 | 0 |
| Auta na miesiące | 62 | 62 | 0 | 0 |
| Dodatki i akcesoria | 80 | 80 | 0 | 0 |
| Blog | 201 | 201 | 0 | 0 |
| Miasta i lotniska | 39 | 39 | 0 | 0 |
| Lokalne punkty | 16 | 16 | 0 | 0 |

## Problemy

| Stary URL | Wynik | Oczekiwane | Grupa | Właściciel |
|---|---|---|---|---|
| `/standardowe-warunki-umowy.pdf` | 404, oczekiwane 308 → /pl/dokumenty | 308 → `/pl/dokumenty` | Przekierowania dokładne | SEO (moduł przekierowań) · koordynator (proxy) |
| `/panel_klienta` | cel 307 (drugi skok) | 308 → `/pl/konto` | Przekierowania dokładne | SEO (moduł przekierowań) · koordynator (proxy) |
