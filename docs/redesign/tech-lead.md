# MobiCars – Tech Lead: architektura komponentów, design system, performance, podział prac

Stan na 2026-11-13. Analiza read-only. Odnośniki `ścieżka:linia` do drzewa roboczego `mobicars-www` (z niezacommitowanymi zmianami innych sesji: `globals.css`, `ui/section.tsx`, `ui/button.ts`, `blocks/*`, `lib/strapi/*`).

**Źródło danych CMS:** `mobicars-cms/data/data.json` to seed demo Strapi (articles, authors, „Strapi Blog”) i nie ma nic wspólnego z MobiCars. Liczby poniżej pochodzą z lokalnej bazy `mobicars-cms/.tmp/data.db` (sqlite, kopia produkcji, zapytania read-only). Strapi 5 trzyma każdy dokument dwa razy (draft i published), dlatego podaję liczby **published**. Zgadzają się z raportem Worker A.

---

## 0. Najważniejsze ustalenia (TL;DR)

1. **Blocker:** nowy front czyta tylko strefę `blocks` (`lib/strapi/README.md` → „Only the Page `blocks` zone is read”), a w bazie **żadna opublikowana strona nie ma `blocks`**. Bloki `blocks.*` są tylko w draftach dwóch stron (homepage, wynajem-na-dni). 25 stron PL i 17 EN ma treść wyłącznie w starej strefie `components` (`shared.*`). Po przełączeniu z cache (czyli w trybie published) każda strona CMS pokazałaby tylko ukryty `<h1>` (`components/blocks/cms-page.tsx:13`).
2. Stary front `mobicars-pl` działa na produkcji i czyta `components`/`extraComponents` oraz pola `shared.*`. **Schematy `shared.*` są zamrożone aż do przełączenia.** Wolno tylko dodawać nowe rzeczy.
3. Strategia zgodności: **najpierw adapter w bridge'u** (`shared.*` → te same rekordy `Block`), **potem skrypt migracji** (dry-run, kopia bazy, zgoda), na końcu ukrycie starych stref w adminie. Danych nie usuwamy.
4. Docelowo **12 bloków** zamiast 18 `shared.*` i 3 `blocks.*`, z jednym wspólnym `elements.section` (tło, odstęp, szerokość, kotwica). Zastępuje on 365 instancji `shared.divider`, w 97% pustych odstępów.
5. Dark mode z HEAD (`--background: #0a0a0a`) psuł strony. W drzewie roboczym już usunięty (`app/globals.css:4-13`). Decyzja: zostaje usunięty.
6. JS na `/[lang]`: ok. **270 KB gz** przy pustej treści CMS. Ciężkie elementy: framework (~118 KB), React Aria plus kalendarz we współdzielonym chunku, `sonner` w root layout.

---

## 1. Inwentarz

### 1.1 Komponenty Strapi a nowy front

