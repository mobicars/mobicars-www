# MobiCars – plan modernizacji (dyrektor kreatywny)

Status: SZKIC kierunku. Przydziały plików zostaną dopisane po raportach zespołu (tech-lead.md, business-analysis.md, copy.md, raporty sesji-workerów, perf-baseline.md).

## Zespół
| Rola | Kto | Wynik |
|---|---|---|
| Dyrektor kreatywny, koordynacja, design system | sesja "MobiCars UX/UI i Design System" | PLAN.md, tokeny, prymitywy |
| Tech Lead | agent zespołu | tech-lead.md |
| Analityk biznesowy | agent zespołu | business-analysis.md |
| Copywriter | agent zespołu | copy.md |
| Worker A – rezerwacja, bloki homepage | sesja "Proces wynajmu auta i walidacja formularza" | wdrożenie |
| Worker B – Strapi, chrome (header/footer), perf | sesja "Strapi i pluginy do v5.62.0" | wdrożenie, pomiary |

## Obserwacje dyrektora kreatywnego (przegląd wizualny)
Produkcja (mobicars.pl, telefon): formularz rezerwacji ładuje się po stronie klienta ("Proszę czekać" w miejscu LCP), karuzela aut z ~20 kropkami, hero wyśrodkowany bez akcji, ogromna ściana tekstu SEO zamiast sekcji, nagłówki w Title Case, długi H2 z listą miast.
Nowy front (localhost:3000/pl): formularz już renderowany na serwerze – dobra baza. Do poprawy: przeładowany header na telefonie (duży zielony przycisk telefonu, osierocona kropka przy fladze, 4 ikony), Title Case "Wypożyczalnia Samochodów", zakładki VERSALIKAMI, niespójne odstępy sekcji, brak sekcji: klasy aut z cenami, jak to działa, opinie, najem długoterminowy, FAQ, końcowe CTA; footer bez struktury i bez części prawnej, zdublowane ikony social.

## Kierunek wizualny "Clear Road"
Spokojny, pewny siebie premium: dużo światła, granat jako kotwica, zieleń wyłącznie jako "jedź / rezerwuj", jedna wyraźna akcja na ekran.
- Kolory (bez zmian brandu, nowe role semantyczne): ink = blue-dark #083052; action = blue-medium #0e5595; go/booking/sukces = green-medium #5b9318 (tekst na zieleni tylko bold ≥ 14px lub ciemniejszy wariant dla kontrastu); powierzchnie: white, surface #f4f6f8, tint = blue-light #d5e4f2, dark = blue-dark (hero, końcowe CTA, footer). Strona zawsze jasna – wyłączamy przełączanie tła w dark mode, dopóki nie ma zaprojektowanego dark theme.
- Typografia: Poppins (charakter marki), sentence case wszędzie (koniec Title Case i VERSALIKÓW poza małym eyebrow), płynna skala clamp: display 2.25→4rem, h2 1.75→2.75rem, h3 1.25→1.5rem, body 1rem/1.6, lead 1.125→1.25rem; display z tracking -0.02em i text-balance.
- Rytm: kontener max 80rem, margines 16px na telefonie / 24px tablet / 32px desktop; odstęp sekcji clamp(3.5rem, 8vw, 7rem); siatka 4/8/12.
- Kształty: karty 1.25rem, kontrolki 0.875rem, chipy pełne pill; obramowania 1px ink/10, cienie tylko na elementach unoszących się (formularz w hero, popovery, sticky bar).
- Ruch: 150–250 ms, ease-out, tylko transform/opacity, hover lift kart 2px, focus-visible ring 2px action + offset; prefers-reduced-motion wyłącza. Zero bibliotek animacji.
- Ikony: lucide, stroke 1.75, w kafelkach tint 40/48px – jeden styl w całym serwisie.

## Kolejność homepage (ustalona: maks. 7 sekcji, wzór Sixt – jedna myśl na ekran)
1. Hero: krótki nagłówek, wyszukiwarka z rozsądnymi domyślnymi datami (dni / miesiące), pod nią pasek atutów (bez kaucji · bez limitu km · darmowe odwołanie) i ocena Google [dane do potwierdzenia]. Aktywna promocja = karta w hero (opcjonalnie).
2. Klasy aut z ceną „od X zł/doba” na żywo z RentCarSoft (nasza przewaga – nikt z konkurencji tego nie ma na homepage).
3. Dlaczego MobiCars + jak to działa (features: atuty, kroki jako drugi wariant / w tej samej sekcji).
4. Opinie (największa luka vs CarFree/Carnet).
5. Lokalizacje: miasta, lotniska, dworce, odbiór pod adresem.
6. FAQ (DisclosureGroup + FAQPage JSON-LD); pod nim zwinięty tekst SEO (bez osobnej sekcji wizualnej).
7. Blog.
Na telefonie: przypięty kompaktowy pasek wyszukiwania po przewinięciu za hero.
Budżet: PageSpeed mobile ≥ 90, LCP ≤ 2,5 s, CLS ≤ 0,05, INP ≤ 200 ms, JS homepage ≤ 300 KB gz (dziś ~269 KB z hero i 2 blokami – nowe bloki mają być RSC i nie dokładać JS poza FAQ/sliderem).

