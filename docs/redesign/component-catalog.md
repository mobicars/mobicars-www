# MobiCars – katalog komponentów („pierwsze wrażenie”, runda 3)

Data: 2026-11-13. Kontynuacja `ux-direction.md`. Zakres: tylko research i specyfikacja, bez zmian w kodzie i CMS.
Ograniczenia: Next 16 RSC + cacheComponents, React 19, Tailwind 4, react-aria-components (RAC), lucide-react. Bez Swipera i animacji w JS. Kolory marki i Poppins bez zmian. Treść tylko z Strapi (`blocks`) albo RentCarSoft (RCS).

Metoda: przeglądarka (sixt.pl, carfree.pl, localhost 375 px i 1440 px) oraz odczyt HTML (pozostałe serwisy). Cookie: odrzucone (SIXT „Odmów”) albo okno zamknięte bez zgody (CarFree/Cookiebot nie ma „Odrzuć” na pierwszym ekranie). Nie odczytano: booking.com (pusta odpowiedź 202), revolut.com (403), hertz (render w JS, tylko baner cookie), panekcs.pl (przekierowanie na zaparkowaną domenę ipanek.pl). Pod sixt.pl odczyt HTML dawał 403, dlatego obejrzałem go w przeglądarce.

---

## 1. Wnioski z researchu

### Rynek polski (bezpośrednia konkurencja)

**SIXT – https://www.sixt.pl** (przeglądarka, 1440 px)
1. **Pasek 3 korzyści pod wyszukiwarką**: mała ikona, mały szary label („Globalny zasięg”, „Szeroka flota”, „Wyjątkowa obsługa”) i pod spodem 2 linie pogrubionego tekstu. Działa, bo czyta się to jak fakty, a nie jak marketing. Mało pikseli, zero zdjęć. Mobile: 1 kolumna, ok. 70 px na pozycję.
2. **Wysokie ciemne karty produktów** („SIXT DRIVESMART / BUSINESS / Z KIEROWCĄ”): u góry nagłówek wersalikami, jedno zdanie i przycisk z obrysem, a dolne 60% karty to auto studyjne albo osoba na ciemnym tle. Cała karta jest „zdjęciem”, a tekst siedzi w spokojnej strefie. Mobile: karuzela kart.
3. **Linki SEO z zakładkami-pigułkami** („Lotniska | Miasta | SIXT Europa | SIXT na całym świecie”) obok tekstu „Witamy w SIXT” i linku „Wszystkie punkty w Polsce”. To 2 kolumny po 4–5 linków lotnisk, a wygląda porządnie, nie jak śmietnik linków.
4. Hero: wersaliki z akcentem koloru, wyszukiwarka w jednym rzędzie, opcje (inne miejsce zwrotu, wiek kierowcy) pod paskiem jako checkboxy.

**CarFree – https://carfree.pl, /pl/blog, /pl/kontakt**
1. **Hero jako zaokrąglona karta** (inset od krawędzi, `rounded-[2rem]`), ciepły gradient marki. Zakładki „Na dni / Na miesiące”, pionowy formularz, a **zaraz pod przyciskiem „Szukaj” oceny Google 4,7 (20 511 opinii) i Trustpilot**. Ocena jest w strefie decyzji, nie w osobnej sekcji.
2. **Pasek atutów wersalikami**: BRAK KAUCJI, BRAK LIMITU KILOMETRÓW, OBSŁUGA 24/7, POLSKA FIRMA, BEZPŁATNE ANULOWANIE. Krótkie hasła, ptaszki.
3. **Kafle overlay** (zrzut klienta nr 1): wysokie karty 3 w rzędzie, zdjęcie na całą kartę, biały nagłówek wersalikami u góry, białe kółko z ikoną w lewym dolnym rogu, jedna karta w pełnym kolorze marki z cienkim ornamentem. Każdy kafel ma osobne obrazy na mobile.
4. **Opinie na zdjęciu** (testimonials-image) z karuzelą, w której opinia środkowa jest wyraźna, a sąsiednie przygaszone. **Kontakt**: formularz, potem „Dane firmowe” (NIP, REGON, KRS) jako wiersze w karcie, potem „Jak możemy Ci pomóc?” z 7 działami (nazwa i e-mail). **Blog**: hero na zdjęciu, 13 kategorii w lewym panelu, karty (zdjęcie, data, tytuł, kategoria), paginacja.
   Uwaga: lista 20 miast i 11 lotnisk jest u nich w treści przed FAQ, nie w stopce.

**Carnet – https://carnet.pl, /faq/, /kontakt/**
1. **FAQ jako strona-narzędzie**: okruszki „Strona główna › Najczęściej zadawane pytania”, H1, zakładki kategorii (Wszystkie, Wynajem krótkoterminowy, średnioterminowy, W drodze, Reklamacje), wyszukiwarka pytań, ok. 45 pytań. Na końcu CTA „Nie znalazłeś pytania?” z telefonem, e-mailem i „Przejdź do kontaktu”.
2. **Kontakt**: karta firmy (adres, „Pokaż na mapie”, NIP/REGON/KRS) obok formularza, potem **8 kart działów** (nazwa, ikona telefonu, ikona e-maila; reklamacje z przyciskiem formularza). Na telefonie każdy dział to jedna krótka karta z linkami `tel:`/`mailto:`, czyli dokładnie to, czego szuka użytkownik.
3. **Linki SEO przed stopką**: „Nasze oddziały stacjonarne” (33 miasta) i „Punkty wynajmu na lotniskach” (5), dalej stopka w 4 kolumnach (Oferta, Dokumenty wynajmu, Dowiedz się więcej, Regulaminy).
4. Siatka 10 typów aut jako szybki filtr. Karty blogowe z etykietą kategorii („Promocje”, „Porady”) i „Czytaj artykuł”.

**Traficar – https://www.traficar.pl/**: hero z nowością („Na godzinę”) i odznakami App Store/Google Play pod nagłówkiem. „Jak to działa” w 4 krokach z ikonami. Wzorzec dla carsharingu MobiCars: **baner aplikacji z odznakami sklepów jako stałe CTA**, nie ukryte w stopce.

### Wynajem – rynek globalny

**Rentalcars – https://www.rentalcars.com/**
1. **Najlepsza struktura linków SEO**: „Top Worldwide Destinations” (10), „Top Worldwide Airports” (10), „Popular Destinations” (21), „Airports” (21), firmy, powiązane wyszukiwania. Razem ponad 80 linków, pogrupowanych tematycznie. U nas analogicznie: miasta i lotniska.
2. Logotypy dostawców pod formularzem jako pasek zaufania.
3. FAQ o konkretach (wiek kierowcy, opłata za zwrot w innym punkcie, CDW).

**Europcar – https://www.europcar.com/pl-pl**
1. **Segmentacja po potrzebie**, nie po modelu: „Do miasta / W trasę”, „Niskoemisyjne”, „Pojazdy dostawcze” jako karty ze zdjęciem i „Zobacz więcej”.
2. Baner aplikacji z odznakami sklepów **między sekcjami**.
3. „Promocyjne oferty dnia”: kafle z etykietą („Wyjątkowy rabat”). To wzorzec pigułki-etykiety na karcie.

**Getaround – https://getaround.com/**
1. **Zaufanie liczbowe przy CTA**: „4.6/5 from 100 000+ ratings in app stores” z odznakami.
2. Podpowiedź w polu lokalizacji („adres, dworzec, lotnisko…”).
3. Kafle „Available all over Europe” (8 miast) jako wizualne linki do lokalizacji.

**Enterprise – https://www.enterprise.com**: 3 karty programów (obraz, nagłówek, opis, link) i karty „Connection” z małym labelem nad tytułem („Download”, „Meet”). Ten sam wzorzec label → tytuł co SIXT. Stopka z ok. 13 grupami, w tym „Airport Car Rental Locations”.

### Spoza branży (detale)

**Airbnb – https://www.airbnb.pl/**
1. Karta: hierarchia miejsce → termin → **cena** → ocena „4,86”, plus etykieta „Wybór gości” na zdjęciu. U nas: pigułka „Bez kaucji” / „Elektryk” na zdjęciu auta i cena jako najmocniejszy tekst.
2. Rzędy kart w poziomej karuzeli z „Zobacz wszystkie” na końcu. Na mobile nie trzeba strony pośredniej.
3. Pigułki kategorii nad treścią jako szybki przełącznik (wzorzec dla zakładek FAQ i bloga).

**Stripe – https://stripe.com/**
1. Pasek statystyk: duża liczba i mały podpis („135+”, „99.999%”). U nas: „30+ punktów”, „9 lotnisk”, „4,8 Google” – liczby z RCS i synchronizacji opinii.
2. **Osobne kadry na mobile** (`*-mobile.png`), nie skalowane zdjęcie. Hero ma już `backgroundImageMobile`; tę samą zasadę warto przenieść na karty overlay i tła sekcji.
3. Nagłówki zdaniem („Flexible solutions for every business model.”), wersaliki tylko w labelach.

**Linear – https://linear.app/**: lekki eyebrow z numeracją („Fig 0.1 / Purpose-built”) porządkuje stronę bez dużych nagłówków. Lista zmian to karty-linki (cała karta klikalna, data w rogu), tak jak nasze `PostCard` z `after:absolute after:inset-0`.

### Synteza: co przenosimy
| Wzorzec | Źródło | Nasz komponent |
|---|---|---|
| Ocena przy przycisku „Szukaj” | CarFree, Getaround | `TrustBar` (w hero) |
| Label → duży pogrubiony tekst | SIXT, Enterprise | `features.plain` → wariant `benefits` |
| Wysokie karty, zdjęcie lub kolor z ornamentem, kółko z ikoną | CarFree, SIXT | `OverlayCard` + `features.overlay` |
| Opinie na zdjęciu, środek wyraźny | CarFree | `reviews.layout = spotlight` |
| Baner aplikacji ze zdjęciem i telefonami | CarFree, Europcar, Traficar | `ctaBand.variant = photo` |
| FAQ: okruszki, kategorie, CTA kontaktu | Carnet | `PageHero` + `FaqCategories` |
| Kontakt: dane firmy, działy, formularz | Carnet, CarFree | blok `contact` |
| Grupy miast i lotnisk | Carnet, Rentalcars, SIXT | `FooterLocations` (automatycznie z CMS + RCS) |

---

## 2. Ocena obecnego serwisu (localhost:3000, 375 px i 1440 px)

Ogólnie: szybki, dostępny, porządny. **Generyczny, bo każda sekcja ma tę samą formułę** (eyebrow, h2 i siatka białych kart z `shadow-card`) na tle biel/szary/jasnoniebieski. Nie ma ani jednej sekcji, w której zdjęcie albo kolor marki wypełnia cały ekran poza hero i pasem „Auto na miesiące”. Na telefonie strona główna to ok. **11,5 tys. px**, a 37% z tego to lista lokalizacji.

| Sekcja (strona główna) | Wysokość 375 px | Co jest generyczne / problem | Kierunek |
|---|---|---|---|
| Hero | 828 px | H1 „Wypożyczalnia Samochodów” (Title Case, nic nie mówi). Formularz zajmuje cały ekran, a pigułki atutów lądują pod foldem. Brak oceny Google. Na 1440 px formularz jest już po lewej (zmiana w toku), ale nagłówek leży na twarzy modelki ze zdjęcia, a nakładka ściemnia całe zdjęcie. | `HeroSearch` + `TrustBar`, kadr mobilny z wolną strefą |
| Wybierz klasę auta | 602 px | Kafle z autem studyjnym na `bg-tint` są OK. Mylące „od 89 zł / doba, przy najmie od 30 dni” obok krótkiego najmu. Wygląda jak każdy katalog. | Pigułka okresu, cena mocniej (`text-2xl font-bold`) |
| Dlaczego MobiCars (`features.photo`) | **1396 px** | 4 karty jedna pod drugą, zdjęcie 4:3 i 2 linie tekstu. Jedno zdjęcie było szare (lazy-load jeszcze nie skończony). | `features.overlay` w rzędzie scroll-snap (ok. 520 px) |
| Trzy kroki | 654 px | Poprawne, standardowe. | Bez zmian (ewent. `compact`) |
| Auto na miesiące (dark) | 707 px | Jedyny kolorowy pas, ale bez obrazu i ornamentu. | `SectionBackdrop: brand + ornament` |
| Opinie | 571 px | Białe karty na szarym tle, nie różnią się od FAQ ani bloga. | `reviews.spotlight` na zdjęciu |
| Lokalizacje | **4270 px** | 9 kart miast z pełnymi listami punktów. Na telefonie to ściana tekstu, a przewijanie zniechęca przed FAQ i blogiem. | `locations.layout = compact` (pigułki miast + `<details>`) |
| Zanim zarezerwujesz (FAQ) | 1021 px | Pigułka „FAQ” i białe karty już są (dobrze). Tło biel, bez gradientu. | `SectionBackdrop: wash` |
| Blog | 729 px | Kategoria jako szara pigułka `bg-blue-light`. Brak „Czytaj artykuł →”. | `PostCard` z kolorem kategorii |
| Tekst SEO | 955 px | Kolumna tekstu na `surface`. | `width: reading`, bez zmian |
| Stopka | — | Grupa „Lokalizacje” ma **1 link**. Brak miast i lotnisk, czyli zero linkowania wewnętrznego do stron miast. | `FooterLocations` |

**Podstrony**
- **/pl/faq**: hero 430 px ze zdjęciem i H1 „Wynajem aut”, które nie mówi, że to FAQ. Pigułka „FAQ” jest **dwa razy** (w hero i nad listą). Brak okruszków, kategorii, wyszukiwania i CTA „nie znalazłeś odpowiedzi”. Pierwsze pytanie widać dopiero po ok. 1,5 ekranu.
- **/pl/kontakt**: 5 sekcji tekstu. „Telefon: / E-mail: / Adres:” to gołe wiersze, infolinia w osobnej sekcji, brak formularza, danych firmy (NIP/KRS), działów (reklamacje, szkody, faktury, B2B) i zdjęcia punktu. Na koniec lista lokalizacji 1104 px.
- **/pl/dla-firm**: 10 sekcji, rytm canvas/surface/tint jest, ale wszystkie wyglądają tak samo. Hero `split` z kartą „W skrócie” działa najlepiej z całego serwisu.
- **/pl/blog**: hero na granacie i siatka. Brak filtrów kategorii.
- Wspólne: na każdym wejściu wyskakuje modal „Masz niedokończoną rezerwację”, który przykrywa pierwsze wrażenie. Do rozważenia baner zamiast modala (poza zakresem katalogu, ale wpływa na odbiór).

---

## 3. Katalog komponentów

