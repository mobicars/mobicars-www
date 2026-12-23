# MobiCars – mapa przekierowań stary → nowy front (WP6)

Stan na 2026-11-13. Autor: sesja SEO techniczne. Moduł: `mobicars-www/lib/seo/legacy-redirects.ts` (+ `legacy-redirects.test.ts`). **Nie jest wpięty** – wpięcie to decyzja dyrektora (sekcja „Jak wpiąć”).

## Metoda

- Źródło: https://mobicars.pl/sitemap.xml pobrany 2026-11-13: **260 `<loc>` (tylko `/pl`)** + **244 alternatywy `hreflang="en"`** z tego samego pliku (EN nie ma własnych `<loc>`, ale Google zna te URL-e z hreflang). Razem **504 unikalne stare URL-e**.
- Każdy URL sprawdzony curl-em na nowym froncie (`http://localhost:3000`, `CACHE_ENABLED=false`, czyli **drafty** CMS – na produkcji (published) zbiór stron może być mniejszy, zob. tech-lead.md §0.1).
- Statusy 500 w trakcie pomiaru pochodziły z restartów lokalnego Strapi przez inną sesję; powtórzone, ostatecznie 0 × 500.
- Dodatkowo przeniesione wszystkie 55 przekierowań z `mobicars-pl/next.config.mjs` (`redirects()`) i aliasy z `rewrites()`, z celami spłaszczonymi do jednego skoku. Dwa z nich (`/pl/reservation`, `/pl/reservation/long-term`) obsługuje już `proxy.ts` (`resolveReservationPath` przyjmuje angielski segment), osiem `…/addon|auto|dodatek/wypozyczalnia-samochodow-*` zastępuje jeden wzorzec.
- Typ zawsze **308** (stały, zachowuje metodę). To ta sama semantyka co `permanentRedirect` / `NextResponse.redirect(url, 308)` używane już w `proxy.ts`.

## Podsumowanie

| Grupa | Stare URL (PL+EN) | Działa pod tym samym URL | 308 (moduł) | Wymaga trasy (dziś 404) |
|---|---|---|---|---|
| Strony CMS | 36 (22+14) | 33 | 3 (Archicom pod rodzicem) | 0 |
| Flota `/pl/flota/…`, `/en/fleet/…` | 70 (35+35) | 70 (w tym 8 slugów z kropką → 308 robi już strona auta) | 0 | 0 |
| Auta na miesiące `/pl/wynajem-na-miesiace/…`, `/en/rent-for-months/…` | 62 (31+31) | 0 | 62 → strona auta we flocie | 0 |
| Dodatki `/pl/dodatki-i-akcesoria/…`, `/en/addons-and-accessories/…` | 80 (40+40) | 0 | 80 → lista dodatków (**decyzja**) | 0 |
| Blog `/pl/blog/…`, `/en/blog/…` | 201 (101+100) | 2 (listingi `/pl/blog`, `/en/blog` – strony CMS) | 0 | **199** – trasa `/[lang]/blog/[slug]` (Worker B) |
| Miasta i lotniska | 39 (23+16) | 0 | 0 | **39** – typ `city`, trasa WP6 |
| Lokalne punkty | 16 (8+8) | 0 | 0 | **16** – typ `local-page`, trasa WP6 |
| **Razem** | **504** | **105** | **145** | **254** |

- **Reguły w module: 48** = 37 dokładnych ścieżek + 11 wzorców (`root-blog-post`, `blog-tags`, `city-wrong-folder`, `long-term-car`, `addon-page` ×2, `promo-code`, `document` ×2, `sale`, `local-folder`).
- **URL bez odpowiednika w nowym froncie: 334** = 254 (blog, miasta, lokalne – ten sam URL, ale trasy jeszcze nie ma) + 80 stron dodatków (nowy front nie ma stron dodatków; proponowany 308 do listy). Dla 254 **nie robimy przekierowań** – URL ma zostać ten sam; blokerem przełączenia domeny jest brak tras.
- Flota: `i18n/routes.ts` ma `FLEET_ROOT = { pl: "flota", en: "fleet", de: "flotte", uk: "avtopark" }` – **PL i EN identyczne ze starą stroną**, slug auta ten sam (`lib/fleet/slug.ts`), więc 0 przekierowań. Wewnętrzna nazwa `/pl/fleet/…` jest już przekierowywana 308 przez `proxy.ts`.

## Decyzje do podjęcia (dyrektor / klient)

1. **Strony dodatków (80 URL)**: 308 → `/pl/dodatki-i-akcesoria` (tak jest w module) czy 410 Gone. 308 na listę Google zwykle traktuje jak soft-404, ale zachowuje część sygnałów i nie psuje linków. Alternatywa: trasa `/[lang]/dodatki-i-akcesoria/[slug]` z danymi RCS (stary front miał `addons-and-accessories/[slug]`).
2. **Auta na miesiące (62 URL)**: 308 → strona auta we flocie (tak jest w module). Warunek: strona auta pokazuje cenę „od”/mies. i CTA do rezerwacji długoterminowej (Worker D). Alternatywa: trasa `/pl/wynajem-na-miesiace/[slug]`, jeśli klient chce osobnych landingów long-term.
3. **Dokumenty** (`/pl/dokumenty/{slug}`, linki z maili i umów do PDF-ów): w module 308 → `/pl/dokumenty`. Zalecam odtworzyć trasę (Route Handler `app/[lang]/dokumenty/[slug]` → 307 do pliku z CMS `regulation`), bo linki w umowach muszą prowadzić do konkretnego PDF.
4. **Sprzedaż aut** (`/pl/sprzedaz-samochodow/{slug}`, typ `sale`): od 24 listopada 2026 nowa strona ma własne strony ogłoszeń pod tym samym adresem (`app/[lang]/sales/[slug]`, w sitemapie). W module zostaje tylko stary folder `/pl/sale/{slug}` → 308 na `/pl/sprzedaz-samochodow/{slug}`. EN `/en/sale/…` bez reguły (brak strony EN).
5. **`/panel_klienta`**: stary cel `https://panel.mobicars.pl`; w module → ten sam panel. Od 22 grudnia 2026 nowy front nie ma stron logowania i rejestracji: `/pl/konto/**`, `/en/account/**`, `/de/konto/**`, `/uk/kabinet/**` też kierują na panel; logowanie zostało tylko w okienku rezerwacji.
6. **Kody promocyjne** `/pl/kod-promocyjny/{kod}` → `/pl/rezerwacja?promo={kod}` (małe litery jak w starym froncie). Potwierdzić, że rezerwacja przyjmuje kod z URL bez dat.
7. **Blog, miasta, lokalne (254 URL)**: muszą działać pod tymi samymi URL przed przełączeniem domeny. Jeśli któraś trasa nie zdąży – tymczasowo **302** (nie 308!) na listing (`/pl/blog`, `/pl/lokalna-wypozyczalnia-samochodow`, `/pl/wynajem-na-dni`), żeby nie utrwalić złego celu.
8. `/en/local-car-rental` (listing EN) zwraca 404 również na starej stronie – bez akcji.

## Jak wpiąć (gdy dyrektor zdecyduje)

