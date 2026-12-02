# Pomiary bazowe performance (Worker B)

Data: 2026-11-13. Narzędzie: Lighthouse 13.6.0 lokalnie (limit PageSpeed Insights API wyczerpany), jedno uruchomienie na stronę, strona główna każdego serwisu.
- Mobile: domyślny preset Lighthouse (Moto G Power, throttling symulowany 4G/CPU 4×).
- Desktop: `--preset=desktop`.
- Nowy front: `mobicars-www` w trybie produkcyjnym (`next start`, `CACHE_ENABLED=true`, port 3001) z lokalnym Strapi (`.tmp/data.db`, kopia produkcji + szkice testowe). Bez CDN i bez kompresji po stronie hostingu, więc to orientacyjny punkt odniesienia, nie wynik produkcyjny.
- Brak danych polowych (CrUX) w tym pomiarze. Jedno uruchomienie = rozrzut kilku punktów.

Surowe raporty JSON: scratchpad sesji Worker B (`lh/*_mobile.json`, `lh/*_desktop.json`); do odtworzenia poleceniem `npx lighthouse <url> [--preset=desktop] --output=json`.

## Mobile

| Serwis | Perf | FCP | LCP | TBT | CLS | SI | Waga | JS (transfer) | Żądania |
|---|---|---|---|---|---|---|---|---|---|
| mobicars.pl (obecna) | 55 | 2,0 s | 11,3 s | 616 ms | 0,064 | 3,8 s | 1472 KB | 1192 KB | 112 |
| sixt.pl | 42 | 1,1 s | 9,9 s | 2304 ms | 0,002 | 5,8 s | 2069 KB | 1664 KB | 182 |
| carfree.pl | 45 | 3,9 s | 12,1 s | 671 ms | 0,029 | 6,3 s | 2050 KB | 1084 KB | 307 |
| carnet.pl | 60 | 2,5 s | 8,4 s | 389 ms | 0 | 4,6 s | 1837 KB | 1480 KB | 94 |
| **mobicars-www (nowa, lokalnie)** | **86** | 0,9 s | **4,0 s** | 139 ms | 0,030 | 0,9 s | 397 KB | 292 KB | 35 |

## Desktop

| Serwis | Perf | FCP | LCP | TBT | CLS | SI | Waga | JS (transfer) | Żądania |
|---|---|---|---|---|---|---|---|---|---|
| mobicars.pl (obecna) | 96 | 0,9 s | 0,9 s | 17 ms | 0 | 1,6 s | 1566 KB | 1192 KB | 126 |
| sixt.pl | 61 | 0,3 s | 2,3 s | 665 ms | 0,012 | 1,6 s | 2096 KB | 1683 KB | 191 |
| carfree.pl | 83 | 0,7 s | 2,3 s | 30 ms | 0,003 | 2,1 s | 2214 KB | 1084 KB | 310 |
| carnet.pl | 74 | 0,8 s | 1,1 s | 537 ms | 0,003 | 1,4 s | 2003 KB | 1479 KB | 102 |
| **mobicars-www (nowa, lokalnie)** | **100** | 0,3 s | 0,3 s | 0 ms | 0,016 | 0,3 s | 397 KB | 292 KB | 35 |

## Wnioski
- Nowy front już dziś ma 3–4× mniej bajtów i JS niż ktokolwiek z konkurencji; na mobile wygrywa każdą metryką poza CLS (sixt/carnet bliżej zera).
- Jedyny wynik poza budżetem z PLAN.md: **LCP mobile 4,0 s (budżet ≤ 2,5 s)** przy FCP 0,9 s – to opóźnienie renderu elementu LCP (obraz hero), nie sieć. Kandydaci: `fetchPriority="high"`/preload obrazu hero i wariant mobilny `backgroundImageMobile` o mniejszej szerokości, CSS blokujący render (~140 ms), hydracja formularza w hero przed malowaniem obrazu.
- CLS 0,030 mobile / 0,016 desktop – w budżecie (≤ 0,05), ale do sprawdzenia źródło (pasek ogłoszeń / fonty).
- JS 292 KB transfer (z hero, formularzem rezerwacji i 3 blokami) – na granicy budżetu 300 KB; nowe bloki muszą być RSC.
- Obecna mobicars.pl na desktopie (96) wygląda dobrze tylko w labie – na mobile LCP 11,3 s przez formularz renderowany po stronie klienta.

