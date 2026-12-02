# MobiCars – opinie: automatyczna synchronizacja (architektura)

Tech Lead, 2026-11-13. Analiza read-only; w repozytoriach niczego nie zmieniono. Źródła na końcu (§9).

## 0. Stan obecny

- **Typ `rating`** (`mobicars-cms/src/api/rating/content-types/rating/schema.json`): `name`, `rate` 1–5, `text`, `date`, `source` (string, domyślnie „Google”), draftAndPublish.
  - Lokalna baza: 34 dokumenty, z czego **16 opublikowanych**. **Wszystkie mają 5★** i źródło „Google”. Ostatni wpis to 2025-10-06.
  - Są to ręcznie przepisane i wyselekcjonowane opinie Google. To ryzyko na dwóch frontach:
    - UOKiK: pokazywanie wyłącznie pozytywnych opinii bez informacji o weryfikacji (§5.3);
    - Google: warunki Maps zabraniają kopiowania recenzji (§1.2).
- **`shared.opinions`** (`items`, zawsze 20): strona `lokalna-wypozyczalnia-samochodow` w PL i EN oraz local-pages (łącznie ok. 10 wystąpień published).
- **Stary front:** `mobicars-pl/components/opinions.tsx` → `getOpinions(limit)` (cache 6 h) → client slider `ssr:false`. Opinie nie trafiają do HTML, a kolor awatara jest losowy (`items/opinion-item.tsx`).
- **Hosting Strapi:** CloudLinux/Passenger (`mobicars-cms/deploy.sh`, `cloudlinux-selector restart`). Proces może być usypiany przy braku ruchu, więc cron w procesie nie jest niezawodny (§4).
- **Rewalidacja** w mobicars-www przyjmuje dowolny tag `cms:<api-id>` (`mobicars-www/lib/revalidate.ts:15-19`). `cms:review` i `cms:review-source` zadziałają bez zmian w kodzie.

---

## 1. Google: dwie ścieżki

| | **Business Profile API** (`accounts.locations.reviews.list`, v4) | **Places API (New)** Place Details |
|---|---|---|
| Dane | `averageRating`, `totalReviewCount` i **wszystkie** recenzje: `reviewId`, `reviewer`, `starRating`, `comment`, `createTime`/`updateTime`, `reviewReply`. Stronicowanie `pageSize` ≤ 50, `orderBy=updateTime desc` | `rating`, `userRatingCount` (SKU Enterprise), `reviews` – **maks. 5** (Enterprise + Atmosphere), `googleMapsUri` |
| Dostęp | Zweryfikowany i aktywny profil **≥ 60 dni**. Projekt Google Cloud. **Wniosek o dostęp** („Application for Basic API Access”) z e-maila właściciela lub managera profilu. 0 QPM oznacza brak zgody, 300 QPM – zgodę | Klucz API i konto rozliczeniowe |
| Autoryzacja | OAuth 2.0 konta właściciela/managera, scope `business.manage`. Refresh token trzymamy po stronie serwera | Klucz API |
| Przechowywanie | Treść tymczasowo, **≤ 30 dni**, bezpiecznie; „cannot be manipulated or aggregated” | **Nie wolno** „copy and save … user reviews”. Cache tylko tam, gdzie zezwalają Service Terms (place ID bez limitu, lat/lng ≤ 30 dni). Ocena i recenzje mają być pobierane na bieżąco z field mask |
| Atrybucja | Branding wg wytycznych, bez podrabiania wyglądu UI Google | Autor przy każdej recenzji (minimum awatar), logo „Google Maps” 16–19 dp, link `googleMapsUri`, informacja o kolejności i filtrowaniu |
| Koszt | Bez opłat | Enterprise: 20 USD / 1000 wywołań; z Atmosphere (recenzje): 25 USD / 1000. 1000 wywołań miesięcznie gratis na SKU |

**Rekomendacja: Business Profile API do obu celów**, czyli oceny zbiorczej i recenzji.
- Jedno wywołanie zwraca ocenę, liczbę i pełną listę recenzji.
- Regulamin pozwala trzymać dane do 30 dni, a my odświeżamy je codziennie.
- Jest bezpłatne.

**Places API odrzucamy jako źródło trwałe.**
- Zapis oceny i recenzji w Strapi albo w prerenderowanym HTML łamie zakaz cache.
- Pobieranie przy każdym renderze kosztuje (np. 100 tys. odsłon to ok. 2000 USD miesięcznie) i spowalnia stronę.
- Dopuszczalne jest wyłącznie jednorazowe użycie Text Search do ustalenia **place ID**, które wolno trzymać bez limitu (do linku „Wystaw opinię” i „Zobacz w Mapach”).

---

## 2. Facebook

