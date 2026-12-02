# MobiCars: analiza biznesowa, architektura informacji i konwersja

Data: 2026-11-13. Zakres: IA, ścieżki konwersji, zaufanie, ceny, B2B, rekomendacje i KPI. Nie obejmuje porównania wizualnego, PageSpeed ani architektury kodu (inne osoby w zespole).

Oznaczenia: **[DECYZJA KLIENTA]** to nowa treść, dane albo zmiana oferty, której zespół nie może wprowadzić sam. **[SZACUNEK]** to wartość wyliczona, a nie zmierzona.

Źródła: https://mobicars.pl/sitemap.xml, https://mobicars.pl/pl, https://mobicars.pl/pl/wynajem-na-dni, https://mobicars.pl/pl/wynajem-na-miesiace, https://mobicars.pl/pl/flota/toyota-yaris-1219, https://www.sixt.pl/, https://carfree.pl/, https://carnet.pl/, lokalna baza Strapi `mobicars-cms/.tmp/data.db` (tylko odczyt), schematy `mobicars-cms/src/api/*`, `mobicars-www/messages/pl.json`.

> Uwaga o danych CMS: `mobicars-cms/data/data.json` to **demonstracyjny seed Strapi** (blog „Strapi Blog”, artykuły lorem ipsum, autorzy z strapi.io), a nie treści MobiCars. Prawdziwe treści są w lokalnej bazie SQLite `mobicars-cms/.tmp/data.db`. Analizę oparto na tej bazie. Najnowsze opinie w bazie pochodzą z 2025-10, więc to prawdopodobnie migawka sprzed około roku. Należy ją porównać z produkcyjnym Strapi.

---

## 1. Obecny serwis: inwentarz

### 1.1 Sitemap (https://mobicars.pl/sitemap.xml, 260 URL, tylko `/pl`)

| Typ strony | Liczba URL | Wzorzec | Źródło treści |
|---|---|---|---|
| Blog (wpisy i listing) | 101 | `/pl/blog/...` | CMS `blog` (105 PL) |
| Dodatki i akcesoria (karta dodatku) | 41 | `/pl/dodatki-i-akcesoria/{slug}-{id}` | API RentCarSoft |
| Flota, karta auta (cennik na dni) | 35 | `/pl/flota/{model}-{id}` | API |
| Najem na miesiące, karta auta | 32 | `/pl/wynajem-na-miesiace/{model}-{id}` | API (duplikat modeli z floty) |
| Miasta i lotniska | 23 | `/pl/wypozyczalnia-samochodow-{miasto}[-lotnisko-x]` | CMS `city` |
| Lokalne punkty (dzielnice) | 9 | `/pl/lokalna-wypozyczalnia-samochodow/{dzielnica}` | CMS `local-page` (8) i strona-matka |
| Strony ofertowe | 5 | wynajem-na-dni, wynajem-na-miesiace, dostawcze, elektryczne, promocje | CMS `page` |
| Produkty poboczne | 3 | carsharing, carsharing-faq, carsharing-aktualnosci | CMS `page` |
| Partnerstwa i kampanie (B2B2C) | 7 | hub-mobilnosci-archicom (+ankieta), modern-mokotow (+rezerwacja), wieza-jezyce-poznan, archicom-design-days, bumobicarshalloween | CMS `page` |
| Serwisowe | 4 | faq, dokumenty, kontakt, sprzedaz-samochodow | CMS `page` |

Brakujące typy stron: **brak strony „Dla firm/B2B”**, brak „O nas”, brak strony opinii, brak listy oddziałów/mapy (miasta są wyłącznie linkami), brak cennika i brak strony „Warunki najmu w pigułce”. Wersja EN jest w CMS (17 stron, 104 blogi), ale sitemap jej nie zawiera.

### 1.2 Nawigacja (CMS `navigation`, `footer`; zgodna z produkcją)