Moduł jest czysty (`legacyRedirect(pathname, search) → { destination, status: 308, rule } | null`), więc pasuje do `proxy.ts`:

```ts
// proxy.ts – na samym początku proxy(), PRZED langFromPath/preferredLang:
import { legacyRedirect } from "@/lib/seo/legacy-redirects";

const legacy = legacyRedirect(request.nextUrl.pathname, request.nextUrl.search);
if (legacy) {
  return NextResponse.redirect(new URL(legacy.destination, request.url), legacy.status);
}
```

- **Kolejność ma znaczenie**: przed przekierowaniem językowym (inaczej `/cennik` dostanie najpierw 307 na `/pl/cennik`, czyli dwa skoki i 307 zamiast 308) i przed `resolveFleetPath` (`/en/fleet/i-park-my-own-car-2757` to dodatek, nie auto).
- **Matcher** w `proxy.ts` pomija ścieżki z kropką (`.*\\..*`). Stare URL-e z kropką: auta na miesiące (`…7-os.-4431`), dodatki (`demontaz-3.-rzedu-siedzen-2421`, `podstawka-dla-dziecka-pow.-20-kg-148`) i `/Standardowe-Warunki-Umowy.pdf`. Trzeba dopisać do `config.matcher` (musi być literałem):
  `"/:lang/(wynajem-na-miesiace|rent-for-months|dodatki-i-akcesoria|addons-and-accessories)/:slug*"` oraz `"/Standardowe-Warunki-Umowy.pdf"`.
- Alternatywa: `next.config.ts` → `redirects()` (wygenerowane z modułu). Odradzam: reguła `long-term-car` czyści slug funkcją, a `redirects()` obsługuje tylko wzorce path-to-regexp; dodatkowo `redirects()` daje 308 tylko przy `permanent: true` i nie dekoduje `%C5%BC` tak jak moduł.
- Test: `node --conditions=react-server --import tsx --test lib/seo/legacy-redirects.test.ts` (13 testów). **Nie jest dopisany do `npm test`** w `package.json` – do dopisania przez właściciela `package.json`.
- Po wpięciu sprawdzić curl-em próbkę: `curl -sI localhost:3000/pl/wynajem-na-miesiace/toyota-yaris-1219` → `308 location: /pl/flota/toyota-yaris-1219`.

## Przekierowania dokładne (37, w tym odziedziczone z mobicars-pl)

| Stary URL | Nowy URL | Typ |
|---|---|---|
| `/pl/reservation-1` | `/pl/rezerwacja` | 308 |
| `/pl/reservation-2` | `/pl/rezerwacja` | 308 |
| `/en/reservation-1` | `/en/reservation` | 308 |
| `/en/reservation-2` | `/en/reservation` | 308 |
| `/en/cars` | `/en/fleet` | 308 |
| `/en/fleet/i-park-my-own-car-2757` | `/en/addons-and-accessories` | 308 |
| `/pl/regulations` | `/pl/dokumenty` | 308 |
| `/standardowe-warunki-umowy.pdf` | `/pl/dokumenty` | 308 |
| `/cennik` | `/pl/wynajem-na-dni` | 308 |
| `/pl/cennik` | `/pl/wynajem-na-dni` | 308 |
| `/panel_klienta` | `https://panel.mobicars.pl` | 308 |
| `/samochody-na-sprzedaż` | `/pl/sprzedaz-samochodow` | 308 |
| `/pl/samochody-na-sprzedaż` | `/pl/sprzedaz-samochodow` | 308 |
| `/pl/samochody-na-sprzedaz` | `/pl/sprzedaz-samochodow` | 308 |
| `/pl/wypozyczalnia-samochodow-lotnisko-warszawa` | `/pl/wypozyczalnia-samochodow-warszawa-lotnisko-chopina` | 308 |
| `/pl/wypozyczalnia-samochodow-waroclaw` | `/pl/wypozyczalnia-samochodow-wroclaw` | 308 |
| `/wypozyczalnia-samochodow-wroclaw/cennik` | `/pl/wypozyczalnia-samochodow-wroclaw` | 308 |
| `/wypozyczalnia-samochodow-gdansk/cennik` | `/pl/wypozyczalnia-samochodow-gdansk` | 308 |
| `/wypozyczalnia-samochodow-torun/cennik` | `/pl/wypozyczalnia-samochodow-torun` | 308 |
| `/wypozyczalnia-samochodow-poznan-lawica` | `/pl/wypozyczalnia-samochodow-poznan-lotnisko-lawica` | 308 |
| `/wypozyczalnia-samochodow-lotnisko-modlin` | `/pl/wypozyczalnia-samochodow-warszawa-lotnisko-modlin` | 308 |
| `/car-rental-wroclaw-airport` | `/en/car-rental-wroclaw-copernicus-airport` | 308 |
| `/pl/blog/czy-wynajem-samochodow-na-lotnisku-sie-oplaca` | `/pl/blog/czy-warto-wypozyczyc-samochod-na-lotnisku` | 308 |
| `/pl/blog/czy-warto-wypozyczyc-samochod-na-lotniskua` | `/pl/blog/czy-warto-wypozyczyc-samochod-na-lotnisku` | 308 |
| `/pl/wynajem-dlugoterminowy-dla-firm-czy-to-sie-oplaca` | `/pl/blog/wynajem-dlugoterminowy-dla-firm-czy-to-sie-oplaca` | 308 |
| `/blog/szukaj/tagi/abs` | `/pl/blog/abs-co-to-takiego` | 308 |
| `/blog/szukaj/tagi/samochód elektryczny` | `/pl/wynajem-samochodow-elektrycznych` | 308 |
| `/dodatek/dodatkowy-kierowca-1262` | `/pl/dodatki-i-akcesoria` | 308 |
| `/pl/dodatek/dodatkowy-kierowca-1262` | `/pl/dodatki-i-akcesoria` | 308 |
| `/pl/modern-mokotow` | `/pl/hub-mobilnosci-archicom/modern-mokotow` | 308 |
| `/pl/modern-mokotow-rezerwacja` | `/pl/hub-mobilnosci-archicom/modern-mokotow-rezerwacja` | 308 |
| `/pl/wieza-jezyce-poznan` | `/pl/hub-mobilnosci-archicom/wieza-jezyce-poznan` | 308 |
| `/pl/addons-and-accessories` | `/pl/dodatki-i-akcesoria` | 308 |
| `/pl/cargo` | `/pl/wynajem-samochodow-dostawczych` | 308 |
| `/pl/ev` | `/pl/wynajem-samochodow-elektrycznych` | 308 |
| `/en/cargo` | `/en/van-vehicles-rental` | 308 |
| `/en/ev` | `/en/electric-vehicles-rental` | 308 |

Wzorce: `/x` i `/pl/x` → `/pl/blog/x` dla 8 starych wpisów (`root-blog-post`); `/(pl/)blog/szukaj/tagi/*` → `/pl/blog`; `/pl/(addon|auto|dodatek)/wypozyczalnia-samochodow-*` → `/pl/wypozyczalnia-samochodow-*`; `/pl|en/(kod-promocyjny|promo-code)/{kod}` → rezerwacja z `?promo=`; `/pl/(dokumenty|documents)/*`, `/en/documents/*`, `/pl/(sprzedaz-samochodow|sale)/*` → listy; `/pl/local-car-rental/{slug}` → `/pl/lokalna-wypozyczalnia-samochodow/{slug}`.

