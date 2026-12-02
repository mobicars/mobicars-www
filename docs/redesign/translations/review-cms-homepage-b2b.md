# Przegląd redakcyjny DE i UK: strona główna i strona dla firm

Data: 2026-11-13. Zakres: http://localhost:3000/de, /uk, /de/fuer-unternehmen, /uk/dlya-biznesu (tekst widoczny, meta, JSON-LD FAQ, teksty statusu formularza z payloadu RSC). Źródło znaczenia: /pl, /pl/dla-firm, /en, /en/for-business oraz de-cms.md, uk-cms.md, copy.md i copy-2.md. Niczego nie zmieniano w CMS ani w kodzie.

Liczba uwag: DE strona główna 12, DE dla firm 17, UK strona główna 17, UK dla firm 11.

## Błędy krytyczne

**Kaucja: OK.** Na żadnej z czterech stron nie ma zastrzeżeń przy kaucji. Sprawdzono widoczny tekst, meta, JSON-LD i payload. Wszędzie jest „ohne Kaution” / „без застави”. „зазвичай” występuje tylko w wierszach o leasingu w tabeli porównania i jest tam poprawne.

**Ryzyko poza stroną (nie na produkcji):** de-cms.md nadal zawiera stare wersje z zastrzeżeniami. Jeśli ktoś wklei je ponownie do CMS, złamie decyzję klienta:
- wiersz 339 `faq.4.a` – „Grundsätzlich nicht. In den … beschriebenen Fällen können wir eine Kaution erheben …”,
- wiersz 333 `faq.1.a` – kaucja dla sp. z o.o. z kapitałem poniżej 30 000 zł.

Na stronie jest już poprawna wersja („Nein. Wir vermieten ohne Kaution – auch an Unternehmen.”). Dokument trzeba poprawić albo oznaczyć jako nieaktualny w tych dwóch wierszach.

### DE
1. **Dla firm, karta scenariusza „Projekte”, tytuł:** „Für Projekt oder Dienstreise (tageweise)” – brak rodzajnika i liczby mnogiej. Poprawnie: „Für Projekte oder Dienstreisen (tageweise)”.
2. **Dla firm, „Transporter und Kleinbusse”, punkt:** „Transporter und Kleinbusse bis 9 Sitzplätze” – błąd gramatyczny. Poprawnie: „mit bis zu 9 Sitzplätzen”.
3. **Dla firm, „Saisonflotte”, opis:** „wir bestätigen Verfügbarkeit der Klassen und Abholort” – brakuje rodzajników.
4. **Dla firm, krok 3 procesu i FAQ 2:** „unterschrieben mit qualifizierter elektronischer Signatur oder polnischem Profil Zaufany” – zdanie składniowo rozbite. Do tego Profil Zaufany to konto, a nie podpis (podpis to „Podpis Zaufany”).
5. **Dla firm, „Saisonflotte”, punkt:** „Eine Kontaktperson auf Ihrer Seite (Bevollmächtigter)” – zmiana sensu. PL „reprezentant” oznacza osobę reprezentującą firmę. „Bevollmächtigter” to pełnomocnik, a w następnym punkcie są „Bevollmächtigte Fahrer”, co myli role.
6. **Karty floty (obie strony, i18n/kod):** „A-Klasse”, „B-Klasse”, „C-Klasse” to dla Niemca nazwy modeli Mercedesa („A-Klasse Toyota Aygo”). To wprowadza w błąd. Poprawnie: „Klasse A”, „Klasse B”, „Klasse B+ Cross”, „Klasse C”.

