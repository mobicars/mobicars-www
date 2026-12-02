# MobiCars – audyt metadanych SEO nowego frontu (WP6)

Stan na 2026-11-13. Sesja SEO techniczne. Tylko raport: żaden istniejący plik nie został zmieniony. Nowe pliki tej sesji: `app/sitemap.ts`, `app/robots.ts`, `lib/seo/legacy-redirects.ts` (+ test), `redesign/redirects-map.md`.

Metoda: odczyt `generateMetadata` w kodzie oraz wyrenderowanego `<head>` z `http://localhost:3000` (dev, `CACHE_ENABLED=false`, czyli drafty CMS, `DOMAIN=http://localhost:3000`).

## 1. Wynik per trasa

| Trasa | title | description | canonical | hreflang (pl/en/de/uk + x-default) | og / twitter | robots |
|---|---|---|---|---|---|---|
| `app/[lang]/layout.tsx` (domyślne) | z CMS `site.seo`, fallback „MobiCars”; **brak `title.template`** | z CMS, fallback z `messages` | – | – | tylko `og:image` z `site.seo`; **brak `metadataBase`, `og:locale`, `og:site_name`** | z `site.seo.noIndex/noFollow` (dziedziczą je strony bez własnego `robots`, np. flota) |
| `/[lang]` (home, CMS `homepage`) | ✅ `seo.title` / `{title} \| MobiCars` | ✅ | ✅ absolutny | ✅ tylko języki, w których strona istnieje; x-default = pl, gdy jest PL | ❌ brak og/twitter | ✅ z CMS |
| `/[lang]/[...slug]` (CMS) | ✅ jw. | ✅ (gdy w CMS) | ✅ | ⚠️ jak wyżej, ale **wlicza wersje językowe z `noIndex`** | ❌ brak og/twitter (Page.seo nie ma obrazu) | ✅ z CMS |
| `/[lang]/fleet` (`/pl/flota`, `/en/fleet`, `/de/flotte`, `/uk/avtopark`) | ✅ `messages.fleet.metaTitle` | ✅ | ✅ | ✅ 4 + x-default | ⚠️ og bez obrazu i `og:locale`; brak twitter | brak (domyślnie index) |
| `/[lang]/fleet/[slug]` | ✅ RCS lub fallback per język | ✅ | ✅ (stary slug → 308 na aktualny) | ✅ 4 + x-default | ✅ og + twitter `summary_large_image`, obraz z galerii; brak `og:locale` | brak (index); JSON-LD `Car` + `BreadcrumbList` ✅ |
| `/[lang]/reservation` (`/pl/rezerwacja` …) i `/long-term` | ✅ | ⚠️ ogólne „Wynajem samochodów” z layoutu | brak (OK przy noindex) | brak (OK przy noindex) | brak | ✅ `noindex, follow` |
| `/[lang]/reservation/confirmation` | ✅ | ⚠️ jw. | brak | brak | brak | ✅ `noindex, nofollow` |
| `/[lang]/account/*` (login, register, forgot-password, panel, details, security, reservations, reservations/[id]) | ✅ | ⚠️ jw. | brak | brak | brak | ✅ `noindex, nofollow` na każdej stronie (sprawdzone w kodzie wszystkich 8 i w `<head>` `/pl/konto/logowanie`) |
| 404 | „MobiCars” | z layoutu | – | – | – | ✅ `noindex` |

Inne sprawdzenia: `/pl/` i `/pl/Kontakt` → 308 na kanoniczny zapis ✅; `/PL/...` → 308 (`proxy.ts`) ✅; `<html lang>` per język ✅; filtry floty w query (`/pl/flota?class=suv`) mają canonical bez query ✅; kod `uk` (ukraiński) poprawny ✅.

### Rezerwacja i konto – lista noindex (dla robots.txt)

| Publiczny URL (pl / en / de / uk) | Plik | robots | robots.txt |
|---|---|---|---|
| `/pl/rezerwacja`, `/en/reservation`, `/de/buchung`, `/uk/bronyuvannya` | `app/[lang]/reservation/page.tsx` | noindex, follow | Disallow |
| `…/dlugoterminowa`, `…/long-term`, `…/langzeit`, `…/dovhostrokova` | `reservation/long-term/page.tsx` | noindex, follow | Disallow |
| `…/potwierdzenie`, `…/confirmation`, `…/bestaetigung`, `…/pidtverdzhennya` | `reservation/confirmation/page.tsx` | noindex, nofollow | Disallow |
| `/pl/konto/**`, `/en/account/**`, `/de/konto/**`, `/uk/kabinet/**` | `app/[lang]/account/**` (8 stron) | noindex, nofollow | Disallow |
| `/api/**` | Route Handlers | – | Disallow |