- `GET /{page-id}/ratings` zwraca **Recommendations**: `recommendation_type` positive/negative, `review_text`, `created_time`, `reviewer`, `rating` (1–5, tylko starsze oceny gwiazdkowe), `has_rating`, `has_review`.
  - Wymaga **Page access token** (zadania CREATE_CONTENT/MANAGE/MODERATE) i uprawnienia `pages_read_user_content`.
  - Dokumentacja węzła Recommendation ma adnotację o deprecjacji odczytu od v22.0 (błąd 12). Nie podaje jasno, którego pola dotyczy, więc **trzeba to sprawdzić w PoC**.
- **Ocena zbiorcza:** pola `overall_star_rating` (znormalizowana, „not guaranteed to be a strict average”, przy małej liczbie ocen nie jest zwracana) oraz `rating_count` (tylko publiczne oceny). Dla własnej strony wystarczy Page token z `pages_read_engagement`/`pages_read_user_content`.
- **App Review:** niepotrzebne, jeśli aplikację (typ Business) obsługuje admin strony z rolą w aplikacji. Wystarcza wtedy Standard Access, bo dotyczy użytkowników z rolą. Advanced Access wymagałby App Review i Business Verification.
- **Token:** Page token uzyskany z long-lived user token (ok. 60 dni) nie ma daty wygaśnięcia, ale traci ważność przy zmianie hasła lub utracie roli.
- **Wniosek:** Facebook dostarcza słabsze dane (rekomendacje zamiast gwiazdek, znormalizowana średnia). Robimy go jako **etap opcjonalny**, z osobnym podsumowaniem „X% poleca” albo „4,6/5 na Facebooku” i **nigdy nie łączymy** go z oceną Google.

---

## 3. Model danych w Strapi (`rating` zostaje)

### 3.1 `review-source` (collection; bez draftAndPublish i i18n)
Jeden dokument na profil, czyli na każdy profil Google lokalizacji i stronę FB.

| Pole | Typ | Uwagi |
|---|---|---|
| `key` | uid | np. `google-warszawa` |
| `platform` | enum google\|facebook | |
| `label` | string | „Google – Warszawa Mokotów” |
| `externalId` | string | GBP `accounts/{a}/locations/{l}`, FB `page-id` |
| `placeId` | string | do linków Map (wolno trzymać bez limitu) |
| `profileUrl`, `writeReviewUrl` | string | |
| `servicePoint` | relation → service-point (opc.) | opinie lokalizacji na stronach lokalnych |
| `rating` | decimal | tylko z ostatniego udanego syncu |
| `ratingCount` | integer | |
| `enabled` | bool | |
| `syncedAt`, `lastAttemptAt`, `nextSyncAt` | datetime | |
| `lastStatus` | enum ok\|error\|stale\|disabled | |
| `lastError` | text | bez sekretów |
| `consecutiveFailures` | integer | |
| `syncLockUntil` | datetime | blokada przed równoległym uruchomieniem |

### 3.2 `review` (collection; bez draftAndPublish – widocznością steruje `hidden`)

| Pole | Typ | Kto zapisuje |
|---|---|---|
| `externalId` | string, **unique** (`google:<reviewId>`, `facebook:<id>`, `manual:rating:<documentId>`) | sync / migracja |
| `source` | relation → review-source | sync |
| `origin` | enum synced\|manual | sync / migracja |
| `authorName`, `authorPhotoUrl`, `authorIsAnonymous` | string/bool | sync (tylko odczyt w adminie) |
| `rating` | integer 1–5, nullable | sync |
| `recommendation` | enum positive\|negative, nullable (FB) | sync |
| `text`, `language` | text/string | sync |
| `reviewCreatedAt`, `reviewUpdatedAt` | datetime | sync. Nie `publishedAt`, bo ta nazwa jest zarezerwowana w Strapi |
| `url` | string | sync |
| `ownerReply`, `ownerReplyAt` | text/datetime | sync |
| `syncedAt`, `removedAt` | datetime | sync |
| `featured` | bool, `featuredOrder` int | **redakcja** |
| `hidden` | bool, `hiddenReason` enum (dane osobowe, wulgaryzmy, spam/nie dotyczy usługi, duplikat, wniosek prawny), `hiddenNote` | **redakcja** |

**Twarde zasady:**
- Sync aktualizuje wyłącznie pola z kolumny „sync”. **Nigdy nie zmienia `featured*` ani `hidden*`.**
- W edit view pola treści mają `editable: false` (konfiguracja content-managera).
- Lifecycle `beforeUpdate` odrzuca zmianę treści rekordu `origin=synced`, jeśli nie pochodzi z serwisu sync.
- Nie generujemy, nie skracamy na stałe i nie edytujemy treści opinii. Skracanie w UI to wyłącznie `line-clamp` z linkiem do oryginału.