### UK
1. **Waluta niespójna (twarda zasada):** teksty z CMS używają „zł” (title „від 89 zł за добу”, FAQ „щонайменше 100 zł”, B2B FAQ „0 zł”), a karty floty „PLN” („від 89 PLN / доба”, „від 1 900 PLN / міс.”). Trzeba wybrać jedną formę: albo zmienić formatter Intl dla `uk` na symbol „zł”, albo przepisać teksty CMS na „PLN”.
2. **Strona główna, FAQ „Як і коли я плачу?”:** „Після оплати бронювання підтверджене.” – zła forma. Poprawnie: „Після оплати бронювання буде підтверджено.”
3. **Dla firm, FAQ „Що робити, якщо авто зламається…”:** „не пізніше ніж протягом години” – konstrukcja nielogiczna. Poprawnie: „не пізніше ніж через годину”.
4. **Dla firm, zakładka scenariusza:** „Вантажні й мікроавтобуси” – przymiotnik bez rzeczownika obok rzeczownika, niegramatyczne. Do tego „вантажні” sugeruje ciężarówki, a chodzi o auta dostawcze (patrz tabele).

### Do wiadomości (PL, poza zakresem DE/UK)
- Tytuł PL ma „od 79 zł”, a najtańsza klasa we flocie to 89 zł. DE i EN mają „ab 89 PLN / from PLN 89”. Źródło PL jest tu niespójne.

---

## DE – strona główna (/de)

| Miejsce (sekcja/pole) | Obecny tekst | Proponowany tekst | Powód |
|---|---|---|---|
| Meta description | … Neue Autos an über 30 Standorten – Abholung am Flughafen, am Bahnhof oder an Ihrer Adresse. | … Neue Autos an über 30 Standorten – Abholung am Flughafen oder Bahnhof oder Zustellung an Ihre Adresse. | błąd logiczny: klient nie „odbiera” auta pod własnym adresem, my je podstawiamy (tak już stoi w hero) |
| FAQ 1 (kaucja), link | Alle Mietregeln finden Sie in unseren **AGB** (auf Englisch). | Alle Mietregeln finden Sie in unseren **Buchungsbedingungen** (auf Englisch). | terminologia: link prowadzi do /en/documents/regulations, który w stopce i w de-cms.md nazywa się „Buchungsbedingungen”. „AGB” kojarzy się z Allgemeine Mietbedingungen |
| FAQ 2 (kilometry) | … gilt ein Limit von 400 km pro Tag, berechnet für die gesamte Mietdauer. | … gilt ein Limit von 400 km pro Tag, das über die gesamte Mietdauer zusammengerechnet wird. | sens niejasny: PL „liczony łącznie dla całego wynajmu” oznacza pulę kilometrów |
| FAQ 3 (ubezpieczenie) | Ein höheres Paket senkt Ihre Selbstbeteiligung, einige enthalten ein Ersatzfahrzeug. | Ein höheres Paket senkt Ihre Selbstbeteiligung; einige Pakete enthalten zusätzlich ein Ersatzfahrzeug. | styl: zdania złączone przecinkiem, niejasny podmiot „einige” |
| FAQ 4 (dokumenty) | Bei der Abholung zeigen Sie Personalausweis oder Reisepass sowie Ihren Führerschein. | Bei der Abholung legen Sie Ihren Personalausweis oder Reisepass sowie Ihren Führerschein vor. | idiomatyka: dokumenty się „vorlegen”, a „zeigen Sie” brzmi jak polecenie bez dopełnienia |
| FAQ 4 (dokumenty) | Für einen Führerschein von außerhalb der EU und des Wiener Übereinkommens brauchen Sie einen internationalen Führerschein. | Wurde Ihr Führerschein außerhalb der EU in einem Staat ausgestellt, der dem Wiener Übereinkommen über den Straßenverkehr nicht beigetreten ist, brauchen Sie zusätzlich einen internationalen Führerschein. | precyzja: „außerhalb … des Wiener Übereinkommens” to skrót myślowy; IDP jest potrzebne obok prawa jazdy |
| FAQ 4 (dokumenty) | Wenn Sie für ein Unternehmen mieten und es laut KRS oder CEIDG nicht vertreten, … | Wenn Sie für ein Unternehmen mieten und laut KRS oder CEIDG (polnische Register) nicht vertretungsberechtigt sind, … | terminologia, spójnie z FAQ na stronie dla firm |
| FAQ 5 (odbiór) | … den Zustand des Autos im elektronischen Protokoll fest … | … den Zustand des Autos im elektronischen Übergabeprotokoll fest … | terminologia branżowa |
| Tekst SEO, akapit 4 | Langzeitmiete bedeutet eine monatliche Rate, die … enthält. … Unternehmen erhalten eine Rechnung mit Mehrwertsteuer … | Bei der Langzeitmiete zahlen Sie eine monatliche Rate, die … enthält. … Unternehmen erhalten eine Rechnung mit ausgewiesener MwSt. … | styl („Miete bedeutet eine Rate” to kalka); spójność z „Rechnung mit MwSt.” na stronie dla firm |
| Stopka, dokumenty | Cookies (auf Englisch) | Cookie-Richtlinie (auf Englisch) | terminologia: nazwa z zatwierdzonego de-cms.md, spójna z „Datenschutzerklärung” |
| Wybór lokalizacji (kod/RCS) | Nagłówki grup: „Katowice”, „Kraków”, „Wrocław”, „Poznań”, „Łódź”, „Warszawa”; pozycje: „Kattowitz – …”, „Krakau – …”, „Breslau – …” | Jedna konwencja w nagłówkach i pozycjach (np. „Warschau”, „Krakau” … albo wszędzie nazwy polskie) | spójność; dodatkowo zdublowany typ: „Warschau – Büro, Górczewska 53 (…) (Büro)”, „Legionowo – Büro, Bahnhof (Bahnhof)” |
| Karty floty (i18n) | A-Klasse / B-Klasse / B+-Cross-Klasse, Automatik / C-Klasse | Klasse A / Klasse B / Klasse B+ Cross, Automatik / Klasse C | krytyczne: myli się z modelami Mercedesa |