### 3.0 Zasady wspólne
- **Server first**: każdy komponent jest RSC, a klient tylko tam, gdzie jest stan (zaznaczone 🟡). Jeśli w tabeli nie ma 🟡, komponent działa bez JS.
- **Obrazy**: `next/image`, `quality={60}` poniżej foldu, `sizes` zawsze podane. `priority`/`fetchPriority="high"` tylko dla pierwszego bloku. Osobny kadr mobilny (`imageMobile`) tam, gdzie zdjęcie jest tłem (Stripe, CarFree).
- **Nagłówki**: `level` z `first` (h1 dla pierwszego bloku), karty mają `h3`.
- **Kontrast**: biały tekst na zdjęciu wymaga nakładki min. `from-blue-dark/80` w strefie tekstu (sprawdzić 4.5:1 na najjaśniejszym pikselu kadru). Zieleń pod białym tekstem to zawsze `go-strong` (#4a7a14).
- **Ruch**: `transition-[box-shadow,transform] duration-250 ease-out-soft` i `motion-reduce:transition-none`. Tylko CSS.
- **Pola CMS**: nowe enumy dopisywać na końcu (zgodność wsteczna). Każdy nowy wariant ma fallback na istniejący wygląd.

### 3.1 Prymitywy (w `components/ui/`, bez własnych pól CMS)

| # | Komponent | Anatomia i klasy | Uwagi |
|---|---|---|---|
| P1 | **`Card`** (klasa `cardClass(tone, interactive)`) | `rounded-card bg-white shadow-card ring-1 ring-line`; interaktywna: `hover:-translate-y-0.5 hover:shadow-lift`; ciemna: `bg-blue-dark text-white ring-white/10` | Wspólna baza dla features, reviews, FAQ, kontaktu i bloga. Dziś każda ma własny zestaw klas (`border-muted` w FAQ, `border-line` w opiniach). Ujednolicić. |
| P2 | **`Pill`** (etykieta) | `inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold`; tony: `neutral` (`bg-blue-light text-blue-dark`), `go` (`bg-green-light text-green-dark`), `brand` (`bg-blue-dark text-white`), `glass` (`bg-white/90 text-blue-dark backdrop-blur-sm`, na zdjęciu), `outline` (`ring-1 ring-current`) | Kategoria bloga, „Bez kaucji” na karcie auta, okres najmu, kategoria FAQ. Kolor z enumu CMS, nie z hexa. |
| P3 | **`Eyebrow`** (rozszerzenie istniejącego) | wariant `dash` (dziś: zielona kreska i wersaliki) + nowy `pill`: `Pill tone="brand"` z ikoną lucide `size-4` (Carnet „FAQ”) | Jedna pigułka na sekcję. Na stronie FAQ nie powtarzać jej w hero. |
| P4 | **`IconBadge`** (kółko z ikoną) | `grid size-12 place-items-center rounded-full`; `light` (`bg-white text-blue-dark`), `go` (`bg-green-medium text-white`, ikona ≥ 24 px, kontrast grafiki 3:1 wystarcza), `brand` (`bg-blue-dark text-white`) | Lewy dolny róg kart overlay, kontakt, korzyści. Ikona `aria-hidden`, bo znaczenie niesie tekst. |
| P5 | **`Scrim`** (nakładka na zdjęcie) | `absolute inset-0 -z-10`; `top` (`bg-linear-to-b from-blue-dark/85 via-blue-dark/30 to-transparent`), `bottom`, `start` (jak hero lg), `even` (`bg-blue-dark/60`) | Wspólna logika z `OVERLAYS` w hero. Granat zamiast czerni. |
| P6 | **`Ornament`** (SVG inline) | 2–3 wzory: `road` (łuki trasy i linia środkowa przerywana, nawiązanie do „Clear Road”), `contour` (warstwice), `grid` (cienka siatka jak Stripe). `stroke="currentColor"`, `text-white/15`, `vector-effect: non-scaling-stroke`, `aria-hidden`, `pointer-events-none` | Poniżej 1,5 KB każdy. Wstawiany jako komponent, nie jako plik, czyli bez dodatkowego żądania. Wybór z enumu CMS. |
| P7 | **`SectionBackdrop`** (rozszerzenie `Section`/`SectionFrame`) | tła: `none` (dzisiejsze tony), `wash` (`bg-[radial-gradient(60%_50%_at_10%_0%,var(--color-blue-light),transparent),radial-gradient(40%_40%_at_100%_100%,var(--color-green-light),transparent)] bg-tint`), `photo` (Image `fill` + Scrim `even`), `brand` (`bg-blue-dark` + Ornament) | Tokeny do `globals.css`: `--background-image-wash`, `--color-brand-ink`. Opisane w 3.2/C1. |
| P8 | **`Rail`** (rząd scroll-snap) | `-mx-gutter flex snap-x snap-mandatory scroll-px-gutter gap-4 overflow-x-auto px-gutter [scrollbar-width:none]`, element `w-[82%] shrink-0 snap-start sm:w-[45%]`, od `lg` przechodzi w `lg:grid lg:grid-cols-3 lg:overflow-visible` | Bez JS: wariant serwerowy obecnego `Slider` (bez kropek), bo `Slider` jest `"use client"`. Kropki tylko tam, gdzie są konieczne. `role="list"` i `aria-label`. |
| P9 | **`Breadcrumbs`** | przenieść `components/fleet/breadcrumbs.tsx` do `ui/` (jest już `BreadcrumbList` JSON-LD i `dark`) | `nav aria-label` + `ol` + `aria-current="page"`. Czysty HTML, bo RAC `Breadcrumbs` nic tu nie dodaje, a kosztuje JS. |
| P10 | **`StoreBadges`** | 2 linki z oficjalnymi SVG App Store / Google Play, `h-10 w-auto` | URL-e z `site` (singleton): `appStoreUrl`, `googlePlayUrl`. |

### 3.2 Bloki i komponenty sekcji

Legenda: **Nowy** = nowy blok Strapi. **Wariant** = nowa wartość enumu w istniejącym bloku. 🟡 = mała wyspa klienta.

---

#### C1. Sekcja z tłem – `SectionStyle.background` (wariant wszystkich bloków z `section`)
- **Cel**: zerwać z jednolitym rytmem białych pasów: gradient pod FAQ, zdjęcie pod opiniami i aplikacją, granat z ornamentem pod ofertą miesięczną.
- **Gdzie**: home (oferta miesięczna, opinie, FAQ), dla-firm (FAQ, CTA), strony miast (FAQ).
- **Warianty**: `none | wash | photo | brand`.
- **Pola CMS** (`elements.section`, dopisać): `background` enum (domyślnie `none`), `backgroundImage` media (wymagane przy `photo`, walidacja w lifecycle), `backgroundImageMobile` media (opcjonalne, 4:5), `ornament` enum `none|road|contour|grid` (dla `brand`).
- **Mobile**: `photo` z kadrem 4:5, `object-cover`, Scrim `even`. **Desktop**: kadr 16:9, Scrim `start` albo `even`.
- **A11y**: tło dekoracyjne (`alt=""`). `tone` zmienia się automatycznie na `dark` przy `photo`/`brand` (biały tekst).
- **Wydajność**: RSC, 0 JS. `photo` to jeden obraz `sizes="100vw"`, `quality={55}`, lazy (nigdy nie LCP, chyba że blok jest pierwszy). `wash`/`brand` to czysty CSS/SVG.

#### C2. `OverlayCard` + `features.variant = overlay` (Wariant)
- **Cel**: wysokie karty CarFree/SIXT (zrzut 1 i 8): zdjęcie albo kolor marki, biały nagłówek u góry i kółko z ikoną w rogu.
- **Gdzie**: home „Dlaczego MobiCars” (zamiast `photo`), dla-firm „Sposoby współpracy”, wynajem długoterminowy, strony miast („Lotnisko / Dworzec / Dowóz pod adres”).
- **Warianty karty**: `photo` (zdjęcie i Scrim `top`), `brand` (`bg-blue-dark` + Ornament), `go` (`bg-go-strong` + Ornament), `studio` (SIXT: `bg-blue-dark`, auto PNG wycięte w dolnej części, `object-contain object-bottom`).
- **Anatomia**: `article.relative.isolate.flex.aspect-[3/4].flex-col.overflow-hidden.rounded-card.p-6` → Image `fill` → Scrim → `h3` (`text-subtitle font-bold text-white text-balance`, opcjonalnie wersaliki, zob. pkt 4) → `p` (`text-white/85 line-clamp-3`) → `mt-auto` → `IconBadge light` w lewym dolnym rogu + strzałka po prawej, gdy jest link. Cała karta jest linkiem przez `after:absolute after:inset-0`, tak jak w `PostCard`.
- **Mobile 375**: `Rail`, karta `w-[78%] aspect-[4/5]`, widać fragment następnej. 4 karty zajmują ok. 520 px zamiast 1396 px. **Desktop**: `lg:grid-cols-3` (albo 4), `aspect-[3/4]`, hover `group-hover:scale-[1.03]` na zdjęciu.
- **Pola CMS** (`elements.feature`, dopisać): `tone` enum `photo|brand|go|studio` (domyślnie `photo`), `imageMobile` media (opcjonalnie). Istniejące `title` (≤ 80, wymagane; zalecić ≤ 40 dla overlay), `text` (≤ 200; zalecić ≤ 110), `icon`, `image`, `link`. Ornament dziedziczony z `section.ornament`.
- **Źródło**: CMS. Wariant `studio` może brać zdjęcie auta z RCS (najtańsze auto klasy, jak `car-categories`), jeśli pole `segment` (custom field rcs-segment) jest ustawione.
- **A11y**: `h3`. Biały tekst tylko na Scrim (min. `from-blue-dark/85` na górze), tekst na `go` tylko na `go-strong`. Fokus: `focus-visible:after:ring-2 ring-white ring-offset-2 ring-offset-blue-dark`.
- **Wydajność**: RSC. `sizes="(min-width:1024px) 26rem, 78vw"`, `quality={60}`, lazy.

#### C3. `features.variant = benefits` (SIXT, zrzut 9) – Wariant (ewolucja `plain`)
- **Cel**: 3–4 twarde korzyści („Bez kaucji”, „Bez limitu km”, „30+ punktów”), małe i konkretne.
- **Gdzie**: pod hero na home i stronach miast, dla-firm pod hero.
- **Anatomia**: `li` → wiersz (`IconBadge` 32 px `bg-blue-light text-blue-medium` + label `text-sm font-medium text-muted-dark`) → `p.text-lg.font-bold.leading-snug.text-blue-dark sm:text-xl`. Separator `lg:divide-x divide-line`.
- **Mobile**: `grid-cols-1 gap-5`, ewent. `grid-cols-2` przy krótkich tekstach. **Desktop**: `lg:grid-cols-3`/`4`.
- **CMS**: bez nowych pól (`title` jako label ≤ 30, `text` jako duży tekst ≤ 70). `plain` zostaje aliasem.
- **Wydajność**: RSC, 0 JS, 0 obrazów.

#### C4. `TrustBar` – Nowy blok `trustBar` (+ wbudowany w hero)
- **Cel**: liczby i oceny w strefie decyzji (CarFree, Getaround, Stripe).
- **Gdzie**: w hero pod wyszukiwarką (wariant `inline`) i jako pasek pod hero (`strip`) na home, stronach miast i we flocie.
- **Elementy**: `GoogleRating` (gwiazdki, „4,8” i „1 234 opinii Google”, dane z synchronizacji opinii, ta sama co `reviews.summary`; **nie wyświetlać, gdy brak danych**, nigdy nie wpisywać ręcznie), `NetworkStat` (`getLocationStats()` z RCS: „31 punktów”, „9 lotnisk”, „18 miast”), `ClaimPill` × n z CMS („Bez kaucji”, „Bez limitu km w PL”).
- **Pola CMS**: `variant` enum `inline|strip` (wymagane), `showRating` bool (domyślnie true), `stats` enum multi (`points|cities|airports`) jako repeatable `elements.stat-ref { kind enum }`, `claims` repeatable `elements.highlight` (≤ 4, tekst ≤ 30). W hero: `hero.trust` (relacja komponentu, opcjonalnie).
- **Mobile**: `inline` to jeden wiersz `flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/90` tuż pod przyciskiem „Pokaż auta”. `strip` to `Rail` pigułek. **Desktop**: jeden rząd, wyśrodkowany albo pod formularzem po lewej.
- **A11y**: gwiazdki jako `role="img" aria-label="4,8 na 5"` (jak w `Reviews`). Liczby w `<data value>`.
- **Wydajność**: RSC, 0 JS. RCS w osobnym `<Suspense>` z cache (jak `HeroPicker`), fallback bez liczb, żeby nic nie skakało (zarezerwować `min-h-6`). Brak schema.org AggregateRating (self-serving, tak jak w `Reviews`).

#### C5. `HeroSearch` – hero z wyszukiwarką po lewej (Wariant `hero`)
- **Cel**: wymóg klienta (pionowa wyszukiwarka po lewej na desktopie) i krótszy pierwszy ekran na telefonie.
- **Stan**: na localhost układ `lg:grid-cols-[28rem_minmax(0,1fr)]` z formularzem w kolumnie 1 już działa (zmiana w toku, w repo `hero.tsx` jeszcze kolejność odwrotna). Do domknięcia w CMS: pole `searchSide` enum `start|end` (domyślnie `start`). Enum `reservationLayout` w Strapi ma `none|default|horizontal`, a kod używa `vertical`, więc trzeba to ujednolicić.
- **Anatomia (desktop 1440)**: lewo karta formularza `rounded-card bg-white p-2 shadow-float` (28 rem), pod nią `TrustBar inline`. Prawo H1, lead, pigułki atutów. Scrim `start` przechodzi w **`end`**, bo tekst jest teraz po prawej. Zdjęcie dobrać z wolną strefą po prawej (dziś H1 leży na twarzy modelki), albo pole `focalPoint` enum `left|center|right` → `object-[25%_50%]`.
- **Mobile 375 (kolejność)**: Pill okresu → H1 (2 linie max, `text-[2rem]`) → lead **1 linia** → zakładki „Na dni / Na miesiące” → formularz → **TrustBar inline** → (pigułki atutów przeniesione do `features.benefits` pod hero). Cel: przycisk „Pokaż auta” i ocena Google w pierwszych 812 px (dziś ocena nie istnieje, a atuty są poniżej foldu). Hero `py-8` zamiast `py-12`, wysokość `default` bez `min-h` na mobile.
- **Pola CMS**: `searchSide`, `focalPoint`, `trust` (C4). Istniejące `badge` ≤ 40, `title` ≤ 120 (zalecić ≤ 45 dla H1 na mobile), `subtitle` ≤ 300 (zalecić ≤ 90).
- **Interakcje**: istniejący `ReservationPicker` (RAC: ComboBox, DatePicker, ToggleButtonGroup dla okresu).
- **Wydajność**: LCP to zdjęcie hero (preload per kadr jest). Mobile: `imageMobile` 750×1000, AVIF, ≤ 70 KB. Rozważyć mobile bez zdjęcia: `bg-blue-dark` + Ornament `road`. Wtedy LCP jest tekstowy (H1), czyli **najszybszy możliwy wariant**. Do testu A/B wizualnego z klientem.

#### C6. `PageHero` – hero strony podrzędnej (Wariant `hero.layout = page`)
- **Cel**: ciemne, niskie hero z okruszkami (Carnet FAQ, CarFree blog), zamiast 430 px zdjęcia z niejasnym H1.
- **Gdzie**: /faq, /kontakt, /blog, /flota, regulaminy, /dla-firm/* podstrony.
- **Anatomia**: `Section tone=dark` + `SectionBackdrop brand` (Ornament `contour`) lub zdjęcie z Scrim `even` → `Breadcrumbs dark` → Eyebrow pill (opcjonalny) → H1 `text-title sm:text-display` → lead `text-white/80` → slot na `FaqCategories` / wyszukiwarkę.
- **Mobile**: `py-8`, ok. 220–260 px. H1 widoczny od razu. **Desktop**: `py-14`, `max-w-3xl`.
- **Pola CMS**: `layout` enum += `page`. Okruszki generowane automatycznie z trasy (`i18n/routes`), opcjonalnie `breadcrumbLabel` string ≤ 40. `image` niewymagane przy `page`.
- **A11y**: jeden H1. Okruszki przed H1 w kolejności DOM (jak u Carnet). JSON-LD `BreadcrumbList`.
- **Wydajność**: RSC, 0 JS. Bez zdjęcia LCP = tekst. Zysk na /faq: −1 obraz LCP (ok. 80–150 KB).

#### C7. Opinie na zdjęciu – `reviews.layout = spotlight` (Wariant) 🟡 (opcjonalne strzałki)
- **Cel**: zrzut 2 (CarFree): pełnoszerokie zdjęcie, ciemna nakładka, opinia na środku wyraźna, sąsiednie przygaszone, okrągłe strzałki.
- **Gdzie**: home, strony miast, dla-firm („Sprawdź nas”).
- **Anatomia**: `SectionBackdrop photo` → SectionHeader `dark` + podsumowanie (4,8 ★, liczba, źródło) → `ul` scroll-snap: `snap-center`, karta `w-[85%] sm:w-[60%] lg:w-[38rem]`, `rounded-card bg-white/95 p-6 text-blue-dark shadow-float` → cudzysłów (lucide `Quote` `size-8 text-green-medium`) → tekst `text-lg leading-relaxed` (długie zwijane `<details>`, jak dziś) → autor, data i źródło → strzałki `IconBadge light` 44 px po bokach od `md`.
- **Przygaszanie bez JS**: CSS scroll-driven animations: `animation: dim linear both; animation-timeline: view(inline); animation-range: entry 0% exit 100%`, gdzie keyframes `0%,100% {opacity:.45; scale:.94} 50% {opacity:1; scale:1}`. Owinięte w `@supports (animation-timeline: view())` i `@media (prefers-reduced-motion: no-preference)`. Bez wsparcia wszystkie karty są pełne, nic się nie psuje.
- **Strzałki**: wyspa klienta ok. 0,6 KB (`scrollBy({left: ±card})`) na RAC `Button`, `aria-controls` na listę, ukryte przy `pointer: coarse` (na telefonie swipe). Alternatywa 0 JS: brak strzałek i peeking sąsiednich kart jako sygnał przewijania.
- **Pola CMS**: `layout` enum `cards|spotlight` (domyślnie `cards`), tło przez `section.background=photo` (C1).
- **Źródło**: opinie z synchronizacji (Google/Facebook), CMS tylko filtruje (`source`, `limit`).
- **A11y**: `ul aria-label`, każda opinia `article`. Bez auto-przewijania (WCAG 2.2.2). Gwiazdki z etykietą.
- **Wydajność**: RSC i jedna wyspa 0,6 KB. Zdjęcie tła lazy, `quality={50}` (pod nakładką nie widać różnicy).

- **Runda 5 (2026-11-14): Embla.** Karuzela opinii działa na wspólnym `components/ui/carousel.tsx` (Embla 8.6.0, 6,9 KB gzip, ładowana przy zbliżeniu do ekranu). Przeciąganie palcem i myszą z bezwładnością, prawdziwa pętla, kropki (cel 24 px, `aria-current`), strzałki od `md` dla myszy, tap w boczną kartę przenosi ją na środek. Przed załadowaniem: natywny scroll-snap. Etap 2 (2026-11-14): `Rail` w `surface.tsx` = `Carousel gridFrom="lg"` (auta w zakładkach, atuty, blog, promocje, podobne auta, powiązane wpisy). Etap 3: galeria auta (`car-gallery.tsx`, Embla w bezczynności, montowanie zdjęć bieżące ± 1) i poprawka wyrównania `Rail` (padding na viewporcie). Następny etap: slidery w rezerwacji.

#### C8. Baner CTA na zdjęciu (aplikacja) – `ctaBand.variant = photo` (Wariant)
- **Cel**: zrzut 3: „Rozpocznij podróż w aplikacji” na pejzażu, z przyciskiem, odznakami sklepów i mockupami telefonu. Carsharing MobiCars potrzebuje stałego, ładnego CTA.
- **Gdzie**: home (przed blogiem), strona carsharingu, stopka bloga, strony miast z carsharingiem.
- **Anatomia**: `Container` → `div.relative.isolate.overflow-hidden.rounded-[2rem]` (karta inset jak CarFree hero, nie full-bleed, bo wygląda lepiej na 1440) → Image `fill` + Scrim `start` → kolumna tekstu (Eyebrow pill, h2 `text-title text-white`, lead, CTA `inverse` + `StoreBadges`) → po prawej `media` (PNG/WebP z przezroczystością, 2 telefony) `absolute bottom-0 right-6 h-[110%] w-auto` od `md`.
- **Mobile**: zdjęcie 4:5, tekst u góry, mockup telefonów u dołu przycięty (`h-56 object-contain object-bottom`), odznaki w rzędzie. **Desktop**: `min-h-[26rem]`, tekst lewo, telefony prawo i wychodzą nad krawędź.
- **Pola CMS** (`blocks.cta-band`, dopisać): `variant` enum `band|photo` (domyślnie `band`), `image` media, `imageMobile` media, `media` media (mockup, opcjonalnie), `showStoreBadges` bool, `eyebrow` string ≤ 40. `tone` dziś wymagany `dark|tint`, przy `photo` ignorowany.
- **A11y**: h2. Mockup `alt=""` (dekoracja), odznaki z `aria-label="Pobierz z App Store"`.
- **Wydajność**: RSC, 0 JS. 2 obrazy lazy (tło ok. 60 KB, mockup ok. 40 KB AVIF).

#### C9. Karty bloga z kategoriami – `PostCard` (wariant istniejącego `blogPosts`)
- **Cel**: zrzut 4: zaokrąglone zdjęcie, data, tytuł, kolorowa pigułka kategorii, „Czytaj artykuł →”.
- **Gdzie**: home, /blog, strony miast (poradniki lokalne), artykuł („Czytaj też”).
- **Anatomia**: `article.group.relative` → zdjęcie `aspect-[3/2] rounded-card` + `Pill glass` z kategorią **na zdjęciu** w lewym górnym rogu (`absolute left-3 top-3`) → `time` `text-sm text-muted-dark` → h3 `line-clamp-3 text-lg font-semibold` (link na całą kartę) → excerpt `line-clamp-2` → „Czytaj artykuł” + `ArrowRight` z `group-hover:translate-x-0.5` (wizualnie; link jest jeden, więc „Czytaj artykuł” to `span aria-hidden`).
- **Kolor kategorii**: nowe pole `blog-category.color` enum `blue|green|navy|sand` mapowane na Pill: `neutral|go|brand|glass`. Nigdy hex z CMS.
- **Wielokategorie**: dziś `blog → category` to relacja 1:n (jedna kategoria). Pigułek jest 1. Jeśli klient chce więcej (CarFree/Carnet ma 1–2), dodać `tags` (m:n) i pokazać maks. 2.
- **/blog**: filtr kategorii jako **pigułki-linki** `/pl/blog/kategoria/[slug]` (osobne indeksowalne strony, SEO), w `Rail` na mobile. RAC niepotrzebny (nawigacja, nie stan).
- **Mobile**: `Rail` (dziś `Slider` z kropkami jako klient, a kropki zbędne przy peekingu, więc można przejść na serwerowy `Rail`). **Desktop**: `lg:grid-cols-3` (4 to za wąsko na tytuły PL).
- **Wydajność**: RSC. Przejście ze `Slider` na `Rail` to −1 komponent klienta na home. `sizes="(min-width:1024px) 26rem, 80vw"`.

#### C10. Sekcja FAQ (blok `faq`, wygląd) 🟡 (istniejące `FaqList`)
- **Cel**: zrzut 5: delikatne gradientowe tło, granatowa pigułka z ikoną nad nagłówkiem, pytania jako białe karty z okrągłym przyciskiem chevron.
- **Stan**: pigułka i białe karty z kółkiem już są na localhost. Brakuje: `section.background=wash` (C1), wspólnej karty P1 (dziś `border-muted`), CTA na dole.
- **Anatomia pytania**: `Disclosure` → `Heading level=3` → `Button` (pytanie `text-base font-semibold sm:text-lg` + kółko `size-9 rounded-full bg-tint text-blue-medium`, przy otwarciu `bg-blue-dark text-white rotate-180`) → `DisclosurePanel` (`hidden="until-found"`, odpowiedź renderowana na serwerze).
- **Nowe pole**: `cta` (`elements.link`, opcjonalne) → na dole karta „Nie znalazłeś odpowiedzi?” z telefonem i linkiem do kontaktu (Carnet). Telefon z `site.contact`.
- **A11y**: RAC Disclosure (accordion WAI-ARIA), schema FAQPage tylko raz na stronę (`structuredData`).
- **Wydajność**: jedyna wyspa to `FaqList` (RAC Disclosure). Już leniwa? Jeśli nie, `next/dynamic` nie jest potrzebny, bo treść jest w HTML.

#### C11. Strona FAQ z kategoriami – `FaqCategories` (Nowy element strony FAQ)
- **Cel**: Carnet: okruszki, H1 i zakładki „Wszystkie / Wynajem na dni / Na miesiące / W drodze / Płatności i kaucja / Szkody i reklamacje”.
- **Rekomendacja**: **pigułki-kotwice zamiast prawdziwych zakładek**. „Wszystkie” pokazuje wszystkie grupy (h2 na kategorię), a pigułka przewija do `#kategoria`. Sticky pod nagłówkiem (`sticky top-16 z-10 bg-white/90 backdrop-blur`), w `Rail` na mobile. Wszystkie pytania zostają w HTML i są widoczne, czyli najlepsze SEO (FAQPage z całością) i 0 JS.
  Opcja z filtrowaniem (ukrywanie innych kategorii): RAC `ToggleButtonGroup` (single selection) 🟡 i klasa `hidden` na grupach, przy czym **domyślnie wszystkie widoczne** (SSR). RAC `Tabs` odradzam, bo renderuje tylko aktywny panel, więc pytania znikają z HTML.
- **Wyszukiwarka pytań** (opcjonalnie, etap 2): RAC `SearchField` 🟡, filtr po tekście pytań na kliencie, ok. 1 KB.
- **Pola CMS**: nowa kolekcja `faq-category` (`name` string ≤ 40 wymagane, `slug` uid, `icon` custom icon, `order` integer). `elements.faq-item` += `category` relacja m:1 (opcjonalna, bez kategorii trafia do „Inne”). Blok `faq` += `groupByCategory` bool.
- **Mobile**: hero C6 ok. 240 px, pigułki w jednym przewijanym rzędzie, pierwsze pytanie widoczne w 1. ekranie (dziś po ok. 1,5 ekranu). **Desktop**: pigułki zawijane, `max-w-reading`, ewentualnie lewy sticky spis kategorii `lg:grid-cols-[16rem_1fr]`.
- **A11y**: `nav aria-label="Kategorie pytań"`, h2 per kategoria, `scroll-mt-32` na grupach.

#### C12. Kontakt – Nowy blok `contact` (+ `DepartmentCard`)
- **Cel**: zrzut 6: karta danych firmy, zdjęcie punktu, formularz obok, siatka działów.
- **Gdzie**: /kontakt (zastępuje 4 obecne sekcje tekstowe), skrócony wariant na stronach miast (`departments` bez formularza).
- **Anatomia**:
  1. `CompanyCard` (P1): lista wierszy `dl` → `div.flex.justify-between.py-3.border-b.border-line` (Infolinia z godzinami, e-mail, adres + „Pokaż na mapie”, NIP, REGON, KRS). Ikony w `IconBadge` 36 px. U góry przyciski „Zadzwoń” (`go`) i „Napisz”.
  2. Zdjęcie punktu `aspect-[4/3] rounded-card` (opcjonalne).
  3. Formularz: reużyć `LeadForm` z wariantem `contact` (temat: RAC `Select`: rezerwacja, reklamacja, faktura, firma; imię, e-mail, telefon, wiadomość, zgoda). RAC `TextField`, `Select`, `Checkbox`, `Form` 🟡 (leniwy, jak `lead-form-fields-lazy`).
  4. `DepartmentCard` × n: `h3` nazwa, opis 1 linia, `a[href^=tel]` i `a[href^=mailto]` z ikonami `Phone`/`Mail` (cel dotyku min. 44 px), godziny, opcjonalny link (np. formularz reklamacji).
- **Mobile**: kolejność: CompanyCard (z przyciskami „Zadzwoń”/„Napisz” na górze) → działy (1 kolumna, karty ok. 120 px) → formularz → zdjęcie (albo ukryte). **Desktop**: `lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]` (karta i zdjęcie po lewej, formularz po prawej), niżej działy `sm:grid-cols-2 lg:grid-cols-4`.
- **Pola CMS**: blok `contact`: `header` (`elements.section-header`), `showCompany` bool, `image` media, `formTopics` repeatable `elements.list-item`, `departments` repeatable `elements.department { name string ≤ 60 wymagane, text string ≤ 120, phone string, email email, hours string ≤ 80, link elements.link }`, `section`. Dane firmy w singletonie `site.contact` += `legalName`, `nip`, `regon`, `krs`, `address`, `mapUrl`, `hours`. **Jedno źródło** dla stopki, kontaktu i JSON-LD `Organization`.
- **A11y**: `dl/dt/dd`, linki z pełną treścią („Zadzwoń do działu reklamacji: +48 …” przez `aria-label`), błędy formularza RAC `FieldError`.
- **Wydajność**: RSC i jedna leniwa wyspa formularza (ładowana przy wejściu w viewport).

#### C13. Stopka SEO z miastami i lotniskami – `FooterLocations` (stopka, automatycznie)
- **Cel**: zrzut 7 (CarFree/Carnet), Rentalcars, SIXT: linkowanie wewnętrzne do każdej strony miasta i lotniska. Dziś grupa „Lokalizacje” ma 1 link.
- **Źródło (automatyczne)**: kolekcje `city` i `local-page` (opublikowane, w danym języku) + `pickupPoint` (RCS) → `airport` z encji punktu RCS (`point.airport`). Grupa „Wypożyczalnia w mieście” zawiera strony z punktem nie-lotniskowym (albo bez punktu). Grupa „Wynajem na lotnisku” zawiera strony, których punkt RCS jest lotniskiem. Sortowanie alfabetyczne (`Intl.Collator('pl')`). Edytor nic nie dopisuje, a nowa strona miasta sama trafia do stopki. Opcjonalne pole `city.footerLabel` string ≤ 30 („Wrocław” zamiast „Wypożyczalnia samochodów Wrocław”) i `hideInFooter` bool.
- **Anatomia**: nad zwykłymi kolumnami stopki: 2 grupy, każda `h2.text-sm.font-bold` + `ul` w kolumnach CSS (`columns-2 sm:columns-3 lg:columns-5 gap-x-6`, `li.break-inside-avoid`), link `text-sm text-white/75 hover:text-white py-1.5` (cel dotyku ≥ 24 px, WCAG 2.5.8). Pod spodem obecne kolumny (Oferta, Pomoc, Dokumenty, Kontakt) i płatności.
- **Mobile**: każda grupa to `<details>` z `summary` 48 px („Wypożyczalnia w mieście (18)”), linki w `columns-2`. Linki są w HTML także zamknięte, więc crawl działa. Od `lg`: `details::details-content { display: contents }` + `summary` ukryte (Chrome 131+, Safari 18.4+; starsze przeglądarki zostają przy zwijanym widoku, co jest akceptowalne). Wariant SIXT (pigułki „Miasta | Lotniska”) jako alternatywa na desktop: RAC `Tabs` odpada (ukrywa panel), więc pigułki-kotwice.
- **A11y**: `nav aria-label="Lokalizacje"`, nagłówki h2 (stopka ma już h2).
- **Wydajność**: RSC, w `cacheComponents` (tag `city`, `local-page`, rewalidacja webhookiem Strapi, który już jest w `lib/revalidate`). ok. 50 linków to ok. +4 KB HTML (gzip ok. 1 KB), 0 JS.

#### C14. Lokalizacje kompaktowe – `locations.layout = compact` (Wariant)
- **Cel**: blok lokalizacji ma 4270 px na telefonie (home) i 1104 px na /kontakt.
- **Anatomia**: nagłówek + `NetworkStat` („31 punktów w 18 miastach, 9 lotnisk”) → pigułki miast (`Pill outline`, link do strony miasta, jeśli istnieje, albo kotwica) → poniżej `<details>` per miasto (summary: miasto, liczba punktów, ikona lotniska; wnętrze: obecne karty punktów). Domyślnie otwarte tylko miasto z `pickupId` strony.
- **Mobile**: ok. 600–800 px zamiast 4270. **Desktop**: `lg:grid-cols-3` details albo obecny pełny widok (`full` zostaje dla /lokalizacje).
- **CMS**: `layout` enum `full|compact` (domyślnie `full`, home i kontakt przełączyć na `compact`). Dane z RCS (bez zmian), JSON-LD `AutoRental` bez zmian (treść jest w HTML).
- **Wydajność**: RSC, 0 JS. Spada liczba węzłów DOM (Lighthouse „Avoid excessive DOM size”) i koszt stylu/layoutu na telefonie.

#### C15. Kafle klas aut (istniejący `cars.layout = categories`) – dopracowanie
- Pigułka okresu na zdjęciu (`Pill glass`: „na dni” / „od 30 dni”) zamiast drobnego dopisku, cena `text-2xl font-bold tabular-nums`, „/ doba” `text-sm`. Kafel `bg-linear-to-b from-tint to-white` z autem na „podłodze” (cień elipsy `after:` `bg-blue-dark/10 blur-md`). Źródło: RCS (bez zmian). RSC.

#### C16. Pas oferty miesięcznej / B2B – `mediaText` + `section.background=brand`
- Istniejący `mediaText` na `brand` z Ornament `road` i zdjęciem auta wyciętym (PNG) zamiast prostokąta, `md:-mb-section` (auto „wjeżdża” w następną sekcję). Pole `mediaText.imageStyle` enum `rounded|cutout` (domyślnie `rounded`). RSC, 0 JS.

#### C17. Kroki (istniejący `features.steps`) – bez zmian
- Dobrze zrobione. Tylko `section.background=wash` zamiast płaskiego `tint` dla spójności z FAQ.

### 3.3 Mapa: komponent → strony
| Komponent | Home | Miasto | Dla firm | FAQ | Kontakt | Blog | Flota |
|---|---|---|---|---|---|---|---|
| C5 HeroSearch + C4 TrustBar | ● | ● | | | | | |
| C6 PageHero | | | | ● | ● | ● | ● |
| C3 Benefits | ● | ● | ● | | | | |
| C2 OverlayCard | ● | ● | ● | | | | |
| C15 Klasy aut | ● | ● | | | | | ● |
| C16 Pas brand | ● | | ● | | | | |
| C7 Opinie spotlight | ● | ● | ● | | | | |
| C14 Lokalizacje compact | ● | ● | | | ● | | |
| C10 FAQ sekcja | ● | ● | ● | | | | |
| C11 FAQ kategorie | | | | ● | | | |
| C12 Kontakt | | ○ (działy) | | | ● | | |
| C9 PostCard | ● | ● | | | | ● | |
| C8 Baner aplikacji | ● | ○ | | | | ● | |
| C13 Stopka SEO | wszystkie strony |||||||

---

## 4. Typografia i rytm

**Pytanie: nagłówki wersalikami jak CarFree („OGÓLNOPOLSKA WYPOŻYCZALNIA SAMOCHODÓW”)?**
Rekomendacja: **nie dla H1/H2. Tak, w kontrolowanej dawce, dla krótkich etykiet i nagłówków kart overlay.**

Uzasadnienie:
1. **Długość polskich słów**: „WYPOŻYCZALNIA” (13 znaków), „DŁUGOTERMINOWY” (14), „SAMOCHODÓW” (10). Poppins 700 w wersalikach ma średnią szerokość znaku ok. 0,72 em (o 15–20% szerzej niż małe litery). Przy `text-display` 36 px na 375 px (343 px treści) „DŁUGOTERMINOWY” zajmuje ok. 360 px, czyli **nie mieści się w linii**. Trzeba by zejść do ok. 30 px albo dzielić słowo (`hyphens-auto` w wersalikach wygląda źle). CarFree ratuje się krótkimi hasłami i wąskim krojem, a Poppins jest geometryczny i szeroki.
2. **Polskie znaki**: wersaliki z diakrytykami (Ż, Ó, Ś, Ł, Ć) mają akcenty nad linią wersalików. Przy `leading-[1.05]` (nasz `--text-display--line-height`) kropka „Ż” i kreska „Ó” zderzają się z linią wyżej. Wersaliki wymagają `leading-[1.15]` i więcej, co zjada miejsce na telefonie.
3. **Czytelność**: tekst wersalikami czyta się wolniej (brak kształtu wyrazu). Przy 80–90% ruchu z telefonu i krótkiej uwadze lepiej działa zdanie.
4. **Spójność**: Stripe, Airbnb, Carnet i nagłówki H2 CarFree używają zdań. Wersaliki SIXT to element marki SIXT (ich własny krój), a nie standard branży.
5. **Title Case** („Wypożyczalnia Samochodów”) jest niepolski. Poprawić w CMS na „Wypożyczalnia samochodów…”.

**Gdzie wersaliki tak** (zawsze `tracking-[0.06em]`, `leading-[1.15]`, max 3 słowa / 24 znaki):
- Eyebrow, pigułki, labele statystyk (już jest `text-eyebrow uppercase`).
- Nagłówek karty overlay (C2) **opcjonalnie**: pole `feature.uppercase` bool albo globalnie w wariancie, przy rozmiarze `text-[1.25rem] sm:text-[1.375rem] font-bold` i limicie 24 znaków w CMS. To daje „mocny” charakter CarFree tam, gdzie tekst jest krótki („BEZ KAUCJI”, „LOTNISKA”, „DLA FIRM”), bez psucia H1.

**Rytm i hierarchia** (uzupełnienie tokenów):
- Dodać `--text-display-xl` (hero, `clamp(2.5rem, 1.6rem + 4vw, 4.75rem)`, `font-weight 700`, `letter-spacing -0.03em`) tylko dla H1 hero na desktopie. Na mobile zostaje `text-display` (36 px) i max 2 linie (`text-balance`).
- Nagłówki kart: jeden poziom `text-subtitle` (20–24 px, 600). Dziś karty mieszają `text-lg font-bold` i `text-subtitle`, więc ujednolicić.
- Duże liczby (cena, ocena, statystyki): `text-3xl font-bold tabular-nums tracking-tight` i jednostka `text-sm font-medium` (wzorzec Stripe).
- Rytm sekcji: zasada „**co trzecia sekcja ma tło nie-białe z obrazem lub kolorem**” (C1). Sekwencja home: hero (foto) → benefits (biel, compact) → klasy (biel) → overlay (wash) → kroki (biel) → oferta miesięczna (brand + ornament) → opinie (foto) → lokalizacje (biel, compact) → FAQ (wash) → baner aplikacji (karta foto) → blog (biel) → SEO tekst (surface) → stopka.
- Promienie: karty `rounded-card` (20 px), karty-banery i hero-karta `rounded-[2rem]`, pigułki `rounded-full`. Nic pomiędzy.

---

## 5. Top 10 priorytetów (pierwsze wrażenie na telefonie)

Wpływ na PageSpeed (mobile, Lighthouse): **+** poprawa, **0** neutralnie, **−** koszt (z oszacowaniem).

| # | Zmiana | Komponenty | Dlaczego (telefon) | PageSpeed |
|---|---|---|---|---|
| 1 | **Hero mobile: krótszy, ocena Google pod „Pokaż auta”, H1 zdaniem, kadr mobilny z wolną strefą; desktop: formularz po lewej, Scrim od prawej** | C5, C4 | Pierwszy ekran (812 px) mówi: co, ile ludzi ufa, gdzie kliknąć. Dziś brak oceny, a atuty są pod foldem. | **0/+** (mniejszy kadr mobilny AVIF ≤ 70 KB może poprawić LCP o 100–300 ms; wariant bez zdjęcia jeszcze więcej) |
| 2 | **Lokalizacje compact na home i kontakcie** (4270 → ok. 700 px) | C14 | Strona krótsza o ok. 30%, FAQ i blog osiągalne kciukiem. | **+** (−ok. 1500 węzłów DOM, mniej stylu/layoutu, TBT −20–50 ms na słabym Androidzie) |
| 3 | **„Dlaczego MobiCars” jako karty overlay w Rail** (1396 → ok. 520 px), w tym jedna karta brand z ornamentem | C2, P4, P6 | Najbardziej „zapamiętywalny” element CarFree, od razu mniej generycznie. | **0** (te same 4 zdjęcia lazy, `quality 60`; SVG inline < 1,5 KB) |
| 4 | **System teł sekcji** (wash / photo / brand + ornament) i ujednolicona karta P1 | C1, P1, P6, P7 | Rytm biel/foto/kolor zamiast 10 jednakowych pasów, a efekt „markowy” bez zmiany kolorów. | **0** (CSS i SVG; każde tło `photo` to +1 lazy obraz ok. 50 KB) |
| 5 | **Pasek korzyści w stylu SIXT pod hero** (bez kaucji, bez limitu km, 30+ punktów z RCS) | C3, C4 | Twarde fakty w 2. ekranie, czytane w 3 s. | **0** (0 JS, 0 obrazów) |
| 6 | **Opinie spotlight na zdjęciu** | C7 | Emocja i dowód społeczny w jednym ekranie, wyróżnia się od reszty. | **0/−** (+1 lazy obraz ok. 50 KB, wyspa strzałek ok. 0,6 KB, tylko desktop) |
| 7 | **Strona FAQ: PageHero z okruszkami + pigułki kategorii** (pierwsze pytanie w 1. ekranie) | C6, C11, C10, P9 | Dziś 430 px zdjęcia i H1 „Wynajem aut”. Po zmianie użytkownik od razu ma odpowiedzi. | **+** (bez zdjęcia LCP: LCP tekstowy, −80–150 KB; kategorie jako kotwice 0 JS) |
| 8 | **Kontakt: dane firmy, działy, formularz** | C12 | Telefon i e-mail działu na 1 tap. Wiarygodność (NIP/KRS) jak u konkurencji. | **0/−** (formularz leniwy, ok. 8–12 KB JS dopiero w viewport; strona krótsza o lokalizacje) |
| 9 | **Stopka SEO: miasta i lotniska automatycznie z CMS + RCS** | C13 | Na telefonie zwinięta (2 × 48 px), a dla Google ok. 50 linków wewnętrznych na każdej stronie. | **0** (+ok. 1 KB gzip HTML, 0 JS) |
| 10 | **Karty bloga z kolorowymi kategoriami + baner aplikacji na zdjęciu** | C9, C8, P2, P10 | Dwa „ładne” momenty pod koniec strony. Carsharing dostaje stałe CTA. | **+/−** (Slider → Rail: −1 komponent klienta, ok. −2 KB JS; baner +2 lazy obrazy ok. 100 KB) |

Poza listą, ale wpływa na pierwsze wrażenie: modal „Masz niedokończoną rezerwację” przy każdym wejściu przykrywa hero. Lepszy byłby pasek pod nagłówkiem (nie blokuje i nie przesuwa LCP).

**Kolejność wdrożenia (zależności)**: P1–P8 (prymitywy) → C1 (SectionStyle w Strapi) → 1, 2, 3, 5 → 4 → 6, 7 → 8, 9 → 10. Zmiany schematów Strapi (enumy na końcu, nowe pola opcjonalne) w jednej migracji: `elements.section` (+background, backgroundImage, backgroundImageMobile, ornament), `elements.feature` (+tone, imageMobile, uppercase), `blocks.features.variant` (+overlay, benefits), `blocks.hero` (+searchSide, focalPoint, layout+page, trust), `blocks.reviews` (+layout), `blocks.cta-band` (+variant, image, imageMobile, media, showStoreBadges, eyebrow), `blocks.locations` (+layout), `blocks.faq` (+cta, groupByCategory), `elements.faq-item` (+category), nowe: `faq-category`, `blocks.contact`, `elements.department`, `blocks.trust-bar`, `blog-category.color`, `site.contact` (+dane rejestrowe), `city`/`local-page` (+footerLabel, hideInFooter).

---

## 6. Runda 2 researchu: Novaride, RentQ, pełne strony CarFree/Carnet

Data: 2026-11-13. Metoda: przeglądarka (1440 px i 375 px), odczyt struktury DOM (nagłówki, wysokości sekcji, skrypty) i zrzuty. Cookies: żadne demo nie pokazało banera. Nic nie było wypełniane.
- **Novaride** (WordPress + Elementor, demo.awaikenthemes.com/novaride): 6 stron głównych, czyli 3 warianty hero (zdjęcie / wideo / slideshow) × motyw jasny i ciemny. Pod hero treść jest identyczna, a wersje ciemne to te same strony w odwróconych kolorach. Obejrzane podstrony: About, Services, Service single, Car lists, Car single, Car type, Pricing, Drivers, Driver details, Image gallery, Testimonials, Contact, FAQs, Blog, Blog single, 404. Video gallery i podstrony w wersji ciemnej pominięte, bo mają ten sam układ.
- **RentQ** (Tailwind HTML): podgląd na themeforest zatrzymał się na weryfikacji Cloudflare („Cierpliwości…”), więc jej nie obchodziłem. Adres demo wziąłem z opisu produktu (preview.envytheme.com/rentq-html → templates.envytheme.com/rentq/). Obejrzane: index 1–4, dashboard, about, vehicles, vehicle-details, drivers, services, service-details, locations, pricing, careers, blog-right-sidebar, blog-details, contact. Pominięte: shop, product-details, driver-details, career-details i blog-grid (nieistotne dla nas albo taki sam układ jak obejrzane). **RentQ nie ma strony 404** (`404.html` zwraca goły 404 serwera nginx).
- **CarFree/Carnet, pełne strony**: na podstawie opisu zrzutów od klienta i rundy 1 (§1). Strony nie były otwierane ponownie.
- **Nasze strony** (localhost 375 px): /pl/flota, /pl/flota/toyota-aygo-1218, /pl/blog, artykuł bloga, 404, a także nagłówki /pl/kontakt, /pl/faq i /pl/dla-firm (HTML). Od rundy 1 doszły: stopka z grupami miast i lotnisk (C13), działy na kontakcie (C12, część), kategorie na FAQ (C11, część) i 404 z dwoma CTA.

**Wspólny wniosek o wydajności szablonów.** Oba szablony wyglądają „bogato” głównie dzięki animacjom wejścia: Novaride ma preloader na cały ekran, H1 pojawiający się litera po literze i fade-in każdej sekcji, a RentQ ma scrollCue (fade-in). Na telefonie oznacza to, że **przez pierwsze 1–2 s H1 i formularz są niewidoczne**. Po załadowaniu strona Novaride ma 59 skryptów, 43 arkusze CSS, 2132 węzły DOM i 12 000 px wysokości na 375 px. RentQ ma Swiper + scrollCue + fslightbox, 15 400 px na 375 px, a pasek kontaktowy nad nagłówkiem zajmuje 110 px na telefonie. **Przenosimy kompozycję, a nie ruch.**

### 6.1 Novaride

**Strona główna (Home 1–3, light i dark)**: hero na zdjęciu z H1 wyśrodkowanym → formularz „Need to Rent a Luxury Car?” jako biała karta nachodząca na dolną krawędź hero → O nas (2 owalne zdjęcia + 2 punkty z ikoną) → Usługi (4 karty z ikoną, schodkowo) → Flota (Swiper kart: auto studyjne, pigułka typu, drzwi/pasażerowie, cena „/Per Day”, okrągła strzałka) → 4 wysokie kafle typów aut na zdjęciu → Jak to działa (akordeon 3 kroków + zdjęcie z plakietką „2 tys.+ klientów”) → wideo na zdjęciu z paskiem logotypów marek → Dlaczego my (4 punkty wokół auta wyciętego) → FAQ (zdjęcie + akordeon) → Opinie (karuzela) → baner CTA na czarnej karcie z siatką i autem → Blog (1 duża karta + lista 3) → stopka jako zaokrąglona czarna karta z newsletterem.
- **Warto**:
  1. **Formularz nachodzący na hero** (`-mt-24`, biała karta `shadow-float`). Na desktopie dobrze spina hero z resztą strony. U nas ma znaczenie tylko na desktopie, a na telefonie formularz zostaje w hero (C5).
  2. **Kafle typów aut na zdjęciu** (4 wysokie karty, biały tytuł u góry, okrągła strzałka w rogu). To ta sama rodzina co C2 `OverlayCard`, co potwierdza kierunek. Na telefonie: `Rail`, karta 78%.
  3. **Blog: 1 karta wyróżniona + lista 3 krótszych** (zdjęcie i tytuł obok). Mniej pikseli niż 3 równe karty, a hierarchia jest czytelna. Na telefonie: pierwsza karta pełna, pozostałe jako wiersze `grid-cols-[6rem_1fr]` (ok. 100 px na wpis).
  4. **Baner CTA na ciemnej karcie z cienką siatką i autem wyciętym**, wychodzącym poza kartę. Pasuje do C16 i Ornament `grid`.
  5. **Stopka jako zaokrąglona karta inset** (`rounded-[2rem]` z marginesem od krawędzi). Spójne z naszą zasadą promieni (§4).
- **Nie brać**: preloader (bezpośrednio pogarsza LCP), animację H1 litera po literze, fade-in sekcji przy przewijaniu, hero w wariantach wideo i slideshow (kilka MB, autoplay), Swiper floty i opinii, pływający przycisk „Buy Now”, opinie ze zdjęciami stockowymi i zmyślonymi nazwiskami, plakietkę „2 tys.+ klientów” bez źródła.

**About**: hero podstrony jako **zaokrąglona karta inset ze zdjęciem i okruszkami** → O nas → logotypy partnerów → zakładki Wizja/Misja/Podejście (pigułki, pod spodem tekst, lista z ptaszkami i zdjęcie) → wideo z kartą „3100+ zadowolonych klientów” → Dlaczego my → kierowcy → opinie.
- **Warto**: (1) hero podstrony jako karta inset, czyli wariant `inset` C6 (zob. 6.4); (2) pigułki-zakładki dla 3 krótkich tekstów zamiast 3 sekcji, co mamy już w `ScenarioTabs`; (3) karta statystyki nałożona na zdjęcie (duża liczba z małym podpisem), u nas wyłącznie z liczbami z RCS lub z synchronizacji opinii.
- **Nie brać**: sekcji „zespół/kierowcy” (MobiCars wynajmuje bez kierowcy) i wideo YouTube w iframe (jeśli kiedyś, to fasada: miniatura z przyciskiem, iframe dopiero po kliknięciu).

**Services / Service single**: lista 7 kart z ikoną. Single: **lewa kolumna z listą usług (aktywna podświetlona) i kartą „Need help?”** (ikona, 1 zdanie, „Contact Now”), po prawej zdjęcie, tekst, lista z ptaszkami, galeria 2 zdjęć i FAQ usługi.
- **Warto**: (1) aside z nawigacją po rodzeństwie i kartą pomocy, który przenosimy jako `SubpageLayout with-aside` (C32) dla /dla-firm/*, długoterminowego i lotnisk; (2) FAQ na końcu strony usługi (pytania z kategorii FAQ tej usługi, C11).
- **Na telefonie**: aside trafia **pod** treść, a nawigacja rodzeństwa staje się `Rail` pigułek nad H1.

**Car lists / Car type**: lewy panel z wyszukiwarką i checkboxami typów oraz siatka 3 kart z paginacją. Car type to 6 kafli na zdjęciu.
- **Warto**: kafle typów jako strona-hub (u nas `cars.layout=categories` już jest, C15). Lewy panel filtrów na desktopie jest czytelniejszy niż przycisk „Filtry” (zob. 6.5).
- **Nie brać**: paginacji przy 34 autach (lepsza jest jedna lista, bo wszystkie auta są w HTML).

**Car single**: hero ze zdjęciem i nazwą → **lewa karta: cena „$248/Per Day”, 6 parametrów w wierszach `dt/dd`, „Book Now” + ikona WhatsApp** → po prawej slider zdjęć, 2 kafle „Unlimited KMs”, opis, 3 punkty z ptaszkami, siatka wyposażenia z ptaszkami i **„Rental Conditions” jako akordeon** (prawo jazdy, ubezpieczenie, płatności, anulowanie, palenie/zwierzęta, wiek).
- **Warto**: (1) **warunki najmu jako akordeon na stronie auta**, bo odpowiada na obiekcje tuż przed decyzją; u nas z CMS (kategoria FAQ „Warunki”), czyli C28; (2) 2–3 kafle korzyści przy galerii („Bez limitu km w PL”, „Bez kaucji”) z globalnych pigułek CMS; (3) karta ceny z parametrami w wierszach (u nas cena i parametry już są).
- **Nie brać**: slidera z kropkami bez miniatur (nasza galeria 1/10 z miniaturami jest lepsza) i WhatsApp jako drugiego CTA (tylko jeśli klient ma obsługę WhatsApp, a w CMS go nie ma).

**Pricing**: 3 karty planów (auto wycięte, nazwa, 1 zdanie, „$29 / Hours”, CTA), środkowa wyróżniona kolorem. Pod spodem baner CTA i opinie.
- **Warto**: wyróżnienie jednej karty (u nas pole CMS `highlight`, bez etykiety „najpopularniejszy”, jeśli nie ma danych). **Nie brać**: cen wpisanych w CMS, bo ceny są z RCS (C27).

**Drivers / Driver details**: nie dotyczy (wynajem bez kierowcy).

**Image gallery**: siatka 3×n zdjęć `rounded-3xl` z lightboxem. **Warto**: tylko jako sekcja na stronie punktu lub miasta („Tak wygląda nasz punkt”), C26. **Nie brać**: osobnej strony galerii (zero wartości SEO i konwersji).

**Testimonials**: siatka 3×n kart opinii (gwiazdki, tekst, awatar, rola). **Nie brać**: osobnej strony opinii z ręcznie wpisanymi tekstami. U nas opinie są z synchronizacji, a strona `/opinie` ma sens tylko wtedy, gdy jest ich dużo (wtedy siatka i filtr źródła).

**Contact**: **ciemna karta „Contact information”** (telefon, e-mail, adres, social, dekoracyjne koła) obok formularza (imię, e-mail, telefon, wiadomość), pod spodem mapa Google w iframe.
- **Warto**: ciemna karta kontaktu jako akcent obok jasnego formularza (C12 `CompanyCard`, wariant `dark`). **Nie brać**: iframe Google Maps (ok. 0,5–1 MB i skrypty stron trzecich); zamiast niego link „Pokaż na mapie” albo C24.

**FAQs**: **lewy sticky panel kategorii-kotwic** (4 pozycje ze strzałką), po prawej grupy z H2 i akordeonem. Otwarte pytanie wyróżnione kolorem marki.
- **Warto**: potwierdza C11. Na desktopie `lg:grid-cols-[16rem_1fr]` ze sticky spisem, a na telefonie pigułki w `Rail`.

**Blog / Blog single**: siatka 3 kart (zdjęcie, data, tytuł, „Read More”). Single: hero-karta z tytułem na zdjęciu, data i kategoria, tekst, tagi-pigułki, ikony udostępniania, formularz komentarza.
- **Warto**: tytuł artykułu na zdjęciu w karcie inset (hero `inset`) **tylko na desktopie**; na telefonie tytuł nad zdjęciem (dziś tak jest i to lepiej dla LCP). **Nie brać**: komentarzy (moderacja, spam, RODO).

**404**: hero podstrony z „Page Not Found” i ilustracja „404”. **Nie brać**: ilustracji. Nasza 404 jest już lepsza (2 CTA), do rozwinięcia w C30.

### 6.2 RentQ

**Index 1** (sekcje w kolejności, 1440 px): hero split (H1 z akcentem koloru, 1 zdanie, CTA i auto wycięte na kształcie z napisem „CAR RENTAL”, 3 punkty z ptaszkami) → formularz pionowy w zielonkawej karcie obok „3 kroków” → **flota na granacie z zakładkami kategorii (All / Economy / SUVs / Luxury / Vans)** i siatką kart (zdjęcie, model, klasa, cena „/per day”, 4 parametry z ikoną, „Rent Now” i „See Details”) → Dlaczego my + 2 duże liczby („1K+ pojazdów”, „99%”) → **promocje: 3 karty z odliczaniem czasu** i ceną przekreśloną → baner na zdjęciu z wideo → **„Popular Rental Locations”: karty punktów** → opinie na zdjęciu z kartami → FAQ na granacie w 2 kolumnach + „Still have questions? Contact us” → blog (1 karta + lista) → pas „Limited Time Offer” → newsletter → stopka.
- **Warto**:
  1. **Zakładki kategorii nad flotą**, czyli to, czego chciał klient w CarFree. Tu jako pigułki na ciemnym tle nad siatką. U nas C18 z kategoriami z RCS.
  2. **Karta auta z dwoma akcjami** („Rent Now” jako główna i „See Details” jako tekstowa). U nas „Zarezerwuj” prowadzi do formularza z wybraną klasą, a „Szczegóły” do strony auta. Na telefonie 2 przyciski w jednym rzędzie, każdy min. 44 px.
  3. **Karta punktu** (zdjęcie, adres, godziny, usługa, dolny pasek 3 mini-statystyk). U nas `LocationCard` (C34) z godzinami i typem punktu z RCS, bez wymyślonych „5 min wait time”.
  4. **FAQ w 2 kolumnach na granacie** z linkiem „Masz pytania? Kontakt” w rogu. Pasuje do C10 (`section.background=brand`) jako alternatywa dla `wash`.
- **Nie brać**: **odliczania czasu w promocjach** (fałszywa pilność, JS co sekundę, a polskie przepisy o nieuczciwych praktykach rynkowych są wrażliwe na „fałszywą presję”), fade-in hero (na telefonie H1 jest niewidoczny przy załadowaniu, zob. zrzut), 110-pikselowego pomarańczowego paska kontaktowego nad nagłówkiem na telefonie, 2 CTA o tej samej wadze w hero.

**Index 2**: hero z autami w rzędzie → 3 kroki jako karty z listą ptaszków → popularne auta → baner „20% przy 4+ dniach” → o nas z kartą „15 lat” → promocje → dlaczego my (akordeon z ikonami) → **opinie z podsumowaniem platform (TripAdvisor 4,5 · 1870+, Google 4,9 · 2450+, Yelp 4,0 · 1230+)** → logotypy marek → **sekcja aplikacji: 3 liczby (ocena w sklepie, pobrania, ranking) i odznaki sklepów obok zdjęcia telefonu w dłoni** → **4 funkcje aplikacji** (rezerwacja w 2 min, lokalizacja auta, cyfrowy kluczyk, czat 24/7) → lokalizacje → **„Nie znalazłeś swojej lokalizacji? Zaproponuj”** → FAQ → newsletter.
- **Warto**: (1) **podsumowanie ocen per platforma** nad opiniami (C33): tylko platformy, z których synchronizujemy, z liczbą i datą; (2) **4 funkcje aplikacji** pod banerem aplikacji, co jest idealne dla carsharingu MobiCars (ikona, tytuł ≤ 24 znaki, 1 zdanie), C8 rozszerzone; (3) CTA „Nie ma punktu w Twoim mieście? Dowieziemy auto / zapytaj” pod lokalizacjami, ale tylko jeśli dowóz pod adres jest w ofercie (RCS ma opłaty za podstawienie, zob. `offers.ts`).
- **Nie brać**: liczb aplikacji (ocena, pobrania, „#1”) bez źródła. Ocenę ze sklepu pokazywać tylko wtedy, gdy będzie z API sklepu albo zatwierdzona przez klienta jako stała z datą.

**Index 3 (szofer)**: hero na pełnym zdjęciu kierowcy → wartości → marki → usługi → flota → 4 kroki → promocje → **baner „do 25% na transfery lotniskowe” z „Zadzwoń: +1…” obok CTA** → **tabela cen 4 kart z listą „w cenie” i etykietą narożną** → kierowcy → opinie z platformami → CTA → FAQ. **Warto**: telefon obok CTA na banerze promocji (B2B i lotniska dzwonią) oraz karty planów z listą „w cenie” (C27). **Nie brać**: tematu szofera.

**Index 4**: hero na pełnym zdjęciu, H1 wyśrodkowany i CTA → **poziomy formularz na granatowym pasie pod hero** (miejsce, cel, data, typ pojazdu, „Book Car Now”). Reszta jak w Index 1. **Warto**: na desktopie pas formularza pod hero jako wariant dla stron miast (zdjęcie miasta bez nakładania formularza). Na mobile formularz zostaje w hero.

**Dashboard**: panel admina (4 KPI, aktywność). Nie dotyczy strony www (konto klienta jest osobno w `components/account`).

**About / Careers / Drivers**: tekst + 2 zdjęcia z plakietką lat, marki, „dlaczego my”, CTA, opinie. Careers: benefity, kultura, oferty pracy w kartach, „Nie widzisz roli?”. **Warto**: Careers dopiero przy potrzebie rekrutacji (prosty blok `jobs` z CMS). Reszta jak Novaride.

**Vehicles**: hero podstrony (biały, z okruszkami i zdjęciem ręki z kluczykiem po prawej) → **pasek 4 filtrów w karcie** (typ, zakres ceny, liczba miejsc, sortowanie) → siatka kart jak na home. **Warto**: **filtry widoczne od razu na desktopie** (4 selecty w rzędzie). U nas na telefonie: pigułki kategorii widoczne i „Filtry” dla reszty (zob. 6.5).

**Vehicle details**: hero podstrony → zdjęcie → nazwa, 1 zdanie, cena po prawej → przegląd → **specyfikacja w 2 kolumnach `label: wartość`** → wyposażenie z ptaszkami → bezpieczeństwo (4 karty z opisem) → **prawa kolumna: formularz „Book This Vehicle” i „Included in Price” (lista ptaszków)** → karta kierowcy. Sidebar **nie jest sticky**.
- **Warto**: **„W cenie” jako osobna lista obok rezerwacji** (C28). U nas: ubezpieczenie OC/AC, assistance i limit km z globalnego CMS oraz z RCS, jeśli są w danych.
- **Nie brać**: bezpieczeństwa i wyposażenia opisanego marketingowo (wyposażenie u nas jest z RCS, opisów nie dopisujemy).

**Services / Service details**: siatka 6 usług + kroki + 4 typy wynajmu. Single: zdjęcie, H2, lista ptaszków, punkty z ikonami, „Major Airport Locations”, proces w 6 krokach, FAQ, **aside z listą usług (+) i kartą-banerem „Need a Ride? Book Your Car Now.” (zdjęcie auta, CTA)**. Potwierdza C32 i C29: aside = nawigacja rodzeństwa + karta CTA.

**Locations**: hero → 3 karty punktów → **„Find a Location Near You”: mapa Google (iframe) + lista miast z wyszukiwarką** → **„Cities We Serve”: 8 kafli (miasto + „30+ pojazdów”)** → baner „Can't find your location?”.
- **Warto**: układ mapa | lista z wyszukiwarką (u nas lekka mapa SVG, C24) oraz kafle miast z liczbą punktów z RCS. **Nie brać**: iframe Google Maps i liczby pojazdów (RCS nie podaje dostępności per miasto w sposób stały).

**Pricing**: 4 karty (nazwa, 1 zdanie, cena „/ per day | 8 hours included”, CTA, 6 ptaszków), narożna wstążka „Most Popular”, pod spodem przypis o dodatkowych godzinach drobnym drukiem. **Warto**: przypis z warunkami pod tabelą (uczciwe, czytelne) i lista „w cenie” w każdej karcie. **Nie brać**: wstążki „Most Popular” bez danych.

**Blog (right sidebar) / Blog details**: lista z dużymi kartami. Sidebar: wyszukiwarka, **kategorie z liczbą wpisów**, popularne wpisy (miniatura + tytuł + data), tagi, galeria, CTA „Need a Ride?”. Single: autor, data, **„8 min read”**, H2 i H3 w treści, komentarze.
- **Warto**: (1) **czas czytania** przy dacie; (2) **kategorie z liczbą wpisów** (na mobile jako pigułki, C9); (3) **karta CTA rezerwacji w sidebarze** (na mobile wstawiona po 2. sekcji artykułu i na końcu).
- **Nie brać**: galerii i tagów w sidebarze, komentarzy, braku H1 (RentQ ma tytuły stron jako H2 na każdej podstronie).

**Contact**: hero → formularz (imię, e-mail, telefon, temat-select, wiadomość) obok **2 kart wsparcia: „Phone Support” (numer, „24/7 Availability”, numer międzynarodowy) i „Email Support” (adres, czas odpowiedzi, zakres)** → 3 karty lokalizacji → mapa. **Warto**: **czas odpowiedzi przy e-mailu** („Odpowiadamy w ciągu 24 h”), ale tylko jeśli klient to potwierdzi. Pole `responseTime` w `elements.department`.

### 6.3 CarFree/Carnet – pełne strony: czego jeszcze nie mamy w katalogu

| Wzorzec (zrzut klienta) | Źródło | Status w katalogu | Decyzja |
|---|---|---|---|
| Hero jako zaokrąglona karta z gradientem, zakładki Na dni / Na miesiące, poziomy formularz w białej pigułce, odznaki Google i Trustpilot po prawej, atuty z ptaszkami pod formularzem | CarFree | C5 + C4 (formularz pionowy po lewej, wymóg klienta) | Bez zmian. Wariant `card` hero (inset `rounded-[2rem]`) jako opcja wizualna na desktopie, bo na mobile karta inset zjada 16 px z każdej strony i to akceptowalne. Odznaki ocen **tylko z synchronizacji**. Trustpilot dopiero wtedy, gdy MobiCars tam jest. |
| **3 karty promocyjne pod hero** (kod w aplikacji, program punktów, rezerwuj w aplikacji) | CarFree | brak | **Nowe: C19 `promoCards`** |
| „Wypożyczalnia nr 1”: 3 wysokie karty i **pod każdą statystyka z ikoną** | CarFree | C2 bez statystyk | **Zmiana C2: `stat` pod kartą (C21)**. Bez „nr 1”, chyba że jest źródło (ranking, nagroda). |
| Pasek ocen Google/Trustpilot jako osobna sekcja | CarFree | C4 `strip` | Bez zmian |
| **„Wybierz pojazd” z zakładkami kategorii** i karuzelą kart (rocznik, parametry, cena przekreślona/promocyjna, „Wybierz”) | CarFree, RentQ | C15 (kafle klas), brak zakładek | **Nowe: C18 `cars.layout=tabs`**. Cena przekreślona tylko z RCS (gdy jest cena promocyjna). Rocznik tylko, jeśli jest w RCS. |
| Baner zdjęcia „Twoja podróż zaczyna się tutaj” | CarFree | C8/C1 `photo` | Bez zmian |
| Długi tekst SEO zwijany | CarFree, Carnet | §2 „Tekst SEO” bez zwijania | **Zmiana**: `content.collapsible` bool → `<details>` z pierwszymi 2 akapitami widocznymi (cały tekst w HTML, 0 JS). Zob. C36. |
| **„Oddziały w każdym mieście”: mapa Polski z pinezkami + lista z wyszukiwarką** | CarFree | C14 (bez mapy) | **Nowe: C24 `PointsMap`** |
| Baner aplikacji | CarFree, Carnet | C8 | Bez zmian (+ funkcje aplikacji z RentQ) |
| **Stopka: newsletter + 4 kafelki kontaktu** (infolinia 24/7, rezerwacje, obsługa klienta, długoterminowe) | CarFree | C13 (lokalizacje), brak kafelków | **Nowe: C25 `FooterContactTiles`**. Newsletter jako osobna decyzja (C23). |
| Carnet: 4 karty atutów **z linkiem** | Carnet | C3 `benefits` bez linku | **Zmiana C3**: opcjonalny `link`, wtedy cała karta klikalna i strzałka. |
| Carnet: „Rodzaje pojazdów”, kafle ze zdjęciem i strzałkami | Carnet | C15 + `Rail` | Bez zmian (strzałki tylko desktop, jak C7). |
| **Carnet: duży panel promocji z zakładkami u dołu** (weekend / długoterminowa / z kierowcą / zakup czy wynajem) | Carnet | `scenarios` + `ScenarioTabs` (RAC Tabs) już istnieją | **Nowe: C20 wariant `scenarios.layout=panel`** |
| Opinie jasne z nagłówkiem „Zaufało nam ponad 10 000 klientów” | Carnet | C7 / `reviews` | Nagłówek z liczbą **tylko z danych** (liczba opinii z synchronizacji albo liczba wynajmów z RCS zatwierdzona przez klienta). |
| FAQ na gradiencie | Carnet | C10 `wash` | Bez zmian |
| Blog 4 karty | Carnet | C9 (3 kolumny) | Bez zmian (4 kolumny za wąsko na polskie tytuły). |
| Newsletter na granatowej karcie | Carnet | brak | C23 (decyzja klienta) |

### 6.4 Nowe i zmienione komponenty

Numeracja kontynuuje §3. Zasady 3.0 obowiązują bez zmian.

#### C18. Zakładki kategorii nad karuzelą aut – `cars.layout = tabs` (Wariant) 🟡
- **Cel**: CarFree „Wybierz pojazd” / RentQ „Our Fleet”: szybki wybór typu bez wchodzenia do floty.
- **Gdzie**: home (zamiast lub obok `categories`), strony miast, /dla-firm (domyślnie zakładka „Dostawcze”).
- **Źródło (RCS, automatycznie)**: `car.categories` (`small | compact | large | eco | delivery`, custom fields RCS, kolejność `CATEGORY_ORDER` z `fleet-browser.tsx`) + zakładka pochodna **„7+ miejsc”** (`seats ≥ 7`). Etykiety z i18n: „Małe”, „Kompaktowe”, „Duże i SUV”, „Ekologiczne”, „Dostawcze”, „7–9 miejsc”. **Zakładka pojawia się tylko wtedy, gdy ma ≥ 1 auto.** Pierwsza zakładka „Wszystkie” albo `defaultCategory` z CMS. Nazw „Premium”, „SUV” czy „Kombi” nie wymyślamy, dopóki RCS ich nie ma (zalecenie dla klienta: dodać flagi `isSuv`, `isPremium`, `isEstate` w RCS i wtedy zakładki pojawią się same).
- **Anatomia**: SectionHeader → `Tabs` (reużyć `ScenarioTabs`: pigułki h-11, `Rail` na mobile) → `TabPanel` × n z **`shouldForceMount`** (wszystkie auta w HTML, nieaktywne panele `hidden`, więc crawl i brak skoku przy przełączaniu) → `Rail` kart `FleetCard compact` (limit 8 na zakładkę) → karta końcowa „Zobacz wszystkie: Dostawcze (6) →” prowadząca do `/pl/flota?category=delivery` (filtry floty już czytają query string).
- **`FleetCard compact`**: zdjęcie auta na `bg-linear-to-b from-tint to-white` (C15) → `Pill` klasy → h3 model + „lub podobny” → 3 parametry (miejsca, skrzynia, paliwo; ikony lucide 16 px) → cena `od 89 zł / doba` (`text-2xl font-bold tabular-nums`) + pigułka okresu. **Cena przekreślona tylko wtedy, gdy RCS zwraca cenę promocyjną.** CTA: „Wybierz” (główne, do rezerwacji z `segmentId`) i „Szczegóły” (link tekstowy).
- **Mobile 375**: pigułki w 1 przewijanym rzędzie (ok. 52 px), karta `w-[78%]`, widać fragment następnej. Sekcja ok. 640 px. **Desktop**: pigułki zawijane, `lg:grid-cols-4` (bez karuzeli), maks. 8 kart.
- **Pola CMS** (`blocks.cars`): `layout` enum += `tabs`, `defaultCategory` enum (`all|small|compact|large|eco|delivery|seats7`, domyślnie `all`), `limit` (istnieje). Bez listy aut w CMS.
- **Interakcje**: RAC `Tabs` (strzałki, Home/End, `aria-selected`), zaznaczenie nie zmienia URL-a. Alternatywa 0 JS: pigułki-linki do `/flota?category=` (gorsze, bo wychodzi ze strony).
- **A11y**: `TabList aria-label="Kategorie aut"`, panele `aria-labelledby`. Karty `ul/li`, `h3`.
- **Wydajność**: wyspa `ScenarioTabs` już istnieje (0 nowego JS przy reużyciu). DOM: 8 kart × 6 zakładek = do 48 kart. Przy zakładkach z dużym nakładaniem się aut limit 6 i `content-visibility: auto` na ukrytych panelach. Obrazy lazy, a w ukrytych panelach `loading="lazy"` nie pobiera ich do czasu pokazania.

#### C19. Karty promocyjne pod hero – Nowy blok `promoCards`
- **Cel**: CarFree, 3 karty z grafiką tuż pod hero (kod rabatowy w aplikacji, program lojalnościowy, rezerwacja w aplikacji).
- **Gdzie**: home (pod `benefits`), strona carsharingu, opcjonalnie strony miast.
- **Anatomia**: `Rail` → `article.relative.isolate.overflow-hidden.rounded-card` → tło `tone` (`brand` granat + Ornament, `go` `go-strong`, `tint`) albo Image `fill` + Scrim → `Pill glass` (np. „Aplikacja”) → h3 (≤ 50 znaków) → 1 zdanie → **chip kodu** (`font-mono` w ramce przerywanej, opcjonalny przycisk „Kopiuj” 🟡 0,3 KB `navigator.clipboard` z RAC `Button` i komunikatem `aria-live`) → link na całą kartę → przypis „Szczegóły w regulaminie” (link).
- **Mobile**: `Rail`, karta `w-[82%] aspect-[16/10]` (ok. 220 px). **Desktop**: `lg:grid-cols-3`.
- **Pola CMS**: `items` repeatable `elements.promo { title ≤50 wym., text ≤90, tone enum, image, imageMobile, code string ≤20, link elements.link wym., validFrom date, validUntil date, termsLink elements.link }`, `section`.
- **Reguły**: karta po `validUntil` **znika sama** (filtr na serwerze + rewalidacja `cacheLife` do daty). **Bez odliczania czasu.** Kod i warunki tylko z CMS (z regulaminem promocji).
- **A11y**: h3, link na całą kartę i osobny przycisk „Kopiuj kod” (poza linkiem, `relative z-10`).
- **Wydajność**: RSC, opcjonalna wyspa kopiowania ok. 0,3 KB. Ilustracje SVG/AVIF ≤ 30 KB, lazy.

#### C20. Panel promocji z zakładkami (Carnet) – `scenarios.layout = panel` (Wariant)
- **Cel**: duża karta: tekst na granacie po lewej, zdjęcie po prawej, zakładki u dołu (Weekend / Na miesiące / Dla firm / Wynajem czy zakup).
- **Gdzie**: home (zamiast pojedynczego C16, gdy ofert jest 2–4), /dla-firm (najem vs leasing vs zakup, treść już jest w sekcji porównania).
- **Anatomia**: `div.rounded-[2rem].overflow-hidden.bg-blue-dark` → `TabPanel` (grid `lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]`: tekst Eyebrow → h3 → lead → lista ptaszków → CTA `inverse` | Image `fill` z `imageMobile`) → `TabList` **pod panelem na desktopie** (pigułki na granacie, `border-t border-white/10`) i **nad panelem na mobile** (zakładki u dołu na telefonie byłyby poza ekranem).
- **Mobile**: zakładki w `Rail` → zdjęcie 16:9 (ok. 190 px) → tekst. Razem ok. 560 px. **Desktop**: `min-h-[28rem]`, zdjęcie z prawej, zakładki na dole.
- **Pola CMS**: istniejący `scenarios` + `layout` enum `cards|tabs|panel`; per pozycja `image`, `imageMobile`, `bullets` repeatable, `cta`. Ceny w treści tylko jako odnośnik do RCS („od {cena} / mies.” liczone na serwerze z `segment`), nie wpisywane.
- **Interakcje**: istniejący `ScenarioTabs` (RAC Tabs), panele renderowane na serwerze.
- **Wydajność**: 0 nowego JS. Obrazy nieaktywnych zakładek lazy (pobierane po przełączeniu), więc pierwsze wejście = 1 obraz.

#### C21. Statystyka pod kartą overlay – `feature.stat` (Zmiana C2)
- **Cel**: CarFree „Wypożyczalnia nr 1”: pod każdą wysoką kartą mała statystyka z ikoną („30+ punktów”, „9 lotnisk”, „4,8 w Google”).
- **Anatomia**: pod `OverlayCard` → `div.mt-3.flex.items-center.gap-3` → `IconBadge` 36 px `bg-blue-light` → `data` `text-xl font-bold tabular-nums` + `text-sm text-muted-dark` podpis.
- **Pola CMS** (`elements.feature`): `statKind` enum `none|points|cities|airports|cars|rating|reviews` (domyślnie `none`). **Liczba wyliczana na serwerze** (RCS `getLocationStats()`, liczba aut z RCS, ocena z synchronizacji). `statLabel` string ≤ 30 (opcjonalnie, nadpisuje podpis). **Brak pola na ręczną liczbę.** Jeśli dane niedostępne, statystyka się nie renderuje.
- **Mobile**: statystyka pod kartą w `Rail` (karta + 56 px). **Desktop**: wyrównane w linii (`grid-rows-subgrid` albo stała wysokość karty).
- **Wydajność**: RSC, 0 JS, dane w `<Suspense>` z cache jak C4.

#### C22. Liczby / „o nas” – Nowy blok `stats` (+ sekcja „O MobiCars”)
- **Cel**: Stripe/Novaride/RentQ: rząd 3–4 dużych liczb, a na stronie „O nas” obok tekstu i zdjęcia.
- **Gdzie**: /o-nas (jeśli powstanie), /dla-firm pod hero, home (opcjonalnie zamiast C21, nie oba).
- **Anatomia**: `dl.grid.grid-cols-2.lg:grid-cols-4` → `div` → `dd.text-3xl.font-bold.tabular-nums` + `dt.text-sm.text-muted-dark` (kolejność wizualna `flex-col-reverse`, w DOM najpierw `dt`). Wariant `onPhoto`: karta `bg-white/95` nałożona na zdjęcie (Novaride About).
- **Pola CMS**: `items` repeatable `{ kind enum (jak C21) | manual, label ≤ 30, value string (tylko przy manual), source string ≤ 80 (wymagane przy manual, np. „Dane RCS, 10.2026”), validAsOf date }`. Pozycje `manual` (np. „rok założenia”) wymagają źródła w CMS, a walidacja lifecycle blokuje publikację bez źródła.
- **Nie robić**: animowanego licznika (Novaride `counter`). Liczba jest od razu w HTML.
- **Wydajność**: RSC, 0 JS, 0 obrazów (wariant `onPhoto` +1 lazy obraz).

#### C23. Newsletter – Nowy blok `newsletter` (rekomendacja: **etap 2, tylko przy spełnieniu warunków**)
- **Czy warto**: jako stały element stopki **nie teraz**. Uzasadnienie: (1) wymaga dostawcy (ESP) i procesu double opt-in, a w CMS i kodzie nie ma integracji; (2) zgoda marketingowa (RODO art. 6 ust. 1 lit. a, oraz zgoda na komunikację elektroniczną wg Prawa komunikacji elektronicznej) musi być **dobrowolna, osobna i niezaznaczona**, z informacją o administratorze i celu oraz z linkiem do polityki; (3) dla wypożyczalni większy zwrot daje aplikacja (push) i C19. Warto, jeśli klient ma ESP i plan wysyłek (np. promocje weekendowe).
- **Jeśli tak**: karta granatowa (Carnet) przed stopką, nie w niej: h2, 1 zdanie korzyści, `TextField` e-mail (RAC, `type=email`, `autocomplete=email`), `Checkbox` zgody (niezaznaczony, wymagany, treść z CMS), link „Polityka prywatności”, przycisk. Server Action → ESP (double opt-in), honeypot zamiast reCAPTCHA (reCAPTCHA to ok. 150–300 KB JS), komunikat `aria-live`. Zapis: e-mail, treść zgody (wersja), znacznik czasu, źródło.
- **Pola CMS**: `title ≤ 60`, `text ≤ 140`, `consentText` richtext (wymagane), `privacyLink`, `successText`, `provider` enum.
- **Wydajność**: wyspa formularza leniwa (jak `lead-form-fields-lazy`), ok. 4–6 KB JS po wejściu w viewport.

#### C24. Lekka mapa punktów – `PointsMap` (Wariant `locations.layout = map`) ✅
- **Cel**: CarFree „Oddziały w każdym mieście” / RentQ „Find a Location Near You” bez Google Maps i Leafleta.
- **Gdzie**: home (zamiast lub nad C14 compact), /lokalizacje, /kontakt.
- **Źródło**: RCS `pickupPoint.latitude/longitude` (API, a jeśli puste, to custom fields 18/19, zob. `lib/rentcarsoft/README.md`). Punkty **bez współrzędnych nie trafiają na mapę**, ale są na liście. **Jedna pinezka na miasto** (średnia współrzędnych punktów w mieście) z liczbą punktów, bo w Warszawie pinezki by się nakładały. Lotniska jako osobna ikona (samolot), jeśli punkt RCS jest lotniskiem.
- **Anatomia**: `figure` → inline `svg viewBox="0 0 1000 950"` z **uproszczonym konturem Polski** (1 `path`, ok. 4–6 KB po uproszczeniu, statyczny plik komponentu, `fill-tint stroke-line`) → pinezki jako `<a>` (link do strony miasta albo kotwica `#miasto` na liście) pozycjonowane w SVG. Projekcja na serwerze: `x = (lng − 14.07) / (24.15 − 14.07) × 1000`, `y = (54.84 − lat) / (54.84 − 49.0) × 950` (równoodległościowa z korektą `cos(52°)` w proporcji viewBox, dokładność wystarczająca dla pinezek miast) → obok lista miast (`ul`, nazwa, liczba punktów, typy) z wyszukiwarką.
- **Wyszukiwarka**: RAC `SearchField` 🟡 filtrujący listę po nazwie miasta i adresie punktu (ok. 1 KB). Bez JS lista jest pełna.
- **Mobile 375**: mapa 343 × ok. 325 px, pinezki 28 px z celem dotyku 44 px (`r` + przezroczysty obrys), etykiety tylko dla 5 największych miast (reszta w `title` + liście). Pod mapą lista jako C14 (`<details>` per miasto). **Desktop**: `lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]` (mapa | lista ze sticky wyszukiwarką), hover pinezki podświetla wiersz (CSS `:has()`, bez JS).
- **A11y**: `figure` z `figcaption` („Mapa 18 miast z punktami MobiCars”). Pinezki z `aria-label="Kraków, 3 punkty"`. **Lista jest równoważną alternatywą** (mapa nie jest jedynym nośnikiem informacji). Kontrast pinezki 3:1 (`fill-go-strong` na `tint`).
- **Wydajność**: RSC, SVG inline ok. 5–8 KB HTML (gzip ok. 2–3 KB), 0 żądań, 0 JS poza filtrem. Google Maps embed to ok. 600 KB+ i kilkanaście żądań. „Pokaż na mapie” przy punkcie jako zwykły link `https://www.google.com/maps/search/?api=1&query={lat},{lng}`.

- **Wdrożone (2026-11-13)**: `components/blocks/points-map.tsx` + `locations.layout = map` (enum w Strapi `blocks.locations`, typy www). Kontur Polski ręcznie uproszczony (~70 punktów, 0,5 KB `d`). Pozycja miasta = **medoid** punktów (nie średnia: Ciechanów jest w RCS pod Legionowem). Pinezki zbyt blisko (Legionowo–Warszawa, 19 km) są rozsuwane z linią prowadzącą. Samolot w pinezce tylko dla miast, gdzie wszystkie punkty stałe to lotniska (Poznań, Katowice). Pinezka → strona miasta z CMS, a bez niej → fold na liście. Obok lista C14 (bez pigułek). Podświetlenie pinezka ↔ wiersz przez `:has()` w `<style>` (0 JS). **Bez wyszukiwarki**: przy 9 miastach lista mieści się na ekranie, więc wrócimy do niej przy ok. 20 miastach. SVG ok. 10 KB HTML, Lighthouse a11y bez błędów w bloku. W CMS żadna strona nie ma jeszcze `map`: do przełączenia przez redakcję (propozycja: /lokalizacje, home zamiast `compact`).

#### C25. Kafelki kontaktu w stopce – `FooterContactTiles` (stopka, automatycznie)
- **Cel**: CarFree, 4 kafelki nad stopką (infolinia, biuro rezerwacji, obsługa klienta, długoterminowe/B2B).
- **Źródło**: `site.contact.departments` (`elements.department` z C12) z nowym polem `showInFooter` bool i `order`. Maks. 4. Godziny z CMS, a **„24/7” tylko wtedy, gdy tak wpisano w `hours`**.
- **Anatomia**: `ul.grid.grid-cols-1.sm:grid-cols-2.lg:grid-cols-4` → kafel `rounded-card bg-white/5 ring-1 ring-white/10 p-5` (na granacie stopki) → `IconBadge go` → nazwa (h3 `text-base font-semibold`) → `a[href^=tel]` `text-lg font-bold tabular-nums` → godziny `text-sm text-white/70` → e-mail (opcjonalnie).
- **Mobile**: 4 kafle po ok. 96 px albo `grid-cols-2` przy krótkich numerach (telefon zawsze w jednej linii, `whitespace-nowrap`). **Desktop**: 4 kolumny nad linkami lokalizacji (C13).
- **A11y**: `aria-label` linków z nazwą działu („Zadzwoń: biuro rezerwacji, +48 …”).
- **Wydajność**: RSC, 0 JS, cache z `site`.

#### C26. Galeria – Nowy blok `gallery` (niski priorytet)
- **Cel**: zdjęcia punktu, floty przy odbiorze i „tak wygląda wydanie auta” na stronach miast i „O nas”. **Nie jako osobna strona.**
- **Anatomia**: `ul.grid.grid-cols-2.gap-3.lg:grid-cols-4` → `li` → `a href={full}` z `next/image` `aspect-[4/3] rounded-card object-cover`. Pierwsze zdjęcie `col-span-2 row-span-2` na desktopie (mozaika). Podgląd: RAC `ModalOverlay` + `Modal` + `Dialog` 🟡 leniwy (`next/dynamic` przy pierwszym kliknięciu), strzałki ←/→, Esc. Bez JS link otwiera plik obrazu.
- **Mobile**: 2 kolumny, maks. 6 zdjęć + „Zobacz wszystkie (12)” (`<details>` z resztą).
- **Pola CMS**: `images` media multiple (≤ 24, `alt` wymagany), `layout` enum `grid|mosaic`, `section`.
- **Wydajność**: lazy, `sizes="(min-width:1024px) 22rem, 50vw"`, `quality={60}`. Wyspa podglądu ok. 6–8 KB dopiero po kliknięciu.

#### C27. Cennik / plany – `PricingPlans` (Wariant istniejącego `comparison` albo Nowy `pricing`)
- **Cel**: Novaride/RentQ pricing: karty planów dla wynajmu miesięcznego i B2B (np. klasy A/B/C/Dostawcze z ceną „od X zł / mies.”).
- **Źródło**: **ceny z RCS** (segment → najniższa cena miesięczna lub dzienna, tak jak liczą dziś `car-categories` i `price-table`). CMS daje tylko: wybór segmentów, listę „w cenie” (globalna + per plan), przypis z warunkami, `highlight` (wyróżnienie wizualne bez etykiety „najpopularniejszy”, chyba że `highlightLabel` z CMS ma źródło).
- **Anatomia**: karta P1 → zdjęcie auta wycięte (`aspect-[16/9] object-contain`) → nazwa klasy → przykładowe modele („Toyota Yaris lub podobny”, z RCS) → cena `text-3xl font-bold` + „/ mies. brutto” + warunek („przy najmie na 1 mies., 1000 km/mies.”, jak na stronie auta) → CTA „Sprawdź dostępność” → lista ptaszków „W cenie”. Pod siatką przypis `text-sm`.
- **Mobile**: `Rail` z kartą `w-[85%]` (porównanie przewijaniem) albo stos przy ≤ 3 planach. **Desktop**: `lg:grid-cols-4`, wyróżniona karta `ring-2 ring-go-strong`.
- **A11y**: każda karta `article` z h3. Cena w `<data value>`. Lista „w cenie” jako `ul` z ikonami `aria-hidden`.
- **Wydajność**: RSC, dane w `<Suspense>` z cache RCS.

#### C28. Strona auta – uzupełnienia (Zmiana `/flota/[slug]`)
Stan dziś (375 px): okruszki, H1, galeria 1/10 z miniaturami, kafle parametrów, **sticky dolny pasek z ceną i „Sprawdź dostępność”**, karta ceny, formularz rezerwacji, tabela cen per długość najmu (RCS), wynajem długoterminowy, dane techniczne, wyposażenie, opis, tekst SEO, podobne. To już poziom lepszy niż oba szablony. Brakuje:
1. **„W cenie”** (RentQ): lista 4–6 ptaszków pod ceną (OC/AC, assistance, limit km, bez kaucji). Źródło: globalny singleton CMS `rentalIncludes` (repeatable `elements.highlight`) + flagi RCS per klasa (jeśli są). Bez wpisów per auto ręcznie.
2. **„Warunki najmu” jako akordeon** (Novaride): wiek i staż, dokumenty, kaucja/blokada, paliwo, wyjazd za granicę, anulowanie. Źródło: kategoria FAQ `warunki` (C11). Na stronie auta tylko 5–6 pytań z linkiem „Wszystkie pytania”. RAC Disclosure (istniejący `FaqList`), `hidden="until-found"`.
3. **Ocena Google przy CTA** (C4 `inline`) w karcie ceny i nad sticky paskiem.
4. **Nawigacja kotwicowa** pod galerią: pigułki „Cennik · Dane · Wyposażenie · Warunki” (`Rail`, 0 JS), bo strona ma ok. 6000 px na telefonie.
5. **Desktop**: prawa kolumna sticky (`lg:sticky lg:top-24`) z ceną i rezerwacją. **Do sprawdzenia na 1440 px** (w tej rundzie oglądałem tylko 375 px).
6. „Podobne samochody” jako `Rail` (dziś 2124 px w kolumnie na telefonie), co daje ok. −1500 px.
7. Drobne: H1 „Wynajem Toyota Aygo” jest nieodmieniony. Rozważyć szablon „{model} – wynajem” albo pole SEO H1 w CMS, bo RCS podaje nazwę w mianowniku.

#### C29. Strona usługi – szablon `service` (CMS page z `layout = withAside`)
- **Cel**: Novaride/RentQ service single: wynajem długoterminowy, dla firm, lotniska, dostawcze, carsharing jako spójna rodzina stron.
- **Anatomia**: C6 `PageHero` (okruszki, H1, lead, opcjonalnie wariant `inset`) → `SubpageLayout withAside` (C32): treść = istniejące bloki (`mediaText`, `features.benefits`, `features.steps`, `cars.tabs` z domyślną kategorią, `faq` z kategorią usługi, `ctaBand`); aside = **nawigacja rodzeństwa** (lista usług z aktywną pozycją, `aria-current`), **karta „Potrzebujesz pomocy?”** (dział z `site.contact`, telefon, godziny) i **karta CTA** (zdjęcie auta, „Sprawdź dostępność”).
- **Mobile**: nawigacja rodzeństwa jako `Rail` pigułek pod hero. Karta pomocy i CTA na końcu treści.
- **Pola CMS**: `page.layout` enum `default|withAside`, `page.parent` relacja (rodzeństwo = strony z tym samym rodzicem, automatycznie), `page.asideDepartment` relacja do działu.
- **Wydajność**: RSC, 0 JS.

#### C30. 404 – dopracowanie istniejącej strony
- Stan: H1 „Nie ma takiej strony”, 2 CTA, stopka z miastami. Dobrze.
- Dodać: (1) `<title>` „Nie znaleziono strony | MobiCars” (dziś samo „MobiCars”); (2) 3 kafle skrótów (Flota, Lokalizacje, Kontakt) jako `Pill` lub małe karty; (3) telefon infolinii z `site.contact`; (4) opcjonalnie kafle klas aut (C15, z cache). Status 404 i `noindex` (sprawdzić, że `not-found.tsx` zwraca 404, a nie soft 404). RSC, 0 JS.

#### C31. Artykuł bloga – `BlogArticle` (Zmiana `/blog/[slug]`)
Stan dziś (375 px): link „Wszystkie wpisy”, kategoria i data, H1, lead, zdjęcie, treść ok. 9 400 px, **śródtytuły treści są H3 bez H2** (przeskok poziomu), na końcu „Przeczytaj także” jako 3 linki tekstowe. Brak spisu treści, czasu czytania, okruszków i CTA rezerwacji.
- **Okruszki** (P9): Strona główna › Blog › {Kategoria} + JSON-LD `BreadcrumbList`.
- **Meta**: kategoria (`Pill` z kolorem, C9) · data publikacji · „aktualizacja: …” (jeśli `updatedAt` > 30 dni od publikacji) · **czas czytania** liczony na serwerze (`słowa / 200`, zaokrąglenie w górę, „6 min czytania”).
- **Spis treści**: generowany na serwerze z nagłówków rich text (id = slug nagłówka). Mobile: `<details>` „Spis treści (6)” pod leadem, domyślnie zamknięty, 0 JS. Desktop: sticky aside `lg:grid-cols-[minmax(0,1fr)_17rem]` z listą i aktywną pozycją (opcjonalnie CSS `scroll-target-group`/`:target-current` tam, gdzie wspierane; bez wyspy JS).
- **Poziomy nagłówków**: renderer rich text mapuje pierwszy poziom śródtytułów na **H2** (normalizacja: najwyższy poziom w treści → h2), żeby nie zmieniać treści w CMS.
- **CTA w treści**: karta rezerwacji (C8 mini / `ctaBand band`) wstawiana automatycznie po 2. H2 i na końcu. Treść z CMS (`blog.cta` relacja albo globalna), a w artykułach o klasach aut (`blog.relatedSegment` relacja) mini-karta auta z ceną z RCS.
- **Powiązane**: 3 `PostCard` z tej samej kategorii (automatycznie, z wyłączeniem bieżącego) zamiast linków tekstowych. Ręczne „Przeczytaj także” w treści zostaje.
- **Nie robić**: komentarzy, udostępniania przez skrypty social (najwyżej `navigator.share` w małej wyspie, opcjonalnie), autora bez danych w CMS.
- **Wydajność**: RSC, 0 JS. Spis treści dodaje ok. 0,5 KB HTML.

#### C32. Układ podstrony z panelem bocznym – `SubpageLayout` (prymityw układu, bez pól CMS poza `layout`)
- **Warianty**: `default` (`max-w-reading`), `withAside` (`lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-12`, aside `lg:sticky lg:top-24 lg:self-start`), `asideStart` (spis po lewej, FAQ C11).
- **Sloty aside**: `Toc` (C31), `SiblingNav` (C29), `HelpCard` (dział z kontaktu), `CtaCard` (zdjęcie i CTA), `CategoryList` (blog: kategorie z liczbą wpisów jako linki).
- **Mobile**: aside nie istnieje jako kolumna. Każdy slot ma miejsce mobilne (Toc → `<details>` pod leadem, SiblingNav → `Rail` pod hero, HelpCard i CtaCard → po treści, CategoryList → pigułki nad listą).
- **Hero podstrony (zmiana C6)**: wariant `inset` (Novaride): `Container` → `rounded-[2rem] overflow-hidden` ze zdjęciem i Scrim `even`, H1 i okruszki wyśrodkowane, `min-h-[14rem] sm:min-h-[18rem]`. Mobile: 200–240 px, czyli tyle co wariant `page`. Pole `hero.layout` += `pageInset`. Na telefonie zdjęcie nie powinno być LCP-em większym niż 60 KB (`imageMobile` 750 × 500).

#### C33. Oceny per platforma – `reviews.summary = platforms` (Zmiana C4/C7)
- RentQ: nad opiniami 2–3 kafle „Google 4,8 · 1 234 opinii”, „Facebook 4,9 · 210”. **Tylko źródła z synchronizacji**, z datą odświeżenia w `title`. Logo platformy jako SVG monochromatyczny `text-muted-dark`, h-5 (znaki towarowe zgodnie z wytycznymi marek). RSC, 0 JS.

#### C34. Karta punktu – `LocationCard` (Zmiana C14)
- RentQ: dla wnętrza `<details>` miasta i strony /lokalizacje. Opcjonalne zdjęcie punktu (CMS `city.image` albo `local-page.image`, bez zdjęcia na mobile w compact) → nazwa → typ (`Pill`: Lotnisko / Dworzec / Biuro, z RCS) → adres → godziny z RCS (`ServicePoint` hours, „Dziś: 8:00–20:00”, liczone na serwerze w strefie Europe/Warsaw) → telefon `tel:` → „Prowadź” (link Google Maps z lat/lng) → instrukcja dojazdu (RCS field 13, zwijana).
- Dolny pasek mini-statystyk RentQ (czas oczekiwania, ocena punktu) **pomijamy**, bo nie mamy danych.

#### C35. Funkcje aplikacji w banerze – `ctaBand.features` (Zmiana C8)
- RentQ index 2: pod banerem aplikacji 4 kafle (ikona, tytuł ≤ 24, 1 zdanie): np. „Rezerwacja w aplikacji”, „Otwieranie auta telefonem”, „Płatność za minutę”. Treść z CMS wyłącznie zgodna z faktycznymi funkcjami aplikacji (do potwierdzenia przez klienta). Pole `features` repeatable `elements.feature` (≤ 4). Mobile `grid-cols-2`, desktop `grid-cols-4`. RSC, 0 JS.

#### C36. Tekst SEO zwijany – `content.collapsible` (Zmiana istniejącego `content`)
- CarFree/Carnet: długi tekst SEO pod treścią strony. Pierwsze 2 akapity widoczne, reszta w `<details>` z `summary` „Czytaj więcej” (48 px). Cała treść w HTML (indeksowana), `hidden="until-found"` niepotrzebne, bo `<details>` otwiera się przy wyszukiwaniu w Chrome. Pole `collapsible` bool (domyślnie false), `previewParagraphs` int (domyślnie 2). Na home oszczędza ok. 700 px na telefonie. RSC, 0 JS.

**Mapa (uzupełnienie 3.3)**: C18 → home, miasto, dla-firm, flota (nie). C19 → home, carsharing. C20 → home, dla-firm. C24 → home, kontakt, lokalizacje. C25 → stopka wszędzie. C27 → długoterminowy, dla-firm. C28 → auto. C29/C32 → usługi, dla-firm/*, blog single, FAQ. C31 → blog single. C36 → home, miasta.

### 6.5 Nasze podstrony vs szablony – konkretne braki

| Strona | Co mamy (localhost) | Czego brakuje vs Novaride/RentQ/CarFree/Carnet | Komponent |
|---|---|---|---|
| **/pl/flota** | Hero na zdjęciu (280 px, H1 „Samochody do wynajęcia”, pill „Nasza flota”), „Filtry” + sortowanie, „34 samochody”, 34 karty w 1 kolumnie (ok. 455 px każda na 375 px). | (1) **Kategorie ukryte za „Filtry”**: brak widocznych pigułek Małe / Kompaktowe / Duże / Eko / Dostawcze / 7+ (RentQ ma je nad listą, CarFree jako zakładki), a stan filtra jest już w query stringu, więc pigułki to tylko linki. (2) **Lista 34 kart × 455 px ≈ 15 000 px** na telefonie: wariant karty poziomej (zdjęcie 40% po lewej, ok. 180 px) albo `grid-cols-2` z kompaktową kartą. (3) Cena w karcie 3 razy (doba, 1 doba, miesiąc), czyli za gęsto: na liście „od 89 zł / doba” + pigułka okresu, reszta na stronie auta. (4) Brak oceny i atutów nad listą (C4 `strip`). (5) Desktop: filtry widoczne w rzędzie (RentQ), do sprawdzenia na 1440 px. | C18 (pigułki), `FleetCard compact`, C4 |
| **/pl/flota/[auto]** | Zob. C28: pod względem struktury lepsza niż oba szablony. | „W cenie”, warunki najmu (akordeon), ocena przy CTA, kotwice sekcji, „Podobne” w `Rail` (−1500 px), sticky aside na desktopie (sprawdzić). | C28 |
| **/pl/dla-firm** | Hero split z „W skrócie”, problemy (6), sposoby współpracy (zakładki), auta na każde zadanie, kroki, „Najem, leasing czy zakup – uczciwie” (tabela porównania). | (1) Brak cen planów miesięcznych z RCS (Novaride/RentQ pricing). (2) Brak kontaktu do opiekuna B2B w aside lub na końcu (C29 HelpCard). (3) Porównanie najmu, leasingu i zakupu to dokładnie zakładka Carnet „Zakup czy wynajem”: można je pokazać jako C20 panel na home z linkiem do /dla-firm. (4) Brak dowodu: logotypy klientów (`logos` istnieje) **tylko za zgodą klientów**, opinie firmowe. | C27, C29, C20, `logos` |
| **/pl/faq** | Hero „Najczęstsze pytania o wynajem auta”, 4 kategorie z H2 (Rezerwacja i płatność, Kaucja i ubezpieczenie, Odbiór i zwrot, Wyjazd i w drodze). Postęp od rundy 1. | (1) Brak **nawigacji kategorii** (pigułki lub lewy sticky spis jak Novaride), więc 4 grupy są tylko kolejno. (2) Brak CTA „Nie znalazłeś odpowiedzi?” (RentQ „Still have questions? Contact us”). (3) Wyszukiwarka pytań (Carnet), etap 2. | C11, C10 cta, C32 `asideStart` |
| **/pl/kontakt** | Hero, „Skontaktuj się…”, **Działy**, „Jesteśmy w ponad 30 lokalizacjach” (compact). | (1) Brak formularza (RentQ, Novaride, CarFree, Carnet: wszyscy mają). (2) Brak karty firmy (NIP/REGON/KRS, adres, godziny) jako ciemnej karty obok formularza (Novaride). (3) Brak czasu odpowiedzi przy e-mailu (RentQ). (4) Lokalizacje bez mapy: C24 zamiast iframe. | C12 (dokończyć), C24 |
| **/pl/blog** | Hero na granacie, „Najnowsze wpisy”, siatka (strona 1229 px na 375 px). | (1) Brak filtrów kategorii z liczbą wpisów (RentQ sidebar, CarFree lewy panel). (2) Brak wyróżnionego wpisu (Novaride: 1 duża karta + lista). (3) Brak paginacji/„Więcej wpisów”, jeśli wpisów przybędzie. | C9 + `PostCard featured`, C32 CategoryList |
| **/pl/blog/[wpis]** | Zob. C31. | Spis treści, czas czytania, okruszki, H2 zamiast H3, CTA rezerwacji w treści, powiązane jako karty. | C31 |
| **404** | H1, 2 CTA, stopka z miastami. | `<title>`, skróty, telefon, kafle klas. | C30 |

### 6.6 Top 10 kolejnych zmian (po wdrożeniu §5)

Wpływ na PageSpeed (mobile): **+** poprawa, **0** neutralnie, **−** koszt. Kolumna „Dane”: skąd treść, czyli nic z palca.

| # | Zmiana | Komponenty | Dlaczego (telefon, konwersja) | PageSpeed | Dane |
|---|---|---|---|---|---|
| 1 | **Zakładki kategorii nad karuzelą aut na home + widoczne pigułki kategorii na /flota** | C18, `FleetCard compact` | Najkrótsza droga „chcę dostawczaka/7-osobowe → cena → Wybierz” bez wchodzenia w filtry. Wzorzec CarFree i RentQ, o który prosi klient. | **0** (reużyta wyspa `ScenarioTabs`; obrazy ukrytych zakładek lazy) | RCS `categories`, `seats`, ceny |
| 2 | **/flota: kompaktowa karta (pozioma lub 2 kolumny) i 1 cena na karcie** | `FleetCard compact` | Lista 34 aut z ok. 15 000 px do ok. 6–7 tys. px. Porównanie cen kciukiem. | **+** (mniej DOM i layoutu, mniejsze obrazy `sizes`) | RCS |
| 3 | **Strona auta: „W cenie”, warunki najmu, ocena przy CTA, „Podobne” w Rail, kotwice** | C28, C4, C11 | Zbija obiekcje tuż przed „Sprawdź dostępność”. Strona krótsza o ok. 1500 px. | **0/+** (−DOM z „Podobnych”; akordeon w istniejącej wyspie) | CMS `rentalIncludes`, FAQ `warunki`, synchronizacja opinii |
| 4 | **Karty promocyjne pod hero (z datą ważności, bez odliczania)** | C19 | Drugi ekran home zamiast samego tekstu daje powód do działania (aplikacja, promocja). Wygasa sama. | **0** (3 lazy obrazy ≤ 30 KB; opcjonalna wyspa 0,3 KB) | CMS + regulamin promocji |
| 5 | **Kontakt: formularz + karta firmy (ciemna) + czas odpowiedzi** | C12 (dokończenie) | Każdy szablon i konkurent to ma. Dziś użytkownik bez telefonu nie ma jak napisać. | **0/−** (formularz leniwy ok. 8–12 KB JS w viewport) | `site.contact` (+NIP/KRS), działy |
| 6 | **Artykuł bloga: spis treści, czas czytania, H2, CTA rezerwacji w treści, powiązane karty** | C31, C9 | Blog przyprowadza ruch z SEO, a dziś nie ma z niego ścieżki do rezerwacji. Spis treści skraca drogę do odpowiedzi na telefonie (9 400 px). | **0** (0 JS; +ok. 0,5 KB HTML) | rich text, kategorie, RCS (mini-karta auta) |
| 7 | **Lekka mapa punktów (SVG + lista z wyszukiwarką)** | C24, C34 | „Czy jesteście w moim mieście?” rozstrzygnięte w 1 spojrzeniu (CarFree). Zastępuje ścianę listy. | **0** (SVG inline ok. 3 KB gzip, filtr ok. 1 KB; vs Google Maps ok. 600 KB+, które **nie** wchodzi) | RCS lat/lng (fallback custom fields 18/19) |
| 8 | **Panel promocji z zakładkami (Carnet) z porównaniem najem/leasing/zakup i ofertą miesięczną** | C20 | Jeden ekran zamiast 2–3 sekcji; mocny element marki (granat + zdjęcie). | **0** (reużyte RAC Tabs; obrazy nieaktywnych zakładek lazy) | CMS (`scenarios`), ceny „od” z RCS |
| 9 | **Kafelki kontaktu w stopce + statystyki pod kartami overlay** | C25, C21 | Telefon działu na 1 tap na każdej stronie. Liczby (punkty, lotniska, ocena) wzmacniają karty „Dlaczego MobiCars”. | **0** (RSC, 0 JS) | `site.contact.departments`, RCS `getLocationStats()`, synchronizacja opinii |
| 10 | **Podstrony usług w układzie z aside + hero podstrony `inset` + zwijany tekst SEO** | C29, C32, C6 `pageInset`, C36 | Spójna rodzina stron (długoterminowy, B2B, lotniska), nawigacja między usługami, krótsza strona główna (−ok. 700 px tekstu SEO). | **0/+** (0 JS; hero `inset` z `imageMobile` ≤ 60 KB albo bez zdjęcia) | CMS (strony, relacja `parent`) |

Poza listą: **C23 newsletter** dopiero po decyzji klienta (ESP, double opt-in, osobna niezaznaczona zgoda), **C26 galeria** przy stronach punktów, **C27 cennik planów** razem z ofertą miesięczną, **C30 404** (`<title>`, skróty) przy okazji, bo to 1 godzina pracy.

**Czego nie przenosimy z szablonów (zbiorczo)**: preloadery, animacje liter i fade-in przy przewijaniu (scrollCue, Elementor motion), Swiper/slick, hero wideo i slideshow, parallax, liczniki animowane, odliczanie czasu promocji, iframe Google Maps i YouTube bez fasady, reCAPTCHA w newsletterze, pływające przyciski zakupu, sekcje kierowców i zespołu, osobne strony galerii i opinii, komentarze pod artykułami, wstążki „Most Popular” i liczby („1K+”, „99%”, „#1 Travel App”) bez źródła, brak H1 (RentQ) i wersaliki w H1/H2.