### 3.3 Migracja 16 opublikowanych `rating`
- Skrypt (dry-run, potem za zgodą) tworzy `review`: `origin=manual`, `externalId=manual:rating:<documentId>`, `authorName=name`, `rating=rate`, `text`, `reviewCreatedAt=date`. `source` to profil Google, gdy `source="Google"`; inaczej osobny `review-source` typu manual.
- `rating` zostaje nietknięty. Jest potrzebny staremu frontowi do przełączenia.
- Po pierwszym udanym syncu Google rekordy manual, które pokrywają się z zsynchronizowanymi (ten sam autor i data ±1 dzień), dostają `hidden=true`, `hiddenReason=duplikat`. Rekomendacja na później: ukryć wszystkie manualne (§6).

### 3.4 Blok `blocks.reviews` (z `tech-lead.md` §2.2)
- Pola: `header`, `scope` all\|servicePoint\|sources (relation), `limit` (domyślnie 6), `showSummary` (domyślnie true), `section`.
- Adapter z `shared.opinions(items)`: `scope=all`, `limit=min(items, 6)`; na local-page `scope=servicePoint`, jeśli strona ma punkt.

---

## 4. Mechanizm synchronizacji

**Gdzie działa:** serwis w Strapi `src/api/review-source/services/sync.ts` z dostawcami `google-business.ts`, `facebook.ts` i `fixture.ts` (testy).
- Uruchamia go route `POST /api/review-sources/sync`, autoryzowany nagłówkiem `Authorization: Bearer <REVIEWS_SYNC_SECRET>`, a nie przez Public role.
- **Wyzwalacz główny: zewnętrzny cron** (cPanel cron na tym samym hostingu: `curl -fsS -X POST … --max-time 120`), raz dziennie o 04:30 plus co 3 h próba wznowienia.
  - Wznowienie realnie działa tylko dla źródeł z `nextSyncAt <= now`.
  - Zewnętrzne wywołanie budzi uśpiony proces Passenger. Cron Strapi (`config/server.ts` → `cron: { enabled: true, tasks }`, format obiektowy z `options.rule`, `tz: "Europe/Warsaw"`) zostaje jako zabezpieczenie: ten sam serwis i ta sama blokada.

**Algorytm (na każde włączone źródło):**
1. Blokada: ustawienie `syncLockUntil = now + 10 min`, jeśli jest pusty lub minął. Inaczej pominięcie.
2. Pobranie pełnej listy. GBP: strony po 50 aż do braku `nextPageToken`, plus `averageRating`/`totalReviewCount`. Timeout 10 s na żądanie. Retry przy 429/5xx/sieci: 3 próby (1 s, 4 s, 16 s, z jitterem), z poszanowaniem `Retry-After`. 401/403 nie powtarzamy: od razu `error` i alert (token lub uprawnienia).
3. **Idempotentny upsert po `externalId`**: tylko pola sync, `syncedAt=now`. Nowe rekordy dostają `featured=false`, `hidden=false`. Zmiana rekordu tylko przy różnicy (hash treści), żeby nie generować pustych zapisów.
4. Rekordy nieobecne w **kompletnym** pobraniu dostają `removedAt=now` i znikają z frontu. Po 30 dniach są fizycznie usuwane (limit przechowywania GBP). Dotyczy to wyłącznie `origin=synced`.
5. Agregat zapisywany **tylko po sukcesie**: `rating`, `ratingCount`, `syncedAt`, `lastStatus=ok`, `consecutiveFailures=0`, `nextSyncAt=jutro`.
6. Błąd: dane zostają, `lastStatus=error`, `consecutiveFailures++`, `nextSyncAt` z backoffem 1 h → 6 h → 24 h, `lastError` bez treści tokenów.
7. **Nieaktualność:**
   - `syncedAt` starsze niż **7 dni**: `lastStatus=stale`; front pokazuje ocenę z dopiskiem „stan na <data>”.
   - Starsze niż **30 dni**: front ukrywa agregat i recenzje Google (zgodność z limitem GBP), a sync czyści treść.
8. **Alert:** log zawsze. E-mail (plugin email Strapi z SMTP; dziś brak providera) albo webhook (Slack/Teams) przy pierwszym błędzie po sukcesie, przy `stale` i przy 401/403. Raz na stan, bez spamu.
9. Jeśli cokolwiek się zmieniło: jedno wywołanie `POST https://mobicars.pl/api/revalidate` z `{"tags":["cms:review","cms:review-source"]}` i `Bearer REVALIDATE_SECRET`. Typy bez draftAndPublish nie wysyłają webhooka „publish”, a webhook na każdy wpis dawałby dziesiątki wywołań.

**Sekrety (env Strapi):** `GOOGLE_OAUTH_CLIENT_ID/SECRET/REFRESH_TOKEN`, `FB_PAGE_TOKEN`, `REVIEWS_SYNC_SECRET`, `REVALIDATE_SECRET`, `WWW_URL`.
- Ekran zgody OAuth: typ **Internal** (Workspace) albo External w statusie **Production**. W statusie Testing refresh token wygasa po 7 dniach.
- Konto OAuth powinno być firmowe (manager profilu), a nie prywatne konto pracownika.