## DE – dla firm (/de/fuer-unternehmen)

| Miejsce (sekcja/pole) | Obecny tekst | Proponowany tekst | Powód |
|---|---|---|---|
| Hero, lead | … Sie erhalten eine Rechnung mit MwSt. und einen Ansprechpartner für alles. | … Sie erhalten eine Rechnung mit MwSt. und einen zentralen Ansprechpartner. | „für alles” to obietnica szersza niż PL „jedno miejsce kontaktu” |
| „Dlaczego”, karta 4 | Ein Firmenwagen in der Werkstatt legt einen Mitarbeitenden lahm. | Steht der Firmenwagen in der Werkstatt, fällt ein Mitarbeitender aus. | idiomatyka: „lahmlegen” mówi się o systemach, nie o ludziach |
| „Dlaczego”, karta 5 | Die Buchhaltung will Ordnung. | Die Buchhaltung braucht saubere Belege. | styl; zgubiony sens PL „porządek w dokumentach” |
| Scenariusz „Projekte”, tytuł | Für Projekt oder Dienstreise (tageweise) | Für Projekte oder Dienstreisen (tageweise) | krytyczne, gramatyka |
| Scenariusz „Projekte”, opis | … und holen das Auto im Büro, am Flughafen oder an Ihrer Adresse ab. | … und holen das Auto im Büro oder am Flughafen ab – oder wir bringen es an Ihre Adresse. | błąd logiczny (podstawienie, nie odbiór) |
| Scenariusz „Saisonflotte”, opis | … wir bestätigen Verfügbarkeit der Klassen und Abholort. | … wir bestätigen die Verfügbarkeit der Fahrzeugklassen und den Abholort. | krytyczne, gramatyka (rodzajniki) |
| Scenariusz „Saisonflotte”, punkt | Eine Kontaktperson auf Ihrer Seite (Bevollmächtigter) | Eine Kontaktperson auf Ihrer Seite (Vertreter des Unternehmens) | krytyczne, sens: reprezentant ≠ pełnomocnik, myli się z „Bevollmächtigte Fahrer” |
| Scenariusz „Transporter”, punkt | Transporter und Kleinbusse bis 9 Sitzplätze | Transporter und Kleinbusse mit bis zu 9 Sitzplätzen | krytyczne, gramatyka |
| Proces, krok 3 | … unterschrieben mit qualifizierter elektronischer Signatur oder polnischem Profil Zaufany. | … unterschrieben mit qualifizierter elektronischer Signatur oder mit dem polnischen Podpis Zaufany (Vertrauenssignatur über Profil Zaufany). | krytyczne: gramatyka i termin |
| FAQ 2 (kto odbiera) | … oder Profil Zaufany. | … oder mit dem polnischen Podpis Zaufany (über Profil Zaufany). | jw., spójnie z krokiem 3 |
| Proces, krok 5 | … Zusatzgebühren regeln die Allgemeinen Mietbedingungen. | … Zusatzgebühren regeln unsere Allgemeinen Mietbedingungen (auf Englisch). | zasada dokumentów z de-cms.md: brak dopisku „(auf Englisch)” (i linku, który zakłada dokument) |
| Tabela porównania, leasing / utrata wartości | abhängig von der Übernahme | abhängig von der Kaufoption am Laufzeitende | terminologia leasingowa (PL „wykup”) |
| Nagłówek opinii | Prüfen Sie uns, bevor Sie unterschreiben | Überzeugen Sie sich, bevor Sie unterschreiben | styl: „uns prüfen” brzmi jak kontrola urzędowa |
| FAQ 4 (kaucja), link + JSON-LD | Alle Mietbedingungen finden Sie in unseren AGB. | Alle Mietbedingungen finden Sie in unseren Buchungsbedingungen (auf Englisch). | terminologia (link do /en/documents/regulations), brak „(auf Englisch)”, spójność ze stroną główną |
| FAQ 5 (rata) | … Mehrkilometer kosten den Satz aus dem Angebot. | … Mehrkilometer werden zum im Angebot genannten Satz berechnet. | styl |
| FAQ 6 (awaria) | In Polen stellen wir innerhalb von 12 Stunden ein Ersatzfahrzeug – … Die Selbstbeteiligung hängt vom Paket ab: bei Premium beträgt sie 0 PLN. | In Polen stellen wir innerhalb von 12 Stunden ein Ersatzfahrzeug bereit – … Die Selbstbeteiligung hängt vom Paket ab: im Premium-Paket beträgt sie 0 PLN. | gramatyka („stellen” bez „bereit/zur Verfügung”), precyzja |
| Formularz: pole NIP / sukces | Steuernummer (NIP) (optional) / Vielen Dank, Ihre Anfrage ist da | NIP – polnische Steuernummer (optional) / Vielen Dank – Ihre Anfrage ist bei uns eingegangen | podwójny nawias; tytuł sukcesu zbyt potoczny w B2B |