## Do zrobienia przy kolejnych pomiarach
- Pomiar na hostingu preview (realny TTFB, kompresja, CDN obrazów) i 3 uruchomienia z medianą.
- CrUX / Search Console dla mobicars.pl jako baseline danych polowych.

## Pomiar po zmianach (dyrektor, 2026-11-13 po południu)
Build produkcyjny lokalnie (next start, CACHE_ENABLED=true), Lighthouse 13.6.0. Mobile /pl: 3 przebiegi, mediana; reszta: 1 przebieg.

| Strona | Urządzenie | Perf | FCP | LCP | TBT | CLS | A11y | BP |
|---|---|---|---|---|---|---|---|---|
| /pl | mobile | 85 | 1,5 s | 4,3 s | 30 ms | 0 | 100 | 100 |
| /pl | desktop | 98 | 0,4 s | 1,2 s | 0 ms | 0 | 100 | 100 |
| /pl/dla-firm | mobile | 92 | 1,5 s | 3,2 s | 120 ms | 0 | 97 | 100 |
| /pl/dla-firm | desktop | 100 | 0,4 s | 0,8 s | 0 ms | 0,001 | 97 | 100 |
| /pl/rezerwacja | mobile | 81 | 1,4 s | 4,9 s | 90 ms | 0,072 | 100 | 100 |
| /pl/rezerwacja | desktop | 100 | 0,4 s | 0,4 s | 0 ms | 0,025 | 100 | 96 |

- SEO 66–69 wszędzie = tylko `is-crawlable` (robots zamknięty poza domeną produkcyjną – celowo).
- Pierwszy pomiar /pl mobile dał 53 (TBT 2,1 s, jedno nieprzypisane długie zadanie) – zakłócenie przez równoległe obciążenie maszyny; 3 kolejne przebiegi: 85/85/85.
- LCP mobile /pl = obraz hero (40 KB, w=750, High). Obserwowane rozbicie: TTFB 8 / load delay 35 / load 11 / render delay 78 ms – symulacja Lantern daje 4,3 s. HTML 77 KB transfer / 627 KB do parsowania, w tym ~277 KB payload RSC. Render-blocking CSS ~420 ms.
- Eksperyment `experimental.inlineCss`: FCP 1,4 s, LCP 4,4–4,7 s – gorzej, wycofany.
- LCP w toku u Workera A. Build zależy od RCS: przy 500 z getOffer prerender stron aut przerywa build.

## Pomiar po poprawkach LCP (Worker A + dyrektor)
Zmiany: emoji w opiniach bez fontu dewanagari (−39 KB), blok lokalizacji −64 SVG, hero bez backdrop-blur, obrazy AVIF/WebP, formularz B2B bez Date.now() w renderze. Mobile, 3 przebiegi, mediana:

| Strona | Perf | FCP | LCP | TBT | CLS | Waga |
|---|---|---|---|---|---|---|
| /pl | 88 (było 85) | 1,5 s | 3,9 s (było 4,3) | 24 ms | 0 | 492 KB (było 567) |
| /pl/dla-firm | 88 | 1,5 s | 3,9 s | 32 ms | 0 | 486 KB |
| /pl/rezerwacja | 83 | 1,4 s | 4,5 s | 28 ms | 0,072 | 606 KB |

Strona auta renderowana na żądanie (nieprerenderowana) ma przy pierwszej wizycie pełne title, description, canonical, H1 i JSON-LD (BreadcrumbList, Car).
- /pl/rezerwacja po `min-h-svh` na <main> (diagnoza A): CLS 0,072 → 0; perf 100/100/94, LCP 1,4/1,4/3,0 s (3 przebiegi).