- **Header:** pasek z godzinami pracy, FB/IG i infolinią; menu: Wynajem na dni · Wynajem na miesiące · Samochody · Blog · Kontakt; język PL/EN; „Zaloguj” (link do zewnętrznego `panel.mobicars.pl`). Header nie ma CTA „Zarezerwuj”.
- **Footer:** blok danych firmy (infolinia, godziny, e-mail, adres, NIP, KRS) oraz 3 grupy linków:
  - „Szybki dostęp”: Dokumenty, FAQ, Blog, Kontakt, Home
  - „Oferta”: Wynajem na dni, na miesiące, dostawcze, elektryczne, Samochody, Promocje, Carsharing
  - „Informacje”: tekst „Rezerwacje… obsługujemy 24 h/7” wpisany jako link (mailto), Sprzedaż samochodów
  - Do tego około 24 linki do miast i lotnisk (generowane).
- Infobar (CMS): „Hej! Zarezerwowałeś już samochód na wakacje?…”. Treść sezonowa, nieaktualna w listopadzie. **[DECYZJA KLIENTA]**: kto i kiedy ją aktualizuje.
- Typ `layout` (header/footerGroups/legalLinks) istnieje w CMS, ale jest nieopublikowanym szkicem: w CMS są dwa równoległe modele nawigacji.

### 1.3 Komponenty CMS (opublikowane, PL)

| Komponent | page (25) | city (23) | local-page (8) | blog (105) | Razem użyć | Uwagi |
|---|---|---|---|---|---|---|
| divider | 69 | 73 | 32 | 31 | **205** | Pełni rolę odstępu, nie treści. Do zastąpienia rytmem sekcji w DS |
| text | 25 | 32 | 16 | 102 | **175** | Podstawowy nośnik treści SEO |
| hero-page | 25 | 23 | 8 | – | **56** | Na każdej stronie. Pola: `showCalendar`, `showLongTermAsDefault`, `isFullscreen` |
| faq | 6 | 8 | 8 | 42 | **64** | Dobra baza pod FAQ schema |
| text-heading | 15 | 16 | 3 | 3 | 37 | |
| text-with-image | 19 | 1 | – | 1 | 21 | Głównie carsharing, Modern Mokotów i homepage |
| cars-show | 2 | 10 | 3 | 4 | 19 | Karuzela aut **bez cen** |
| card-group | 7 | 2 | 5 | – | 14 | |
| opinions | 1 | – | 4 | – | **5** | Opinie tylko na stronach lokalnych, **nie ma ich na homepage** |
| buttons, boxes, contact, map, blog-show, promo-show | 1–3 | | | | <10 | |
| reservation-calc, social-media, image, card, blocks.* | 0 | 0 | 0 | 0 | **0** | Nieużywane: kandydaci do usunięcia lub scalenia (po zgodzie) |

Kolejność sekcji homepage w CMS: `hero-page > card-group > text-heading > cars-show > text-heading > text-with-image ×2 > text-heading > card-group > text > text-with-image > text-heading > blog-show` (plus 13 dividerów). Opinii, cen i FAQ brak.

Pozostałe treści: `rating` to 16 opublikowanych opinii, wszystkie 5★ z Google, z okresu 2025-09-15…2025-10-06, czyli **nieaktualne i bez średniej ani liczby opinii**. `sale` (promocje) ma 11 wpisów. `regulation` ma 6 dokumentów PL (Standardowe Warunki Umowy, Regulamin rezerwacji, Pełnomocnictwo, polityki). `service-point` to 1 nieopublikowany szkic: typ nieużywany.

Strony „cienkie” w CMS (sam hero, reszta z API albo brak treści): flota, dodatki-i-akcesoria, **wynajem-samochodow-dostawczych**, **wynajem-samochodow-elektrycznych**, blog. Dwie ostatnie to strony ofertowe z potencjałem SEO i konwersji.

### 1.4 Jobs to be done i ścieżki