**mobicars-www:** `lib/strapi` dostaje funkcję `listReviews({ scope, limit })` (`use cache`, `cacheLife("max")`, tagi `cms`, `cms:review`, `cms:review-source`). Jest to odczyt opinii, nie pobieranie z Google, więc model cache się nie zmienia.

---

## 5. Prezentacja

### 5.1 Komponent (RSC, 0 KB JS)
- **`RatingSummary`** per źródło: logo/nazwa źródła, „4,8” z gwiazdkami SVG (`aria-label="Ocena 4,8 na 5"`), „na podstawie 1 234 opinii w Google”, link „Zobacz wszystkie” (`profileUrl`) i „Wystaw opinię”.
  - Używany w bloku reviews, w pasku zaufania pod hero i w kartach lokalizacji.
  - Źródeł **nie łączymy** w jedną liczbę: GBP zakazuje agregowania, a FB jest znormalizowany.
- **Lista recenzji** (wiersz scroll-snap na telefonie, siatka 3 kolumn na desktopie).
  - Każda karta: awatar (zdjęcie z `authorPhotoUrl` albo inicjał w stałym kolorze), autor, data (`<time>`, „2 tygodnie temu”), gwiazdki, tekst z `line-clamp-5`, link „Czytaj w Google”, opcjonalnie „Odpowiedź MobiCars”, oznaczenie „Wyróżniona” przy `featured`.
  - Atrybucja źródła przy każdej karcie.
- **Nota pod sekcją** (stały tekst, wymagany przez UOKiK i zalecany przez Google). Wersja do akceptacji prawnej:
  > „Opinie i oceny pobieramy automatycznie z profili MobiCars w Google [i na Facebooku] raz dziennie. Ocena zbiorcza obejmuje wszystkie opinie w danym serwisie. Pokazujemy najnowsze opinie z treścią, także krytyczne; opinie oznaczone jako wyróżnione wybrała redakcja. Nie weryfikujemy, czy autorzy skorzystali z naszych usług. Weryfikacja należy do zasad danego serwisu. Ukrywamy wyłącznie treści naruszające prawo lub zasady serwisu (np. dane osobowe, wulgaryzmy, spam).”

### 5.2 Reguła doboru (rekomendacja A, uczciwa)
`widoczne = origin=synced ∧ ¬hidden ∧ removedAt=null ∧ długość tekstu ≥ 40 znaków`

Kolejność: najpierw `featured` (maks. 3, wg `featuredOrder`), potem najnowsze wg `reviewCreatedAt`. Nie ma filtra po ocenie. Agregat zawsze pochodzi ze źródła, a nie z wyświetlonych opinii. `hidden` wymaga powodu z enumu, a negatywna ocena nie jest dopuszczalnym powodem.

Wariant B (≥ 4★) wymaga jawnego dopisku „pokazujemy wybrane opinie z oceną 4–5; wszystkie, także negatywne, w Google”. **Nie rekomenduję go**, z trzech powodów:
- to szara strefa po decyzjach UOKiK (zarzuty wobec Telmed za pokazywanie wyłącznie pozytywnych opinii bez informacji o weryfikacji);
- GBP zabrania „manipulowania” treścią;
- obecne 16 ręcznych opinii z samymi 5★ to dokładnie ten wzorzec.

### 5.3 Ramy prawne i ToS
- **UOKiK (Omnibus, od 1.01.2023):** przedsiębiorca udostępniający opinie musi poinformować, **czy i jak** zapewnia, że pochodzą od klientów. Nie wolno twierdzić, że opinie są zweryfikowane, bez rozsądnych kroków. Zakazane jest publikowanie fałszywych opinii i zniekształcanie ich, np. przez pokazywanie tylko pozytywnych. Kara do 10% obrotu.
- **Google Places policies:** autor przy recenzji, link do oryginału, informacja o kolejności i filtrowaniu, zalecana nota „Reviews aren't verified by Google”. Obowiązuje tylko przy ścieżce Places, ale stosujemy te zasady jako dobrą praktykę.
- **schema.org:** **nie emitujemy `AggregateRating` ani `Review`** dla `LocalBusiness`/`Organization` MobiCars.
  - Według Google opinie kontrolowane przez sam podmiot, w tym widżety Google czy Facebook, są „ineligible for star review feature”.
  - Google zaleca też: „Don't aggregate reviews or ratings from other websites”.
  - `LocalBusiness` bez oceny zostaje.

---

## 6. Koszty, ryzyka, decyzje klienta

**Koszty:**
- API: GBP 0 zł, FB 0 zł, Places nieużywane. Ewentualne jednorazowe ustalenie place ID mieści się w darmowym limicie.
- Praca, orientacyjnie:
  - CMS (schematy, sync, testy, migracja): 3–4 dni;
  - front (blok, `RatingSummary`, adapter): 1–2 dni;
  - Facebook: +1–2 dni.