## Odchudzanie strony głównej (A, Lighthouse 12.6 mobile, 3 przebiegi)
Okna wyszukiwarki ładowane przy pierwszej interakcji, ikony jako <symbol>/<use> w opiniach i lokalizacjach, obrazy pod pierwszym ekranem quality 60 (next.config images.qualities [60, 75]).
- Waga /pl: 619 → 543 KB (JS 316 → 285, obrazy 161 → 115). Perf 86/87/91 (mediana 87), LCP 3,5–4,1 s (Lantern, szum), TBT 25–32 ms, CLS 0.
- Pierwsze tapnięcie bez wcześniejszej interakcji (CPU 4×, wolne 4G): INP 64–104 ms („dobry”).
- Ikony jako symbole: HTML −27 KB surowo, po gzip ~0 – w menu nie wdrażamy.
- Do ≤ 500 KB: propozycja odchudzenia JS hero (React Aria w paczce startowej) – w przygotowaniu (A).

## Stan po rundzie wizualnej i odchudzaniu (dyrektor, LH 13.6 mobile, :3001 z cache, mediana 3)
| Strona | Perf (przebiegi) | A11y | FCP | LCP | TBT | CLS | Waga |
|---|---|---|---|---|---|---|---|
| /pl | 86 (85/86/88) | 100 | 1,4 s | 4,1 s | 47 ms | 0 | 523 KB |
| /pl/flota | 97 (98/97/89) | 100 | 1,4 s | 2,5 s | 39 ms | 0 | 534 KB |
| /pl/dla-firm | 88 (93/88/88) | 97 → poprawione | 1,4 s | 3,9 s | 32 ms | 0 | 488 KB |
- Startowy JS /pl: 293,5 → 284,3 KB gzip po c2 (C). Waga /pl z 619 KB (po redesignie) do 523 KB.
- A11y 97 na dla-firm: kontrast szarych podpowiedzi (/50–/60) – podniesione do /70–/75 w comparison, lead-form-fields, logos.
- LCP mobile na /pl nadal > 2,5 s w symulacji Lantern (obraz hero 22 KB AVIF, render delay przez rywalizację o pasmo z JS ~285 KB). Dalsze cięcie wymaga zmiany architektury wyszukiwarki (wariant b – odrzucony) – do decyzji w kolejnej fazie.

## Po rundach wizualnych 3–4 (dyrektor, LH 13.6 mobile, :3001 z cache, mediana 3)
| Strona | Perf (przebiegi) | A11y | FCP | LCP | TBT | CLS | Waga |
|---|---|---|---|---|---|---|---|
| /pl | 85 (85/87/85) | 100 | 1,5 s | 4,3 s | 31 ms | 0 | 544 KB |
| /pl/flota | 87 (86/87/89) | 100 | 1,4 s | 4,1 s | 25 ms | 0 | 642 KB |
| /pl/flota/toyota-aygo-1218 | 88 (83/88/90) | 94 → poprawa (dl) | 1,4 s | 3,8 s | 26 ms | 0 | 545 KB |
| /pl/dla-firm | 91 (91/91/86) | 100 | 1,5 s | 3,5 s | 46 ms | 0 | 545 KB |
- Redesign (zdjęcia w kartach, opinie na zdjęciu, zakładki aut z 7 panelami w HTML) utrzymał wynik w paśmie 85–91; CLS 0 wszędzie, TBT < 50 ms.
- Build: chwilowy błąd Strapi przerywał build na /sitemap.xml – B dodał retry (2×, 500/1500 ms; timeout tylko w buildzie).

## Karuzela Embla – etap 1: opinie (dyrektor, LH 13.6, :3001 z cache, 3 przebiegi, 2026-11-14)
`components/ui/carousel.tsx` (wspólny komponent) + `reviews.layout=spotlight`. Embla 8.6.0 ładowana dynamicznie, gdy karuzela zbliża się do ekranu (200 px); do tego czasu natywny scroll-snap.
| /pl | Perf (przebiegi) | A11y | LCP | TBT | CLS | Waga |
|---|---|---|---|---|---|---|
| mobile przed | 86 (85/86/97) | 100 | 4,2 s | 30 ms | 0 | 561 KB |
| mobile po | 87 (85/87/87) | 100 | 4,0 s | 30 ms | 0 | 549 KB |
| desktop przed | 100 (100/100/99) | 100 | 0,8 s | 0 ms | 0 | 766 KB |
| desktop po | 99 (100/99/99) | 100 | 0,8 s | 0 ms | 0 | 660 KB |
- Startowy JS bez zmian (290 KB transferu): Embla nie jest w paczce startowej, tylko w osobnym pliku **6,9 KB gzip** pobieranym przy przewinięciu do opinii.
- CLS przy przewinięciu do karuzeli (PerformanceObserver): **0 na 375 px i 0 na 1280 px**.
- Różnice wagi (549 vs 561, 660 vs 766) to zmienność obrazów między przebiegami, nie zmiana kodu.
- Błąd wyłapany po drodze: przygaszanie kart przez `scale` na `li` zmniejszało też przesunięcie pętli Embli (karta nachodziła na środkową) → `scale` przeniesione na kartę w środku `li`.
- Przy okazji: `quality={55}` w tłach sekcji i banerze CTA → 60 (55 nie było w `images.qualities`, dev ostrzegał).