## Własność plików (żeby dwie sesje nie pisały w tym samym pliku)
| Obszar | Właściciel |
|---|---|
| app/globals.css, components/ui/*, app/[lang]/layout.tsx | Dyrektor kreatywny |
| components/reservation/*, components/blocks/* (komponenty bloków) | Worker A (rezerwacja) |
| mobicars-cms/*, lib/strapi/* (schematy, GraphQL, mapowanie, testy), components/layout/* (header, footer) | Worker B (Strapi) |
| redesign/* | wszyscy dopisują tylko własne pliki; PLAN.md – dyrektor |
Zmiana poza swoim obszarem → wiadomość do właściciela, nie edycja.

## Wdrożone (dyrektor kreatywny)
- Tokeny "Clear Road" w app/globals.css: canvas, tint, line, line-strong; text-display/title/subtitle/lead/eyebrow (clamp); py-section, py-section-sm, px-gutter, max-w-page, max-w-reading; rounded-card, rounded-control; shadow-card/lift/float; ease-out-soft, duration-quick/base.
- Strona zawsze jasna (color-scheme: light, --foreground = #083052); usunięty przełącznik tła dla prefers-color-scheme: dark.
- components/ui/section.tsx: Section (tone canvas/surface/tint/dark, spacing default/compact/none), Container, Eyebrow, SectionHeader (eyebrow, h1/h2, lead, align, akcja).
- components/ui/button.ts: warianty inverse, outline-inverse; rozmiar lg (56px); feedback wciśnięcia; rounded-control.

## Pakiety w toku
- Worker A: leniwe dates-dialog/place-fields/resume-booking, domyślnie jutro 10:00, blok FAQ (DisclosureGroup + FAQPage JSON-LD).
- Worker B: pomiary bazowe perf, briefing CMS/cache; potem schemat+most FAQ.

## Header i footer – decyzje (na podstawie business-analysis.md §3.1–3.2)
- Desktop: logo · maks. 6 pozycji (Wynajem na dni, Wynajem na miesiące, Flota, Lokalizacje, Pomoc; „Dla firm” dopiero gdy klient da stronę B2B) · po prawej telefon, język, konto i stałe CTA „Zarezerwuj” (zielone – jedyny zielony element headera). Blog z menu do stopki/Pomocy. Treść menu nadal z CMS (bez usuwania danych; tylko etykiety/kolejność w CMS lokalnie).
- Mobile: sticky header 56–64 px: logo, ikona telefonu, „Zarezerwuj”, burger. Burger = pełnoekranowy dialog React Aria z akordeonem grup + telefon z godzinami, „Zarządzaj rezerwacją”, język. Usunąć duży zielony przycisk telefonu i osierocone elementy przy fladze.
- Footer: granat; kolumny Oferta · Lokalizacje (top 6 + „Wszystkie”) · Pomoc · Dokumenty i warunki · Kontakt (infolinia z godzinami, e-mail, adres, social bez duplikatów); dolny pasek: © rok, linki prawne, metody płatności; ocena Google tylko z danymi od klienta.

## Decyzje klienta (zbiorcze, z business-analysis.md §4) – nie blokują reszty prac
1. Ocena Google: źródło i wyświetlanie. 2. Definicja „ceny od” (dni/miesiące). 3. Oferta na miesiące: cennik, pakiety km, min. okres, dokąd idzie lead (dziś przycisk „Kalkulator” prowadzi do `#`). 4. Strona „Dla firm”. 5. Brzmienie obietnic: kaucja*, limit km (tylko krajowy na dni), „30+ lokalizacji” vs 23+8, „9/10 klientów” bez źródła. 6. Kanały kontaktu (czat/WhatsApp/godziny infolinii). 7. Dane punktów (adresy, godziny). 8. Treści dostawcze/elektryczne, „O nas”. 9. Jeden model nawigacji w CMS (`navigation`/`footer` vs `layout`). 10. „Zarządzaj rezerwacją” bez logowania (API RCS). 11. Zakres językowy.
Zasada do czasu decyzji: w copy nie obiecujemy więcej niż drobny druk (np. „Bez kaucji*” z przypisem, „bez limitu km w Polsce”), nie wpisujemy liczb bez źródła.

## Przydziały (runda 1, wysłane)
- Worker B: blocks.faq (schemat + most) → header/footer wg decyzji (nowe pola layout: CTA headera, godziny infolinii, „Zarządzaj rezerwacją”, metody płatności) → trasa /[lang]/blog/[slug] (dziś 404) → schemat+most text-with-image i rich-text + plan migracji (bez uruchamiania).
- Worker A: lazy dialogi + jutro 10:00 → komponent FAQ → LCP hero (preload <picture>, mobile ≤ 2,5 s) → hero „Clear Road” z linią atutów z CMS → przypięty kompaktowy pasek wyszukiwania na mobile.
- Dyrektor: tokeny i prymitywy (zrobione), Toaster poza root layout, CSS blokujący (CSS 101 KB raw / 17 KB gz, w tym @tailwindcss/typography; kandydat: experimental.inlineCss – zmierzyć przed/po w fazie pomiarów na :3001, bez przebudowy w trakcie pomiarów innych sesji).
- Ryzyko: config-sync importuje schemat na produkcji przy starcie → żadnych commitów/deployów schematu bez zgody klienta.

## Pomiary bazowe (redesign/perf-baseline.md, Lighthouse mobile)
mobicars.pl 55 (LCP 11,3 s) · sixt 42 · carfree 45 · carnet 60 · nowy www 86 (LCP 4,0 s, TBT 139 ms, CLS 0,03, JS 292 KB). Desktop: nowy 100.

## Decyzje po raportach Tech Leada i copywritera (runda 2)
- ZMIANA (decyzja użytkownika, przekazana przez sesję Strapi): adaptera legacy NIE robimy – nowy front nie czyta starych pól ani komponentów shared.*, żeby bezboleśnie przejść na nową stronę i utrzymać starą. Pusta strefa blocks na opublikowanych stronach = do wypełnienia skryptem kopiującym (shared.* → blocks.*, tylko zapis do nowej strefy, dry-run, kopia bazy) albo ręcznie – za zgodą. Poniższy punkt jest NIEAKTUALNY:
- [nieaktualne] Adapter legacy (lib/strapi/internal/legacy.ts) = faza A: shared.* → Block, strefa blocks ma pierwszeństwo. Bez niego 25 stron PL / 17 EN byłoby pustych po przełączeniu domeny. Migracja danych = decyzja klienta, na końcu.
- 12 bloków docelowych (tech-lead.md §4), elements.section zamiast 365 dividerów, blocks.rich-text → blocks.content (pole Strapi blocks, renderer RSC h1→h2).
- Zieleń pod białym tekstem: go-strong #4a7a14 (5,1:1 AA); green-medium tylko na akcenty. Wdrożone w globals.css + buttonClass success.
- Poppins bez 500 (font-medium → 400). Zdublowane @keyframes sheet-backdrop usunięte.
- Toaster: najpierw picker bez toastów (błędy przy polach), potem Toaster tylko w trasach rezerwacji.
- Copy: copy.md jest źródłem tekstów; fakty [DO POTWIERDZENIA] nie trafiają do treści. Hero A („Wynajem samochodów bez kaucji i bez limitu kilometrów”) tylko po zgodzie klienta na brzmienie „bez kaucji”; do tego czasu wariant B lub hasło z przypisem.
- Zasada klienta: ile się da konfigurowalne z CMS (teksty, linki, warianty, kolejność); w kodzie tylko mikrocopy UI.
- Opinie: Tech Lead projektuje synchronizację Google/Facebook (reviews-architecture.md). Teraz: Worker B – ReviewsBlock/Review z obecnego `rating` + blocks.reviews; Worker A – komponent reviews (RSC, ocena zbiorcza per źródło oddzielnie od recenzji, bez fikcyjnych danych). Rozszerzenie schematu po akceptacji projektu. (Nieaktualne od 16.11.2026: bez importu, zob. „Opinie – decyzja 16.11.2026”.)
- Blokery SEO przed przełączeniem domeny (WP6): trasy blog, miasta, local-car-rental, sale, documents, sitemap.ts, robots.ts, mapa starych URL + 308. Formularz kontaktowy: brak /api/contact – decyzja dokąd trafiają zapytania.

## Odpowiedzi klienta (runda 3) → kto co robi
| # | Decyzja klienta | Realizacja |
|---|---|---|
| 1 | Opinie: automatyczna synchronizacja, istniejący model jeśli uzasadnione | Tech Lead → archive/reviews-architecture.md; B: dane z `rating`; A: komponent. Zmienione 16.11.2026: ręczna moderacja w Rating, bez synchronizacji |
| 2 | Cena „od” = rzeczywista najniższa dostępna cena, na dni i na miesiące | Analityk RCS → rcs-analysis.md; implementacja A (lib/rentcarsoft) |
| 3 | Oferta na miesiące w całości z API RCS (ceny, pakiety km, min. okres, zapytania) | Analityk RCS; potem A |
| 4 | Strona „Dla firm” – mocny produkt B2B, swoboda kreatywna | Dyrektor (struktura, bloki B2B) + copywriter (narracja, copy-2.md) |
| 5 | Obietnice: analiza i rekomendacje, nie usuwać automatycznie, nie publikować niepotwierdzonych | Copywriter → copy-2.md (poziomy a/b/c) |
| 6 | Godziny kontaktu ze starej strony; czat/WhatsApp tylko jako przygotowane miejsce | Copywriter (dane + UX), B (pola w layout/site) |
| 7 | Punkty obsługi z RCS jako źródło prawdy + prezentacja lokalizacji | Analityk RCS; potem blok locations (A) + trasy (B) |
| 8 | Uniwersalny blok floty: wszystkie / wybrane klasy przez Custom Field multi-select | Analityk RCS (identyfikatory klas); B: custom field Strapi; A: blok cars |
| 9 | Nawigacja: zostaje `layout` | B |
| 10 | Brak zarządzania rezerwacją bez logowania → ścieżka „Moje rezerwacje” przez logowanie | B (chrome), C (panel/flow jeśli trzeba) |
| 11 | 4 języki PL/EN/DE/UK od teraz w architekturze, CMS, nawigacji, SEO | B (Strapi i18n, hreflang, sitemap), wszyscy: teksty bez hardkodu |

## Zespół – aktualizacja
- Worker C: sesja „Analiza ścieżki rezerwacji mobicars-www” – ścieżka po wyszukiwaniu + wszystkie messages/*.json (patrz reservation-client-feedback.md). Pliki: messages/*.json, components/reservation/{offer-list,offer-parts,offer-segments,protection-step,extras-step,customer-step,summary,quote-lines,confirmation,steps,upsell,nudges}.tsx, lib/reservation/*.
- Worker A zawężony do: picker, dates-dialog, place-fields, compact-search, resume-booking, schedule.ts, short/long-term-bar, components/blocks/*, lib/rentcarsoft/*.
- Analityk RCS (agent): rcs-analysis.md.
- Domyślny termin: jutro 10:00, zwrot +3 doby (uwaga klienta).
- Worker D: sesja „Strona floty i szczegóły auta” – app/[lang]/fleet/**, components/fleet/**, lib/fleet/**, components/blocks/cars.tsx (uniwersalny blok floty, wybór klas przez custom field), wspólna karta auta, cena „od” po rcs-analysis.md.
- Dyrektor: bloki B2B (components/blocks/{scenarios,comparison,lead-form,cta-band,logos}.tsx, i18n/business-form.ts, lib/business/*) – projekt w b2b.md.
- Tech Lead (agent): etap E0 opinii w nowych plikach mobicars-cms/src/api/{review,review-source}, scripts/ (migracja tylko --dry-run).

## Decyzje po rcs-analysis.md i copy-2.md (runda 4)
- Cena „od” dniowa: rzeczywiste minimum z RCS (dziś 89 zł/doba przy 30+ dniach) – ZAWSZE z widocznym warunkiem; na karcie druga linia „1 doba: X zł”. Bez aut niewynajmowalnych, promocje tylko w datach, brutto PLN. (Worker D, lib/fleet/price-from.ts)
- Cena „od” miesięczna: z kalkulatora RCS (dziś 1900 zł), nie `monthly_price` (1500 zł – zawyżona obietnica, do usunięcia). Rozbieżność → pytanie do klienta. (Worker D)
- Blok floty zapisuje NUMER klasy; nieistniejące numery pomijane. Lista klas dla custom field: app/api/cms/rcs-segments (A), custom field Strapi (B).
- Punkty obsługi: RCS = dane operacyjne (nazwy ×4, typ, telefon, e-mail, współrzędne, min. okres); CMS = SEO, zdjęcie, godziny, grupowanie po mieście. (A: lib/rentcarsoft + blok locations)
- Brak endpointu leada w RCS → formularz B2B przez LEAD_WEBHOOK_URL (adapter gotowy); docelowe miejsce dostarczania = decyzja klienta. Bez leada „przez rezerwację ze statusem 1219”.
- Zarządzanie rezerwacją: API nie pozwala anulować/zmieniać nawet po zalogowaniu → panel kieruje do kontaktu z biurem. (C)
- Obietnice (poziom a do publikacji): „Zwykle bez kaucji” + wyjątki z regulaminu; „Bez limitu kilometrów w Polsce” + 400 km/dobę za granicą; liczba lokalizacji liczona z RCS („{points} punktów odbioru w {cities} miastach, w tym {airports} lotnisk”); „9/10 klientów poleca” – rekomendacja usunięcia (brak źródła) – w CMS NIE kasujemy bez zgody klienta, nowy front go nie używa.
- Kontakt: infolinia +48 881 328 328, pn–pt 7–20, sb 8–20, nd 12–20; rezerwacje online i e-mail 24 h/7 (źródło: mobicars.pl/pl/kontakt). Godziny w CMS jako struktura; czat/WhatsApp niewidoczne, dopóki CMS ich nie włączy.
- Korekty faktów z regulaminu: potwierdzenie rezerwacji do 2 h w godzinach biura / do 24 h poza nimi (front dziś: 12 h); zaliczka 15%, min. 100 zł; przedłużenie ≥ 12 h przed końcem.
- Luka do pilnego potwierdzenia przez klienta: SWU wymaga zgłoszenia zdarzenia w 1 h, a infolinia działa do 20:00 – czy istnieje numer alarmowy 24 h?
- Formularz B2B: obowiązkowe tylko firma, osoba, e-mail lub telefon, zgoda (liczba aut opcjonalna – mniej tarcia); NIP sprawdzany sumą kontrolną; autouzupełnienie z GUS – etap 2.

## Wdrożone (dyrektor) – runda 4
- Bloki B2B: components/blocks/{scenarios,scenario-tabs,comparison,cta-band,lead-form,lead-form-fields,logos}.tsx, business-types.ts (typy do przeniesienia do lib/strapi), components/ui/smart-link.tsx, Section z kotwicą i szerokością z CMS.
- lib/business/lead.ts (+ 9 testów: walidacja, NIP, antyspam), lib/business/actions.ts (Server Action, limit 5/15 min/IP, webhook, bez udawania sukcesu w produkcji).
- i18n/business-form.ts – teksty formularza w 4 językach (DE/UK dopracowują tłumacze).
- Do zrobienia: wpięcie bloków w components/blocks/blocks.tsx po moście od Workera B; strona CMS `dla-firm`.
- Wiadomości wstrzymane limitem między sesjami: redesign/pending-messages.md (do wysłania po wpisie użytkownika).

## Tłumaczenia – UK gotowe (runda 5)
- uk.json: 103 poprawki + 10 w business-form.ts; klucze 705 = 705, tsc OK. CMS: translations/uk-cms.md (hero, sekcje, nawigacja, stopka, cała strona „Dla firm”).
- Decyzja: linki do dokumentów prawnych w wersjach obcojęzycznych prowadzą do /pl/dokumenty/... z dopiskiem „po polsku”, dopóki nie ma tłumaczeń dokumentów (dotychczasowe /uk/documents/... dawały 404). To samo dla DE.
- Decyzja: dla UK (i ogólnie) „Zazwyczaj bez kaucji” / „Зазвичай без застави” + wariant B hero, dopóki klient nie zdecyduje – regulamin 6.3a przewiduje kaucję dla osób bez polskiego obywatelstwa/stałego pobytu, co dotyczy wprost odbiorców UK.
- Do kolejki Workera C (zbiorczo przy następnej wiadomości): informacja o zakazie wjazdu do Ukrainy (SWU 20) w kroku „Wyjazd za granicę”; po poprawce 12 h → 2 h/24 h w PL tłumacz UK/DE aktualizuje swoje pliki (translations/new-keys.md).
- DE gotowe: 84 poprawki w de.json + 5 w business-form.ts; klucze zgodne, tsc OK; translations/de-cms.md. Terminologia: Buchung, Kaution vs Anzahlung, Schutzpaket, Zustellung/Rückholung, Steuernummer (NIP).
- Decyzje: „Monatsmiete” jako jedyna nazwa najmu na miesiące; slug B2B DE `fuer-unternehmen`; strona „Dla firm” publikowana w PL i EN, DE/UK dopiero po decyzji klienta (SWU: najemca-firma musi mieć siedzibę w Polsce). Hero DE i UK bez bezwarunkowego „bez kaucji” (REG 6.3a dotyczy turystów i osób bez stałego pobytu) – decyzja biznesu.

## DECYZJA UŻYTKOWNIKA – nadrzędna (2026-11-13): nie zmieniamy podejścia biznesowego
Obietnice, którymi MobiCars się reklamuje, zostają w brzmieniu klienta. Nie łagodzimy ich i nie dopisujemy „zazwyczaj”, „co do zasady” itp.
- **BEZ KAUCJI** – zostaje dosłownie (hero, atuty, meta title „bez kaucji”, wszystkie języki: „no deposit”, „ohne Kaution”, „без застави”). Unieważnia rekomendacje „Zwykle bez kaucji” z copy-2.md, uk-cms.md, de-cms.md i PLAN.md (runda 4–5).
- **Bez limitu kilometrów** – zostaje w brzmieniu klienta.
- **Ponad 30 lokalizacji** – zostaje (licznik z RCS może być dodatkiem, nie zamiennikiem).
- **„9/10 klientów poleca”** – nie usuwamy z CMS; gdzie klient go umieścił, tam zostaje.
- Tam, gdzie klient sam miał przypis/gwiazdkę (np. „Brak kaucji*” na starej stronie), przenosimy go 1:1 – nie dodajemy nowych zastrzeżeń.
- Hero: wariant A copywritera „Wynajem samochodów bez kaucji i bez limitu kilometrów” (albo obecne hasło klienta z CMS) – bez wariantu B.
- UK: obietnice przepisane dosłownie w uk-cms.md; dokumenty z wersją EN (regulamin, SWU, polityka prywatności, cookies, documents) linkowane do /en/..., tylko pełnomocnictwo i regulamin konkursu do /pl/. Liczba lotnisk w tekstach = z danych RCS (dziś 8), nie „9” z copy.md – to fakt, nie obietnica klienta. FAQ B2B „Czy pobieracie kaucję?” → „Nie. Wynajmujemy bez kaucji.” (zgodne z decyzją nadrzędną).

## Opinie – decyzja 16.11.2026: bez automatycznego importu
- Klient zrezygnował z synchronizacji z Google/Facebookiem: opinie przepisuje ręcznie redakcja (moderacja) do kolekcji Rating, która ma teraz wersje językowe (opinia tylko w swoim języku). Sekcja `sections.reviews` pokazuje opinie w języku strony; bez opinii sekcji nie ma.
- Typy review i review-source, synchronizacja Google Business Profile (`/api/review-sources/sync`), skrypt migracji ratingów i testy usunięte. Kod jest w historii gita (commit 2aacdbc). Projekt i analiza: archive/reviews-architecture.md, archive/analysis-reviews-sync.md.
- Poniższy zapis E0 zostaje jako historia.

## Opinie – E0 wdrożone (Tech Lead)
- Nowe typy review (unikalne externalId, treść z Google tylko do odczytu, featured/hidden) i review-source (ocena, liczba, status, blokada); POST /api/review-sources/sync z Bearer REVIEWS_SYNC_SECRET (bez sekretu 503); sync Google Business Profile z backoffem, stanami 7/30 dni, rewalidacją www; 40/40 testów; sprawdzone na kopii Strapi i bazy.
- Migracja 16 ratingów: dry-run OK (16 do skopiowania); --apply tylko za zgodą.
- Worker B: config-sync, uprawnienia tokenu, wyłączenie mutacji GraphQL, snippet crona, most Review/ReviewSource w lib/strapi.
- Klient: dostęp do Google Business Profile API (właściciel profilu, wniosek, OAuth), decyzja o Facebooku, odbiorca alertów, cron w cPanel.

## Status Worker A (runda 5)
Gotowe: leniwe okna dat/miejsca (+ preload w bezczynności), odbiór jutro 10:00 / zwrot +3 doby, FAQ na typach CMS, section-frame.tsx, features i blog na prymitywach Section, hero bez czekania na RCS (Suspense, ten sam picker jako fallback) + preload LCP per crop, nowe bloki content / media-text / reviews (RSC, bez schema.org). Testy 136/136.
Braki zgłoszone: notka UOKiK i link do profilu źródła w typie reviews (sesja Strapi), klucze tekstów reviews (C). LCP niezmierzony – czeka na działający :3000/:3001 z treścią.
Blokada: :3000 zwraca 500 – Strapi odrzuca zapytanie GraphQL (rozjazd schematu i zapytań) + TypeError w obsłudze StrapiError → przekazane sesji Strapi.

## Runda 6
- B2B: bloki przepięte na typy z lib/strapi i wpięte w blocks.tsx; strona CMS `dla-firm`/`for-business` do założenia lokalnie przez B.
- Poprawka design systemu: Tailwind 4 nie ma tokenów czasu – `duration-quick/base` zastąpione `duration-150/250` (także w plikach floty D). go-strong działa (wcześniej nieaktualny CSS serwera dev).
- Worker D etap 1: wspólna karta auta, flota z filtrami w BottomSheet, strona auta ze sticky paskiem, cena miesięczna z kalkulatora (Aygo 1900 zł zamiast 1500), blok cars (all/classes/category). Do poprawy: typy w lib/fleet/fleet.test.ts, case "cars" w blocks.tsx.
- :3000 znów odpowiada 200.
- Worker C gotowe: „Dalej: …”, „Wyślij rezerwację”, ekran „Rezerwacja wysłana” z „Co dalej”, zgody (czekają na zarząd), EN security deposit vs advance payment, błędy z wyjściem, promocja „−10% · przy odbiorze do 15 grudnia”, cena z podstawieniem (jedno calculate na wyszukiwanie, zgodne z RCS co do grosza), warstwa GA4 dataLayer bez ID i cookies (booking_step, select_item, select_protection, extra_add/remove, generate_lead). Testy 139/139.
- Decyzje: czas potwierdzenia 2 h / 24 h (regulamin 3.2) we wszystkich językach; nazwy opłat wg typu punktu (wydanie/zwrot vs podstawienie/odbiór spod adresu); „Pokaż auta”; klucz dates.laterReturnExtraDay; prop etykiet w ConfirmQuestion (A). package.json – test lib/business/lead.test.ts zarejestrowany (lista testów jest moja).
- GA4: ID usługi, zgoda cookies (Consent Mode) i wpięcie tagu – decyzja klienta.
- :3000 naprawiony (pole hero.layout było wymagane → null w starych hero; teraz opcjonalne). Dev loguje pole błędu GraphQL.
- Decyzja i18n: strona CMS bez wersji w danym języku → treść EN z noindex, canonical na EN, bez hreflang/sitemap; brak EN → 404. Homepage + layout DE/UK wpisujemy z translations/*-cms.md.
- Worker C runda 2: fakty z regulaminu (2 h/24 h, zaliczka 15% min. 100 zł, 72 h, przedłużenie ≥ 12 h) PL/EN; panel „Zmiana lub anulowanie” z kontaktem z CMS bez samodzielnej zmiany; „Rezerwację zobaczysz w Moje rezerwacje po zalogowaniu”; zakaz wjazdu do Rosji, Białorusi i Ukrainy w kroku wyjazdu; klucze floty dla D. Testy 159/159.
- Dyrektor: viewport-fit=cover + theme-color #083052 w layoucie (safe-area na iPhonie działa) – sprawdzone w HTML.
- Tłumacz (agent): nowe klucze i błędy faktów DE/UK z translations/new-keys.md.
- Niestabilność :3000: lokalny `strapi develop` restartuje się przy każdej zmianie w src/ mobicars-cms (praca B nad schematami), a komputer jest przeciążony (CPU ~100%, wolne ~215 MB RAM). Prośba do B: grupować zmiany schematów i dawać znać przed serią restartów. 72 h zostaje w potwierdzeniu i panelu (fakt z regulaminu), nie pod przyciskiem. Test analytics zarejestrowany (15/15 z testem leada).

## Runda 7 – QA runda 1 (qa-round1.md, 28 znalezisk)
- Dyrektor (zrobione): app/[lang]/error.tsx, app/[lang]/not-found.tsx, app/global-error.tsx (4 języki, ponów, telefon, strona główna; i18n/system-copy.ts); generateMetadata w layoutcie odporne na awarię CMS (title/description/canonical wróciły do HTML, sprawdzone dla Googlebota); skip link „Przejdź do treści” → #content (QA-04); scroll-padding-bottom przy pasku mobilnym (QA-10).
- B: QA-01 getChrome bez rzucania (blocker), QA-07 zieleń w headerze/ogłoszeniu, QA-16/17 dane testowe, /en treści i title w PLN. A: QA-05/06 focus, QA-08 kontrast etykiet, fields.tsx zieleń. C: QA-09/11/12, steps/panel zieleń (wstrzymane – limit wiadomości). D: potwierdzenie SEO (wstrzymane).
- Ceny wg D (RCS 13.11): minimum dzienne 89 zł (Klasa A, od 30 dni), 1 doba od 179 zł; minimum miesięczne 1900 zł. Title PL „od 79 zł” = obietnica klienta niezgodna z danymi → pytanie do klienta (nie zmieniamy sami).
- Tłumacz: 38 DE / 37 UK kluczy z new-keys.md; 730 kluczy zgodnych w 4 językach.
- Worker C prosi o zgodę użytkownika na testową rezerwację w produkcyjnym RCS („TEST - PROSZĘ ANULOWAĆ”) i testowe konto klienta – bez tego ekran potwierdzenia i panel sprawdzane tylko w kodzie. Decyzja użytkownika; nikt nie tworzy rezerwacji bez zgody.
- Worker A: punkty obsługi z pełnymi danymi RCS (telefon, e-mail, współrzędne, min./maks. dni, instrukcja, nazwy ×4), GET /api/cms/rcs-segments (23 klasy, Bearer), klucz long-term 127, getLocationStats (dziś 23 punkty, 9 miast, 8 lotnisk); toast w pickerze → błąd pod formularzem z fokusem; pola 16 px. Testy 160/160.
- Dyrektor: Toaster (sonner) przeniesiony z root layoutu do app/[lang]/reservation/layout.tsx – sprawdzone w przeglądarce: brak na /pl, obecny na /pl/rezerwacja; typy tras zregenerowane.
- Worker A: QA-05, 06, 07 (auth), 08 poprawione. Chwilowe „Coś poszło nie tak” na :3000 = restart Strapi („Strapi request failed”), po chwili /pl znów 200 – nasza strona błędu zadziałała zamiast angielskiego ekranu Next.
- Worker D: case "cars" w blocks.tsx, testy floty 17/17 i tsc zgodne; podgląd 375 px (pasek „od 89 zł/doba, przy najmie od 30 dni” + go-strong, chowa się przy formularzu) i 1440 px (boks z ceną dzienną, miesięczną i przypisem; lista 34 karty w 4 kolumnach) – OK; kalkulator wołany raz na render (React cache).

## SEO (programista SEO + dyrektor) – runda 8
- Nowe: app/sitemap.ts (174 URL na dev: pl 55, en 49, de 35, uk 35 – CMS w istniejących językach + flota), app/robots.ts, lib/seo/legacy-redirects.ts (48 reguł, 13 testów – w npm test), redirects-map.md (504 stare URL), seo-audit.md (14 poprawek).
- Dyrektor (zrobione): moduł przekierowań WPIĘTY w proxy.ts przed przekierowaniem językowym + matcher dla starych adresów z kropką (sprawdzone: /pl/wynajem-na-miesiace/toyota-yaris-1219 → 308 /pl/flota/toyota-yaris-1219, /cennik → 308 /pl/wynajem-na-dni; /pl, /pl/flota, /en/fleet, /pl/rezerwacja 200). Robots: otwarte tylko na domenie produkcyjnej (mobicars.pl / www) albo przy SITE_INDEXABLE=true; SITE_INDEXABLE=false zamyka; podgląd zawsze zamknięty. Layout: metadataBase, og:site_name, og:locale, og:type (sprawdzone w HTML).
- Decyzje: dodatki (80 stron) → 308 na listę; auta „na miesiące” → strona auta; /panel_klienta → /pl/konto; kody promo → ?promo=; /pl/dokumenty/{slug} → docelowo własna trasa (B), do tego czasu 302 na listę; blog/miasta/punkty lokalne – jeśli trasy nie zdążą przed przełączeniem domeny, tymczasowo 302, nie 308; rezerwacja zostaje zablokowana w robots (crawl budget), noindex zostaje.
- Blokery przełączenia domeny (do raportu): trasy blog (199 URL), miasta (39), punkty lokalne (16); pusta strefa blocks na opublikowanych stronach (wypełnienie skryptem/ręcznie za zgodą klienta).
- Do B (wstrzymane limitem): updatedAt w PageRoutes (lastmod), hreflang bez wersji noIndex, og:image w Page.seo, martwe strony CMS flota/fleet. Do A: cmsPageMetadata – Open Graph stron CMS i pomijanie noIndex w hreflang.

## Lista wdrożeniowa (zmienne środowiskowe – dla klienta)
DOMAIN (produkcyjny adres), SITE_INDEXABLE (opcjonalnie; domyślnie otwarte tylko mobicars.pl), CACHE_ENABLED=true, REVALIDATE_SECRET, LEAD_WEBHOOK_URL (+ opcjonalnie LEAD_WEBHOOK_SECRET) – bez niego formularz B2B na produkcji pokazuje telefon/e-mail, WWW_URL w Strapi (rewalidacja), webhook Strapi → /api/revalidate.
- Header i stopka (B) gotowe i obejrzane przez dyrektora na 375 px i desktopie: sticky header z logo, ikoną telefonu, zielonym „Zarezerwuj” i burgerem (pełnoekranowy Sheet z grupami, telefonem z godzinami, „Moje rezerwacje”, językiem); stopka granatowa z opisem, social bez duplikatów, kolumnami z CMS, kontaktem i płatnościami. „Moje rezerwacje” → logowanie z powrotem na listę. Dane testowe usunięte (ogłoszenie wyłączone). Menu poziome dopiero od 1280 px (świadome odstępstwo – na 1024 nie mieści się).
- Strona główna w CMS nadal ma tylko hero, features i blog – do złożenia przez B w 7 sekcji (w kolejce po stronie „Dla firm”).
- Worker A: przypięty pasek wyszukiwania na telefonie (sticky-search.tsx, fixed pod headerem z-30, jeden IntersectionObserver, ukryty = inert) – miejsce, termin, „Pokaż auta”; sprawdzony na 375 px. Została mu: blok lokalizacji.
- B: QA-01 naprawiony (getChrome/listLatestPosts/panele menu nie rzucają; pusty chrome żyje 30–60 s; przy wyłączonym Strapi rezerwacja i flota działają z headerem); QA-07/14/24 (zieleń AA w ogłoszeniu, pigułka „Sprawdź” biała); fallback EN dla brakujących języków (noindex, canonical EN, <main lang="en">); treści EN/DE/UK strony głównej, layoutu i stopki (lokalnie); title EN „From PLN 89/day”; karta KRD usunięta.
- Dyrektor: sitemap pomija strony zastępcze (fallback) – sprawdzone: pl 55, en 49, de 36, uk 36 (strona główna DE/UK + flota).
- Do A (wstrzymane): hero.tsx – render highlights i layout split.

### 2026-11-13 – FAQ o kaucji (dla-firm i pozostałe)
- Odpowiedź „Czy firma płaci kaucję?” = „Nie. Wynajmujemy auta bez kaucji – także firmom. Pełne zasady najmu opisuje regulamin.” (4 języki, wysłane do B). Bez „co do zasady”. Rozbieżność z REG 6.3 (kaucja dla cudzoziemców / podwyższone ryzyko) zgłoszona użytkownikowi jako decyzja do uzgodnienia z klientem – nie zmieniamy treści regulaminu.
- DECYZJA UŻYTKOWNIKA 2026-11-13: „bez kaucji” BEZ WYJĄTKÓW, także wobec REG 6.3. Nie dopisujemy wyjątków z regulaminu w treściach marketingowych ani FAQ (4 języki). Propozycje z copy-2.md §1.1(a), §88, §93 („Co do zasady nie…”, „Bez kaucji dla mieszkańców Polski”) – ODRZUCONE. Kwota „Kaucja” z RCS w ścieżce rezerwacji (dane transakcji) zostaje bez zmian – osobny punkt do wyjaśnienia z klientem.
- 2026-11-13: kwota „Kaucja” z RCS pokazuje się tylko, gdy pole jest niepuste i > 0 (offer-parts, customer-step, confirmation, fleet/[slug], panel) – zgodnie z uwagą użytkownika, że pole może być puste. Bez zmian w kodzie.
- 2026-11-13: lib/fleet/cars.ts – connection() w ścieżce bez cache (Date.now() przerywał prerender stron CMS z blokiem cars). Poprawka dyrektora; plik Workera D (sesja zakończona).
- DECYZJA UŻYTKOWNIKA 2026-11-13: cena w meta title strony głównej to stała wartość klienta „od 79 zł” – nie liczymy jej z RCS. Dla spójności EN/DE/UK też 79 (zlecone B). Ceny w blokach (cars, menu floty, karta auta) dalej z RCS.

## Uwagi dla klienta (dane w RCS / CMS – do raportu końcowego)
- RCS, nazwy segmentów DE: „A-Klasse”, „B-Klasse, Automatik”… Niemiec czyta je jak modele Mercedesa → w RCS zmienić na „Klasse A”, „Klasse B, Automatik”, „Klasse B+ Cross”… (UK już „Клас A”). Bez obejścia w kodzie.
- RCS, nazwy aut z polskimi dopiskami („NOWY Peugeot 308 SW 2024”, „Toyota ProAce City Verso 7 os.”) – widoczne we wszystkich językach.
- RCS, nazwy promocji tylko po polsku (jedna z literówką „predświąteczna”) – poza PL front pokazuje tekst ogólny.
- RCS, punkty obsługi: brak godzin otwarcia i zdjęć; miasto i wskazówki dojazdu tylko po polsku.
- CMS, dokumenty EN (regulations, privacy-policy) mają podpięte polskie PDF-y.
- Przy timeoucie RCS bloki cars/locations nie mogą wywracać strony – cars poprawione (dyrektor), locations zlecone A.
- DECYZJA UŻYTKOWNIKA 2026-11-13: role CMS – Editor: pełna edycja stron (blocks, seo.shareImage), ustawień, menu, bloga, dokumentów, punktów; opinie tylko read+update (bez create/delete). Author: tylko własny blog + upload. Locale pl/en/de/uk. Przygotowuje B w config-sync (bez deployu).

### 2026-11-13 – Treść stron miast i punktów lokalnych (audyt: copy-cities-audit.md)
Poprawiamy WYŁĄCZNIE nowe `blocks` (stare pola zostają dla mobicars-pl). Zasady:
- Kaucja (K1–K13): „Nie pobieramy kaucji.” bez zastrzeżeń; EN „deposit” w znaczeniu zaliczki → „advance payment”.
- Ceny: tytuły „od 79 zł” zostają (spójnie z decyzją dla strony głównej); „€19”, „od 70/75 zł”, „od kilkudziesięciu” → „od 79 zł / From PLN 79/day” albo bez kwoty.
- Błędy faktów (Balice na stronie Poznania, „Cracow” w Gdańsku, Krzemieniec/UA, dwa terminale, „?Drag”, urwane akapity, link /flota bez /pl, Modlin XIX w.) – poprawić.
- Sprzeczne z regulaminem (rezerwacja „kilka godzin przed”, przedłużenie „ile chcesz”, brak zakazu RU/BY/UA przy wyjazdach) – zastąpić faktami z copy-2 §0.
- Niepotwierdzone (24/7, carsharing/aplikacja, „pełne ubezpieczenie/OC AC NNW w cenie”, „bez opłat lotniskowych”, „nowe auta/do 4 lat”, „tysiące klientów”, MG4 buspasy, „tylko dowód/paszport”) – NIE publikujemy na nowym froncie; lista pytań do klienta w raporcie końcowym.
- Szablony H1/title/description – wg wzorców 1–2 z audytu.
- Pytanie do klienta: „Brak kaucji*” z gwiazdką (Bemowo, Bielany) – co oznacza gwiazdka.
- CMS, blog EN „car-on-rent-in-poland-how-it-works-costs-and-best-options-in-warsaw”: 3 linki z tekstem zamiast adresu – nowy blok nie przechodzi walidacji publikacji; redakcja musi poprawić stary wpis (na produkcji działa po staremu).
- 2026-11-13: trasa bloga gotowa (209 wpisów, sitemap 444 URL) – ostatni z blokerów przełączenia domeny po stronie tras. Pełna kontrola URL (redesign/tools/url-check.mjs) po buildzie, gdy CMS skończy zmianę schematu.
- 2026-11-13: poprawki treści 55 stron miast (C, fix-city-copy.js) zaakceptowane – 51 wpisów / 325 zmian; gwiazdka „Brak kaucji*” usunięta (bez wyjątków). Pytania do klienta: redesign/cities-copy-notes.md (pkt 1–8, 10).

## PRIORYTETY UŻYTKOWNIKA (2026-11-13, nadrzędne)
1. PageSpeed. 2. SEO. 3. Mobile first – 80–90% ruchu i rezerwacji z telefonu. 4. Spójnie i atrakcyjnie wizualnie.
Wszystko z CMS albo RCS – nic „z palca” w kodzie.
Konsekwencja: każda zmiana wizualna mierzona Lighthouse mobile (3 przebiegi, mediana) przed akceptacją; zdjęcia tylko przez next/image z sizes; nic nowego w JS po stronie klienta bez uzasadnienia.
- DECYZJA UŻYTKOWNIKA (przez A, 2026-11-13): brak wersji językowej = 404, bez fallbacku EN. Konsekwencja (dyrektor): DE/UK dostają prawdziwe wersje stron sprzedażowych z menu (dni, miesiące, dostawcze, elektryczne, FAQ); blog DE/UK usunięty z menu i CTA; pozostałe linki do stron bez wersji – usunięte; kontrola zero 404 w linkach DE/UK (B).
- url-check (A, :3001): 536/538 OK, 0 × 404/500 na starych URL; /standardowe-warunki-umowy.pdf (małe litery) dopisany w proxy.ts matcher; /panel_klienta → 308 → 307 logowanie – zamierzone.
- Lighthouse mobile po redesignie wizualnym (mediana 3): /pl perf 88, a11y 100, LCP 3,9 s, CLS 0, 619 KB (+127 KB zdjęcia kart); /pl/flota perf 94, LCP 2,9 s. Uwaga a11y: mapLabel w lokalizacjach (WCAG 2.5.3) – zlecone C.
- Custom fieldy RCS (B): klasy / punkt / miasto w panelu, proxy z sekretem; na produkcji trzeba ustawić MOBICARS_WWW_URL i MOBICARS_WWW_SECRET w Strapi. Pól w formularzu nikt nie widział (wymaga logowania użytkownika).
- 2026-11-13: poprawki treści miast zapisane przez C (51 wpisów, 327 zmian, kopia bazy: mobicars-cms/.tmp/data.db.before-city-copy-20261113-142925). Kontrola dyrektora (Kraków, Łódź, Bemowo EN): bez zastrzeżeń przy kaucji, bez €, bez 24/7.
- Pytanie do klienta: stopka linkuje do /pl/carsharing – czy carsharing nadal działa? (audyt: niepotwierdzony).
- W toku u C z użytkownikiem: przeniesienie punktu odbioru z hero na pole strony lokalnej – wymaga uzgodnienia z B (schemat, custom field rcs-point) i A (hero/picker).
- DECYZJA UŻYTKOWNIKA (przez C): punkt odbioru RCS = pole strony city/local-page (redesign/page-pickup-point.md). Dyrektor: punkt strony wg nazwy strony (lotnisko/dworzec/biuro); strony bez punktu w RCS – puste. Przydział: B pkt 1–4 (CMS, migracja, GraphQL), A pkt 5–7 (hero, lokalizacje, auta). Pole z hero usuwane po przepięciu frontu.
- 8 stron z menu bez nowych blocks (dni, miesiące, faq, dokumenty, kontakt, blog, promocje, carsharing) – B kopiuje do blocks (PL/EN), potem przegląd copywritera, potem DE/UK.
- 2026-11-13: audyt 8 stron menu (copy-menu-pages-audit.md): 19 błędów krytycznych (14 kaucja w FAQ/dni/carsharing, €19, „do 30%”, niedziela 0:00 w EN, polski H2 w EN, nazwy konkurentów na carsharing). Poprawki → B. Carsharing (decyzja dyrektora do potwierdzenia klienta): adres zostaje, noindex, poza menu/stopką nowego frontu, bez nazw konkurentów.
- Blog (209 wpisów) – skan treści (kaucja, ceny, limit km, RU/BY/UA, konkurenci) → C, po rundzie 2 miast.
- Blog (skan C, blog-copy-scan.md): poprawki kaucji (8 wpisów), cen MobiCars (6), limitu km, RU/BY/UA, sekcji o konkurentach (usunięte) – dry-run. Wygasłe promocje (4 wpisy): zostają, z notą „promocja zakończona” + link do Promocji, kody usunięte. Wpis „24 h Wrocław”: obietnice 24/7 zneutralizowane, slug bez zmian.
- Pytanie do klienta: limit 400 km/doba za granicą – potwierdzić (jest na stronie głównej i w 5 wpisach).
- 2026-11-13 JS startu (hero-js-proposal.md, A): wdrażamy c1 (OptionList poza startem) + c2 (klienckie wyspy lazy bloków nieobecnych na stronie), ok. −13…−20 KB gzip. Odrzucone: (a) natywne radio zamiast RAC Tabs (zasada React Aria first, mały zysk), (b) picker jako wyspa przy interakcji (ryzyko INP / bez JS).
- Fix A: app/[lang]/fleet/page.tsx `instant = false` – build przy CACHE_ENABLED=false padał na prerenderze /pl/flota.
- Poprawki 8 stron menu (B, menu-pages-fixes-diff.txt, 204 zmiany) zaakceptowane. Promocje: nagłówek „Dostępne auta”, lead neutralny; docelowo blok aut „tylko auta z promocją RCS” (A + B). Carsharing usunięty z menu/stopki PL/EN, noindex, adres działa.
- Blog (C, blog-copy-diff.md): 58 wpisów / 159 zmian zaakceptowane (kaucja, ceny, wygasłe promocje z notą, limit km, RU/BY/UA, konkurenci, 24/7, superlatywy). Reguły „aplikacja Rent & Go” wstrzymane do odpowiedzi użytkownika, czy carsharing/aplikacja działa.
- 2026-11-13: nowe zadanie (od użytkownika przez sesję „Integracja GUS i map”): „Pobierz dane” przy NIP z Białej listy MF (fetch z przeglądarki, bez klucza) w rejestracji i kroku rezerwacji firmowej → Worker C. GUS BIR1.1 – później (wymaga backendu).
- DECYZJA UŻYTKOWNIKA 2026-11-13: carsharing i aplikacja Rent & Go DZIAŁAJĄ. Carsharing wraca do menu/stopki PL/EN, bez noindex (B); nazwy konkurentów nadal usunięte. Blog: wzmianki o aplikacji zostają (C). Strony miast: przywrócenie wzmianek o aplikacji – runda 3 (C, później). Pytania do klienta o carsharing/aplikację – zamknięte.
- RYZYKO WDROŻENIA (B): Strapi nadpisuje publishedAt przy każdej publikacji – skrypty migracji/poprawek publikujące wpisy zresetują daty na produkcji. Nowy front bierze createdAt (naprawione), ale mobicars-pl może pokazywać publishedAt (blog). Przed uruchomieniem skryptów na produkcji: sprawdzić stary front; skrypty muszą zachować publishedAt. Opis w README mobicars-cms/scripts.
- Blog: kategoria busa 9-os. Promocje → Porady (relacja wspólna ze starą stroną – poprawka). Konkurs Halloween 2025 usunięty z listy dokumentów (regulamin zostaje). Pytanie do klienta: czy daty powstania wpisów (createdAt) = daty publikacji.
- 2026-11-13: Worker A (sesja „Proces wynajmu”) nieosiągalny. Jego otwarte zadania → C: dokończenie c2 (FleetBrowser lazy), filtr promocji RCS w bloku aut. Zrobione przez A przed zniknięciem: c1 (option-list.tsx), wyspy lazy lead-form i scenario-tabs.
- NIP z Białej listy (C): odebrany – rejestracja i krok rezerwacji (gość, firma) spełniają kryteria. Zapisy CMS: runda 2 miast (54/320), blog (55/155) – kopia: mobicars-cms/.tmp/data.db.before-round2-blog-20261113-160958.
- Build z CACHE_ENABLED=false przechodzi w całości (getSiteSeo w layoucie, B) – podglądy/staging bezpieczne. :3001 do przebudowy z cache przed kolejnym pomiarem.
- Tłumacz: 16 stron DE/UK – 0 błędów krytycznych, 44 uwagi (translations/review-de-uk-round3.md) → B. Alt zdjęć w features(photo) i media-text = "" (dekoracyjne; Strapi ma jeden alt na plik, po polsku).

## Runda wizualna 3 (2026-11-13, inspiracje użytkownika: CarFree, Carnet, SIXT)
- Zrobione (dyrektor): wyszukiwarka pionowa po LEWEJ na desktopie (hero, gradient od prawej); ton sekcji `glow` (gradient tint→biel) + Eyebrow `pill` z ikoną (reużywalne); FAQ w stylu Carnet (glow domyślnie, pigułka FAQ, białe karty, okrągły chevron, poprawka pustego odstępu zamkniętych odpowiedzi); blog: pigułka z ikoną, „Czytaj dalej →”.
- W toku: research + katalog komponentów (agent → redesign/component-catalog.md); stopka SEO z grupami miast/lotnisk/lokalnych automatycznie z CMS (B: city.kind, shortName, link-groups.tsx).
- Do zrobienia po katalogu: karty overlay (zdjęcie/kolor + nagłówek + kółko z ikoną), opinie na zdjęciu, baner CTA aplikacji, strona FAQ z zakładkami kategorii i hero podstrony z okruszkami, kontakt (dane firmy, karty działów), korzyści w stylu SIXT.
- Runda 3 – dyrektor (front, lokalnie): prymitywy components/ui/surface.tsx (cardClass, Pill, IconBadge, Scrim, Ornament road/contour/grid, Rail/RailItem); Section.backdrop (wash/photo/brand) + SectionFrame czyta section.background/backgroundImage/ornament luźno (czeka na migrację B); features: overlay (karty CarFree/SIXT) i benefits (SIXT), steps na tle wash; car-categories: pigułka okresu na zdjęciu, mocniejsza cena; media-text: imageStyle cutout. Opinie spotlight + baner aplikacji – subagent. C: breadcrumbs, PageHero, FAQ kategorie, kontakt, locations compact, PostCard, TrustBar, pasek niedokończonej rezerwacji. FleetBrowser lazy wycofany (CLS 0,42 na desktopie).
- UWAGI UŻYTKOWNIKA 2026-11-13 (po rundzie 3): (1) pigułki atutów w hero wracają; ocena „5,0 · 34 opinie Google” liczy się z wpisów w CMS, nie z profilu Google → ukryta w hero, sekcji opinii i TrustBar do czasu prawdziwej synchronizacji GBP (B, C); (2) opinie: prawdziwa karuzela z pętlą, boki mniejsze i przygaszone jak CarFree, działająca też w Safari (C – IntersectionObserver, bez zależności, bez autoplay); (3) hero: przyciemnienie było po stronie kalendarza – naprawione (dyrektor: gradient od strony tekstu dla układu vertical).
- Runda 4 (2026-11-13, szablony Novaride/RentQ + pełne strony CarFree/Carnet, catalog §6): C – zakładki kategorii aut (C18), kompaktowa karta floty, strona auta (C28), artykuł bloga (C31), 404 (C30); B – schemat promoCards (C19), scenarios panel (C20), kafelki kontaktu w stopce (C25), content.collapsible (C36), cars tabs; dyrektor – front C19, C20, C25, C36, hero podstrony jako karta (C32), mapa SVG punktów (C24, później). Odrzucone: animacje wejścia/preloadery/parallax z szablonów (PageSpeed), C21/C22 liczby ręczne, C23 newsletter (etap 2: dostawca + double opt-in).
- Runda 4 – dyrektor (front, lokalnie): content.collapsible (C36, <details>, pierwsze N akapitów, 0 JS); scenarios.layout=panel (C20, granatowa karta, zakładki u dołu na desktopie / u góry na telefonie, obrazy nieaktywnych zakładek nie ładują się). Czeka na schemat B: promoCards (C19), kafelki kontaktu w stopce (C25), hero pageInset (C32).
- C: /flota compact (FleetCard compact < sm, 34 auta 15 000 → 5 828 px, pigułki kategorii), cars.layout=tabs (C18). Decyzja: tabs na home (zamiast kafli klas), dla-firm (domyślnie Dostawcze), miasta z blokiem cars – do złożenia przez B.
- Runda 4 front (dyrektor): PromoCards (C19: promo-cards.tsx + promo-copy.tsx wyspa kopiowania, klucze blocks.promoCode/promoCopy/promoCopied/promoUntil ×4) – blok NIE trafia na stronę bez prawdziwej, aktywnej promocji z regulaminem. Złożenie (B): home cars→tabs, content collapsible; dla-firm cars tabs (delivery), scenarios panel tylko ze zdjęciami; miasta cars tabs + collapsible. Kafelki stopki C25 – B (site.contact.departments.showInFooter).