**Ryzyka:**

| Ryzyko | Mitygacja |
|---|---|
| Odmowa lub zwłoka w dostępie do GBP API | Etap 0 działa na danych manualnych, Places tylko jako tymczasowy link do profilu, bez oceny |
| Utrata tokenu (zmiana hasła, odejście osoby, status Testing) | konto firmowe, Internal/Production, alert 401/403 |
| Uśpiony proces Strapi | zewnętrzny cron, blokada, `nextSyncAt` |
| Zmiany API (GBP v4, deprecjacje Graph API) | przypięte wersje, dostawcy za interfejsem, test kontraktu na fixture |
| Pojawią się negatywne opinie | to zamierzone; odpowiedzi firmy robimy w Google, my je tylko wyświetlamy |
| RODO: imiona i zdjęcia autorów | prawnie uzasadniony interes, usuwanie po zniknięciu ze źródła (≤ 30 dni), zdjęcia jako zwykłe `<img>` z googleusercontent bez kopiowania, wpis w polityce prywatności |
| 16 ręcznie kopiowanych opinii Google | po starcie syncu ukryć (duplikaty albo wszystkie) |

**Decyzje i dostępy po stronie klienta:**
1. Które konto Google jest właścicielem lub managerem profili? Ile jest profili (lokalizacji)? Czy są zweryfikowane od ≥ 60 dni?
2. Zgoda na złożenie wniosku o dostęp do GBP API (numer projektu Cloud, e-mail właściciela profilu) oraz wskazanie właściciela projektu Google Cloud.
3. Typ ekranu zgody OAuth (Workspace Internal czy External Production) i konto firmowe do autoryzacji.
4. Czy Facebook ma być źródłem? Jeśli tak: admin strony tworzy aplikację Meta (typ Business), dostaje w niej rolę i generuje Page token.
5. Reguła doboru: A (rekomendowana) czy B. Czy redakcja może wyróżniać (maks. 3)? Akceptacja listy powodów ukrywania.
6. Akceptacja prawna tekstu noty (§5.1).
7. Co z 16 ręcznymi opiniami po starcie syncu: ukryć wszystkie (rekomendacja) czy tylko duplikaty?
8. Odbiorca alertów (e-mail, Slack, Teams) i dane SMTP dla Strapi.
9. Dostęp do crona cPanel, a jeśli go nie ma, wskazanie innego schedulera.

---

## 7. Plan etapami

| Etap | Zakres | Wymaga kluczy |
|---|---|---|
| **E0 – teraz** | Schematy `review-source`/`review` (WP2), `editable:false` i lifecycle ochrony, migracja 16 `rating` (dry-run), serwis sync z dostawcą `fixture` i testami (upsert, removal, backoff, stale, nienadpisywanie redakcji), route i cron, rewalidacja `cms:review`, blok `blocks.reviews` z `RatingSummary` na danych manualnych z notą, adapter `shared.opinions` | nie |
| **E1** | Wniosek GBP (czas oczekiwania: od dni do tygodni), OAuth, dostawca `google-business`, pierwszy sync na kopii, potem produkcja za zgodą. Ukrycie ręcznych opinii. Alerty | GBP, OAuth |
| **E2 (opc.)** | Dostawca `facebook` (PoC deprecjacji v22+), osobne podsumowanie FB | Meta app, Page token |
| **E3** | Oceny per lokalizacja na stronach lokalnych i w kartach punktów (`servicePoint`), monitoring nieaktualności w panelu | – |

## 8. Pakiet plików (bez kolizji z `tech-lead.md` §5)
- CMS: `src/api/review-source/**`, `src/api/review/**`, `config/server.ts` (cron), `config/cron-tasks.ts`, `scripts/migrate-ratings.ts`, `config/sync/*review*`. Właściciel: Worker B.
- www: `lib/strapi/modules/reviews.ts` (+graphql), `components/blocks/reviews.tsx`, `components/ui/rating-summary.tsx`. Właściciel: WP3b.