## Pełna mapa (504 URL ze starego sitemap.xml)

Kolumna „Cel dziś (dev)” to status nowego frontu dla celu (lub dla starego URL, gdy przekierowania nie ma).

### Strony CMS (36: PL 22, EN 14)

| Stary URL | Nowy URL | Typ | Uzasadnienie | Cel dziś (dev) |
|---|---|---|---|---|
| `/en` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/addons-and-accessories` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/bumobicarshalloween` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/carsharing` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/carsharing-faq` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/carsharing-mobicars-news` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/contact` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/documents` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/electric-vehicles-rental` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/faq` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/promotions` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/rent-for-months` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/rental-for-days` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/van-vehicles-rental` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/archicom-design-days` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/bumobicarshalloween` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/carsharing` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/carsharing-aktualnosci` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/carsharing-faq` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/dodatki-i-akcesoria` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/dokumenty` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/faq` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/hub-mobilnosci-archicom` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/hub-mobilnosci-archicom-ankieta` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/kontakt` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/lokalna-wypozyczalnia-samochodow` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/modern-mokotow` | `/pl/hub-mobilnosci-archicom/modern-mokotow` | 308 | Stary alias / literówka / zmiana ścieżki rodzica; cel rozwiązany do jednego skoku | 200 |
| `/pl/modern-mokotow-rezerwacja` | `/pl/hub-mobilnosci-archicom/modern-mokotow-rezerwacja` | 308 | Stary alias / literówka / zmiana ścieżki rodzica; cel rozwiązany do jednego skoku | 200 |
| `/pl/promocje` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/sprzedaz-samochodow` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/wieza-jezyce-poznan` | `/pl/hub-mobilnosci-archicom/wieza-jezyce-poznan` | 308 | Stary alias / literówka / zmiana ścieżki rodzica; cel rozwiązany do jednego skoku | 200 |
| `/pl/wynajem-na-dni` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/wynajem-na-miesiace` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/wynajem-samochodow-dostawczych` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/wynajem-samochodow-elektrycznych` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |

### Flota (70: PL 35, EN 35)

| Stary URL | Nowy URL | Typ | Uzasadnienie | Cel dziś (dev) |
|---|---|---|---|---|
| `/en/fleet` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/fleet/byd-seal-5-dm-i-6654` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/fleet/citroen-jumper-l3h2-6434` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/fleet/citroen-jumper-l4h2-6306` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/fleet/citroen-jumper-l4h2-automat-6307` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/fleet/dacia-jogger-7-os.-3896` | = ten sam URL (strona auta robi 308 na slug bez kropki) | 308 (już działa) | Stary slug z kropką; `app/[lang]/fleet/[slug]` przekierowuje po id oferty | 200 |
| `/en/fleet/dacia-sandero-stepway-2822` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/fleet/mazda-cx-30-2289` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/fleet/mazda-cx-5-1236` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/fleet/mg-4-4560` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/fleet/mg-hs-4568` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/fleet/mg-hs-ii-4949` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/fleet/nissan-qashqai-4432` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/fleet/nissan-x-trail-7-os.-4431` | = ten sam URL (strona auta robi 308 na slug bez kropki) | 308 (już działa) | Stary slug z kropką; `app/[lang]/fleet/[slug]` przekierowuje po id oferty | 200 |
| `/en/fleet/nowy-peugeot-308-sw-2024-4699` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/fleet/opel-astra-kombi-2097` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/fleet/peugeot-partner-5177` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/fleet/renault-trafic-1238` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/fleet/renault-trafic-6911` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/fleet/skoda-fabia-4457` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/fleet/skoda-kamiq-5196` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/fleet/skoda-octavia-6874` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/fleet/skoda-octavia-kombi-6876` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/fleet/skoda-scala-3897` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/fleet/skoda-scala-automat-4997` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/fleet/skoda-superb-2026-2158` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/fleet/toyota-aygo-1218` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/fleet/toyota-c-hr-1228` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/fleet/toyota-corolla-1226` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/fleet/toyota-corolla-3645` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/fleet/toyota-proace-city-7-os.-automat-5429` | = ten sam URL (strona auta robi 308 na slug bez kropki) | 308 (już działa) | Stary slug z kropką; `app/[lang]/fleet/[slug]` przekierowuje po id oferty | 200 |
| `/en/fleet/toyota-proace-city-verso-7-os.-2147` | = ten sam URL (strona auta robi 308 na slug bez kropki) | 308 (już działa) | Stary slug z kropką; `app/[lang]/fleet/[slug]` przekierowuje po id oferty | 200 |
| `/en/fleet/toyota-rav4-2152` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/fleet/toyota-yaris-1219` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/fleet/toyota-yaris-automat-3092` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/flota` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/flota/byd-seal-5-dm-i-6654` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/flota/citroen-jumper-l3h2-6434` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/flota/citroen-jumper-l4h2-6306` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/flota/citroen-jumper-l4h2-automat-6307` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/flota/dacia-jogger-7-os.-3896` | = ten sam URL (strona auta robi 308 na slug bez kropki) | 308 (już działa) | Stary slug z kropką; `app/[lang]/fleet/[slug]` przekierowuje po id oferty | 200 |
| `/pl/flota/dacia-sandero-stepway-2822` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/flota/mazda-cx-30-2289` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/flota/mazda-cx-5-1236` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/flota/mg-4-4560` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/flota/mg-hs-4568` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/flota/mg-hs-ii-4949` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/flota/nissan-qashqai-4432` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/flota/nissan-x-trail-7-os.-4431` | = ten sam URL (strona auta robi 308 na slug bez kropki) | 308 (już działa) | Stary slug z kropką; `app/[lang]/fleet/[slug]` przekierowuje po id oferty | 200 |
| `/pl/flota/nowy-peugeot-308-sw-2024-4699` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/flota/opel-astra-kombi-2097` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/flota/peugeot-partner-5177` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/flota/renault-trafic-1238` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/flota/renault-trafic-6911` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/flota/skoda-fabia-4457` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/flota/skoda-kamiq-5196` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/flota/skoda-octavia-6874` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/flota/skoda-octavia-kombi-6876` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/flota/skoda-scala-3897` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/flota/skoda-scala-automat-4997` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/flota/skoda-superb-2026-2158` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/flota/toyota-aygo-1218` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/flota/toyota-c-hr-1228` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/flota/toyota-corolla-1226` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/flota/toyota-corolla-3645` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/flota/toyota-proace-city-7-os.-automat-5429` | = ten sam URL (strona auta robi 308 na slug bez kropki) | 308 (już działa) | Stary slug z kropką; `app/[lang]/fleet/[slug]` przekierowuje po id oferty | 200 |
| `/pl/flota/toyota-proace-city-verso-7-os.-2147` | = ten sam URL (strona auta robi 308 na slug bez kropki) | 308 (już działa) | Stary slug z kropką; `app/[lang]/fleet/[slug]` przekierowuje po id oferty | 200 |
| `/pl/flota/toyota-rav4-2152` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/flota/toyota-yaris-1219` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/flota/toyota-yaris-automat-3092` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |

### Auta na miesiące (62: PL 31, EN 31)

| Stary URL | Nowy URL | Typ | Uzasadnienie | Cel dziś (dev) |
|---|---|---|---|---|
| `/en/rent-for-months/byd-seal-5-dm-i-6654` | `/en/fleet/byd-seal-5-dm-i-6654` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/en/rent-for-months/citroen-jumper-l4h2-6306` | `/en/fleet/citroen-jumper-l4h2-6306` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/en/rent-for-months/dacia-jogger-7-os.-3896` | `/en/fleet/dacia-jogger-7-os-3896` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 (strona auta) |
| `/en/rent-for-months/dacia-sandero-stepway-2822` | `/en/fleet/dacia-sandero-stepway-2822` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/en/rent-for-months/mazda-cx-30-2289` | `/en/fleet/mazda-cx-30-2289` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/en/rent-for-months/mazda-cx-5-1236` | `/en/fleet/mazda-cx-5-1236` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/en/rent-for-months/mg-4-4560` | `/en/fleet/mg-4-4560` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/en/rent-for-months/mg-hs-4568` | `/en/fleet/mg-hs-4568` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/en/rent-for-months/mg-hs-ii-4949` | `/en/fleet/mg-hs-ii-4949` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/en/rent-for-months/nissan-qashqai-4432` | `/en/fleet/nissan-qashqai-4432` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/en/rent-for-months/nissan-x-trail-7-os.-4431` | `/en/fleet/nissan-x-trail-7-os-4431` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 (strona auta) |
| `/en/rent-for-months/nowy-peugeot-308-sw-2024-4699` | `/en/fleet/nowy-peugeot-308-sw-2024-4699` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/en/rent-for-months/opel-astra-kombi-2097` | `/en/fleet/opel-astra-kombi-2097` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/en/rent-for-months/peugeot-partner-5177` | `/en/fleet/peugeot-partner-5177` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/en/rent-for-months/renault-trafic-1238` | `/en/fleet/renault-trafic-1238` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/en/rent-for-months/skoda-fabia-4457` | `/en/fleet/skoda-fabia-4457` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/en/rent-for-months/skoda-kamiq-5196` | `/en/fleet/skoda-kamiq-5196` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/en/rent-for-months/skoda-octavia-6874` | `/en/fleet/skoda-octavia-6874` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/en/rent-for-months/skoda-octavia-kombi-6876` | `/en/fleet/skoda-octavia-kombi-6876` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/en/rent-for-months/skoda-scala-3897` | `/en/fleet/skoda-scala-3897` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/en/rent-for-months/skoda-scala-automat-4997` | `/en/fleet/skoda-scala-automat-4997` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/en/rent-for-months/skoda-superb-2026-2158` | `/en/fleet/skoda-superb-2026-2158` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/en/rent-for-months/toyota-aygo-1218` | `/en/fleet/toyota-aygo-1218` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/en/rent-for-months/toyota-c-hr-1228` | `/en/fleet/toyota-c-hr-1228` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/en/rent-for-months/toyota-corolla-1226` | `/en/fleet/toyota-corolla-1226` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/en/rent-for-months/toyota-corolla-3645` | `/en/fleet/toyota-corolla-3645` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/en/rent-for-months/toyota-proace-city-7-os.-automat-5429` | `/en/fleet/toyota-proace-city-7-os-automat-5429` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 (strona auta) |
| `/en/rent-for-months/toyota-proace-city-verso-7-os.-2147` | `/en/fleet/toyota-proace-city-verso-7-os-2147` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 (strona auta) |
| `/en/rent-for-months/toyota-rav4-2152` | `/en/fleet/toyota-rav4-2152` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/en/rent-for-months/toyota-yaris-1219` | `/en/fleet/toyota-yaris-1219` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/en/rent-for-months/toyota-yaris-automat-3092` | `/en/fleet/toyota-yaris-automat-3092` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/pl/wynajem-na-miesiace/byd-seal-5-dm-i-6654` | `/pl/flota/byd-seal-5-dm-i-6654` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/pl/wynajem-na-miesiace/citroen-jumper-l4h2-6306` | `/pl/flota/citroen-jumper-l4h2-6306` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/pl/wynajem-na-miesiace/dacia-jogger-7-os.-3896` | `/pl/flota/dacia-jogger-7-os-3896` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 (strona auta) |
| `/pl/wynajem-na-miesiace/dacia-sandero-stepway-2822` | `/pl/flota/dacia-sandero-stepway-2822` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/pl/wynajem-na-miesiace/mazda-cx-30-2289` | `/pl/flota/mazda-cx-30-2289` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/pl/wynajem-na-miesiace/mazda-cx-5-1236` | `/pl/flota/mazda-cx-5-1236` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/pl/wynajem-na-miesiace/mg-4-4560` | `/pl/flota/mg-4-4560` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/pl/wynajem-na-miesiace/mg-hs-4568` | `/pl/flota/mg-hs-4568` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/pl/wynajem-na-miesiace/mg-hs-ii-4949` | `/pl/flota/mg-hs-ii-4949` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/pl/wynajem-na-miesiace/nissan-qashqai-4432` | `/pl/flota/nissan-qashqai-4432` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/pl/wynajem-na-miesiace/nissan-x-trail-7-os.-4431` | `/pl/flota/nissan-x-trail-7-os-4431` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 (strona auta) |
| `/pl/wynajem-na-miesiace/nowy-peugeot-308-sw-2024-4699` | `/pl/flota/nowy-peugeot-308-sw-2024-4699` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/pl/wynajem-na-miesiace/opel-astra-kombi-2097` | `/pl/flota/opel-astra-kombi-2097` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/pl/wynajem-na-miesiace/peugeot-partner-5177` | `/pl/flota/peugeot-partner-5177` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/pl/wynajem-na-miesiace/renault-trafic-1238` | `/pl/flota/renault-trafic-1238` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/pl/wynajem-na-miesiace/skoda-fabia-4457` | `/pl/flota/skoda-fabia-4457` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/pl/wynajem-na-miesiace/skoda-kamiq-5196` | `/pl/flota/skoda-kamiq-5196` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/pl/wynajem-na-miesiace/skoda-octavia-6874` | `/pl/flota/skoda-octavia-6874` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/pl/wynajem-na-miesiace/skoda-octavia-kombi-6876` | `/pl/flota/skoda-octavia-kombi-6876` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/pl/wynajem-na-miesiace/skoda-scala-3897` | `/pl/flota/skoda-scala-3897` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/pl/wynajem-na-miesiace/skoda-scala-automat-4997` | `/pl/flota/skoda-scala-automat-4997` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/pl/wynajem-na-miesiace/skoda-superb-2026-2158` | `/pl/flota/skoda-superb-2026-2158` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/pl/wynajem-na-miesiace/toyota-aygo-1218` | `/pl/flota/toyota-aygo-1218` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/pl/wynajem-na-miesiace/toyota-c-hr-1228` | `/pl/flota/toyota-c-hr-1228` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/pl/wynajem-na-miesiace/toyota-corolla-1226` | `/pl/flota/toyota-corolla-1226` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/pl/wynajem-na-miesiace/toyota-corolla-3645` | `/pl/flota/toyota-corolla-3645` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/pl/wynajem-na-miesiace/toyota-proace-city-7-os.-automat-5429` | `/pl/flota/toyota-proace-city-7-os-automat-5429` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 (strona auta) |
| `/pl/wynajem-na-miesiace/toyota-proace-city-verso-7-os.-2147` | `/pl/flota/toyota-proace-city-verso-7-os-2147` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 (strona auta) |
| `/pl/wynajem-na-miesiace/toyota-rav4-2152` | `/pl/flota/toyota-rav4-2152` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/pl/wynajem-na-miesiace/toyota-yaris-1219` | `/pl/flota/toyota-yaris-1219` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |
| `/pl/wynajem-na-miesiace/toyota-yaris-automat-3092` | `/pl/flota/toyota-yaris-automat-3092` | 308 | Brak osobnej strony auta „na miesiące”; ta sama oferta (id RCS) ma stronę auta we flocie z ceną od/mies.; slug oczyszczony z kropek (bez drugiego skoku) | 200 |