Bez uwag (sprawdzone): „Lieber telefonieren?”, etykiety zakładek (Projekte, Monatsmiete, Saisonflotte, Transporter und Kleinbusse, Ersatzfahrzeug, Neue Mitarbeitende), meta title i description, successText, kaucja w FAQ.

## UK – strona główna (/uk)

| Miejsce (sekcja/pole) | Obecny tekst | Proponowany tekst | Powód |
|---|---|---|---|
| Waluta (CMS i karty floty) | „від 89 zł за добу”, „100 zł” vs „від 89 PLN / доба”, „від 1 900 PLN / міс.” | jedna forma na całej stronie („zł” zgodnie z uk-cms.md albo wszędzie „PLN”) | krytyczne: twarda zasada spójności waluty |
| Skip link (i18n) | Перейти до змісту | Перейти до основного вмісту | „зміст” to spis treści |
| Zakładki wyszukiwarki, stopka, tekst SEO, stopka „o nas” | На дні / На місяці / Оренда на місяці / „подобово й на місяці” | Подобово / Помісячно / Оренда помісячно / „подобово й помісячно” | kalka z PL; niespójne z eyebrow „Подобово й помісячно” |
| Meta description + hero lead | … заберіть авто в аеропорту, на вокзалі або за своєю адресою. | … заберіть авто в аеропорту чи на вокзалі — або ми подамо його за вашою адресою. | błąd logiczny (podstawienie); zgodnie z „Ми подамо авто” w SEO |
| FAQ 1 (kaucja), link | … описані в правилах (англійською мовою). | … описані в правилах бронювання (англійською мовою). | terminologia: nazwa jak w stopce („Правила бронювання”); B2B ma „регламенті”, trzeba ujednolicić |
| FAQ 2, 3, 8, tekst SEO 3 | „ви вибираєте в бронюванні”, „який ви виберете в бронюванні”, „У бронюванні виберіть зону”, „ви бачите в бронюванні” | „під час бронювання” (np. „ліміт пробігу ви обираєте під час бронювання”) | kalka z PL „w rezerwacji” |
| FAQ 2 (kilometry) | Під час оренди на місяці ліміт пробігу ви вибираєте в бронюванні. | У разі помісячної оренди ліміт пробігу ви обираєте під час бронювання. | styl, jw. |
| FAQ 3 (ubezpieczenie) | Кожне авто має страхування OC, AC, NNW та Assistance. | Кожне авто має страхування OC (цивільна відповідальність), AC (автокаско), NNW (від нещасних випадків) та Assistance. | polskie skróty są nieczytelne dla odbiorcy UK; wystarczy rozwinięcie przy pierwszym użyciu w FAQ |
| FAQ 4 (dokumenty) | Для посвідчення, виданого поза ЄС і поза Віденською конвенцією, потрібне міжнародне водійське посвідчення. | Якщо посвідчення видане поза ЄС у країні, яка не є учасницею Віденської конвенції про дорожній рух, потрібне ще й міжнародне водійське посвідчення. | precyzja |
| FAQ 4 (dokumenty) | … і не представляєте її згідно з KRS або CEIDG … | … і не маєте права представляти її згідно з KRS або CEIDG … | jasność sensu (uprawnienie do reprezentacji) |
| FAQ 5 (odbiór) | … фіксуєте стан авто в електронному протоколі … | … фіксуєте стан авто в електронному акті приймання-передачі … | terminologia |
| FAQ 6 (rezygnacja) | Зміну дати або місця узгодьте з гарячою лінією: … | Зміну дати або місця узгодьте через гарячу лінію: … | styl |
| FAQ 7 (płatność) | Після оплати бронювання підтверджене. | Після оплати бронювання буде підтверджено. | krytyczne, gramatyka |
| FAQ 8 (zagranica) | Так, за нашою згодою та за плату згідно з прайсом. … Виїзд … заборонений. | Так, за нашою згодою та за плату згідно з прейскурантом. … Виїзд … заборонено. | rejestr („прайс” potoczne); spójnie z B2B „заборонено” |
| Tekst SEO, akapit 2 | … Познань-Лавиця, Лодзь і Ряшів-Ясьонка. | … Познань-Лавіца, Лодзь і Жешув-Ясьонка. | niespójność z listą lokalizacji („аеропорт Лавіца”, „Жешув”) |
| Kategorie floty, stopka, nawigacja | Вантажні / Вантажні авто | Фургони | terminologia: „вантажні авто” to ciężarówki, PL „dostawcze” to vany (SEO ma poprawnie „вантажні фургони”) |
| Stopka, dokumenty | Cookies (англійською мовою) | Політика cookies (англійською мовою) | terminologia, spójnie z „Політика конфіденційності” |