`app/robots.ts` blokuje każdy korzeń jako `…$`, `…/`, `…?` (a nie goły prefiks), żeby nie złapać np. przyszłej strony CMS `/pl/konto-firmowe`. Na środowisku z `CACHE_ENABLED` off (`contentPreview()` z `lib/cache.ts`, ta sama zmienna co `components/ui/preview-banner.tsx`) robots.txt to `Disallow: /`. Plik czyta env per request (`connection()`), bo jeden build może trafić na preview i produkcję.

## 2. Sitemap (nowy `app/sitemap.ts`) – stan na dev

174 URL: **pl 55, en 49, de 35, uk 35** (drafty CMS; na produkcji tylko published).
- CMS: 20 stron PL i 14 EN z hreflang i x-default=pl; strony `noIndex` pominięte (np. `carsharing-faq`, `archicom-design-days`, które stary sitemap błędnie zawierał mimo `noindex`); strony CMS przykryte folderem aplikacji (`flota`/`fleet` w CMS) pominięte, żeby nie dublować floty.
- Flota: lista w 4 językach + 34 auta × 4 języki, z `image:image`.
- DE/UK: tylko flota, bo w CMS nie ma stron de/uk (także home `/de` → 404).
- Brak `lastmod` – patrz poprawka 4.
- Rezerwacja, konto, API – poza sitemap.

## 3. Poprawki (priorytet, plik, właściciel wg PLAN.md „Własność plików”)

| # | Poprawka | Plik(i) | Właściciel |
|---|---|---|---|
| 1 | **Bloker przełączenia domeny**: trasy blog (`/[lang]/blog/[slug]`, 199 starych URL), miasta (`/pl/wypozyczalnia-samochodow-*`, `/en/car-rental-*`, 39) i lokalne punkty (`/pl/lokalna-wypozyczalnia-samochodow/*`, 16) pod **tymi samymi URL**. Po dodaniu – dopisać je do `app/sitemap.ts`. | `app/[lang]/blog/**`, nowe trasy city/local, `lib/strapi` | Worker B (blog, bridge); WP6 (sitemap) |
| 2 | Wpiąć `lib/seo/legacy-redirects.ts` w `proxy.ts` **przed** przekierowaniem językowym i przed flotą; dopisać do `matcher` ścieżki z kropką (szczegóły i kod: `redirects-map.md` → „Jak wpiąć”). Decyzje 1–7 z mapy. | `proxy.ts` | Dyrektor |
| 3 | Treść published: strony CMS bez strefy `blocks` są puste po włączeniu cache (tech-lead.md §0.1). Dla SEO to masowe thin content/soft-404 na 25 PL / 17 EN URL-ach z ruchem. Adapter legacy przed przełączeniem. | `lib/strapi/internal/legacy.ts` | Worker B |
| 4 | `lastmod` w sitemap: dodać `updatedAt` do `graphql/routes.graphql` i do `PageRoute` (`listPageRoutes`) – wtedy `app/sitemap.ts` poda `lastModified` bez zapytania per strona. Analogicznie dla bloga/miast. | `lib/strapi/graphql/routes.graphql`, `lib/strapi/modules/routes.ts`, `internal/routes.ts` | Worker B (potem WP6: 1 linia w sitemap) |
| 5 | Strony CMS bez Open Graph/Twitter: dodać `openGraph` (title, description, `url` = canonical, `type`, `locale`, `images` z `seo.image`) i `twitter: { card: "summary_large_image" }`. `Page.seo` trzeba rozszerzyć o `image` (dziś tylko title/description/noIndex/noFollow; `Seo` z `site` ma `image`). | `components/blocks/cms-page.tsx` (`cmsPageMetadata`); `lib/strapi/internal/entities.ts`, `graphql/page.graphql` | Worker A (cms-page) + Worker B (pole) |
| 6 | hreflang CMS wlicza wersje językowe z `noIndex` (np. PL indeksowalna wskazuje na EN `noindex`) → niespójny klaster, Search Console zgłasza błędy. Pomijać wersje `noIndex` (jak `app/sitemap.ts`); najtaniej, gdy `listPageRoutes` zwraca `noIndex` w `PageRoute`. | `components/blocks/cms-page.tsx` (`pageAlternates`), `lib/strapi/modules/routes.ts` | Worker A + Worker B |
| 7 | Layout: `metadataBase: new URL(siteOrigin())` (względne URL-e og:image z CMS), `title: { default, template: "%s \| MobiCars" }`, `openGraph.locale` per język (`pl_PL`, `en_GB`, `de_DE`, `uk_UA` z `intlLocales`) + `alternateLocale`, `openGraph.siteName`, domyślny `og:image`; JSON-LD `Organization`/`AutoRental` + `WebSite` raz w layoucie. | `app/[lang]/layout.tsx` | Dyrektor kreatywny |
| 8 | DE/UK: `/de` i `/uk` zwracają 404 (brak CMS `homepage` de/uk), a przełącznik języka i hreflang floty prowadzą do tych języków. Albo treści CMS de/uk (decyzja klienta nr 11: 4 języki „od teraz”), albo do tego czasu ukryć de/uk w przełączniku poza flotą. | `mobicars-cms` (treści), `components/layout/*` | Worker B / klient |
| 9 | Wykrywanie produkcji: robots.txt zależy tylko od `CACHE_ENABLED`. Staging z włączonym cache (test wydajności) będzie indeksowalny. Dodać jawny warunek (np. `siteOrigin() === "https://mobicars.pl"` albo osobna zmienna `SITE_INDEXABLE`) i nagłówek `X-Robots-Tag: noindex` na wszystkich odpowiedziach preview (robots.txt nie wyindeksowuje już zaindeksowanych URL). | `app/robots.ts` (WP6, po decyzji), `proxy.ts` lub `next.config.ts` `headers()` | Dyrektor (decyzja) → WP6 |
| 10 | Rezerwacja: `Disallow` w robots.txt (zgodnie z briefem) oznacza, że Google nie zobaczy `noindex`; linkowane URL-e mogą trafić do indeksu jako „zablokowane przez robots.txt” (bez treści). Decyzja: zostawić Disallow (oszczędność crawl budgetu na nieskończonych query) albo wpuścić crawlera i polegać na `noindex, follow`. Rekomendacja: zostawić Disallow + linki CTA do rezerwacji bez parametrów tam, gdzie to możliwe. Uzupełnić `description` stron rezerwacji (dziś ogólny z layoutu – widać go w podglądzie linku). | `app/robots.ts`; `app/[lang]/reservation/**` | Dyrektor (decyzja); Worker C (description) |
| 11 | Flota: dodać `og:image` (np. zdjęcie pierwszego auta lub grafika z CMS) i `twitter` na liście; poprawić komentarz w `fleet/page.tsx` („`/de/fleet`, `/uk/fleet`” → `/de/flotte`, `/uk/avtopark`); hreflang strony auta zakłada, że auto jest w katalogu każdego języka – sitemap sprawdza to per język, metadata nie. | `app/[lang]/fleet/**`, `lib/fleet/seo.ts` | Worker D |
| 12 | CMS ma strony `flota` (PL) i `fleet` (EN), których nigdy nie widać (wygrywa `app/[lang]/fleet`). Redaktor edytuje je na próżno, a linki CMS do nich działają tylko przypadkiem. Oznaczyć w CMS lub pominąć w `buildRoutes` slugi zajęte przez foldery aplikacji. | `lib/strapi/internal/routes.ts`, CMS | Worker B |
| 13 | Treść SEO w CMS: część tytułów bez marki i krótka (`Kontakt \| Wypożyczalnia samochodów`, EN `Addons and accessories`), home PL obiecuje „bez kaucji \| od 79 zł” – zgodnie z PLAN.md obietnice tylko po zgodzie klienta. | CMS (treści) | Copywriter / klient |
| 14 | Test `lib/seo/legacy-redirects.test.ts` dopisać do `npm test` (świadomie niedopisany – `package.json` poza zakresem tej sesji). | `package.json` | Dyrektor |