### Dodatki i akcesoria (80: PL 40, EN 40)

| Stary URL | Nowy URL | Typ | Uzasadnienie | Cel dziś (dev) |
|---|---|---|---|---|
| `/en/addons-and-accessories/apteczka-155` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/bagaznik-na-4-rowery-na-hak-314` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/bagaznik-na-dach-belki-319` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/bezprzewodowy-carplay-android-auto-2754` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/box-dachowy-430-l-175-cm-1041` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/demontaz-3.-rzedu-siedzen-2421` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/dodatkowy-kierowca-703` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/fotelik-0-13-kg-(kolyska)-146` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/fotelik-15-36-kg-z-isofix-745` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/fotelik-9-36kg-147` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/gwarancja-zarezerwowanego-modelu-3765` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/kabel-usb-c-do-ladowania-i-android-auto-663` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/kajak-2-3-osobowy-(pompowany)-712` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/kamizelka-odblaskowa-154` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/karta-paliwowa-do-pojazdu-1410` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/kontrola-gps-pojazdu-z-raportami-1409` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/ladowarka-typ-2-typ-2-2664` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/ochrona-komfort-1005` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/ochrona-premium-1006` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/ochrona-standard-2887` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/odbiore-i-zwroce-bezobslugowo-aplikacja-1643` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/pelny-bak-na-start-(benzyna)-3758` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/pelny-bak-na-start-(gaz)-3760` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/pelny-bak-na-start-1037` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/pelny-bak-na-start-2908` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/pelny-bak-na-start-2909` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/pelny-bak-na-start-2910` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/podstawka-dla-dziecka-pow.-20-kg-148` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/pozostawie-wlasne-auto-podczas-wynajmu-2757` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/przenosna-ladowarka-do-auta-elektrycznego-230v-3831` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/przenosna-ladowarka-do-auta-elektrycznego-400v-+-230v-2663` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/sup-deska-do-plywania-741` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/uchwyt-na-telefon-662` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/wyjazd-za-granice-strefa-1-(dlugoterminowy)-2995` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/wyjazd-za-granice-strefa-1-(limit-400-km-doba)-1007` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/wyjazd-za-granice-strefa-2-(dlugoterminowy)-2994` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/wyjazd-za-granice-strefa-2-(limit-400-km-doba)-1008` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/wyjazd-za-granice-strefa-3-(dlugoterminowy)-2996` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/wyjazd-za-granice-strefa-3-(limit-400-km-doba)-2886` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/en/addons-and-accessories/zwracam-brudne-auto-1010` | `/en/addons-and-accessories` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/apteczka-155` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/bagaznik-na-4-rowery-na-hak-314` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/bagaznik-na-dach-belki-319` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/bezprzewodowy-carplay-android-auto-2754` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/box-dachowy-430-l-175-cm-1041` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/demontaz-3.-rzedu-siedzen-2421` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/dodatkowy-kierowca-703` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/fotelik-0-13-kg-(kolyska)-146` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/fotelik-15-36-kg-z-isofix-745` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/fotelik-9-36kg-147` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/gwarancja-zarezerwowanego-modelu-3765` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/kabel-usb-c-do-ladowania-i-android-auto-663` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/kajak-2-3-osobowy-(pompowany)-712` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/kamizelka-odblaskowa-154` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/karta-paliwowa-do-pojazdu-1410` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/kontrola-gps-pojazdu-z-raportami-1409` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/ladowarka-typ-2-typ-2-2664` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/ochrona-komfort-1005` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/ochrona-premium-1006` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/ochrona-standard-2887` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/odbiore-i-zwroce-bezobslugowo-aplikacja-1643` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/pelny-bak-na-start-(benzyna)-3758` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/pelny-bak-na-start-(gaz)-3760` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/pelny-bak-na-start-1037` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/pelny-bak-na-start-2908` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/pelny-bak-na-start-2909` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/pelny-bak-na-start-2910` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/podstawka-dla-dziecka-pow.-20-kg-148` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/pozostawie-wlasne-auto-podczas-wynajmu-2757` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/przenosna-ladowarka-do-auta-elektrycznego-230v-3831` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/przenosna-ladowarka-do-auta-elektrycznego-400v-+-230v-2663` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/sup-deska-do-plywania-741` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/uchwyt-na-telefon-662` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/wyjazd-za-granice-strefa-1-(dlugoterminowy)-2995` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/wyjazd-za-granice-strefa-1-(limit-400-km-doba)-1007` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/wyjazd-za-granice-strefa-2-(dlugoterminowy)-2994` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/wyjazd-za-granice-strefa-2-(limit-400-km-doba)-1008` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/wyjazd-za-granice-strefa-3-(dlugoterminowy)-2996` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/wyjazd-za-granice-strefa-3-(limit-400-km-doba)-2886` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |
| `/pl/dodatki-i-akcesoria/zwracam-brudne-auto-1010` | `/pl/dodatki-i-akcesoria` | 308 | Nowy front nie ma stron pojedynczych dodatków (dodatki są w kroku rezerwacji); najbliższa treść: strona CMS z listą dodatków. DECYZJA: zaakceptować (ryzyko soft-404) albo 410 | 200 |

### Blog (201: PL 101, EN 100)