| JTBD | Wejście | Ścieżka obecnie | Kroki / kliknięcia [SZACUNEK] | Problemy |
|---|---|---|---|---|
| J1. „Potrzebuję auta na kilka dni, ile to kosztuje?” | Home / miasto | Hero: zakładka „Na dni” › miejsce (2) › data i godzina odbioru (4) › data i godzina zwrotu (4) › Szukaj (1) › wybór auta (1) › Ochrona (1) › Dodatki (1) › Twoje dane (~10 pól i zgody) › płatność Tpay | **5 ekranów, ~14 kliknięć i formularz** | Cenę widać dopiero po wyszukaniu. Karuzela aut na homepage nie ma cen. „od 79 zł” jest tylko w `<title>` |
| J2. „Chcę zobaczyć auto i cenę” | Google › karta auta | `/pl/flota/toyota-yaris-1219`: tabela cen 199→109 zł/dobę (1 dzień → 30+ dni) › „Rezerwuj” › wyszukiwarka | 1 klik do wyszukiwarki, potem jak w J1 (~11) | Jednostka ceny nie jest podpisana. Brak informacji o ubezpieczeniu i kaucji w cenie. Brak opinii i podobnych aut |
| J3. „Auto na miesiące / zamiast leasingu” | `/pl/wynajem-na-miesiace` | Długi tekst SEO bez cen. CTA „Kalkulator wynajmu długoterminowego” prowadzi do `#` (**martwy link**). Zakładka „Na miesiące” w hero | jak J1, ale trzeba samemu znaleźć hero | Brak cen „od”/mies., pakietów km, okresów umowy i formularza zapytania |
| J4. „Auto dla firmy / kilka aut” | brak strony | Akapit na stronie „na miesiące” i opcja „Klient firmowy” w kroku „Twoje dane” | brak dedykowanej ścieżki | **Brak landing page B2B, formularza zapytania flotowego i opiekuna** |
| J5. „Odbiór na lotnisku / w moim mieście” | strona miasta | hero z kalendarzem, potem jak J1 | jak J1 | Brak adresu punktu, godzin, mapy i opinii lokalnych na stronach `city` |
| J6. „Czy jest kaucja, limit km, wiek, za granicę?” | FAQ (stopka) / home | Rozproszone: hero, „Brak kaucji*”, FAQ (~18 pytań), teksty SEO | 2–3 kliknięcia i czytanie | Sprzeczności (patrz 1.5) |
| J7. „Zmienić lub sprawdzić rezerwację” | „Zaloguj” | zewnętrzny panel | 1 + logowanie | Brak „Zarządzaj rezerwacją” bez logowania (Sixt ma to w headerze) |
| J8. „Szybki kontakt” | header | telefon (tel:), e-mail | 1 | **Brak czatu, WhatsApp i formularza oddzwonienia.** Infolinia nie działa 24/7 (nd. od 12:00) |

### 1.5 Niespójności komunikatu (ryzyko zaufania i prawne)

| Obietnica | Gdzie | Zastrzeżenie |
|---|---|---|
| „Bez kaucji i limitu kilometrów” (H2 w hero) | home | „Brak kaucji*” (szczegóły w FAQ); limit km zniesiony tylko „przy wynajmie krajowym na dni” |
| „od 79 zł” | tylko `<title>` stron | Karta Yarisa: 199 zł za 1 dzień, 109 zł przy 30+ dniach. Model w cenie 79 zł nie jest wskazany |
| „9/10 klientów poleca nas” | home | Brak źródła |
| „ponad 30 lokalizacji” | home | Sitemap: 23 miasta/lotniska i 8 punktów lokalnych |
| „Ustaw parametry w formularzu” | wynajem-na-miesiace | Formularza na stronie nie ma, kalkulator prowadzi do `#` |

**[DECYZJA KLIENTA]**: zatwierdzić jedną, prawdziwą wersję każdej obietnicy z przypisem (kaucja: kiedy i ile; limit km: na dni i na miesiące; cena od: model, okres, warunki).

---

## 2. Konkurencja (IA i konwersja)