## 9. Źródła
- Google Business Profile, reviews.list: https://developers.google.com/my-business/reference/rest/v4/accounts.locations.reviews/list
- GBP, wymagania dostępu: https://developers.google.com/my-business/content/prereqs
- GBP, polityki API (30 dni, zakaz manipulowania): https://developers.google.com/my-business/content/policies
- GBP, limity: https://developers.google.com/my-business/content/limits
- Places API (New), Place Details i SKU pól: https://developers.google.com/maps/documentation/places/web-service/place-details
- Places, polityki (cache, atrybucja, kolejność): https://developers.google.com/maps/documentation/places/web-service/policies
- Cennik Google Maps Platform: https://developers.google.com/maps/billing-and-pricing/pricing
- Meta, Page ratings: https://developers.facebook.com/docs/graph-api/reference/page/ratings/
- Meta, Recommendation: https://developers.facebook.com/docs/graph-api/reference/recommendation/
- Meta, Page (`overall_star_rating`, `rating_count`): https://developers.facebook.com/docs/graph-api/reference/page/
- Meta, poziomy dostępu: https://developers.facebook.com/docs/graph-api/overview/access-levels/
- Meta, tokeny długoterminowe: https://developers.facebook.com/docs/facebook-login/guides/access-tokens/get-long-lived/
- Google Search, review snippet (self-serving, agregacja): https://developers.google.com/search/docs/appearance/structured-data/review-snippet
- Strapi 5, cron: https://docs.strapi.io/cms/configurations/cron
- UOKiK, fałszywe opinie / Omnibus: https://uokik.gov.pl/en/fake-opinions-stop ; https://archiwum.uokik.gov.pl/aktualnosci.php?news_id=19189 ; Telmed: https://archiwum.uokik.gov.pl/aktualnosci.php?news_id=19903

Do weryfikacji przed wdrożeniem: dokładna treść art. 7 ustawy o przeciwdziałaniu nieuczciwym praktykom rynkowym (lexlege niedostępny – wygasły certyfikat), status wersji v4 reviews w GBP, zakres adnotacji o deprecjacji w Recommendation (Meta).

---

## 10. E0 – wdrożone (2026-11-13)

Wszystko jest w nowych plikach w `mobicars-cms`. Nic nie jest zacommitowane. Istniejących plików nie edytowałem.

### 10.1 Pliki

| Plik | Co robi |
|---|---|
| `src/api/review/content-types/review/schema.json` | `review` bez draftAndPublish; pola wg §3.2. `externalId` unique; prywatne (poza API): `hiddenReason`, `hiddenNote`, `syncedAt`, `contentHash` |
| `src/api/review/content-types/review/lifecycles.ts` | Blokada w poza kontekstem syncu: zmiana pól treści rekordu `synced` → `ApplicationError` (wyróżnianie i ukrywanie dozwolone, cały formularz admina przechodzi); tworzenie `origin=synced`; `updateMany` pól treści |
| `src/api/review/{controllers,services,routes}/review.ts` | Router core tylko `find`, `findOne` |
| `src/api/review-source/content-types/review-source/schema.json` | `review-source` bez draftAndPublish; pola wg §3.1. Prywatne: `lastAttemptAt`, `nextSyncAt`, `lastError`, `consecutiveFailures`, `syncLockUntil` |
| `src/api/review-source/routes/review-source.ts` | Router core tylko `find`, `findOne` |
| `src/api/review-source/routes/01-sync.ts` | `POST /api/review-sources/sync`, `auth: false`, bo sekret sprawdza kontroler |
| `src/api/review-source/controllers/review-source.ts` | Akcja `sync`. Sprawdza `Bearer REVIEWS_SYNC_SECRET` (porównanie w stałym czasie). Brak sekretu → 503. Parametry `?force=1`, `?source=<key>` |
| `src/api/review-source/services/review-source.ts` | `runSync()` łączy prawdziwe HTTP (timeout 10 s, retry), repozytorium Strapi, providera Google, rewalidację i alerty |
| `src/api/review-source/sync/types.ts` | Typy domenowe |
| `src/api/review-source/sync/http.ts` | Wstrzykiwany `HttpClient`, `SyncError` z kodami, `withRetry` (429/5xx/sieć; 1/4/16 s ±20%, `Retry-After` ≤ 60 s) |
| `src/api/review-source/sync/google-business.ts` | Mapowanie `reviews.list` v4, stronicowanie po 50, odświeżanie tokenu OAuth, provider |
| `src/api/review-source/sync/plan.ts` | Idempotentny plan upsertu po `externalId` (hash treści), oznaczanie usuniętych tylko przy pełnym odczycie, purge po 30 dniach, nietykanie rekordów manual, brak pól redakcji w zapisie |
| `src/api/review-source/sync/state.ts` | Stany fresh/stale (7 dni)/expired (30 dni), backoff 1 h → 6 h → 24 h, następny sync po 20 h, blokada 10 min, alerty raz na zmianę stanu |
| `src/api/review-source/sync/runner.ts` | Przebieg: due → lock → fetch → plan → zapis → stan → unlock; jedna rewalidacja na przebieg i tylko przy zmianie |
| `src/api/review-source/sync/strapi-repository.ts` | Document Service; blokada jako jeden warunkowy `UPDATE` (atomowo) |
| `src/api/review-source/sync/context.ts` | `AsyncLocalStorage`, czyli „zapis syncu”, i porównanie pól dla lifecycle |
| `src/api/review-source/sync/notify.ts` | `POST {WWW_URL}/api/revalidate` z tagami `cms:review`, `cms:review-source`; alerty do logu i na webhook |
| `src/api/review-source/sync/secret.ts` | Porównanie Bearer w stałym czasie |
| `src/api/review-source/sync/__tests__/sync.test.ts` + `reviews-list.page{1,2}.json` | 37 testów node:test. Fixture ma kształt odpowiedzi `reviews.list` z dokumentacji, wartości są zmyślone |
| `scripts/test-reviews.mjs` | Kompiluje `sync/**` do katalogu tymczasowego i uruchamia testy; niczego nie zapisuje w projekcie |
| `scripts/migrate-ratings-to-reviews.js` (+ `.test.js`, 3 testy) | Kopiuje 16 opublikowanych `rating` do `review` jako `origin=manual`, `externalId=manual:rating:<documentId>`. Domyślnie **dry-run**, zapis tylko z `--apply`. Idempotentny. Źródło docelowe `--source-key=` albo tworzone `manual-google` (platform manual, wyłączone) |