| Stary URL | Nowy URL | Typ | Uzasadnienie | Cel dziś (dev) |
|---|---|---|---|---|
| `/en/blog` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/en/blog/24-hour-car-rental-in-wroclaw-a-car-available-at-any-time-of-the-day-or-night` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/abs-what-is-it` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/are-road-signs-required-on-internal-roads` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/autumn-car-rental-promotion-what-is-worth-knowing` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/autumn-promotion` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/can-a-rental-car-be-driven-by-multiple-drivers` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/can-car-rental-be-included-in-company-expenses` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/can-you-drive-a-rental-car-abroad` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/can-you-drive-in-the-left-lane-all-the-time` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/car-for-new-year-s-eve-does-last-minute-car-rental-make-sense` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/car-hire-at-krakow-airport-a-complete-guide-for-travelers` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/car-hire-at-warsaw-airport-a-complete-guide-for-travelers` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/car-on-rent-in-poland-how-it-works-costs-and-best-options-in-warsaw` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/car-rental-at-warsaw-airport-how-to-rent-a-car-at-okecie-and-modlin-guide` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/car-rental-for-a-business-trip` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/car-rental-for-a-business-trip-a-guide-for-companies` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/car-rental-for-a-long-weekend-what-do-you-need-to-know` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/car-rental-for-a-weekend-in-warsaw` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/car-rental-for-the-christmas-how-to-book-a-car-in-advance-and-avoid-problems` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/car-rental-for-vacation-how-not-to-overpay` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/car-rental-for-vacation-why-is-it-worth-it` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/car-rental-in-poland-everything-you-need-to-know-before-renting-a-car-in-2025` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/car-rental-in-warsaw-wroclaw-or-krakow-where-is-it-cheapest` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/car-rental-seaside-mazury-lakes-poland` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/car-rental-this-is-what-you-need-to-remember` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/car-rental-with-the-possibility-of-extension` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/cheap-car-rental-7-ways-to-save` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/deposit-free-car-rental-in-warsaw-how-to-rent-a-car-without-a-down-payment` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/do-pedestrians-always-have-priority-on-pedestrian-crossings` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/do-speed-cameras-take-a-picture-from-behind-how-will-new-devices-work-in-2026` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/electric-car-rental-what-are-the-advantages-and-disadvantages` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/how-and-when-to-use-car-lights` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/how-do-adas-systems-work-in-a-modern-car` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/how-do-car-rental-companies-cheat` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/how-does-car-rental-work` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/how-much-does-it-cost-to-rent-a-car-and-what-influences-its-price` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/how-much-does-it-cost-to-rent-a-car-the-complete-price-guide` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/how-not-to-be-afraid-to-drive-in-a-foreign-city` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/how-to-choose-a-car-for-the-city-a-practical-guide` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/how-to-drive-economically` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/how-to-prepare-for-an-autumn-car-trip` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/how-to-rent-a-car-cheaply-and-quickly-10-tips` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/how-to-use-the-handbrake-correctly-in-modern-cars` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/internal-road-traffic-and-residential-zone` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/is-a-minibus-a-passenger-car-or-a-truck-in-poland` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/is-it-necessary-to-use-your-turn-signal-at-a-roundabout` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/is-it-worth-renting-a-car-at-the-airport` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/is-it-worth-renting-an-suv-for-fall-advantages-for-wet-and-slippery-roads` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/is-it-worth-renting-an-suv-for-your-vacation` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/is-renting-a-car-worth-it-why-is-it-worth-renting-a-car` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/liability-for-a-rented-car-the-most-important-information` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/long-term-car-rental-for-individuals-what-conditions-must-be-met` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/long-term-rental-for-companies-is-it-worth-it` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/nk-celje-legia-warszawa-football-excitement-in-slovenia-and-a-mobi-cars-promotion-for-transportation` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/november-promotion-2017` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/presidential-elections-2025-who-will-win-or-maybe-you-will-win-vacations-with-mobi-cars` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/rental-car-accident-what-to-do` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/renter-s-liability-and-car-insurance-what-is-the-excess-and-how-does-full-ac-work-in-a-rental-car` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/renting-a-bus-for-vacation-is-it-a-good-idea` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/renting-a-car-at-the-airport-in-wroclaw-a-practical-guide-for-travellers` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/renting-a-car-for-your-vacation-how-to-choose-how-much-it-costs-and-what-to-watch-out-for-guide` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/renting-a-car-in-winter-what-should-you-pay-attention-to-to-ensure-a-safe-and-comfortable-trip` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/renting-a-car-or-buying-one-which-is-more-profitable` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/renting-a-car-without-a-deposit-in-warsaw-is-it-really-worth-it` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/returning-a-car-to-the-rental-company-what-to-remember` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/road-trip-europe-italy-croatia-germany` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/speed-limits-in-poland` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/suv-or-hatchback-which-is-better-for-everyday-use` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/the-best-cars-for-a-family-trip-top-10-2025-ranking` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/the-history-of-the-toyota-brand` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/the-largest-christmas-markets-in-poland-where-is-it-worth-going-by-car` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/tire-pressure-warning-light-what-to-do-when-it-comes-on` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/top-10-places-in-poland-for-a-holiday-trip-by-car` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/types-of-hybrid-cars` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/wedding-car-rental-how-much-does-it-cost-and-which-car-to-choose` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/weekend-city-break-what-is-it-and-how-to-prepare-for-it` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/what-are-the-car-classes-and-how-to-check-them` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/what-are-the-terms-and-conditions-for-renting-a-car-who-can-rent-a-car` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/what-car-accessories-should-you-choose-when-renting` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/what-do-the-symbols-on-tires-mean-speed-index-load-capacity-a-guide` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/what-is-aquaplaning-and-how-to-avoid-it-how-to-avoid-water-skidding` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/what-is-worth-having-and-what-is-a-must-have-in-your-car` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/what-is-worth-seeing-in-legionowo-and-the-surrounding-area-by-rented-car` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/what-must-a-car-rental-agreement-include` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/what-s-it-like-renting-a-car-at-wroclaw-airport-a-practical-guide-for-travelers` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/what-to-do-when-your-car-stops-working-breakdown-on-the-road-step-by-step` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/what-to-look-for-when-renting-a-car` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/what-to-pack-for-a-car-trip-checklist` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/what-to-see-in-katowice-10-most-interesting-attractions` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/what-to-see-in-krakow-tourist-guide` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/what-to-see-in-lodz-the-biggest-tourist-attractions` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/when-is-it-worth-renting-a-car-cost-calculation` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/which-car-to-choose-buyer-s-guide` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/which-city-car-should-i-choose-from-the-rental-offer` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/which-family-car-to-rent-for-a-trip` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/winter-break-2026-dates-in-the-voivodeships-and-ideas-for-winter-trips` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/winter-school-holidays-2027-poland-dates-by-region` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/winter-tyres-mandatory-poland-europe` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/en/blog/wroclaw-airport-closed-what-now-a-practical-guide-to-getting-there-from-other-airports-and-by-rail` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog` | = ten sam URL | — | Ta sama ścieżka w nowym froncie (200) | 200 |
| `/pl/blog/abs-co-to-takiego` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/auto-na-sylwestra-czy-wynajem-samochodu-na-ostatnia-chwile-ma-sens` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/co-musi-zawierac-umowa-najmu-samochodu` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/co-oznaczaja-symbole-na-oponach-indeks-predkosci-nosnosci-przewodnik` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/co-to-jest-aquaplaning-i-jak-sie-zachowac-jak-uniknac-poslizgu-na-wodzie` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/co-warto-a-co-trzeba-miec-w-samochodzie` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/co-warto-zobaczyc-w-legionowie-i-okolicach-wynajetym-autem` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/co-zabrac-w-podroz-samochodem-lista` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/co-zobaczyc-w-katowicach-10-najciekawszych-atrakcji` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/co-zobaczyc-w-krakowie-przewodnik-dla-turysty` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/co-zobaczyc-w-lodzi-najwieksze-atrakcje-turystyczne` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/co-zrobic-gdy-auto-odmowi-posluszenstwa-awaria-w-trasie-krok-po-kroku` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/czy-bus-to-samochod-osobowy-czy-ciezarowy` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/czy-fotoradar-robi-zdjecie-od-tylu-jak-dzialaja-nowe-urzadzenia-w-2026-roku` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/czy-mozna-jechac-lewym-pasem-caly-czas` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/czy-na-drodze-wewnetrznej-obowiazuja-znaki-drogowe` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/czy-pieszy-zawsze-ma-pierwszenstwo-na-pasach` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/czy-trzeba-wlaczac-kierunkowskaz-na-rondzie` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/czy-warto-wynajac-suv-a-na-jesien-zalety-na-mokre-i-sliskie-drogi` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/czy-warto-wynajac-suv-a-na-urlop` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/czy-warto-wypozyczyc-samochod-na-lotnisku` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/czy-wynajem-samochodu-mozna-wliczyc-w-koszty-firmy` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/czy-wynajem-samochodu-sie-oplaca-dlaczego-warto-wynajac-auto` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/czy-wynajety-samochod-moze-prowadzic-wielu-kierowcow` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/czy-wypozyczonym-autem-mozna-jechac-za-granice` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/droga-wewnetrzna-strefa-ruchu-zamieszkania` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/ferie-zimowe-2026-terminy-w-wojewodztwach-i-pomysly-na-zimowe-wyjazdy` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/ferie-zimowe-2027-terminy-w-wojewodztwach-i-pomysly-na-zimowe-wyjazdy` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/historia-marki-toyota` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/ile-kosztuje-wynajem-samochodu-i-co-wplywa-na-jego-cene` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/ile-kosztuje-wynajem-samochodu-pelny-przewodnik-po-cenach` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/jak-dziala-wypozyczalnia-samochodow` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/jak-dzialaja-systemy-adas-w-nowoczesnym-aucie` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/jak-jezdzic-ekonomicznie` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/jak-nie-bac-sie-jezdzic-samochodem-po-obcym-miescie` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/jak-oszukuja-wypozyczalnie-samochodow` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/jak-poprawnie-uzywac-hamulca-recznego-w-nowoczesnych-samochodach` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/jak-przygotowac-sie-do-jesiennej-podrozy-samochodem` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/jak-wybrac-samochod-do-miasta-praktyczny-przewodnik` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/jak-wyglada-wynajem-samochodu-na-lotnisku-we-wroclawiu-praktyczny-przewodnik-dla-podroznych` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/jak-wypozyczyc-samochod-tanio-szybko-10-porad` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/jaki-samochod-do-miasta-wybrac-z-oferty-wynajmu` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/jaki-samochod-rodzinny-wynajac-na-wyjazd` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/jakie-auto-wybrac-poradnik-kupujacego` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/jakie-sa-klasy-samochodow-i-jak-je-sprawdzic` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/jakie-sa-warunki-wynajmu-samochodu-kto-moze-wynajac-auto` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/jesienna-promocja` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/jesienna-promocja-na-wynajem-samochodow-co-warto-wiedziec` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/kiedy-wynajem-samochodu-sie-oplaca-kalkulacja-kosztow` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/kontrolka-cisnienia-opon-co-zrobic-gdy-sie-zaswieci` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/na-co-zwrocic-uwage-przy-wynajmie-samochodu` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/na-jakie-akcesoria-do-samochodu-zdecydowac-sie-przy-wynajmie` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/najlepsze-auta-na-wyjazd-z-rodzina-ranking-top-10-2025` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/najwieksze-jarmarki-bozonarodzeniowe-w-polsce-gdzie-warto-pojechac-samochodem` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/nk-celje-legia-warszawa-pilkarskie-emocje-w-slowenii-i-promocja-mobi-cars-na-dojazd` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/odpowiedzialnosc-najemcy-a-ubezpieczenie-samochodu-co-to-jest-udzial-wlasny-i-jak-dziala-pelne-ac-w-wypozyczalni` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/odpowiedzialnosc-za-wypozyczone-auto-najwazniejsze-informacje` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/ograniczenia-predkosci-w-polsce` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/opony-zimowe-obowiazek-w-polsce-i-w-europie` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/promocja-listopadowa-2017` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/suv-czy-hatchback-co-lepiej-sprawdzi-sie-na-co-dzien` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/swiatla-w-samochodzie` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/tani-wynajem-samochodu-7-sposobow-na-oszczednosc` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/taryfikator-mandatow-2026-czy-wzrosly-kary-za-wykroczenia-drogowe` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/top-10-miejsc-w-polsce-na-wakacyjny-wyjazd-samochodem` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/typy-samochodow-hybrydowych` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/wakacje-samochodem-przez-europe` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/weekendowy-city-break-co-to-jest-i-jak-sie-do-niego-przygotowac` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/wybory-prezydenckie-2025-kto-wygra-a-moze-to-ty-wygrasz-wakacje-z-mobicars` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/wynajem-aut-bez-kaucji-w-warszawie-jak-wypozyczyc-samochod-bez-depozytu` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/wynajem-aut-elektrycznych-jakie-sa-wady-i-zalety` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/wynajem-auta-na-delegacje-poradnik-dla-firm` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/wynajem-auta-na-dlugi-weekend-co-musisz-wiedziec` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/wynajem-auta-na-lotnisku-w-warszawie-jak-wypozyczyc-samochod-na-okeciu-i-w-modlinie-poradnik` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/wynajem-auta-na-wakacje-jak-nie-przeplacic` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/wynajem-auta-na-wakacje-jak-wybrac-ile-kosztuje-i-na-co-uwazac-poradnik` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/wynajem-auta-nad-morze-mazury` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/wynajem-auta-w-warszawie-wroclawiu-czy-krakowie-gdzie-najtaniej` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/wynajem-auta-zima-na-co-uwazac-by-podroz-byla-bezpieczna-i-komfortowa` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/wynajem-busa-na-wakacje-czy-to-dobry-pomysl` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/wynajem-dlugoterminowy-auta-dla-osob-fizycznych-jakie-warunki-trzeba-spelnic` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/wynajem-dlugoterminowy-dla-firm-czy-to-sie-oplaca` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/wynajem-samochodow-kompleksowy-przewodnik` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/wynajem-samochodow-o-tym-musisz-pamietac` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/wynajem-samochodow-w-polsce-wszystko-co-musisz-wiedziec-przed-wypozyczeniem-samochodu-w-2025-roku` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/wynajem-samochodu-a-zakup-co-sie-bardziej-oplaca` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/wynajem-samochodu-bez-kaucji-w-warszawie-czy-to-naprawde-sie-oplaca` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/wynajem-samochodu-do-slubu-ile-kosztuje-i-jakie-auto-wybrac` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/wynajem-samochodu-na-lotnisku-w-krakowie-kompletny-przewodnik-dla-podroznych` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/wynajem-samochodu-na-lotnisku-w-warszawie-kompletny-przewodnik-dla-podroznych` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/wynajem-samochodu-na-lotnisku-we-wroclawiu-praktyczny-poradnik-dla-podroznych` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/wynajem-samochodu-na-swieta-bozego-narodzenia-jak-zarezerwowac-auto-wczesniej-i-uniknac-problemow` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/wynajem-samochodu-na-wakacje-dlaczego-warto` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/wynajem-samochodu-na-weekend-w-warszawie` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/wynajem-samochodu-na-wyjazd-sluzbowy` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/wynajem-samochodu-z-mozliwoscia-przedluzenia` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/wypadek-samochodem-z-wypozyczalni-co-zrobic` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/wypozyczalnia-samochodow-24-h-we-wroclawiu-auto-dostepne-o-kazdej-porze-dnia-i-nocy` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/zamkniete-lotnisko-we-wroclawiu-co-teraz-praktyczny-przewodnik-dojazdu-z-innych-lotnisk-i-koleja` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |
| `/pl/blog/zwrot-samochodu-do-wypozyczalni-o-czym-pamietac` | = ten sam URL | — (wymaga trasy) | Trasa `/[lang]/blog/[slug]` w budowie (Worker B); dziś 404 | 404 |