| Komponent | Strefa `page` | Użycie (published) | Nowy front | Uwagi |
|---|---|---|---|---|
| `blocks.hero` | `blocks` | 0 (2 drafty) | ✅ `hero.tsx` | `reservationLayout` `default`→`vertical` (`lib/strapi/internal/entities.ts:238-243`) |
| `blocks.features` | `blocks` | 0 (3 drafty) | ✅ `features.tsx` | warianty plain/cards/circles, każdy po 1 drafcie |
| `blocks.blog-posts` | `blocks` | 0 (1 draft) | ✅ `blog-posts.tsx` | |
| `blocks.rich-text` | **brak w strefie** | 0 | ❌ | CKEditor HTML + `elements.settings`, oba nieużywane (0 wierszy) |
| `shared.hero-page` (+`shared.hero`) | components | 25 PL / 17 EN (100% stron) | ❌ | `hero[]` zawsze 1 element; wideo 0×; fullscreen 47/97; kalendarz 51/97; long-term domyślnie 2/97 |
| `shared.divider` | components, extra | 63 inst./19 str. PL, 44/11 EN (+6 extra) | ❌ | 353/365 pusty odstęp, 11 z linią, 1 „huge” |
| `shared.text` | components, extra | 23/14 PL, 10/6 EN (+2 extra) | ❌ | `alignment`: w praktyce zawsze left (280 left, 48 null) |
| `shared.text-heading` | components, extra | 12/7 PL, 12/6 EN (+3 extra) | ❌ | `displayAs`: h1 6, h2 22, h3 ~27, h6 11 → psuje outline |
| `shared.text-with-image` | components | 19/7 PL, 17/5 EN | ❌ | bez obrazu 18/39; tło white 24, green 8, blue 7; obraz po prawej 11 |
| `shared.card-group` (+`card`) | components | 7/5 PL, 4/2 EN | ❌ | zawsze 4 karty z obrazem, Swiper z autoplay (stary) |
| `shared.faq` (+`faq-item`) | components, extra | 4/4 PL, 2/2 EN (+2 extra) | ❌ | 801 pytań we wszystkich typach (głównie blog/miasta) |
| `shared.buttons` (+`shared.cta`) | components | 3/3 PL, 1/1 EN | ❌ | CTA: green fill 61, blue fill 29, green bordered 7, blue bordered 3 |
| `shared.cars-show` | components | 2/2 PL, 2/2 EN | ❌ | slider 34/36, `asBox` 10, limity 7/15/50/99/999 |
| `shared.map` | components | 1 PL, 2 EN | ❌ | `fullScreen` nigdy |
| `shared.contact` | components | 1/1 | ❌ | formularz, `showData` zawsze true, POST `/api/contact` w starym froncie |
| `shared.opinions` | components | 1/1 | ❌ | `items` zawsze 20; dane z typu `rating` (50 wpisów) |
| `shared.promo-show` | components | 1/1 (promocje) | ❌ | `isFuture` 1/1 |
| `shared.blog-show` | components | 1/1 | ❌ | limit 4, bez slidera |
| `shared.boxes` (+`promo-box`) | components | 1/1 (dokumenty) | ❌ | bez slidera |
| `shared.image`, `shared.social-media`, `shared.reservation-calc` | components | **0** | ❌ | do ukrycia |
| `shared.basic-text` | – (tylko blog) | 48 w blogach | – | markdown |
| `shared.point-details` | nigdzie | 0 | – | martwy |

`shared.*` używają też inne typy, których nowy front jeszcze nie obsługuje: **blog** (105 PL/104 EN; text 203, faq 83, divider 58, cars-show 8), **city** (23/16; hero-page, cars-show, faq, text), **local-page** (8/8; card-group, opinions, faq), **service-point**, **sale**. Adapter z pkt 2 powinien być wspólny dla wszystkich tych typów, a nie tylko dla `page`.

### 1.2 Mapowanie w nowym froncie

- Zapytanie: `lib/strapi/graphql/page.graphql:3-26`. Unia `blocks` ma 3 fragmenty. `components`/`extraComponents` nie są pobierane.
- Parsowanie do domenowego `Block`: `lib/strapi/internal/entities.ts:45-104` (`HeroBlock | BlogPostsBlock | FeaturesBlock`).
- Renderer: `components/blocks/blocks.tsx`, switch po `type` z przekazanym `first`, co daje h1 i LCP.
- Linki: `resolveLink` w bridge'u; `localPage` i `sale` nie mają jeszcze tras, więc są pomijane.
- Rich text w danych to Strapi **`blocks` JSON**, nie HTML. Typy węzłów (wszystkie typy treści): paragraph 12 859, list-item 5 950, heading h2 2 956 / h3 2 836 / h4 104 / **h1 8**, link 1 748, **image 96**, quote 48, marki bold/underline/italic. Nowy front nie ma renderera blocks: `components/ui/rich-text.tsx` obsługuje tylko linki markdown w komunikatach.

---

## 2. Docelowa architektura komponentów

### 2.1 Zasady
- **Jeden zestaw rekordów `Block` w `lib/strapi`** zasila wszystkie typy treści (page, city, local-page, blog). Komponenty w `components/blocks` nie wiedzą, czy dane przyszły z `blocks.*`, czy przez adapter z `shared.*`.
- **Wspólne elementy:**
  - `elements.section` (nowy; zastępuje nieużywany `elements.settings`): `tone` canvas|surface|tint|dark, `spacing` default|compact|none, `width` page|reading|full, `anchor`. Wartości 1:1 z `components/ui/section.tsx:12-13`.
  - `elements.section-header` (nowy): `eyebrow`, `title`, `lead`. **Bez pola poziomu nagłówka**: pierwszy blok dostaje h1, pozostałe h2, karty h3.
  - `elements.cta` / `elements.link`: istniejące.