## Karuzela Embla – etap 2: `Rail` (dyrektor, LH 13.6, :3001 z cache, 2026-11-14)
`Rail` (auta w zakładkach, atuty, blog, promocje, podobne auta, powiązane wpisy) = `Carousel gridFrom="lg"`: Embla tylko poniżej `lg`, od `lg` siatka bez skryptu. Kropki dorysowywane dopiero po starcie Embli (na serwerze pusty wiersz o stałej wysokości, bez znaczników dla ukrytych zakładek aut).
| /pl | Perf (przebiegi) | LCP | TBT | CLS | JS | HTML |
|---|---|---|---|---|---|---|
| mobile, etap 1 | 87 (85/87/87) | 4,0 s | 30 ms | 0 | 290 KB | 101 KB |
| mobile, etap 2 (6 przebiegów) | 84 (84/85/84/84/91/84) | 4,3–4,4 s | 20–80 ms | 0 | 291 KB | 103 KB |
| desktop, etap 2 | 99 (99/99/99/99/99/100) | 0,9 s | 0 ms | 0 | – | – |
| /pl/flota/toyota-aygo-1218 mobile | 89 (89/88/92) | 3,7 s | 30 ms | 0 | – | – |
- Koszt: +1 KB startowego JS (komponent `Carousel` trafia teraz do paczki stron z `Rail`) i +2 KB HTML (wrapper regionu i przyciski strzałek). Wynik mobile ~1–2 pkt niżej (84 vs 85–87), w granicach rozrzutu Lantern na tej stronie (historycznie 85–91), ale powtarzalnie po niższej stronie.
- CLS przy przewinięciu całej strony: 0 na 375 i 0 na 1280 px.

## Karuzela Embla – etap 3: galeria auta + poprawka wyrównania (dyrektor, LH 13.6, :3001 z cache, 2026-11-14)
- **Poprawka `Rail`** (zgłoszenie klienta: aktywne karty ucięte z lewej): Embla wyrównywała kartę do krawędzi ekranu, ignorując padding listy. Margines strony przeniesiony z `ul` na viewport karuzeli (`px-gutter`); aktywna karta stoi 16 px od krawędzi na każdej pozycji, ostatnia kończy się 16 px od prawej.
- **Galeria** (`components/fleet/car-gallery.tsx`): wszystkie zdjęcia w jednym rzędzie, natywny swipe od pierwszego renderu, Embla (pętla, przeciąganie myszą) startuje w `requestIdleCallback` po załadowaniu. Montowane tylko zdjęcie bieżące + sąsiednie (na starcie 1, po starcie Embli 3 z 10), miniatury przewijają się do aktywnej.
| /pl/flota/toyota-aygo-1218 | Perf (przebiegi) | LCP | TBT | CLS | JS | Obrazy |
|---|---|---|---|---|---|---|
| mobile, etap 2 | 89 (89/88/92) | 3,7 s | 30 ms | 0 | 310 KB | 51 KB (7) |
| mobile, etap 3 | 89 (88/89/90) | 3,8 s | 30 ms | 0 | 317 KB | 60 KB (8) |
| desktop, etap 3 | 99 (100/99/99) | 0,8 s | 0 ms | 0 | – | – |
- +7 KB JS i +9 KB obrazów to Embla i dwa sąsiednie zdjęcia pobrane w bezczynności po załadowaniu (mieszczą się w oknie pomiaru Lighthouse), nie na ścieżce LCP; TBT bez zmian.