### Miasta i lotniska (39: PL 23, EN 16)

| Stary URL | Nowy URL | Typ | Uzasadnienie | Cel dziś (dev) |
|---|---|---|---|---|
| `/en/car-rental-gdansk` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/en/car-rental-katowice` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/en/car-rental-katowice-airport-pyrzowice` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/en/car-rental-kielce` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/en/car-rental-krakow` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/en/car-rental-krakow-balice-airport` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/en/car-rental-legionowo` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/en/car-rental-lodz` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/en/car-rental-lublin` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/en/car-rental-radom` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/en/car-rental-radom-airport` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/en/car-rental-warsaw` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/en/car-rental-warsaw-chopin-airport` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/en/car-rental-warsaw-modlin-airport` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/en/car-rental-wroclaw` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/en/car-rental-wroclaw-copernicus-airport` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/pl/wypozyczalnia-samochodow-gdansk` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/pl/wypozyczalnia-samochodow-katowice` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/pl/wypozyczalnia-samochodow-katowice-lotnisko-pyrzowice` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/pl/wypozyczalnia-samochodow-kielce` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/pl/wypozyczalnia-samochodow-krakow` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/pl/wypozyczalnia-samochodow-krakow-lotnisko-balice` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/pl/wypozyczalnia-samochodow-legionowo` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/pl/wypozyczalnia-samochodow-lodz` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/pl/wypozyczalnia-samochodow-lodz-lotnisko-reymonta` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/pl/wypozyczalnia-samochodow-lotnisko-radom` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/pl/wypozyczalnia-samochodow-lublin` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/pl/wypozyczalnia-samochodow-poznan` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/pl/wypozyczalnia-samochodow-poznan-lotnisko-lawica` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/pl/wypozyczalnia-samochodow-radom` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/pl/wypozyczalnia-samochodow-rzeszow` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/pl/wypozyczalnia-samochodow-rzeszow-lotnisko-jasionka` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/pl/wypozyczalnia-samochodow-serock` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/pl/wypozyczalnia-samochodow-torun` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/pl/wypozyczalnia-samochodow-warszawa` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/pl/wypozyczalnia-samochodow-warszawa-lotnisko-chopina` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/pl/wypozyczalnia-samochodow-warszawa-lotnisko-modlin` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/pl/wypozyczalnia-samochodow-wroclaw` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |
| `/pl/wypozyczalnia-samochodow-wroclaw-lotnisko-kopernika` | = ten sam URL | — (wymaga trasy) | Typ CMS `city`, brak trasy w nowym froncie (WP6); dziś 404 | 404 |

### Lokalne punkty (local-car-rental) (16: PL 8, EN 8)

| Stary URL | Nowy URL | Typ | Uzasadnienie | Cel dziś (dev) |
|---|---|---|---|---|
| `/en/local-car-rental/legionowo-center` | = ten sam URL | — (wymaga trasy) | Typ CMS `local-page`, brak trasy (WP6); dziś 404 | 404 |
| `/en/local-car-rental/warsaw-bemowo` | = ten sam URL | — (wymaga trasy) | Typ CMS `local-page`, brak trasy (WP6); dziś 404 | 404 |
| `/en/local-car-rental/warsaw-bialoleka` | = ten sam URL | — (wymaga trasy) | Typ CMS `local-page`, brak trasy (WP6); dziś 404 | 404 |
| `/en/local-car-rental/warsaw-bielany` | = ten sam URL | — (wymaga trasy) | Typ CMS `local-page`, brak trasy (WP6); dziś 404 | 404 |
| `/en/local-car-rental/warsaw-mokotow` | = ten sam URL | — (wymaga trasy) | Typ CMS `local-page`, brak trasy (WP6); dziś 404 | 404 |
| `/en/local-car-rental/wroclaw-downtown` | = ten sam URL | — (wymaga trasy) | Typ CMS `local-page`, brak trasy (WP6); dziś 404 | 404 |
| `/en/local-car-rental/wroclaw-krzyki` | = ten sam URL | — (wymaga trasy) | Typ CMS `local-page`, brak trasy (WP6); dziś 404 | 404 |
| `/en/local-car-rental/wroclaw-old-town` | = ten sam URL | — (wymaga trasy) | Typ CMS `local-page`, brak trasy (WP6); dziś 404 | 404 |
| `/pl/lokalna-wypozyczalnia-samochodow/legionowo-centrum` | = ten sam URL | — (wymaga trasy) | Typ CMS `local-page`, brak trasy (WP6); dziś 404 | 404 |
| `/pl/lokalna-wypozyczalnia-samochodow/warszawa-bemowo` | = ten sam URL | — (wymaga trasy) | Typ CMS `local-page`, brak trasy (WP6); dziś 404 | 404 |
| `/pl/lokalna-wypozyczalnia-samochodow/warszawa-bialoleka` | = ten sam URL | — (wymaga trasy) | Typ CMS `local-page`, brak trasy (WP6); dziś 404 | 404 |
| `/pl/lokalna-wypozyczalnia-samochodow/warszawa-bielany` | = ten sam URL | — (wymaga trasy) | Typ CMS `local-page`, brak trasy (WP6); dziś 404 | 404 |
| `/pl/lokalna-wypozyczalnia-samochodow/warszawa-mokotow` | = ten sam URL | — (wymaga trasy) | Typ CMS `local-page`, brak trasy (WP6); dziś 404 | 404 |
| `/pl/lokalna-wypozyczalnia-samochodow/wroclaw-krzyki` | = ten sam URL | — (wymaga trasy) | Typ CMS `local-page`, brak trasy (WP6); dziś 404 | 404 |
| `/pl/lokalna-wypozyczalnia-samochodow/wroclaw-srodmiescie` | = ten sam URL | — (wymaga trasy) | Typ CMS `local-page`, brak trasy (WP6); dziś 404 | 404 |
| `/pl/lokalna-wypozyczalnia-samochodow/wroclaw-stare-miasto` | = ten sam URL | — (wymaga trasy) | Typ CMS `local-page`, brak trasy (WP6); dziś 404 | 404 |