- **Bez usuwania wartości enum.** Strapi waliduje enumy przy zapisie, a GraphQL zmienia typ, co psuje stare wpisy i codegen. Wartości tylko dodajemy, a stare mapujemy w froncie.
- Każdy blok to **RSC**. Client island dostaje tylko część interaktywną, a treść przychodzi jako `children` z serwera.

### 2.2 Lista docelowych bloków

| # | Blok | Pola CMS (nowe/zmienione **pogrubione**) | Ze starych | Zgodność | Render | React Aria |
|---|---|---|---|---|---|---|
| 1 | `blocks.hero` | badge, title, subtitle, ctas[], backgroundImage(+Mobile, Video), overlay, height, reservationLayout, reservationDefaultTerm | `shared.hero-page` + `shared.hero[0]`: isFullscreen→height=fullscreen (inaczej default), showCalendar→reservationLayout=default, showLongTermAsDefault→longTerm, bgImage/bgVideo, links(shared.cta)→ctas | adapter, potem migracja | RSC; island tylko `ReservationPicker` | Tabs, Dialog (jest) |
| 2 | `blocks.content` (= zmieniony `blocks.rich-text`, 0 wpisów, można bezpiecznie zmienić) | **header**(section-header), **body: Strapi `blocks`** (zamiast CKEditor HTML), **align** start\|center, **ctas[]**, **section** | `shared.text` (richText, alignment), `shared.text-heading` (title→header.title, lead→header.lead, link→ctas[0]; displayAs ignorowany), `shared.buttons` (same ctas), `shared.basic-text` (markdown, tylko blog) | adapter: `text-heading` + następny `text` sklejane w jeden blok | RSC, 0 JS | – |
| 3 | `blocks.media-text` | header, body(blocks), image, **imagePosition** start\|end, ctas[], section | `shared.text-with-image`: bgColor white→canvas, blue→dark, **green→tint** (biały tekst na #5b9318 ma kontrast 3,7:1 i nie spełnia AA), left→start; bez obrazu → `blocks.content` z align=center i tone | adapter, potem migracja | RSC, `next/image` z `sizes` | – |
| 4 | `blocks.features` (istnieje) | title→**header**, variant plain\|cards\|circles **+ media + steps**, items(elements.feature), section | `shared.card-group` (card: title, text(blocks→plain), image) → variant=media; `shared.boxes`/`promo-box` (title, subtitle→text, image, link) → media; „Jak to działa” → steps; pasek zaufania → plain | adapter; `circles` zostaje w enumie, wygląd jak cards | RSC; na telefonie wiersz scroll-snap bez JS | – |
| 5 | `blocks.faq` | header, items[] (**elements.faq-item**: question, answer(blocks)), **structuredData** bool=true, section | `shared.faq` (components i extraComponents) | adapter | RSC i island `DisclosureGroup`; odpowiedzi w HTML z SSR; JSON-LD `FAQPage` | Disclosure/DisclosureGroup |
| 6 | `blocks.cars` | header, **source** classes\|popular\|point, limit, **layout** grid\|row, cta, section | `shared.cars-show`: asSlider→row, asBox→grid (szerokie karty), limit (999→brak), apiReference strony/miasta→source=point | adapter | RSC (`lib/fleet`, `use cache` i tag `rcs`); row = CSS scroll-snap | – |
| 7 | `blocks.promotions` | header, **when** current\|upcoming, section | `shared.promo-show` (isFuture) | adapter 1:1 | RSC (RCS), cache godzinowy | – |
| 8 | `blocks.reviews` | header, limit, **showSummary**, section | `shared.opinions` (items) | adapter | RSC (typ `rating`), wiersz scroll-snap. Bez `AggregateRating` (opinie własne nie dają rich results) | – |
| 9 | `blocks.blog-posts` (istnieje) | bez zmian (+section) | `shared.blog-show` (limit→limit, source=latest) | adapter | RSC; `Slider` → scroll-snap (zysk z raportu A) | – |
| 10 | `blocks.locations` | header, **scope** all\|city, **showMap**, section | `shared.map` (fullScreen nieużywany) | adapter | RSC: lista punktów i statyczna mapa (`public/assets/maps/*` w toku). Interaktywna mapa tylko po kliknięciu (fasada, lazy) | Button (fasada) |
| 11 | `blocks.contact` | header, text(blocks), **showContactData**, **showForm**, section | `shared.contact` (showData, text) | adapter | RSC i island formularza | TextField, Checkbox, Form; `FieldError` |
| 12 | `blocks.cta-band` (nowy) | header, ctas[], **image?**, section (domyślnie dark) | `shared.buttons` jako samodzielna sekcja | nowy | RSC, 0 JS | – |

**Bez odpowiednika (ukryć w strefie, nie kasować):**
- `shared.divider` → `section.spacing`. Adapter: pusty divider pomijamy; `hasLine` → `border-t` na następnej sekcji; `isHuge` → spacing default.
- `shared.image` (0), `shared.social-media` (0; social są w stopce), `shared.reservation-calc` (0; jest w hero), `shared.point-details` (martwy).

**Kolejność w strefie `page.blocks`:** hero, content, media-text, features, cars, faq, reviews, blog-posts, cta-band, locations, promotions, contact.

### 2.3 Zgodność danych: fazy

| Faza | Co | Gdzie | Ryzyko |
|---|---|---|---|
| A. Adapter | Bridge pobiera `blocks`, `components` i `extraComponents`. Reguła: **niepusta strefa `blocks` wygrywa**, inaczej legacy (`components`, a po nim `extraComponents`). Mapowanie wg 2.2 w `lib/strapi/internal/legacy.ts` z testami na realnych JSON-ach. | www | brak (read-only) |
| B. Nowe schematy | Dodanie 12 bloków i 2 elementów do strefy `blocks` (page, potem city/local-page/blog). `shared.*` bez zmian. | cms (config-sync) | niskie: stary front nie widzi nowych pól |
| C. Migracja | `mobicars-cms/scripts/migrate-legacy-blocks.ts` (Document Service; ta sama tabela mapowań co adapter; `--dry-run` z raportem różnic; najpierw na kopii bazy). Na produkcji **tylko po zgodzie**. | cms | średnie: rich text, linki, obrazy |
| D. Wygaszenie | Po przełączeniu domeny: ukrycie `components`/`extraComponents` w edit view, później decyzja o usunięciu. | cms | wymaga zgody biznesu |

Homepage ma obie strefy. Reguła z fazy A daje deterministyczny wynik: liczą się tylko `blocks`.

---

## 3. Design system w kodzie

### 3.1 Tokeny (`app/globals.css`)
Drzewo robocze ma już dobrą bazę „Clear Road” (`app/globals.css:20-66`): skala fluid `display/title/subtitle/lead/eyebrow`, `spacing-section`, `gutter`, `container-page/reading`, radius, cienie, `ease-out-soft`, `duration-*`. Rekomendacje:

1. **Dwie warstwy.**
   - Prymitywy brandu (`--color-blue-dark` itd.): bez zmian.
   - Role semantyczne jako aliasy w `@theme inline` (`--color-ink: var(--color-blue-dark)`, `--color-action: var(--color-blue-medium)`, `--color-go`, `--color-focus`, `--color-danger`, `canvas/surface/tint/line`).
   - Komponenty używają ról, a nie prymitywów. Dzięki temu zmiana roli to jedna linia.
2. **Kontrast zieleni:** `#5b9318` z białym tekstem daje 3,7:1, więc nie spełnia AA dla przycisku `text-sm font-bold` (`components/ui/button.ts`, wariant `success`). Potrzebna decyzja DC:
   - **(a)** pochodny `--color-go-strong` ≈ `#4a7a14` (≈5,2:1) jako tło przycisków, a `green-medium` dla akcentów i dużego tekstu; **rekomendowane**;
   - albo (b) tło `green-dark`.
3. Usunąć zduplikowane `@keyframes sheet-backdrop` (`app/globals.css:167` i `:273`). Animacje modali zostawić, ale przenieść czasy na tokeny `--duration-*`.
4. Nie nadpisywać domyślnej skali Tailwind (`text-sm` itd.). Nowe nazwy (`text-title`) nie kolidują.
5. Komentarz `globals.css:80` („independent of prefers-color-scheme”) jest nieaktualny po usunięciu dark mode.

### 3.2 Dark mode
- W HEAD `@media (prefers-color-scheme: dark)` przełączał `--background` na `#0a0a0a` i `--foreground` na `#ededed`. Bloki i formularze mają jednak na sztywno `text-blue-dark` i `bg-white`.
- Skutki: tło między sekcjami i strony bez własnego tła robiły się czarne z granatowym tekstem, a tekst dziedziczony w białych kartach był jasnoszary na białym. `features.tsx` musi to wręcz obchodzić (komentarz przy `band`). Formularze bez `color-scheme` dostawały ciemne natywne kontrolki.
- **Decyzja:** strona tylko jasna (`color-scheme: light`). Tak jest już w drzewie roboczym (`app/globals.css:10-13`) i zostaje tak, dopóki nie powstanie zaprojektowany ciemny motyw.

### 3.3 Prymitywy

| Prymityw | Status | Gdzie |
|---|---|---|
| `Section`, `Container`, `Eyebrow`, `SectionHeader` | w toku, dobre | `components/ui/section.tsx` |
| `buttonClass()` (+inverse, lg) | zostaje: funkcja klas działa w RSC i w islandach | `components/ui/button.ts` |
| `SmartLink` (wewn./zewn./tel/mailto, newTab) | **nowy**, wyciąga zduplikowaną logikę | z `blocks/cta-link.tsx:17-40` i `blocks/features.tsx` (`ItemLink`) |
| `CtaLink` i `Icon` (lucide po nazwie) | przenieść do `components/ui/`, dodać `import "server-only"` | `blocks/cta-link.tsx` |
| `cardClass()` / `Card` (radius-card, line, hover lift 2px) | **nowy**, RSC | `components/ui/card.ts` |
| `Badge`/`Chip`, `IconTile` | **nowe**, RSC | `components/ui/` |
| `RichBlocks` (renderer Strapi blocks) | **nowy**, RSC, ~100 linii, bez zależności: h1 degradowany do h2, linki przez `SmartLink`, obrazy przez `next/image` | `components/ui/rich-blocks.tsx` |
| `rich-text.tsx` (linki markdown w komunikatach) | zostaje, **zmiana nazwy** na `inline-markdown.tsx`, żeby nie mylił się z `RichBlocks` | `components/ui/rich-text.tsx` |
| `choice-chips`, `sheet`, `tooltip`, `preview-banner` | zostają | `components/ui/*` |
| `toaster` | zostaje, ale bez montowania w root layout (pkt 4) | `components/ui/toaster.tsx` |
| `Slider` | do `components/ui/`; dla treści CMS wersja CSS-only (scroll-snap) bez JS | `components/reservation/slider.tsx` |

---

## 4. Performance

**Pomiar:** build `.next`, BUILD_ID z 13.11 04:14. Prerender `server/app/pl.html` był zrobiony bez treści CMS (tylko `sr-only h1 "Home"`).
- 16 skryptów modułowych ≈ **273 KB gz** (1,08 MB raw).
- Polyfille `noModule` (38 KB gz) nowoczesne przeglądarki pomijają.
- CSS: 16 KB gz.
- **8 preloadów woff2** (~53 KB).
- Z hero i pickerem będzie więcej.

| # | Problem | Miejsce | Rekomendacja | Zysk |
|---|---|---|---|---|
| P1 | `sonner` montowany w root layout, więc trafia na każdą stronę (chunk z `sonner` i react-aria ~28 KB gz) | `app/[lang]/layout.tsx:66`, `components/ui/toaster.tsx` | Toaster tylko w layoutach reservation/account. Na homepage błędy pickera jako `FieldError` albo `import("sonner")` dopiero w handlerze błędu (`components/reservation/picker.tsx:7`) | ~10–15 KB gz |
| P2 | Kalendarz (`@react-aria/calendar`) i Sheet we współdzielonym chunku | `components/reservation/dates-dialog.tsx`, `start-date-dialog.tsx`, importowane statycznie przez short/long-term-bar | `React.lazy` zawartości dialogu przy otwarciu (prefetch przy hover/focus pola) | ~20–30 KB gz z pierwszego ładowania |
| P3 | `ResumeBooking` (client) na homepage od razu | `app/[lang]/page.tsx:39` | lazy, po `requestIdleCallback`; tylko gdy w storage jest szkic | kilka KB i mniej pracy na main thread |
| P4 | `import * as lucide` + `icons` to cała biblioteka (~1,6 tys. ikon) | `components/blocks/cta-link.tsx:1-2` | Dziś tylko serwer (RSC), więc klient nie cierpi, ale rośnie bundle serwera i cold start. Dodać `import "server-only"`. Docelowo kuratorowana mapa ~40 ikon i ten sam zestaw w pluginie Strapi | bezpiecznik |
| P5 | `Slider` (client) dla kart bloga | `components/blocks/blog-posts.tsx` | scroll-snap CSS, bez kropek albo z kropkami w CSS (`scroll-marker` tam, gdzie wspierane) | island mniej |
| P6 | Poppins 4 wagi × 2 subsety = 8 preloadów | `app/[lang]/layout.tsx:16-22` | Użycie: semibold 167, bold 81, **medium 34**, normal 11 (400 domyślnie). Zostawić **400/600/700**, `font-medium` zamienić na 600 lub 400. 6 plików, ~-13 KB. Subsety `latin` i `latin-ext` zostają (polskie znaki) | -1 font weight, mniej konkurencji z LCP |
| P7 | Hero czeka na `listServicePoints` przed renderem | `components/blocks/hero.tsx:35` | Przy cache OK; przy miss RCS opóźnia cały HTML i LCP. Picker w `<Suspense>` ze szkieletem tej samej wysokości (bez CLS), obraz hero renderowany od razu | TTFB/LCP przy cold cache |
| P8 | LCP hero | `components/blocks/hero.tsx:79-106` | Dobrze: `<picture>`, osobny kadr mobile, `eager` i `fetchPriority=high` tylko dla `first`, wideo tylko md+ bez reduced-motion. Dodać: `quality` 70 dla tła z overlay; zostawić `sizes="100vw"`; nie ładować wideo, gdy `saveData` | drobne |
| P9 | Strapi media przez optimizer | `next.config.ts` (`remotePatterns` `/uploads/**`) | Jeśli produkcja używa CDN/S3 providera, dopisać host. Placeholdery LQIP z `formats` Strapi zamiast blur w JS | – |
| P10 | Cache CMS | `lib/strapi/modules/*.ts` (`use cache`, `cacheLife("max")`, tagi `cms:*`), webhook `/api/revalidate` | Model dobry. Do zrobienia: (a) bloki RCS (`cars`, `promotions`) z `cacheLife` godzinowym i tagiem `rcs:*`; (b) opcjonalnie tagi per dokument `cms:page:<id>`, żeby publikacja jednej strony nie unieważniała wszystkich; (c) `media.*` czyści wszystko (`cms`), co przy częstych uploadach może być kosztowne | – |
| P11 | Główne islandy na homepage | `main-nav.tsx`, `language-switcher.tsx`, `announcement-close.tsx`, `picker.tsx`+, `slider`, `resume-booking`, `toaster` | Zasada: każdy nowy blok CMS = 0 KB JS poza FAQ (Disclosure), kontaktem i fasadą mapy | – |

Budżet docelowy dla `/[lang]` na telefonie: **≤ 200 KB gz JS**, LCP < 2,0 s (lab, Moto G Power), CLS < 0,05, INP < 200 ms. Pomiar po każdym pakiecie (`next build` i Lighthouse mobile na `pl.html` z treścią).

---

## 5. Pakiety pracy (rozłączne zbiory plików)

| Pakiet | Właściciel | Pliki (wyłącznie) | Zależy od |
|---|---|---|---|
| **WP0 Tokeny i prymitywy** | DC (w toku) | `app/globals.css`, `components/ui/**` (section, button, card, badge, icon-tile, smart-link, cta-link po przeniesieniu, rich-blocks, inline-markdown) | – |
| **WP1 Kontrakt i adapter** | Worker B | `lib/strapi/**` (graphql, internal/entities.ts, **internal/legacy.ts**, generated, testy, README) | WP2 (schemat do codegen); typy `Block` publikowane jako pierwsze, żeby WP3 mógł ruszyć |
| **WP2 Schematy CMS** | Worker B | `mobicars-cms/src/components/blocks/*`, `src/components/elements/{section,section-header,faq-item}.json`, `src/api/page/.../schema.json` (tylko strefa `blocks`), `config/sync/*`; później `scripts/migrate-legacy-blocks.ts` | – |
| **WP3a Bloki statyczne** | Worker A | `components/blocks/{content,media-text,features,faq,cta-band}.tsx`, `components/blocks/blocks.tsx` (tylko switch) | WP0, kontrakt WP1 |
| **WP3b Bloki z danymi** | Worker A (lub 3. sesja) | `components/blocks/{cars,promotions,reviews,locations,contact,blog-posts}.tsx`, `app/api/contact/route.ts` | WP0, WP1; `contact` wymaga decyzji o integracji |
| **WP4 Chrome** | Worker B | `components/layout/**`, `app/[lang]/layout.tsx` (font P6, Toaster P1) | WP0 |
| **WP5 Perf rezerwacji** | Worker A | `components/reservation/**`, `app/[lang]/page.tsx` (P2, P3, P7) | – |
| **WP6 SEO i trasy** | 3. sesja po WP1 | `app/sitemap.ts`, `app/robots.ts`, `app/[lang]/blog/**`, trasy local-page/city/sale, redirecty (`proxy.ts` lub `next.config.ts` z `system.redirects`), JSON-LD w `components/seo/**` | WP1, WP3a |

Kolejność: **WP0 i WP2 → WP1 → (WP3a ∥ WP3b ∥ WP4 ∥ WP5) → WP6 → migracja C (za zgodą)**.

Konflikty do pilnowania:
- `components/blocks/blocks.tsx`: jeden właściciel (WP3a), WP3b dopisuje case'y przez PR/handoff.
- `app/[lang]/layout.tsx`: należy do WP4.

---

## 6. Ryzyka

| Ryzyko | Skutek | Mitygacja |
|---|---|---|
| Przełączenie domeny przed adapterem lub migracją | puste strony, katastrofa SEO (pkt 0.1) | Gate: adapter i test snapshotów wszystkich 42 stron oraz miast/local/blog |
| Zmiana lub usunięcie pól `shared.*` albo enumów | stary front (produkcja) przestaje działać, edycja starych wpisów się blokuje | `shared.*` zamrożone; enumy tylko rozszerzamy |
| Brak tras: blog (105/104), local-car-rental (8/8), miasta (`rent-for-months/[slug]`, 23/16), sale, documents, promo-code, cargo, ev, sitemap | 404, utrata ruchu organicznego | WP6 przed przełączeniem; mapa 1:1 starych URL i redirecty 308; `app/sitemap.ts` i `robots.ts` (dziś brak) |
| Wiele `<h1>`: `text-heading` displayAs=h1 (6), h1 w rich text (8) | gorszy outline | adapter ignoruje displayAs, `RichBlocks` degraduje h1 |
| Rich text: 96 obrazów i 1 748 linków (stare ścieżki) | zepsute obrazy i linki | `RichBlocks` z `next/image` i rozwiązywaniem linków; raport martwych linków w dry-run migracji |
| CKEditor HTML w `blocks.rich-text` | XSS, niespójny styl | zmiana typu pola na `blocks` teraz (0 wpisów) |
| Zieleń bez kontrastu AA | a11y | token `go-strong` (pkt 3.1) |
| Formularz kontaktowy: brak `/api/contact` w nowym froncie | utrata leadów | decyzja biznesowa o odbiorcy i integracji, potem WP3b |
| Migracja na produkcji | nieodwracalna | dry-run, kopia bazy, zgoda, backup |
| Regresje wizualne bloków na skrajnych danych (18 pytań FAQ, 0/1/5 kart, brak obrazu, długie tytuły) | UX | fixtures z realnej bazy w testach bridge'u i przegląd stron testowych |