| Obszar | **Sixt.pl** | **CarFree.pl** | **Carnet.pl** | **MobiCars** |
|---|---|---|---|---|
| Menu główne | Minimalne: Pomoc, Zarządzaj rezerwacjami, Zaloguj/Zarejestruj, waluta/język; burger „Więcej” (Lokalizacje / Produkty: Wynajem samochodów, ciężarówek, Dla firm / O SIXT) | Lokalizacje, Kontakt, Aplikacja, Zaloguj; topbar: Blog, FAQ, e-mail. Oferta tylko w stopce | **Oferta▾** (krótko-, długoterminowy, z kierowcą, sprzedaż), **Flota▾** (Miejskie, Kombi, SUV, Premium, VAN, Dostawcze), Oddziały, **Promocje▾**, Kontakt; topbar: FAQ, Blog, O firmie, telefon; **CTA „Rozpocznij rezerwację”** | 5 płaskich linków, bez CTA i bez Oddziałów/Firm |
| Hero | Wyszukiwarka nad wszystkim (osobowe/furgonetki, miejsce, daty, godziny z wartościami domyślnymi, „Zwrot w innej lokalizacji”, „Kierowca powyżej 30 lat”) | Przełącznik dni/miesiące, baner aplikacji z kodem promocyjnym | Zakładki krótko-/długoterminowy, miejsce, zwrot, daty i godziny, kod rabatowy w banerze | Wyszukiwarka z zakładkami, miejsce, daty i godziny, „Oddaj w innym miejscu” (dobrze) |
| Pasek USP pod hero | Globalny zasięg, Szeroka flota, „bez ukrytych kosztów” | Karty: dostawa, 24/7, bez kaucji, lotniska | **Bezpłatna anulacja · Odbiór i zwrot 24/7 · Brak limitu km · Nowe auta**, każda z CTA | 4 USP (kaucja*, km, anulacja 72 h, „9/10”). Dobry kierunek, potrzebne przypisy |
| Zaufanie | Marka, „114 lat”, „2 000 punktów w 105 krajach” | **Google 4,7 (20 511), Trustpilot 4,7 (5 282)**, 3000+ aut, średni wiek <2 lat, 27 oddziałów, 10+ lat | „Zaufało nam ponad 10 000 klientów”, opinie z imionami, 35 oddziałów, auta do 2 lat | Brak oceny i liczby opinii na home; 16 opinii w CMS z 2025 r. |
| Ceny | Cena na liście wyników (z wiedzy ogólnej, niezweryfikowane w tej analizie) | „od 99 zł za dobę”, sekcja „Ile kosztuje…”, limit 3000 km/mies. przy >30 dniach jawnie w FAQ | „od 52 zł za dzień” (długoterminowy); kaucja zależna od klasy; PDF „Cennik usług dodatkowych” | Tabela progów cenowych na karcie auta (**najlepsza z czterech**), ale nigdzie wyżej w lejku |
| B2B | Osobny produkt **SIXT Business** z CTA „Zarejestruj firmę” w stopce i na home | Tylko FAQ „wynajem na firmę” i osobny kontakt do średnioterminowego | Faktura VAT, „alternatywa dla leasingu”, bez strony B2B | Akapit w tekście i pole „Klient firmowy” w checkout |
| Długoterminowy | SIXT DriveSmart (subskrypcja, „na ile chcesz”, online) | Na miesiące i długoterminowy jako osobne strony, osobny telefon i e-mail | Zakładka w hero i sekcja na home z ceną od | Zakładka w hero; strona bez cen i z martwym kalkulatorem |
| Kontakt | Pomoc, aplikacja | **Infolinia 24/7**, 3 e-maile wg celu, aplikacja | Telefon, e-mail, 24/7 odbiór | Telefon (nie 24/7), e-mail; brak czatu i WhatsApp |
| Retencja | Konto, aplikacja | **Aplikacja i program lojalnościowy „Carsy”, kod START100**, newsletter | Newsletter z rabatem, kody promocyjne | Konto, promocje (11 w CMS) |
| Footer | Lokalizacje (lotniska/miasta/Europa), Produkty, Pomoc, Prawne | CarFree / Oferta / Kontakt (wg celu) / Aplikacja / Social / Prawne / dane firmy | Dane firmy, Oferta, **Dokumenty wynajmu** (przewodniki zwrotu, zakres OC/AC, OWU), Dowiedz się więcej, Regulaminy, Social | Dane firmy, 3 grupy (jedna zawiera tekst jako link), miasta. **Regulaminy nie są wyeksponowane** |