Uwaga do kodu/RCS (poza tabelą): w wyborze lokalizacji nagłówki grup są po polsku („Katowice”, „Rzeszów”), a pozycje po ukraińsku („Катовіце – …”, „Жешув – …”). Typ jest dublowany i pisany wielką literą („аеропорт Баліце (Аеропорт)”), tak samo jak w DE.

## UK – dla firm (/uk/dlya-biznesu)

| Miejsce (sekcja/pole) | Obecny tekst | Proponowany tekst | Powód |
|---|---|---|---|
| Hero, lead | Страхування, сервіс і шини — на нашому боці, … | Страхування, сервіс і шини ми беремо на себе, … | kalka z PL „po naszej stronie” |
| Nagłówek scenariuszy | Виберіть формат, який пасує вашій роботі | Виберіть формат, який підходить для вашої роботи | „пасує” to regionalizm, potoczne |
| Zakładka scenariusza + tytuł + punkt + formularz | Вантажні й мікроавтобуси / Вантажні авто й мікроавтобуси (до 9 місць) / opcja „Вантажні” | Фургони й мікроавтобуси / Фургони та мікроавтобуси до 9 місць / Фургони | krytyczne: zakładka niegramatyczna; termin „вантажні” = ciężarówki |
| Scenariusz „Вантажні”, opis + title | Подобово або на місяці, як і легкові авто. / title „… на місяці …” | Подобово або помісячно — так само, як легкові авто. / „… помісячно …” | kalka, spójność |
| Proces, krok 5 | … додаткові платежі визначені в Стандартних умовах договору. | … додаткові платежі визначені у Стандартних умовах договору (англійською мовою). | zasada dokumentów z uk-cms.md |
| Tabela porównania | „зазвичай на боці компанії, якщо не придбати пакет” / „на нашому боці” / „на боці компанії” | „зазвичай за рахунок компанії, якщо не придбано сервісний пакет” / „беремо на себе” / „за рахунок компанії” | kalka „po stronie”; niegramatyczny bezokolicznik „якщо не придбати” |
| FAQ 4 (kaucja), link + JSON-LD | Ні. Ми здаємо авто без застави – також компаніям. Усі умови оренди описані в регламенті. | Ні. Ми здаємо авто без застави — і компаніям також. Усі умови оренди описані в правилах бронювання (англійською мовою). | spójność terminu ze stroną główną i stopką; brak dopisku o języku; półpauza zamiast pauzy (zasada uk-cms.md) |
| FAQ 5, pytanie | Що входить у щомісячний платіж за оренду на місяці? | Що входить у щомісячний платіж? | tautologia |
| FAQ 6 (awaria) | Повідомте нас одразу, не пізніше ніж протягом години. | Повідомте нас одразу — не пізніше ніж через годину. | krytyczne, gramatyka/logika |
| FAQ 6 (awaria) | Власна участь у збитках залежить від пакета: у Premium вона становить 0 zł. | Франшиза залежить від пакета: у пакеті Premium вона становить 0 zł. | terminologia ubezpieczeniowa (франшиза) |
| Formularz, pole NIP | Податковий номер (NIP) (необов’язково) / Допоможе швидше підготувати пропозицію та рахунок. | NIP — польський податковий номер (необов’язково) / Допоможе швидше підготувати пропозицію та фактуру. | podwójny nawias; spójność z „фактура VAT” |