### 10.2 Weryfikacja

- `node scripts/test-reviews.mjs` w repo: **40/40 testów zielonych** (37 syncu i 3 migracji).
- `tsc --noEmit` na nowych plikach razem z `types/generated`: bez błędów.
- **Strapi na kopii** projektu i bazy, w scratchpadzie, `createStrapi().load()` bez nasłuchu HTTP, bez dotykania serwera na :1337:
  - typy się ładują; trasy to `POST /review-sources/sync`, `GET /review-sources`, `GET /review-sources/:id`, `GET /reviews`, `GET /reviews/:id`;
  - sync z fixture: pierwszy przebieg tworzy 3 rekordy, drugi zostawia 3 bez zmian i bez rewalidacji;
  - po syncu ocena 4.6, liczba 3, status ok, blokada zwolniona;
  - wyróżnienie z pełnym formularzem przechodzi i przetrwa ponowny sync;
  - edycja tekstu, tworzenie `synced` i `updateMany` treści są odrzucane;
  - opinia manual jest edytowalna, a zdublowane `externalId` odrzucone;
  - blokada działa: pierwsza próba `true`, druga `false`;
  - sanitizer API usuwa pola prywatne.
- **Migracja dry-run na kopii bazy:** 16 do skopiowania, 0 pominiętych, nic nie zapisano. Na prawdziwej bazie skryptu nie uruchamiałem.
- **Skutek uboczny:** dodanie plików przeładowało `strapi develop` sesji Strapi (watch).
  - Serwer wstał ponownie na :1337: sync bez sekretu zwraca 503, `/api/reviews` bez tokenu 401.
  - W lokalnej bazie powstały tabele `reviews`, `review_sources` i linki.
  - Develop zregenerował `types/generated/*`, które są już zmodyfikowane przez Worker B; to pliki generowane i teraz zawierają też typy review.

### 10.3 Do zrobienia przez Worker B (pliki istniejące)

1. **config-sync export** (`npm run cs:export`), w tym konfiguracja content-managera:
   - `review`: w edit view `editable: false` dla `externalId`, `origin`, `source`, `authorName`, `authorPhotoUrl`, `authorIsAnonymous`, `rating`, `recommendation`, `text`, `language`, `reviewCreatedAt`, `reviewUpdatedAt`, `url`, `ownerReply`, `ownerReplyAt`, `contentHash`, `syncedAt`, `removedAt`. Lifecycle i tak blokuje te zmiany, a `editable:false` poprawia UX. Na liście kolumny: autor, ocena, źródło, data, `featured`, `hidden`.
   - `review-source`: tylko do odczytu `rating`, `ratingCount`, `syncedAt`, `lastStatus`, `lastAttemptAt`, `nextSyncAt`, `lastError`, `consecutiveFailures`, `syncLockUntil`.
2. **Uprawnienia:**
   - Token mobicars-www (`STRAPI_KEY`): `find`/`findOne` dla `review` i `review-source`. Token typu „Read-only” ma to automatycznie, a token „Custom” trzeba uzupełnić.
   - Rola Public: bez zmian (route sync ma `auth:false` i własny sekret).
   - **GraphQL:** shadowCRUD wystawia mutacje dla nowych typów. Proponuję je wyłączyć w `src/index.ts` → `register`: `strapi.plugin("graphql").service("extension").shadowCRUD("api::review.review").disableMutations()` i to samo dla `review-source`.
3. **Cron.** Nie ma `config/server.ts`; jest tylko `config/env/{development,production}/server.ts`.
   - Główny wyzwalacz to cron cPanel:
     ```
     30 4 * * *   curl -fsS -X POST https://strapi-cms.mobicars.pl/api/review-sources/sync -H "Authorization: Bearer $REVIEWS_SYNC_SECRET" --max-time 120
     15 */3 * * * (to samo; przebiegi bez źródeł do odczytu są no-op)
     ```
   - Zapas w Strapi, do `config/env/production/server.ts`:
     ```ts
     cron: {
       enabled: true,
       tasks: {
         reviewsSync: {
           task: async ({ strapi }) => {
             await strapi.service("api::review-source.review-source").runSync();
           },
           options: { rule: "0 45 4 * * *", tz: "Europe/Warsaw" },
         },
       },
     },
     ```
   - Blokada i `nextSyncAt` sprawiają, że oba wyzwalacze mogą działać naraz.