Czego warto się nauczyć: od Sixt minimalnego headera, „Zarządzaj rezerwacją” bez logowania i wydzielonego B2B. Od CarFree liczbowego dowodu społecznego (ocena i liczba opinii) i sekcji „Ile kosztuje?”. Od Carnet menu z rozwijaną Ofertą i Flotą, stałego CTA w headerze, paska USP z linkami i grupy „Dokumenty wynajmu” w stopce. Przewagą MobiCars jest jawna tabela cen per auto: trzeba ją przenieść wyżej w lejku.

---

## 3. Rekomendacje

### 3.1 Menu główne

**Desktop** (maks. 6 pozycji i CTA):

| Pozycja | Zawartość (mega-menu lub dropdown, React Aria Menu/Popover) |
|---|---|
| Wynajem na dni | Osobowe, Dostawcze, Elektryczne, Na lotnisku, „Ceny od 79 zł/doba” |
| Wynajem na miesiące | Jak to działa, Cennik „od X zł/mies.”, Kalkulator/zapytanie, vs leasing |
| Flota | Klasy (Miejskie, Kompakt, SUV, Kombi, 7-os., Automat, Elektryczne, Dostawcze) i „Cała flota” (wg danych z API) |
| Lokalizacje | Miasta, Lotniska, Punkty lokalne (z CMS `city` i `local-page`) |
| Dla firm | Nowa strona B2B **[DECYZJA KLIENTA]** |
| Pomoc | FAQ, Dokumenty i warunki, Kontakt, Zarządzaj rezerwacją |
| Prawa strona | Telefon (ikona i numer), PL/EN, Konto, **CTA „Zarezerwuj”** (przewija do wyszukiwarki lub otwiera ją) |

Blog przenieść do stopki i do Pomocy (z menu głównego zniknie link generujący mało konwersji). Promocje jako badge lub infobar, a nie pozycja menu.

**Mobile:** sticky header 56–64 px: logo, ikona telefonu, przycisk „Zarezerwuj” (zawsze widoczny) i burger. Burger to pełnoekranowy dialog (React Aria Modal) z akordeonem tych samych 6 grup, a na dole: telefon z godzinami, „Zarządzaj rezerwacją”, język. Na podstronach ofertowych i kartach aut dolny sticky bar z ceną „od” i CTA „Sprawdź dostępność”.

### 3.2 Footer

| Kolumna | Linki |
|---|---|
| Oferta | Na dni, Na miesiące, Dla firm, Dostawcze, Elektryczne, Promocje, Carsharing, Sprzedaż aut |
| Lokalizacje | Top 6 miast i 6 lotnisk oraz „Wszystkie lokalizacje” (zamiast obecnych ~24 linków) |
| Pomoc | FAQ, Zarządzaj rezerwacją, Kontakt, Blog |
| Dokumenty i warunki | Standardowe Warunki Umowy, Regulamin rezerwacji, Pełnomocnictwo, Polityka prywatności, Cookies (dane już są w CMS `regulation`) |
| Kontakt | Infolinia i godziny, e-mail rezerwacje/B2B, adres, NIP/KRS, social |
| Pasek zaufania | Ocena Google ★ (liczba opinii), metody płatności (Tpay/BLIK/karta), © |

Tekst „Rezerwacje… 24 h/7” przenieść z grupy linków do bloku kontaktu. Jedno źródło prawdy dla nawigacji: `navigation`/`footer` albo `layout` (dziś oba). **[DECYZJA KLIENTA]**: który model zostaje (bez usuwania danych).

### 3.3 Homepage: kolejność sekcji