Bez uwag (sprawdzone): „Бажаєте поговорити?”, teksty sukcesu („Дякуємо, запит отримано” + successText), karty „dlaczego” (poza wymienionymi), meta description, FAQ 1–3 i 7–8.

---

## Weryfikacja 2 (po wpisaniu uwag w CMS)

Stan pobrany ponownie z localhost:3000 (/de, /uk, /de/fuer-unternehmen, /uk/dlya-biznesu), 2026-11-13. Niczego nie zmieniano.

### OK – wprowadzone poprawnie

**DE, strona główna**
- meta description,
- „Buchungsbedingungen (auf Englisch)” w FAQ 1,
- FAQ 2 („zusammengerechnet”), FAQ 3, FAQ 4 (trzy poprawki), FAQ 5 („Übergabeprotokoll”),
- tekst SEO, akapit 4,
- „Cookie-Richtlinie (auf Englisch)”,
- krok 3 „Im Büro oder am Flughafen – oder wir bringen das Auto zu Ihrer Adresse.”

**DE, dla firm**
- hero („zentralen Ansprechpartner”), karty 4 i 5,
- „Für Projekte oder Dienstreisen”, opis scenariusza Projekte,
- Saisonflotte (rodzajniki), „(Vertreter des Unternehmens)”, „mit bis zu 9 Sitzplätzen”,
- FAQ 2 „mit dem polnischen Podpis Zaufany (über Profil Zaufany)”,
- krok 4, krok 5 „(auf Englisch)”,
- „Kaufoption am Laufzeitende”, „Überzeugen Sie sich …”,
- FAQ 4 „Buchungsbedingungen (auf Englisch)” (także w JSON-LD), FAQ 5, FAQ 6,
- successTitle „Vielen Dank – Ihre Anfrage ist bei uns eingegangen”.

