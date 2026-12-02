# Opinie Google / Facebook → Strapi — analiza (bez implementacji, 14.11.2026)

Uzupełnia `reviews-architecture.md` (architektura z 13.11).

## Stan
- Etap E0 z `reviews-architecture.md` jest zaimplementowany lokalnie w mobicars-cms, **niezacommitowany**: `src/api/review/`, `src/api/review-source/`, `src/components/blocks/reviews.json`.
- Kolekcje:
  - `review`: externalId (unique), source, origin synced|manual, autor, avatar, rating 1–5, recommendation (FB), tekst, język, daty, url, odpowiedź właściciela, featured, hidden z powodem, removedAt, contentHash;
  - `review-source`: rating i ratingCount ze źródła oraz stan syncu (lastStatus, backoff, lock, nextSyncAt).
- Sync (`src/api/review-source/sync/*`, 37 testów):
  - provider Google Business Profile v4 `reviews.list`;
  - upsert po externalId z hashem treści, removedAt i purge po 30 dniach;
  - po zmianach rewalidacja www (`cms:review`, `cms:review-source`);
  - wyzwalany przez `POST /api/review-sources/sync` z Bearer.
- Brakuje:
  - provider Facebook;
  - cron;
  - zmienne env na produkcji;
  - migracja `rating` → `review` (`scripts/migrate-ratings-to-reviews.js`, przetestowana tylko jako dry-run);
  - przełączenie frontu.
- Front dalej czyta starą kolekcję `rating` (16 ręcznych opinii, wszystkie 5★). **`RatingSummary` liczy średnią z wyświetlanych opinii, więc pokazuje sztuczne „5,0”.** Do poprawy: ocena i liczba opinii muszą pochodzić ze źródła.

## Google
- Do zapisu w Strapi nadaje się tylko **Business Profile API v4** (darmowe):
  - wszystkie opinie z oceną zbiorczą i liczbą opinii;
  - brak filtra po gwiazdkach, więc filtrujemy sami;
  - przechowywanie do 30 dni (stąd odświeżanie);
  - bez manipulowania treścią.
- Warunki dostępu:
  - profil zweryfikowany co najmniej 60 dni, ze stroną www;
  - projekt Google Cloud i wniosek „Application for Basic API Access”;
  - OAuth właściciela lub managera profilu.
- Places API odpada: tylko 5 opinii, zakaz zapisywania, brak filtra, płatne.
- Przed wdrożeniem sprawdzić, czy `reviews.list` v4 nie jest wycofywane.
- Źródła:
  - https://developers.google.com/my-business/reference/rest/v4/accounts.locations.reviews/list
  - https://developers.google.com/my-business/content/prereqs
  - https://developers.google.com/my-business/content/policies
  - https://developers.google.com/maps/documentation/places/web-service/policies

## Facebook
- `GET /{page-id}/ratings` (Page token, `pages_read_user_content`):
  - od 2018 to polecenia tak/nie, a nie gwiazdki, więc **filtr 5★ jest niewykonalny**, najwyżej „tylko polecające”;
  - węzeł Recommendation jest oznaczony jako deprecated od v22, potrzebny PoC.
- Dostęp: Standard Access wystarcza, bez App Review, jeśli aplikację obsługuje admin strony.
- Źródła:
  - https://developers.facebook.com/docs/graph-api/reference/page/ratings/
  - https://developers.facebook.com/docs/graph-api/reference/recommendation/

## Scraping i agregatory
- **Scraping odradzamy.**
  - Łamie regulaminy Google i Meta, narusza prawa autorów opinii i RODO.
  - Technicznie jest kruchy: CAPTCHA, blokady, zmiany struktury strony.
- **Agregatory** (Trustindex, EmbedSocial, Elfsight itp.) to plan B, tylko gdyby Google odmówił dostępu.
  - Zwykle są widżetem JS, co pogarsza PageSpeed, CLS i SEO.
  - Opcja „tylko 5★” w widżecie nie zdejmuje odpowiedzialności wobec UOKiK.

## Harmonogram
- **Hosting:** CMS stoi na hostline.pl (CloudLinux/Passenger). Passenger usypia proces przy braku ruchu, więc sam cron w Strapi jest zawodny.
- **Wyzwalacz główny:** cron w cPanel wywołujący `curl POST …/api/review-sources/sync`, codziennie o 04:30 i co 3 h ponowienie. Zapasowo cron Strapi. Blokada `syncLockUntil` pozwala im działać jednocześnie.
- **Moderacja:** opinie publikują się automatycznie. Redakcja może je ukrywać tylko z powodu z listy (dane osobowe, wulgaryzmy, spam, duplikat, wniosek prawny) i wyróżniać do 3.
- **Tokeny:** w env Strapi. Ekran zgody OAuth musi być w trybie Internal albo Production; w trybie Testing refresh token wygasa po 7 dniach.
- **Do uporządkowania:**
  - ujednolicić nazwy env (`WWW_URL` vs `MOBICARS_WWW_URL`);
  - `.env.example` zawiera wartości wyglądające na prawdziwe: sprawdzić i zrotować.
- **Awaria API:**
  - dane zostają, a sync ponawia z backoffem (1 h → 6 h → 24 h);
  - przy 401/403 od razu alert;
  - po 7 dniach bez udanego syncu dopisek „stan na …”;
  - po 30 dniach front ukrywa dane z Google, zgodnie z limitem przechowywania.

## Tylko 5★ a UOKiK (Omnibus)
- **Obowiązek:** trzeba informować, czy i jak weryfikujemy, że opinie pochodzą od klientów. **Pokazywanie wyłącznie pozytywnych opinii** może być uznane za zniekształcanie, z karą do 10% obrotu. Zweryfikować z prawnikiem.
- **Jeśli filtr 5★, to minimum:**
  - jawna nota przy sekcji („wybrane opinie 5/5 z Google, pobierane automatycznie; nie weryfikujemy…; wszystkie opinie zobaczysz w Google”);
  - ocena zbiorcza i liczba opinii ze źródła;
  - link do pełnego profilu;
  - nigdzie słowa „zweryfikowane”.
- **Bezpieczniej:** bez filtra, czyli najnowsze opinie z treścią plus wyróżnienia redakcji.
- **Bez schema.org** `AggregateRating`/`Review` (Google traktuje je jako self-serving).

## Rekomendacja
Dokończyć istniejący E0/E1 według tego planu:
- GBP API jako jedyne źródło Google;
- codzienny sync wyzwalany cronem cPanel;
- upsert i rewalidacja cache po imporcie;
- front przełączony na `review`/`review-source`, z oceną ze źródła.

Facebook to opcjonalny etap 2, z osobnym „X% poleca”. Filtr 5★ to decyzja redakcyjna w sekcji: rekomendacja jest bez filtra, a jeśli z filtrem, to z notą.

## Właściciel musi sam
- **Google:**
  - wskazać konto właściciela profilu i potwierdzić warunki (60 dni, www);
  - projekt Google Cloud i wniosek o dostęp do API (czeka się dni lub tygodnie);
  - ekran zgody OAuth i jednorazowa autoryzacja.
- **FB (opcjonalnie):** admin strony tworzy aplikację Meta typu Business i Page token.
- **Decyzje:**
  - filtr 5★ z notą czy bez;
  - akceptacja prawna noty;
  - co z 16 ręcznymi opiniami.
- **Dostępy:**
  - dostęp do crona w cPanel (albo zgoda na workflow GitHub Actions);
  - odbiorca alertów.
- **Polityka prywatności:** dopisek o wyświetlaniu imion i zdjęć autorów.