| # | Sekcja | Uzasadnienie biznesowe |
|---|---|---|
| 1 | **Hero z wyszukiwarką** (zakładki Na dni / Na miesiące, miejsce, daty) | Główny cel konwersji. **Na telefonie nad zgięciem: H1 z obietnicą, wyszukiwarka zwinięta do 1 pola „Gdzie i kiedy?”, CTA „Szukaj” i linia zaufania** |
| 2 | Linia zaufania tuż pod CTA: „★ 4,x Google · N opinii · bez kaucji* · anulacja 72 h” | Minimalizuje lęk przed rezerwacją przy pierwszym kontakcie. Na mobile musi zmieścić się nad zgięciem (1 linia) |
| 3 | Pasek USP (4 karty z przypisem i linkiem) | Odpowiada na J6 bez czytania tekstu SEO |
| 4 | **Popularne auta z ceną „od X zł/doba”** i „Rezerwuj” | Zakotwiczenie ceny; dane cenowe już są w API (tabela progów) |
| 5 | Na dni vs na miesiące (2 karty z ceną od i CTA) | Rozdziela dwa główne JTBD i daje wejście do najmu długoterminowego |
| 6 | **Opinie klientów** (ocena łączna i 3–6 aktualnych) | Dziś brak na home. Konkurencja eksponuje oceny |
| 7 | Jak to działa (3–4 kroki) | Już istnieje (H3 „Wskaż miejsce…”). Skrócić |
| 8 | Dla firm (teaser i CTA zapytania) | Nowy kanał przychodu, obecnie bez wejścia |
| 9 | Lokalizacje (miasta i lotniska, mapa lub lista) | SEO lokalne i J5 |
| 10 | FAQ (6–8 pytań: kaucja, km, wiek, zagranica, płatności, anulacja) z FAQ schema | Obsługa obiekcji i rich results |
| 11 | Blog (3 wpisy) | SEO i wsparcie decyzji. Na samym dole |
| – | Długi tekst SEO | Zwinąć do „Czytaj więcej” na dole albo przenieść na podstrony. Nie usuwać bez zgody SEO |

### 3.4 Luki

| Luka | Wpływ | Kto |
|---|---|---|
| Brak oceny Google (średnia i liczba) oraz nieaktualne opinie (ostatnie z 2025-10, ręcznie w CMS) | Zaufanie, CR | **[DECYZJA KLIENTA]**: źródło danych (Google Places API, widget lub ręcznie), zgoda na wyświetlanie |
| Brak cen „od” poza `<title>`; brak jednostki na karcie auta | CR, odbicia | Cena od z API jest możliwa technicznie. **[DECYZJA KLIENTA]**: która cena jest „od” (najniższy próg czy 1 dzień) |
| Najem na miesiące: brak cen, pakietów km, okresów; martwy kalkulator `#` | Utracone leady długoterminowe | **[DECYZJA KLIENTA]**: cennik/pakiety km/minimalny okres; formularz zapytania (dokąd idzie lead) |
| Brak strony B2B i formularza flotowego | Utracony segment | **[DECYZJA KLIENTA]**: oferta, rabaty, faktura, opiekun, e-mail B2B |
| Niespójne obietnice (kaucja, km, „30+ lokalizacji”, „9/10”) | Zaufanie, ryzyko UOKiK | **[DECYZJA KLIENTA]**: zatwierdzone brzmienie i przypisy |
| Brak czatu, WhatsApp, oddzwonienia; infolinia nie 24/7 | Konwersja telefoniczna, obsługa | **[DECYZJA KLIENTA]**: kanał i obsada |
| Brak „Zarządzaj rezerwacją” bez logowania | Obciążenie infolinii | Wymaga API RentCarSoft: **[DECYZJA KLIENTA i IT]** |
| Strony miast bez adresu, godzin, mapy, zdjęć punktu i opinii lokalnych | SEO lokalne, J5 | Dane punktów: **[DECYZJA KLIENTA]**; typ `service-point` jest gotowy, ale pusty |
| Strony „dostawcze” i „elektryczne” to sam hero | SEO, konwersja niszowa | Nowe treści: **[DECYZJA KLIENTA]** |
| Brak „O nas”, liczb firmy (flota, wiek aut, lata działalności) | Zaufanie | **[DECYZJA KLIENTA]**: liczby do publikacji |
| Infobar z treścią wakacyjną w listopadzie | Wiarygodność | Proces redakcyjny (klient) |
| EN poza sitemap; DE/UK w `messages/`, ale bez treści CMS | SEO międzynarodowe (turyści na lotniskach) | **[DECYZJA KLIENTA]**: zakres języków |
| Brak programu lojalnościowego, newslettera, aplikacji (konkurencja: CarFree) | Retencja | Strategiczne, poza zakresem redesignu |
| Duplikaty kart aut `/flota/*` i `/wynajem-na-miesiace/*` (32 modele) | Kanibalizacja SEO | Rekomendacja: canonical lub jedna karta z przełącznikiem dni/miesiące (do decyzji SEO) |
| Nieużywane komponenty CMS (`reservation-calc`, `card`, `image`, `social-media`, `blocks.*`) i 205 `divider` | Złożoność edycji | Scalić i ukryć po zgodzie; dane zostają |

