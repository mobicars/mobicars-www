# JS startowy – wdrożenie c1 + c2 (Worker A)

2026-11-13. Do decyzji z `hero-js-proposal.md`: wdrożone c1 i c2 (bez katalogu floty), (a) i (b) – nie. Nic nie jest zacommitowane. Czeka na build :3001 i pomiar „po”.

## Zmiany

- **c1** – `OptionList` (React Aria `ListBox`) przeniesiony z `components/reservation/dialog-parts.tsx` do `components/reservation/option-list.tsx`. `dialog-parts` nie importuje już `ListBox`. Ciało okna dat (`dates-dialog-body.tsx`, już lazy) importuje go wprost; pasek miesięczny (`long-term-bar.tsx`) ładuje listę przez `lazy` z wczesnym pobieraniem przy pierwszej interakcji (`useIdlePreload`).
- **c2** – klienckie wyspy lazy: `components/blocks/lead-form-fields-lazy.tsx` (formularz B2B) i `components/blocks/scenario-tabs-lazy.tsx` (zakładki scenariuszy). SSR bez zmian.
- **Katalog floty wycofany z c2.** Wyspa `FleetBrowser` powodowała na desktopie CLS 0,42 przy wczytaniu `/pl/flota` (na telefonie po poprawce 0): lista przychodziła osobnym kawałkiem strumienia i React odsłaniał go z opóźnieniem (szkielet 8 kart → 34 karty po pierwszym malowaniu). Pewne rozwiązanie wymagałoby powielenia znaczników katalogu; zysk ok. 3–5 KB – nie warto.
- Przy okazji: `app/[lang]/fleet/page.tsx` dostał `export const instant = false` (bez cache build padał na prerenderze `/pl/flota`).

## Weryfikacja (izolowana kopia, build produkcyjny, `next start` na porcie 3002)

- Startowy JS `/[lang]` (manifest trasy, ta sama metoda co baza): **255 → 245 KB gzip (−10 KB)**. Z paczki startowej strony głównej zniknęły: `lead-form-fields`, `scenario-tabs`, `ListBox`, `Checkbox`, część kolekcji/selekcji React Aria.
- HTML z serwera `/pl/dla-firm`: 16 pól + textarea, 6 zakładek, te same treści – jak przed zmianą.
- CLS przy wczytaniu (Puppeteer, CPU 4×): `/pl`, `/pl/dla-firm`, `/pl/flota` – telefon i desktop – **0,000** (tak samo jak stary build).
- Po hydracji: zakładka scenariuszy przełącza się, pole formularza przyjmuje tekst, filtry floty działają (34 → 23 auta, `?gearbox=automatic`).
- `npm test` 211/211, lint i tsc czyste.

Do sprawdzenia na buildzie :3001 (cache włączony): w kopii (cache wyłączony, wersje robocze z CMS, trasa dynamiczna) po kliknięciu filtra „Automat” na `/pl/flota` (desktop) CLS rośnie o 0,42, na obecnym :3001 – 0. Kod katalogu jest identyczny ze starym, więc najpewniej to środowisko – do potwierdzenia.

## Pomiar „przed” (obecny :3001, Lighthouse 12.6 mobile, 3 przebiegi, mediana)

| Strona | Perf | LCP | TBT | CLS | JS | Razem |
|---|---|---|---|---|---|---|
| /pl | 97 (97, 97, 90) | 2,46 s | 28 ms | 0 | 285 KB | 543 KB |
| /pl/dla-firm | 88 (96, 88, 88) | 3,79 s | 34 ms | 0 | 286 KB | 494 KB |
| /pl/flota | 98 (99, 98, 87) | 2,36 s | 35 ms | 0 | 296 KB | 541 KB |

„Po” – po buildzie :3001 z tymi zmianami.