**UK, strona główna**
- „Подобово / Помісячно” w zakładkach, stopce i tekście SEO,
- „доставимо авто за вашою адресою” w hero i w kroku 3,
- „правилах бронювання (англійською мовою)”,
- FAQ 2–8: „під час бронювання”, rozwinięcia OC/AC/NNW, Віденська конвенція, „маєте права представляти”, акт приймання-передачі, „через гарячу лінію”, „буде підтверджено”, прейскурант, „заборонено”,
- „Лавіца”, „Жешув”,
- „Політика cookies”,
- kategorie floty „Фургони”,
- waluta „PLN” w tekstach CMS (nie zostało żadne „zł”; karty floty też mają PLN).

**UK, dla firm**
- title i description „помісячно”,
- „беремо на себе”, „підходить для вашої роботи”,
- „Помісячно” i „Фургони й мікроавтобуси” w zakładkach,
- scenariusz Фургони, „доставимо авто” w scenariuszu i w kroku 4,
- krok 5 „(англійською мовою)”,
- tabela porównania („за рахунок компанії”, „якщо не придбано сервісний пакет”, „Помісячна оренда”),
- FAQ 4 („— і компаніям також”, „правилах бронювання (англійською мовою)”), FAQ 5, FAQ 6 („через годину”, „Франшиза”, „0 PLN”),
- opcja formularza „Фургони”.

### Do poprawy

**DE**
1. **Title strony głównej:** „Mietwagen Polen & Warschau ohne Kaution | ab 79 PLN/Tag”. To regresja: najtańsza klasa we flocie kosztuje 89 PLN. Poprawnie: „Mietwagen Polen & Warschau ohne Kaution | ab 89 PLN/Tag”. Wersję 79 zostawić tylko wtedy, gdy biznes potwierdzi tę cenę i zmieni się flota.
2. **Dla firm, krok 3 (limit 200 znaków).** Obecny tekst: „Vollmacht nach unserer Vorlage, qualifiziert elektronisch oder mit dem polnischen Podpis Zaufany signiert. Den Vertrag unterschreiben Sie vor der Abholung elektronisch.” Drugie zdanie zmienia sens: w PL jest „możesz podpisać”, czyli możliwość, a nie obowiązek. Pierwsze jest poprawne, ale ciężkie.
   - Proponowane brzmienie (194 znaki): **„Vollmacht nach unserer Vorlage, signiert mit qualifizierter elektronischer Signatur oder dem polnischen Podpis Zaufany. Den Vertrag können Sie schon vor der Abholung elektronisch unterschreiben.”**
   - Wariant minimalny, jeśli pierwsze zdanie ma zostać: „… Den Vertrag können Sie vor der Abholung elektronisch unterschreiben.”
