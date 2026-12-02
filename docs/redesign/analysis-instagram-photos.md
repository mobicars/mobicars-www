# Zdjęcia z Instagrama / Facebooka → Strapi (sekcja „@mobicars”) — analiza (bez implementacji, 14.11.2026)

## Stan w repo
- `src/api/social` to tylko lista adresów profili; nic nie pobiera mediów.
- Wzorzec do skopiowania: synchronizacja opinii `src/api/review-source/sync/*` (usunięta 16.11.2026, jest w historii gita mobicars-cms, commit 2aacdbc; projekt: archive/reviews-architecture.md), czyli:
  - endpoint z sekretem, wywoływany cronem z cPanelu;
  - blokada przed podwójnym uruchomieniem, statusy, alert;
  - odświeżenie cache frontu po synchronizacji.
- Hosting CMS to hostline (cPanel, Passenger, który usypia proces), więc wbudowany cron Strapi jest zawodny.
- W repo `mobicars-www` nie ma pliku deploy/CI: trzeba ustalić, jak wdrażany jest front.

## Własne posty @mobicars
- **Wycofane API:** Instagram Basic Display API przestało działać 4.12.2024.
- **API do użycia:** Instagram API with Instagram Login:
  - konto Business albo Creator;
  - uprawnienie `instagram_business_basic`;
  - Standard Access, **bez App Review**.
- **Dane:** `/{ig-id}/media` zwraca `media_url`, `permalink`, `thumbnail_url` (dla wideo), `timestamp`, `alt_text` i `children` (karuzele). Uwagi:
  - `caption` w tym wariancie trzeba sprawdzić testowo;
  - `media_url` bywa pominięte (np. wideo z licencjonowaną muzyką).
- **Token:**
  - ważny 60 dni, odświeżany przez `refresh_access_token`;
  - sync musi odświeżać go sam (np. co tydzień), bo wygasłego nie da się odnowić.
- Źródła:
  - https://developers.facebook.com/blog/post/2024/09/04/update-on-instagram-basic-display-api/
  - https://developers.facebook.com/docs/instagram-platform/overview
  - https://developers.facebook.com/docs/instagram-platform/reference/instagram-media
  - https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/business-login
  - https://developers.facebook.com/documentation/instagram-platform/changelog

## #mobicars i @mobicars (UGC)
- **Hashtag:**
  - **wymagania:**
    - wariant Facebook Login (IG połączony ze stroną FB);
    - App Review „Instagram Public Content Access”;
    - weryfikacja firmy;
  - `recent_media` zwraca tylko posty z ostatnich **24 h**, więc sync co 2–6 h, inaczej posty przepadają;
  - **bez autora** (`username` niedostępny);
  - limit 30 hashtagów na 7 dni.
- **Oznaczenia na zdjęciu:**
  - `/{ig-user-id}/tags` zwraca posty **z autorem**;
  - wymaga `instagram_manage_comments` i `pages_read_engagement`;
  - pasuje do crona.
- **Wzmianki w podpisie:** `mentioned_media` wymaga webhooka, czyli publicznego endpointu i większej złożoności.
- **Facebook:**
  - `/{page-id}/photos` zwraca własne zdjęcia, ale zwykle dublują IG;
  - `/tagged` nie podaje autora, więc odpuszczamy.
- Źródła:
  - https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-hashtag-search
  - https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-hashtag/recent-media
  - https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/tags
  - https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/mentioned_media
  - https://developers.facebook.com/docs/graph-api/reference/page/photos/
  - https://developers.facebook.com/docs/graph-api/reference/page/tagged/

## Prawa do zdjęć
- **Platform Terms Meta wymagają:**
  - praw od właścicieli treści;
  - usuwania danych na żądanie;
  - procedury zgłoszeń naruszeń i usuwania treści (notice-and-takedown).

  Źródło: https://developers.facebook.com/terms/
- **Zgody na cudze zdjęcia:** autor zachowuje prawa autorskie. Osoby widoczne na zdjęciu muszą zgodzić się na użycie wizerunku (art. 81 pr. aut.). Zdjęcie i nick to dane osobowe (RODO).
  - **Do publikacji na stronie komercyjnej potrzebna jest zgoda autora.**
- **Pliki lokalnie:** `media_url` to wygasające URL-e CDN, więc plik trzeba pobrać do Media Library. Hotlinkowanie odpada.
- **Praktyka:**
  - UGC trafia zawsze jako szkic;
  - prośba o zgodę w komentarzu lub DM, z zapisanym dowodem (link, data);
  - publikacja z podpisem @autor i szybkie usuwanie na żądanie.

## Architektura
- **CMS:**
  - typy:
    - `instagram-source`: konto, token, status, blokada;
    - `instagram-post`: szkic/publikacja, `externalId`, `origin` own/hashtag/tag, `permalink`, autor, podpis, data, typ, zdjęcie, alt, `consentStatus`, dowód zgody, `hidden`;
  - **synchronizacja:**
    - endpoint `POST /api/instagram/sync` z sekretem, wywoływany cronem z cPanelu;
    - częstotliwość: własne posty co 6–24 h, hashtag co 2–6 h, oznaczenia raz na dobę;
    - pobrany kadr (zdjęcie albo miniatura wideo) trafia do Media Library;
    - upsert po id;
    - wykrywanie usuniętych postów.
  - **Moderacja:** własne posty publikują się automatycznie (z możliwością ukrycia), UGC tylko ręcznie po zgodzie.
  - **Token:**
    - automatyczne odświeżanie;
    - alert, gdy do wygaśnięcia zostaje mniej niż 10 dni albo API zwróci błąd tokenu.
- **Front:** sekcja `sections.instagram`:
  - siatka kwadratów (telefon 3×2, desktop 6×1) albo przewijany rząd;
  - `next/image`, leniwe ładowanie, stały kwadrat (CLS 0);
  - link do posta.

  **Bez oficjalnego embedu IG:** to setki KB JS, ciasteczka stron trzecich i CLS.

## Rekomendacja
- **Etap 1, własne posty:** Instagram Login, bez App Review. Cron co 6–12 h pobiera 12–24 ostatnich postów do Media Library i automatycznie odświeża token. Front dostaje lekką siatkę zdjęć.
- **Etap 2, UGC:**
  - najpierw oznaczenia na zdjęciu przez `/tags` (z autorem), jako szkice z obsługą zgód;
  - hashtag dopiero po App Review, bo nie podaje autora i ma okno 24 h;
  - Facebook `/tagged` pomijamy.

## Właściciel musi sam
- **Konto:** @mobicars jako konto profesjonalne. Dla UGC dodatkowo połączenie ze stroną FB MobiCars i nadanie nam roli.
- **Aplikacja Meta:**
  - typ Business, w Business Managerze MobiCars;
  - dodanie konta IG w aplikacji;
  - wygenerowanie pierwszego tokenu, bez przekazywania hasła.
- **Dla UGC:** weryfikacja firmy i App Review (screencast, opis użycia).
- **Polityka prywatności:** informacja o UGC i ścieżka usunięcia. Do tego kanał alertów.
- **Proces zgód:** treść prośby, kto moderuje, gdzie trzymamy dowody, jak reagujemy na żądania usunięcia.
- **Wdrażanie frontu:** jak wdrażany jest mobicars-www (brak pliku CI w repo).