## 4. Co działa dobrze (bez zmian)

- Canonical absolutny z `DOMAIN` na wszystkich indeksowalnych trasach; jeden wspólny helper `alternates()` dla floty.
- Strona auta i CMS odpowiadają prawdziwym 404 / 308 przed renderem (nie w `<Suspense>`), więc stare slugi aut (`…-7-os.-4431`) dają 308 na nowy slug – flota PL/EN przechodzi 1:1 bez reguł.
- Wszystkie strony rezerwacji i konta mają `noindex` w kodzie; 404 ma `noindex`.
- `proxy.ts` kanonizuje wielkość liter języka i lokalizowane segmenty (308), a brak języka daje 307 (zależny od Accept-Language – słusznie nie 308).

## Notka od Worker B (lib/strapi): fallback brakującego języka – 2026-11-13
- `listPageRoutes(lang)` dla języka innego niż EN zwraca teraz własne trasy plus trasy EN stron, których ten język nie ma, z polem `fallback: true` (typ `PageRoute`, `lib/strapi/internal/routes.ts`, `withFallbackRoutes`). EN nie ma fallbacku: strona bez EN = 404.
- `getPage(lang, id)` dla takiej strony zwraca treść EN, `page.contentLang === "en"`.
- `cmsPageMetadata` (components/blocks/cms-page.tsx) dla fallbacku: `robots: noindex, follow`, canonical na URL EN, brak wpisu tego języka w hreflang (alternates pomijają trasy `fallback`). `<main lang="en">`.
- **Do zrobienia w `app/sitemap.ts`:** pomijać trasy z `route.fallback` (dziś `listPageRoutes(lang)` je zwraca, więc bez filtra sitemap DE/UK wylistuje strony noindex). Wzorzec: `(await listPageRoutes(lang)).filter((route) => !route.fallback && …)`.
- Sprawdzone lokalnie: /de, /uk i /de/rental-for-days → 200, noindex, canonical /en/…; /en → index, bez zmian.