## Karuzela Embla – etap 4: rezerwacja (dyrektor, LH 13.6, :3001 z cache, 2026-11-14)
`components/reservation/slider.tsx` (pakiety ochrony, strefy wyjazdu, „większe auto”) na Embli. Klasy wysunięcia (`-mx-3 px-3`) przeniesione na nowy `frameClassName` w 3 wywołaniach (tylko klasy, logika kroków bez zmian).
- **Błędy znalezione i poprawione w trakcie testów:**
  1. Karty React Aria (GridList) zaznaczają się **myszą przy wciśnięciu** → przeciągnięcie myszą wybierało pakiet i przechodziło do „Dodatków”. W rezerwacji Embla przeciąga **tylko palcem** (`watchDrag`); karuzele z kartami do zaznaczania i tak są tylko na telefonie (desktop = siatka).
  2. GridList wstawia `<template>` i ukryte `span` przed listą → Embla przejmowała `<template>` (karuzela nie działała). Embla dostaje listę wprost (`container: row`).
  3. Po przesunięciu palcem React Aria zostawał w stanie „wciśnięty” (czeka na kliknięcie, które Embla słusznie połyka) → **następne tknięcie nie wybierało pakietu**. Nowy `components/ui/embla-press.ts` wysyła `pointercancel` po przekroczeniu progu przeciągania (jak przeglądarka przy natywnym przewijaniu); użyty też w `Carousel`.
- Test (symulowany dotyk, 375 px): przesunięcie pakietów → nic nie zaznaczone, zmiana pozycji; tknięcie zaraz potem → pakiet wybrany i przejście do „Dodatków”. Strefy: przesunięcie bez zaznaczenia, tknięcie wybiera. „Większe auto”: przesunięcie zaczęte na „Wybierz” nie otwiera okna potwierdzenia. Prawdziwy telefon: **do sprawdzenia ręcznie** (symulacja zdarzeń ≠ dotyk).
| Krok (mobile) | Perf (przebiegi) | CLS | Uwagi |
|---|---|---|---|
| protection, z Emblą | 74/74/93 | 0,159 (3/3) | |
| protection, Embla wyłączona (próba) | 99/93/99 | 0 / 0,159 / 0 | ten sam element |
| extras, z Emblą | 99/99/81 | 0,044 / 0,044 / 0 | `section[extras-border]` |
- **CLS 0,159 nie pochodzi z karuzeli**: przesuwa się cały blok pakietów, bo nad nim doczytuje się ramka „Weź 4 dni zamiast 3” (`ExtensionHint`, 228 px). Występuje też bez Embli; z Emblą częściej (kolejność ładowania). Do naprawy w ścieżce rezerwacji: zarezerwować miejsce na ramkę albo renderować ją z serwera.

## Rezerwacja: CLS od ramki „Weź X dni zamiast Y” (dyrektor, LH 13.6, :3001 z cache, 2026-11-14)
- Przyczyna: `ExtendHintSlot` (`components/reservation/nudges.tsx`) pokazywał ramkę po dwóch dodatkowych wycenach RCS, z `fallback={null}` → blok pakietów (i strefy w dodatkach) spychany o 228 px.
- Poprawka: `search-page.tsx` tworzy obietnicę tylko, gdy `extensionCandidate(car)` widzi tańszy próg (inaczej ramki na pewno nie będzie, więc nie ma czego rezerwować); w trakcie wyceny `ExtendHintPlaceholder` = ta sama karta z ukrytą treścią i pulsowaniem (ta sama wysokość na każdej szerokości, `aria-hidden` + `inert`). Ramka może jeszcze zniknąć, gdy obie wyceny RCS nie potwierdzą taniej doby (rzadkie).
- Przy okazji: ceny „0 zł” stref i „większego auta” `text-green-medium` (3,72:1 przy 18 px) → `text-go-strong`.
| Krok (mobile) | Przed: Perf / CLS | Po: Perf / CLS | A11y |
|---|---|---|---|
| protection | 74/74/93 · 0,159 | 99/100/99 · 0 | 100 |
| extras | 99/99/81 · 0,044 | 99/99/99 · 0 | 97 → 100 |
| protection desktop | – | 100/100/100 · 0 | 100 |