4. **Zmienne środowiskowe na produkcji** (i w `.env.example`):
   - `REVIEWS_SYNC_SECRET` (losowy, ≥ 32 znaki);
   - `GOOGLE_OAUTH_CLIENT_ID`, `GOOGLE_OAUTH_CLIENT_SECRET`, `GOOGLE_OAUTH_REFRESH_TOKEN` (E1);
   - `WWW_URL=https://mobicars.pl`, `REVALIDATE_SECRET` (ten sam co w mobicars-www);
   - `REVIEWS_ALERT_WEBHOOK_URL` (opcjonalnie).
5. Opcjonalnie skrypt w `package.json`: `"test:reviews": "node scripts/test-reviews.mjs"`.
6. **Migracja `--apply`**: dopiero po zgodzie, najpierw na kopii bazy, przy zatrzymanym `strapi develop` (skrypt kompiluje `dist/`). Na produkcji z backupem.
7. Po E1 dodać rekord `review-source` dla każdego profilu Google: `platform=google`, `externalId=accounts/{a}/locations/{l}`, `profileUrl`, `writeReviewUrl`, opcjonalnie `servicePoint`.

### 10.4 Kontrakt danych dla frontu (`lib/strapi`)

**`ReviewSource`** (publiczne pola):
- `documentId`, `key`, `platform` (`google` | `facebook` | `manual`), `label`
- `rating` (decimal | null), `ratingCount` (int | null)
- `syncedAt` (ISO | null), `lastStatus` (`never` | `ok` | `error` | `stale` | `expired` | `disabled`)
- `profileUrl`, `writeReviewUrl`, `placeId`, `externalId`, `enabled`, `servicePoint` (relacja)

**`Review`** (publiczne pola):
- `documentId`, `externalId`, `origin` (`synced` | `manual`), `source` (relacja → ReviewSource)
- `authorName` (| null), `authorPhotoUrl` (| null, URL googleusercontent; wyświetlać zwykłym `<img>` albo dodać host do `images.remotePatterns`), `authorIsAnonymous`
- `rating` (1–5 | null), `recommendation` (`positive` | `negative` | null)
- `text` (| null, dokładnie jak w źródle; tłumaczenia Google zawierają „(Translated by Google) … (Original) …”), `language`
- `reviewCreatedAt`, `reviewUpdatedAt`, `url` (null dla Google: linkujemy `source.profileUrl`)
- `ownerReply`, `ownerReplyAt`
- `featured`, `featuredOrder`, `hidden`, `removedAt`

**Reguły odczytu (reguła A, §5.2):**
- **Filtr:** `hidden = false`, `removedAt IS NULL`, `source.enabled = true`, `source.lastStatus ≠ expired`, tekst ≥ 40 znaków (to sprawdza front).
- **Sortowanie:** `featured desc`, `featuredOrder asc`, `reviewCreatedAt desc`. Limit z bloku.
- W E0 widoczne są tylko opinie `manual` (po migracji). Po starcie E1 redakcja ukrywa je powodem `duplicate` (decyzja nr 7).
- **Podsumowanie:** osobno dla każdego `ReviewSource` z `rating != null`.
  - `lastStatus = stale` → dopisek „stan na {syncedAt}”;
  - `expired`, `never` lub `disabled` → nie pokazujemy.
  - Nigdy nie liczymy średniej z wyświetlonych opinii.
- **Cache:** `use cache`, `cacheLife("max")`, tagi `cms`, `cms:review`, `cms:review-source`. Sync sam woła `/api/revalidate`; webhook Strapi nie jest potrzebny, bo typy nie mają publish.
- **Przykład GraphQL:**
  ```graphql
  query Reviews($limit: Int!) {
    reviews(
      filters: { hidden: { eq: false }, removedAt: { null: true }, source: { enabled: { eq: true }, lastStatus: { ne: "expired" } } }
      sort: ["featured:desc", "featuredOrder:asc", "reviewCreatedAt:desc"]
      pagination: { limit: $limit }
    ) {
      documentId externalId origin authorName authorPhotoUrl authorIsAnonymous rating recommendation
      text reviewCreatedAt ownerReply ownerReplyAt featured
      source { key platform label profileUrl }
    }
    reviewSources(filters: { enabled: { eq: true } }) {
      key platform label rating ratingCount syncedAt lastStatus profileUrl writeReviewUrl
    }
  }
  ```
