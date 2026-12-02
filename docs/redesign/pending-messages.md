# Wiadomości do wysłania po kolejnym wpisie użytkownika (limit wiadomości między sesjami)

## Do Worker A (Proces wynajmu, local_9ddb8ef8-…)
Analiza RCS: redesign/rcs-analysis.md. Zatwierdzone (tylko odczyty GET), po bieżącym pakiecie:
1. Punkty obsługi (§3): klucze dodatkowe 5, 6, 7, 8, 13, 18, 19 – telefon, e-mail, współrzędne z 18/19, nazwy w 4 językach, typ, min. okres, adres klienta; ukraiński = `uk`. Testy.
2. app/api/cms/rcs-segments – lista klas (numer, nazwa ×4, cechy) dla Custom Field w Strapi, zabezpieczony tokenem, cache rcs:catalog; Strapi bez klucza RCS.
3. DEFAULT_LONG_TERM_OFFER_KEY_IDS = 127/134 – zweryfikować (§2).
4. Później blok components/blocks/locations.tsx (RSC): dane operacyjne z RCS, SEO/zdjęcie/godziny/grupowanie po mieście z CMS; mobile lista, mapa lazy.
5. Licznik lokalizacji do copy: „{points} punktów odbioru w {cities} miastach, w tym {airports} lotnisk” liczony z listServicePoints (stałe punkty: customAddresses=false) – funkcja w lib/rentcarsoft.

## Do Worker C (Analiza ścieżki rezerwacji, local_f772178f-…)
- API nie pozwala anulować/zmieniać rezerwacji (rcs-analysis.md §5). Panel (account/reservations/[id]): „Zmiana lub anulowanie: skontaktuj się z nami” + telefon, e-mail, godziny; bez przycisków samodzielnej zmiany. Potwierdzenie: „Rezerwację zobaczysz w Moje rezerwacje po zalogowaniu”. Pliki panelu (components/account/*, app/[lang]/account/**) przejmujesz na ten punkt.
- Tekst dla Worker D: przypis przy cenie „+ ewentualna opłata za podstawienie zależna od miejsca odbioru”.
- Korekty z regulaminu (redesign/copy-2.md §0): czas potwierdzenia rezerwacji „w godzinach pracy biura do 2 h, poza nimi do 24 h” (dziś 12 h, messages/pl.json:807); zaliczka 15%, min. 100 zł, przepada przy odwołaniu < 72 h; przedłużenie zgłaszamy ≥ 12 h przed końcem najmu.
- Kaucja przy aucie („Kaucja {kwota}” z RCS) przeczy hasłu – dodać wyjaśnienie (co to za kwota) – do potwierdzenia z klientem; do tego czasu tekst neutralny.

## Do Worker A – odpowiedź na kolizję plików
- offer-parts.tsx i confirmation.tsx należą od teraz do Workera C („Analiza ścieżki rezerwacji”, local_f772178f-…) – podział wysłany wcześniej (lista plików C: messages/*.json, offer-list, offer-parts, offer-segments, protection-step, extras-step, customer-step, summary, quote-lines, confirmation, steps, upsell, nudges, lib/reservation/*). go-strong w offer-parts/extras-step/nudges przekaż C.
- hero.tsx zostaje TWÓJ. Ustalam, kto go edytował (prawdopodobnie D lub C) i każę przestać; do tego czasu porównaj zmiany w git diff i przejmij je świadomie.
- Strapi lokalny: :1337 odpowiada 302 (żyje), :3000 nie odpowiada (dev padł), :3001 = 307.

## Do Worker C i D
- hero.tsx (components/blocks/hero.tsx) należy do Workera A – jeśli któraś z Was go edytowała, przekażcie zmiany Workerowi A i nie ruszajcie pliku.

---
WYSŁANE 2026-11-13 po zgodzie użytkownika (A, C, D).

---
## WYSŁANE 2026-11-13 (runda QA, SEO, hero, homepage) – A, B, C

### Do Worker C (local_f772178f-…)
Raport QA: redesign/qa-round1.md. Twoje punkty:
- QA-11: po „Dalej: ochrona/dodatki” focus spada na BODY → focus na nagłówek kroku (tabIndex={-1}) + scroll do góry; potwierdź klawiaturą.
- QA-12: krok danych – błąd telefonu i zgód bez aria-describedby, aria-required tylko przy telefonie (customer-step.tsx:367, :495–505).
- QA-09: nieaktywne kroki 2,38:1 (steps.tsx:64, :75) → ≥ 4,5:1.
- QA-07: biały na green-medium w aktywnym kroku (steps.tsx:61) i panelu konta (account/(panel)/page.tsx:130) → go-strong.
- QA-13: obowiązkowe hasło – zostaje, tylko zanotuj.
- Tłumacz zrobił DE/UK dla wszystkich wpisów new-keys.md (730 kluczy).

### Do Worker D – NIEAKTUALNE (D sam potwierdził podgląd; SEO sprawdzone przez dyrektora)

### Do Worker B (SEO, po wpisie użytkownika)
Z seo-audit.md: updatedAt w zapytaniu PageRoutes (lastmod w sitemap), hreflang stron CMS bez wersji z noIndex, pole image w Page.seo (og:image), martwe strony CMS `flota`/`fleet` (przykryte trasą aplikacji), trasa /[lang]/dokumenty/{slug}; trasy blog/miasta/punkty lokalne pod starymi adresami = bloker przełączenia domeny.
### Do Worker A (SEO)
cmsPageMetadata (cms-page.tsx): Open Graph stron CMS (title, description, image z seo) i pomijanie w hreflang języków, w których strona ma noIndex.

### Do Worker B (po header/footer – obejrzane przez dyrektora, OK)
- Header i stopka zaakceptowane (sticky 64/80 px, „Zarezerwuj”, burger w Sheet, stopka z kolumnami i płatnościami). Menu poziome od xl – OK. Szybkie linki w FleetPanel (dostawcze, elektryczne) – tak, dopisz.
- Element „Bez wpisu w KRD / Element z obrazem zamiast ikony.” to karta w bloku features NA STRONIE GŁÓWNEJ (dane testowe) – usuń kartę lokalnie.
- Po stronie dla-firm: złóż lokalnie stronę główną PL (potem EN, DE, UK) według 7 sekcji z PLAN.md („Kolejność homepage”): hero z linią atutów (BEZ KAUCJI, bez limitu km, ponad 30 lokalizacji – dosłownie), cars (klasy z ceną „od”, layout row), features (dlaczego MobiCars) + features steps (jak to działa), reviews, lokalizacje (gdy A da blok locations; do tego czasu pomiń), faq (pytania z copy.md §FAQ, fakty bez [DO POTWIERDZENIA]), blog-posts; na końcu content z tekstem SEO (zwinięty, jeśli blok content to obsługuje).

### Do Worker A (hero)
- hero.tsx nie renderuje `highlights` (maks. 4: ikona + tekst) ani `layout: "split"` – pola są w HeroBlock (B). Highlights = linia atutów pod wyszukiwarką (na telefonie 2×2 lub przewijany rząd, bez JS), split = układ B2B (tekst + karta „W skrócie” po prawej, bez wyszukiwarki). Hero DE/UK/EN już mają highlights w CMS.