3. **Stopka, tekst „o nas” (obie strony DE).** Obecnie: „… – mit Abholung am Flughafen oder am Bahnhof, oder wir bringen das Auto zu Ihrer Adresse.” Konstrukcje są pomieszane (rzeczownik i zdanie) i stoi zbędny przecinek przed „oder”. Poprawnie: „… – mit Abholung am Flughafen oder Bahnhof oder Zustellung an Ihre Adresse.”
4. **Formularz B2B, pole NIP – niewprowadzone.** Obecnie: „Steuernummer (NIP) (optional)”. Poprawnie: „NIP – polnische Steuernummer (optional)”.
5. **Kod / i18n – niewprowadzone (poza CMS):**
   - klasy floty „A-Klasse / B-Klasse / B+-Cross-Klasse / C-Klasse” → „Klasse A / Klasse B / Klasse B+ Cross / Klasse C”,
   - nagłówki grup lokalizacji po polsku („Katowice”, „Kraków” …), a pozycje po niemiecku.
6. **Nowa sekcja lokalizacji (kod/RCS, pojawiła się po pierwszym przeglądzie):**
   - licznik „23 Abholorte” stoi w sprzeczności z „Über 30 Standorte” (twarda zasada „ponad 30 lokalizacji”). Trzeba zmienić etykietę albo sposób liczenia, np. „23 Abholstellen” obok „über 30 Standorte inkl. Zustellung”, po uzgodnieniu z biznesem;
   - opisy z RCS są nieprzetłumaczone, po polsku: „Parking P2 - wjazd obok Renaissance Hotel”, „Parking przed terminalem”, „Garaż podziemny/ naziemny osiedla”, „róg ul. Górczewskiej i al. Prymasa Tysiąclecia”, „Parking od ul. Emilii Plater / Tunelowej”.

**UK**
1. **Title strony głównej:** „… | від 79 PLN за добу”. Ta sama regresja co w DE. Poprawnie: „Оренда авто в Польщі та Варшаві без застави | від 89 PLN за добу”.
2. **Meta description strony głównej.** Obecnie: „… заберіть авто в аеропорту чи на вокзалі або ми доставимо авто за вашою адресою.” Brakuje pauzy, jaką ma hero, i „авто” powtarza się dwa razy. Poprawnie: „… заберіть авто в аеропорту чи на вокзалі — або ми доставимо його за вашою адресою.”
3. **Stopka, tekst „o nas” (obie strony UK).** Obecnie: „… — з отриманням в аеропорту чи на вокзалі, або доставимо авто за вашою адресою.” Konstrukcje są pomieszane (rzeczownik i czasownik) i stoi zbędny przecinek przed „або”. Poprawnie: „… — з отриманням авто в аеропорту чи на вокзалі або з доставкою за вашою адресою.”
4. **Dla firm, lead w hero.** Obecnie: „Орендуйте одне авто на проєкт або кілька — на місяці.” Zostało „на місяці”. Poprawnie: „Орендуйте одне авто на проєкт або кілька авто помісячно.”
5. **Nawigacja w stopce (obie strony).** Obecnie: „Вантажні авто”. Poprawnie: „Фургони”.
6. **Formularz B2B, pole NIP – niewprowadzone.** Obecnie: „Податковий номер (NIP) (необов’язково)” i „Допоможе швидше підготувати пропозицію та рахунок.” Poprawnie: „NIP — польський податковий номер (необов’язково)” i „Допоможе швидше підготувати пропозицію та фактуру.”
7. **Kod / i18n – niewprowadzone (poza CMS):**
   - skip link „Перейти до змісту” → „Перейти до основного вмісту”,
   - nagłówki grup lokalizacji po polsku,
   - zdublowany typ z wielką literą: „аеропорт Баліце (Аеропорт)”.
8. **Nowa sekcja lokalizacji (kod/RCS):** te same problemy co w DE. Licznik „23 пункти видачі” stoi w sprzeczności z „понад 30 локацій”, a opisy parkingów są po polsku.
