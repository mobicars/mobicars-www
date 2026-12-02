# Raport Worker A (sesja "Proces wynajmu") – sekcje homepage, użycie CMS, koszt JS
Otrzymany 2026-11-13. Skrót kluczowych danych:

- Użycie komponentów CMS (lokalna kopia produkcji): divider 365 (prawie zawsze pusty odstęp → ustawienie `spacing`), text 328, faq 125 (śr. 6,4 pyt., max 18), hero-page 97 (wideo 0, przyciski 7/97), text-heading 66, text-with-image 39 (obraz w 21), cars-show 36 (slider 34/36), card-group 25 (zawsze 4 karty z obrazem), opinions 10.
- Konkurencja: Sixt – najczystszy (krótkie hasło, wyszukiwarka z zakładkami, pasek 3 atutów); CarFree – najmocniej sprzedaje (Google 4.7/20 511 i Trustpilot w hero, 8 opinii, 5 kroków, 14 FAQ); Carnet – najlepiej poukładany (kod promo w hero, 10 kafli typów aut, blog z datą). Nikt nie pokazuje cen klas na homepage → nasza przewaga (ceny RCS na żywo).
- Stara mobicars.pl: brak wyszukiwarki SSR, zero opinii, ściany SEO, płaskie menu, brak polityki prywatności/regulaminu w stopce.
- JS route /[lang]: ~269 KB gz. Framework ~118 KB. Grupa layoutu ~113 KB (React Aria core ~60 KB, sonner w root layout, kod kalendarza @react-aria/calendar + Sheet we współdzielonym chunku → na każdej stronie). Strona ~27 KB.
- Szybkie wygrane: lazy dates-dialog/place-fields; Toaster tylko tam, gdzie toasty; lazy resume-booking; blog bez JS (scroll-snap); poprawne `sizes`.
- Poza zakresem: domyślna data w wyszukiwarce w nocy = dziś 05:00 → proponowane jutro 10:00.

## Runda 2 (2026-11-13) – co i dlaczego

Nic nie jest zacommitowane. Pomiary: Lighthouse mobile na buildzie produkcyjnym (:3001), mediana z 3 przebiegów.

**Wynik**
- /pl: perf 85 → 88, LCP 4,3 → 3,9 s, waga 567 → 492 KB, TBT ~25 ms.
- /pl/rezerwacja: CLS 0,072 → 0, perf 83 → 94–100, LCP 4,5 → 1,4–3,0 s.

**Hero (`components/blocks/hero.tsx`)**
- Atuty (`highlights`) jako linia pod wyszukiwarką: 2×2 na telefonie, jeden rząd od `sm`, bez JS.
- Układ `split` (B2B): tekst i karta „W skrócie” bez wyszukiwarki.
- Długie słowa (DE) nie rozpychają już siatki: `grid-cols-1` i `hyphens-auto`.
- Zostaje preload jednego kadru na ekran z `fetchPriority="high"`. Ikony atutów bez `backdrop-blur`.
- Błąd RCS nie zabiera strony: wyszukiwarka renderuje się bez punktów.

**LCP /pl – diagnoza**
- Obserwowany LCP to ~200 ms. Wynik 4 s pochodzi z symulacji Lantern: obraz (40 KB) dzieli wolne 4G z ~500 KB startującymi razem z nim.
- Font Poppins z alfabetem dewanagari (39 KB, najwyższy priorytet) ściągał jeden znak: łącznik U+200D w emoji z opinii. Emoji w opiniach dostały systemowy krój emoji (`ReviewText` w `reviews.tsx`).
- W liście lokalizacji jest 64 ikony SVG mniej.
- `inlineCss` wstawiał CSS do HTML jeszcze dwa razy (+58 KB gzip), więc został wycofany. AVIF/WebP włączył koordynator.

**Metadane stron CMS (`components/blocks/cms-page.tsx`)**
- Open Graph: tytuł, opis, URL i język. Obraz to najpierw `seo.shareImage` (nowe pole w `shared.seo`), potem zdjęcie hero, potem obraz domyślny witryny, zawsze 1200 px.
- hreflang pomija wersje z `noIndex` i strony zastępcze, tak jak sitemap.

**Szkic rezerwacji („masz niedokończoną rezerwację”)**
- Daty są zapisywane surowo (`TripDates`) i formatowane w języku strony.
- Klasa i miejsce mają nazwy w 4 językach z RCS (`draftLabels`), bez blokowania kroku.
- Link otwiera rezerwację w języku strony (`switchLangHref`).
- Stare szkice (z datą jako tekstem) są usuwane bez błędu.

**Blok lokalizacji (`components/blocks/locations.tsx`, CMS `blocks.locations`)**
- RSC bez JS: punkty z RCS pogrupowane po mieście, rodzaj punktu, opłata, link „Zarezerwuj” z wybranym punktem i link do Map Google. Długie listy zwijają się w `<details>`.
- Bez liczników punktów i miast, bo kłóciłyby się z hasłem „Ponad 30 lokalizacji”.
- Polskie wskazówki dojazdu tylko na /pl.
- Awaria RCS: nagłówek zostaje, zamiast listy jest tekst z linkiem do rezerwacji.

**RCS (`lib/rentcarsoft`)**
- `ServicePoint`: `addressNote` i `fee` (z pola adresu, które miesza wskazówkę z opłatą) oraz `cityName`.
- `cityName`: miasto w języku listy, wyciągane z przedrostka przetłumaczonych nazw punktów, bo RCS ma miasto tylko po polsku. Korzystają z niego blok lokalizacji, menu i wybór miejsca.
- `placeDetails()` to wspólny opis punktu dla bloku i okna wyboru. Surowy polski adres nie trafia już do przeglądarki.
- W menu „Lokalizacje” nie ma już powtórzonego typu punktu dla czytników ekranu, np. „(Büro)” po nazwie z „Büro”.

**Strony aut (`app/[lang]/fleet/[slug]`, `lib/fleet/cars.ts`)**
- Build prerenderuje jedno auto, pozostałe renderują się na żądanie i trafiają do cache. Gdy katalog jest niedostępny, build bierze slug `catalog-unavailable` (404 bez RCS), więc deploy nie zależy od RCS.
- Przy 5xx `getOffer` strona pokazuje kartę z katalogu (`partialFleetCar`, cache na minuty) z infolinią i linkiem do rezerwacji. Strona zostaje indeksowana, a JSON-LD ma cenę tylko z katalogu. Logikę sprawdza 6 testów jednostkowych.
- Poprawka 500: `connection()` przeniesione z `loadFleetCars` do bloku aut, bo listę czyta też `generateStaticParams`.

**CLS /pl/rezerwacja**
- Jedynym przesunięciem była stopka. Szkielet strony był niski, więc pełna wyszukiwarka spychała stopkę z pierwszego ekranu. Teraz `<main>` ma `min-h-svh` (`search-page.tsx`, wdrożył koordynator).

**Jakość:** `npm test` 195/195, lint i tsc czyste (poza `.next/types` z buildów).
