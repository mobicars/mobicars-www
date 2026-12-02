# Poprawki treści miast i punktów – zakres, braki, pytania do klienta

2026-11-13 · Worker C · skrypt `mobicars-cms/scripts/fix-city-copy.js`, reguły `mobicars-cms/scripts/lib/city-copy-rules.js`, diff dry-run: `cities-copy-diff.md`.

## Stan

- **Dry-run, w bazie nic nie zmieniono.** 55 wpisów (city i local-page, pl i en). Zmiany w 51 wpisach, 325 zmian. Każda reguła trafiła co najmniej raz. Wszystkie 51 wpisów mają draft = published, więc `--apply` je opublikuje.
- Zmieniane tylko `blocks` i `seo`. Stare `components` (mobicars-pl) nietknięte.
- Sprawdzone na zrzucie bazy:
  - idempotencja: druga runda reguł daje 0 zmian;
  - bilans znaczników HTML: każde zmienione pole ma tyle samo otwartych i zamkniętych tagów co przed zmianą;
  - limity pól z CMS dotrzymane.
- Ponad miękkie limity SEO wychodzą 3 tytuły lotnisk PL (72–74 znaki; poprzednie miały ok. 77) i opis EN Katowice (173 znaki). W CMS nie ma limitu.
- `--apply` dopiero po akceptacji DK. Przed nim kopia `mobicars-cms/.tmp/data.db`.

## Co obejmuje (priorytety DK)

1. **Kaucja:**
   - K1–K13 dokładnie wg audytu;
   - EN „deposit” w znaczeniu zaliczki → „advance payment (15%, min. PLN 100)” na 7 stronach punktów EN;
   - „No security deposit or deposit” → „No deposit required” (Gdańsk EN);
   - „Brak kaucji*” i „(szczegóły w FAQ)” na Bemowie i Bielanach → „Brak kaucji” / „Płacisz tylko za wynajem”, jak na pozostałych stronach (decyzja użytkownika: bez wyjątków).
2. **Fakty i regulamin:**
   - błędy faktów: S2 Krzemieniec → Przemyśl; S4 Balice → Ławica; S5 „Cracow”; S15 jeden terminal; „Starachowice” → Wrocław-Strachowice (PL i EN); Modlin XIX w. i ok. 25–30 min; Jabłonna (rodzaj); Czersk (dystans); Toruń (kościół, „mieszczańskie kamienice”); „?Drag”; link `/flota` → `/pl/flota`;
   - sprzeczności z regulaminem: S10 potwierdzenie 2 h / 24 h zamiast „kilka godzin przed”; S11 przedłużenie ≥ 12 h; S3 wyjazd za granicę po zgłoszeniu i zakaz RU/BY/UA (Balice, Chopin, Wrocław-lotnisko, Kielce; PL i EN).
   - **W14:** 6 uciętych leadów (Łódź-Reymonta, Poznań, Rzeszów, Jasionka, Serock, Toruń) przywrócone w całości ze starych `components` jako pierwszy akapit `body`. Nagłówek „Wypożyczalnia samochodów - X” (dubel H1) usunięty.
3. **Niepotwierdzone obietnice:**
   - S1 24/7 → „godzinę odbioru ustalamy przy rezerwacji” + godziny infolinii;
   - S6 carsharing, aplikacja, e-podpis – usunięte;
   - S7 ubezpieczenie wg W9 (OC i AC, odpowiedzialność wg SWU, pakiet ochrony);
   - S8 opłaty lotniskowe – opłata widoczna w podsumowaniu;
   - S14 buspasy usunięte (parkowanie z zastrzeżeniem);
   - S16 dokumenty (prawo jazdy, dowód lub paszport, karta płatnicza);
   - W12 „najtańsza / najlepsza” usunięte;
   - W13 „nowe auta / do 4 lat” → „regularnie serwisowane”.
4. **Kwoty:** C2–C7 i C9–C13 → „cenę zobaczysz po wybraniu terminu…”. Tytuły z „od 79 zł / From PLN 79/day” zostają (decyzja).
5. **Szablony:**
   - W1: H1 bez „tani”; EN bez „Cars on Rent”, „Lódź” → „Łódź”;
   - W2: tytuły bez Title Case i „Wynajem Aut Bez Kaucji”;
   - W3: opisy bez „Carsharing”, „nowoczesna flota” i „w 1 minutę”;
   - opisy lokalne Bemowo PL/EN i Legionowo-centrum;
   - W17: „Mobicars” → „MobiCars” (adresy URL bez zmian).

## Czego jeszcze nie ma (do następnej rundy, jeśli DK chce)

- **Literówki i styl** z sekcji 3 audytu, poza faktami (np. „U nasz”, „stornie”, „arterami”, „bez pospiechu”, „światł”, Title Case w H3/H4, anglicyzmy „buffer”, „mikrocity-break”), oraz przepisanie tłumaczenia maszynowego Kraków EN.
- **W7** (śledzenie lotów, SMS z lokalizacją), **W8** („bez ukrytych opłat”, „cena, którą widzisz…”), **W11** (lista kroków na 8 stronach punktów, forma „Państwo”), **W15** (Ławica = kopia Poznania, nagłówek opinii), **W16** (konkretne modele aut), **W18** (pozostałe: „15 minut”, „opłata przygotowawcza”, „stali klienci”, „zniżki przy wcześniejszej rezerwacji”, Bielany: parking 5 zł).
- **S12** (awaria, numer alarmowy 24 h, auto zastępcze), **S13** (zakresy najmu: „godziny”, 60 dni, 36 mies., wymiana auta).
- Hierarchia nagłówków H5 (Rzeszów, Serock, Toruń).

## Pytania do klienta (warunek publikacji usuniętych obietnic)

1. Czy odbiór/zwrot jest możliwy poza godzinami infolinii (pn–pt 7–20, sob. 8–20, nd. 12–20) – w jakim zakresie i za jaką opłatą?
2. Czy jest numer alarmowy / assistance 24 h i auto zastępcze – w którym pakiecie?
3. Czy umowę można podpisać elektronicznie? Czy carsharing / odbiór aplikacją jest dostępny gdziekolwiek?
4. NNW – czy jest w cenie? Czy da się potwierdzić „pełne ubezpieczenie” w jakimkolwiek wariancie?
5. Wiek floty („do 4 lat”, „nowe auta”) i dostępność konkretnych modeli per punkt.
6. Czy jest opłata przygotowawcza? Zniżki przy wcześniejszej rezerwacji, pakiety weekendowe, warunki dla stałych klientów?
7. Śledzenie numeru lotu i SMS z lokalizacją auta na lotniskach – czy tak to działa?
8. Maksymalny okres najmu i wymiana auta przy najmie długim; najem „na godziny”?
9. Lotnisko Babice i Port Lotniczy Lublin – czy to punkty odbioru z systemu?

## Runda 3 (później)

- Carsharing i aplikacja Rent & Go działają (potwierdzone przez użytkownika 2026-11-13). Runda 1 (S6) usunęła wzmianki o nich ze stron miast. W rundzie 3 przywrócić je tam, gdzie były w starej treści (`components`), w brzmieniu bez obietnic 24/7. W blogu reguły „B-aplikacja” są wyłączone na stałe.