### 3.5 KPI

| KPI | Definicja | Cel kierunkowy [SZACUNEK] |
|---|---|---|
| Search start rate | sesje z interakcją z wyszukiwarką / sesje na home i stronach ofert | +20% vs baseline |
| Search completion | kliknięcia „Szukaj” z kompletem danych / starty | > 70% |
| Search → wybór auta | sesje z wyborem auta / wyszukiwania z wynikami | baseline, potem +10% |
| Lejek checkoutu | auto › ochrona › dodatki › dane › płatność › potwierdzenie (drop-off per krok) | identyfikacja kroku z największym spadkiem |
| Booking CR | potwierdzone rezerwacje / sesje (osobno mobile i desktop) | mobile do poziomu desktopu |
| CTR CTA „Zarezerwuj” w headerze i sticky barze | kliknięcia / odsłony (mobile) | > 5% |
| CTR kart aut z ceną | kliknięcia „Rezerwuj” na kartach na home | baseline (dziś brak cen) |
| Leady długoterminowe i B2B | wysłane formularze zapytań / sesje na stronach | nowa metryka |
| Kontakt | kliknięcia tel:, mailto:, czat/WhatsApp (zdarzenia GA4) | monitorować przesunięcie z telefonu do online |
| Upsell | % rezerwacji z pakietem ochrony lub dodatkiem, średnia wartość rezerwacji | nie spaść po redesignie |
| Zaufanie i obiekcje | odsłony FAQ przed rezerwacją, rozwinięcia przypisów kaucja/km | spadek po wprowadzeniu jasnych warunków |
| SEO | ruch organiczny na strony miast/lotnisk, rich results FAQ | brak regresji, potem wzrost |

Pomiar: GA4/GTM są już na stronie (`GTM-WQVDBF7`, `G-0VVDPZBNJZ`, Google Ads `AW-953436824`, TikTok pixel). Trzeba zdefiniować zdarzenia: `search_start`, `search_submit`, `select_car`, `checkout_step`, `purchase`, `lead_submit`, `contact_click`. Baseline zebrać **przed** wdrożeniem. **[DECYZJA KLIENTA]**: dostęp do GA4 i zgoda na nowe zdarzenia.

---

## 4. Decyzje klienta (zbiorczo)

1. Ocena Google: źródło i sposób wyświetlania; aktualizacja opinii.
2. Definicja „ceny od” (dni i miesiące) oraz jej warunki.
3. Oferta na miesiące: cennik, pakiety km, minimalny okres; dokąd trafia lead z formularza.
4. Strona „Dla firm”: oferta, kontakt, formularz.
5. Brzmienie obietnic: kaucja, limit km, liczba lokalizacji, „9/10”.
6. Kanały kontaktu: czat, WhatsApp, oddzwonienie, godziny infolinii.
7. Dane punktów (adresy, godziny, zdjęcia) do `service-point`/`city`.
8. Treści dla stron dostawcze i elektryczne; „O nas” i liczby firmy.
9. Jeden model nawigacji w CMS (`navigation`/`footer` czy `layout`).
10. „Zarządzaj rezerwacją” bez logowania (zależność od API RentCarSoft).
11. Zakres językowy (EN w sitemap; DE/UK).
