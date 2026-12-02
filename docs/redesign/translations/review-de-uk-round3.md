# Weryfikacja DE / UK – runda 3

Data: 2026-11-13 · Źródło: http://localhost:3000 (tryb podglądu CMS, cache wyłączony) · Odniesienie znaczeniowe: EN + PL.
Zakres: 16 stron DE/UK (`<title>`, meta description, widoczny tekst `<main>`), menu i stopka na `/de` i `/uk`, hreflang/canonical. Nic nie zmieniałem w CMS ani w kodzie.

Strony z flotą (`/flotte`, `/avtopark`, transportery, elektryki) renderują listę aut po stronie klienta. Nazwy segmentów, typy nadwozia i teksty kart sprawdziłem w danych RSC strony.

---

## 1. Błędy krytyczne

**Brak.** Twarde zasady klienta są spełnione na wszystkich 16 stronach oraz w menu i stopce:

- „ohne Kaution” / „без застави” występuje zawsze dosłownie. Nigdzie nie ma „in der Regel”, „grundsätzlich”, „normalerweise”, „як правило” ani „зазвичай”.
- Zaliczka to konsekwentnie „Anzahlung” / „передоплата”. „Kaution” / „застава” pojawia się wyłącznie w znaczeniu kaucji (zawsze z przeczeniem).
- Waluta wszędzie to PLN (brak „zł”, „€”, „EUR”).
- DE używa formy „Sie”: nie znalazłem małego „sie/ihr” w funkcji grzecznościowej.
- UK używa „ви” małą literą. „Ви”, „Вам” i „Ваш” wielką literą stoją tylko na początku zdania. Nie znalazłem rusycyzmów („являється”, „на протязі”, „слідуючий”, „в залежності” itp.).
- Tłumaczenia nie dodają obietnic, których nie ma w EN/PL.
- hreflang (pl/en/de/uk/x-default) i canonical są poprawne na wszystkich sprawdzonych parach stron.

### Najważniejsze uwagi niekrytyczne (do poprawy przed publikacją)

1. **DE „langfristige Miete” zamiast „Langzeitmiete”** (`/de/monatsmiete`, `/de/tagesmiete`). „Langzeitmiete” to standardowy termin branżowy i fraza SEO. Strona główna `/de` już go używa, więc teraz serwis jest niespójny.
2. **DE: „Monatsmiete” jako tytuł/H1 bez słowa „Auto”.** W niemieckim „Monatsmiete” kojarzy się przede wszystkim z czynszem za mieszkanie. Do `<title>` i H1 warto dodać „Auto”.
3. **FAQ DE/UK pomija CEIDG.** PL podaje „KRS lub CEIDG”, EN i za nim DE/UK tylko KRS. Strona główna DE/UK ma już „KRS oder CEIDG” / „KRS або CEIDG”, więc FAQ jest z nią niespójne. Brak dotyczy jednoosobowych działalności, więc to luka merytoryczna. Najlepiej poprawić też EN.
4. **Polski alt obrazka na `/de` i `/uk`:** „Trzy samochody MG4 z floty MobiCars na parkingu” (tak samo na `/en`). Alt powinien być w języku strony.
5. **Strony transporterów i elektryków DE/UK:** H1 i H2 są identyczne albo prawie identyczne. Treść jest bardzo krótka (tak samo w EN/PL). Meta description pomija konkrety z EN (L3H2/L4H2, skrzynia; MG4 ~350 km, przenośna ładowarka).

---

## 2. Uwagi per strona

### /de/tagesmiete (3)

| Miejsce | Obecny tekst | Propozycja | Powód |
|---|---|---|---|
| Sekcja „Tageweise oder langfristig mieten?”, akapit 2 | „…bieten wir außerdem mittelfristige Mieten (für mehrere Wochen oder Monate) und langfristige Automieten an.” | „…bieten wir außerdem mittelfristige Mieten (für mehrere Wochen oder Monate) und Langzeitmieten an.” | Ustalony termin branżowy i fraza SEO. Spójne ze stroną główną. |
| H2 tej sekcji | „Tageweise oder langfristig mieten?” | „Tagesmiete oder Langzeitmiete?” (opcjonalnie) | Spójność terminologii, lepsze słowo kluczowe. |
| „Welche Dokumente…”, punkt Führerschein | „…wir akzeptieren internationale Dokumente.” | „…wir akzeptieren auch ausländische Führerscheine.” | „Internationale Dokumente” jest niejasne (EN ma ten sam skrót). Chodzi o zagraniczne prawo jazdy (zasady w FAQ: UE / konwencja wiedeńska / IDP). |

### /uk/orenda-podobovo (1)

| Miejsce | Obecny tekst | Propozycja | Powód |
|---|---|---|---|
| „Які документи потрібні…”, punkt посвідчення водія | „…ми приймаємо міжнародні документи.” | „…ми приймаємо й іноземні посвідчення водія.” | To samo co w DE: precyzyjniej i zgodnie z FAQ. |

Poza tym tekst jest bardzo dobry: naturalny, terminologia spójna („передоплата”, „пакети захисту”, „гаряча лінія”).

### /de/monatsmiete (3)

| Miejsce | Obecny tekst | Propozycja | Powód |
|---|---|---|---|
| `<title>` + H1 | „Monatsmiete – Auto im Abo \| MobiCars” / H1 „Monatsmiete” | `<title>`: „Auto monatlich mieten – Auto-Abo \| MobiCars”; H1: „Auto-Monatsmiete” lub „Auto monatlich mieten” | „Monatsmiete” bez „Auto” = czynsz za mieszkanie (słaba intencja SEO). Sens bez zmian (EN: „Monthly car rental – car subscription”). |
| Lista opcji „MobiCars bietet verschiedene Mietoptionen” | „Langfristige Miete – die beste Wahl für Unternehmen…” | „Langzeitmiete – die beste Wahl für Unternehmen…” | Termin branżowy, spójność z `/de`. „Kurzzeitmiete” jest już użyte poprawnie. |
| H2 + akapit „Vorteile der langfristigen Miete” | „Vorteile der langfristigen Miete – für anspruchsvolle Kunden” / „Mit einer langfristigen Miete bei MobiCars…” | „Vorteile der Langzeitmiete – für anspruchsvolle Kunden” / „Mit einer Langzeitmiete bei MobiCars…” | j.w. Zwroty czasownikowe „sich langfristig binden” zostają, są poprawne. |

Pozostałe sformułowania są dobre: „Sonderzahlung” (leasing), „Haftpflicht- und Vollkaskoversicherung”, „Anzahlung leisten”, „Mitarbeitenden”.

### /uk/orenda-pomisyachno (2)

| Miejsce | Obecny tekst | Propozycja | Powód |
|---|---|---|---|
| „Як працює помісячна оренда авто?”, akapit 2 | „Про продовження потрібно повідомити щонайменше за 12 годин до закінчення оренди.” | „Запит на продовження потрібно надіслати щонайменше за 12 годин до закінчення оренди.” | EN „must be requested”. „Повідомити” sugeruje, że wystarczy poinformować, a przedłużenie wymaga zgody. |
| „Оренда для приватних і бізнес-клієнтів”, akapit 1 | „…ідеально підходить для щоденних поїздок на роботу, щоб забирати дітей зі школи чи вирушати в довші подорожі.” | „…ідеально підходить для щоденних поїздок на роботу, для того щоб забирати дітей зі школи, чи для довших подорожей.” | Niespójna składnia wyliczenia (rzeczownik + „щоб” + bezokolicznik). |

### /de/faq (4)

| Miejsce | Obecny tekst | Propozycja | Powód |
|---|---|---|---|
| „Welche Dokumente…”, akapit o firmach | „…und laut polnischem Handelsregister (KRS) weder Inhaber noch gesetzlicher Vertreter sind…” | „…und laut KRS oder CEIDG (polnische Register) weder Inhaber noch gesetzlicher Vertreter sind…” | PL ma „KRS lub CEIDG”, a strona główna DE już tak pisze. Bez CEIDG brakuje jednoosobowych działalności. |
| „Kann ich ein Auto mit einem Führerschein aus einem anderen Land mieten?” | „Führerscheine aus der EU oder aus Staaten des Wiener Übereinkommens gelten in Polen.” | „Führerscheine aus der EU oder aus Vertragsstaaten des Wiener Übereinkommens über den Straßenverkehr gelten in Polen.” | Pełna, poprawna nazwa konwencji, zgodna ze stroną główną DE. |
| „Sind die Autos versichert?” | „Jedes Auto hat Haftpflicht, Vollkasko, Insassenunfallversicherung und Assistance.” | „Jedes Auto ist haftpflicht-, vollkasko- und insassenunfallversichert und hat Assistance (Pannen- und Unfallhilfe).” | Stylistyka: „hat Haftpflicht” brzmi skrótowo. „Assistance” warto objaśnić (opcjonalnie). |
| „Welche Dokumente…”, zdanie 1 | „…und eine Zahlungskarte .” | „…und eine Zahlungskarte.” | Spacja przed kropką (artefakt formatowania w CMS, tak samo w PL/EN/UK). |

### /uk/faq (4)

| Miejsce | Obecny tekst | Propozycja | Powód |
|---|---|---|---|
| „Які документи потрібні…”, akapit o firmach | „…згідно з Національним судовим реєстром (KRS)…” | „…згідно з KRS або CEIDG (польські реєстри)…” | Brak CEIDG (j.w.). Strona główna UK ma już „KRS або CEIDG”. |
| „Які вимоги до оренди авто?” | „Вам має бути щонайменше 21 рік, і ви маєте мати посвідчення водія щонайменше один рік.” | „Вам має бути щонайменше 21 рік, а ваш водійський стаж — щонайменше один рік.” | „Маєте мати” brzmi niezgrabnie (tautologia). |
| „Як орендувати авто в MobiCars?”, krok 5 | „Підтвердьте і надішліть замовлення” | „Підтвердьте й надішліть бронювання” | Spójność („бронювання” wszędzie indziej) i eufonia і/й po samogłosce. |
| „Які документи потрібні…”, zdanie 1 | „…та платіжна картка .” | „…та платіжна картка.” | Spacja przed kropką (CMS). |

Opcjonalnie: „Assistance” → „Assistance (допомога на дорозі)”.

### /de/dokumente (2)

| Miejsce | Obecny tekst | Propozycja | Powód |
|---|---|---|---|
| Meta description + lead | „…und die Datenschutzrichtlinien von MobiCars…” / „…und unsere Datenschutzrichtlinien…” | „…die Datenschutzerklärung und die Cookie-Richtlinie von MobiCars…” | Lista linków używa nazw „Datenschutzerklärung” i „Cookie-Richtlinie”. „Datenschutzrichtlinien” w liczbie mnogiej jest niespójne. |
| Lead | „…aktuelle Fassungen zum Herunterladen.” | „…aktuelle Fassungen (auf Englisch) zum Herunterladen.” | Opcjonalnie: użytkownik od razu wie, że dokumenty są po angielsku. Dopiski „(auf Englisch)” przy linkach są poprawne i zostają. |

### /uk/dokumenty (2)

| Miejsce | Obecny tekst | Propozycja | Powód |
|---|---|---|---|
| Meta description + lead | „…та політики конфіденційності MobiCars” / „…та наші політики конфіденційності…” | „…політику конфіденційності та політику cookies MobiCars” | Spójność z nazwami dokumentów na liście. |
| Lead | „…актуальні версії для завантаження.” | „…актуальні версії (англійською мовою) для завантаження.” | Opcjonalnie, j.w. Dopiski „(англійською мовою)” przy linkach są poprawne. |

### /de/kontakt (3)

| Miejsce | Obecny tekst | Propozycja | Powód |
|---|---|---|---|
| Kontaktdaten, Adresse | „ul. Górczewska 53, 01-401 Warschau, Polen” (stopka: „01-401 Warszawa, Polen”) | Ujednolicić: „ul. Górczewska 53, 01-401 Warszawa, Polen” (także na stronie) | Ten sam adres w dwóch wersjach. W adresie pocztowym lepiej zostawić oryginał „Warszawa”. |
| H2 nad mapą/listą | „Wir sind an über 30 Standorten” | „Wir sind an über 30 Standorten für Sie da” | Zdanie brzmi urwanie. |
| Godziny (strona, stopka, FAQ, meta) | „Mo–Fr 7:00–20:00 · Sa 8:00–20:00 · So 12:00–20:00” | Opcjonalnie: „Mo–Fr 7:00–20:00 Uhr …” | Format 24 h jest poprawny. „Uhr” to tylko konwencja niemiecka, nie błąd. |

### /uk/kontakty (2)

| Miejsce | Obecny tekst | Propozycja | Powód |
|---|---|---|---|
| Адреса (strona) vs stopka | Strona: „ul. Górczewska 53, 01-401 Варшава, Польща”; stopka: „ul. Górczewska 53 / 01-401 Warszawa” (bez kraju) | Ujednolicić, np. wszędzie „ul. Górczewska 53, 01-401 Warszawa, Польща” | Niespójność. DE i EN podają kraj w stopce. |
| H2 nad listą lokalizacji | „Ми в понад 30 локаціях” | „Ми працюємо в понад 30 локаціях” | Naturalniejsze. |

Godziny („пн–пт 7:00–20:00, сб 8:00–20:00, нд 12:00–20:00”) są poprawne, format 24 h.

### /de/flotte (2)

| Miejsce | Obecny tekst | Propozycja | Powód |
|---|---|---|---|
| Segment na karcie auta | „C Klasse, Automatik” | „C-Klasse, Automatik” | Brak łącznika. Pozostałe segmenty mają „B-Klasse”, „D-Klasse” itd. |
| Nazwy modeli (dane RCS, wszystkie języki) | „Dacia Jogger 7 os.”, „Nissan X-TRAIL 7 os.”, „NOWY Peugeot 308 SW 2024”, „… AUTOMAT” | W RCS: neutralne nazwy bez polskich dopisków (np. „Dacia Jogger”, „Peugeot 308 SW 2024”). Liczbę miejsc i skrzynię już pokazują segment i parametry. | Polskie skróty („os.”, „NOWY”) są widoczne na DE/UK/EN. To problem danych, nie tłumaczenia. |

### /uk/avtopark (2)

| Miejsce | Obecny tekst | Propozycja | Powód |
|---|---|---|---|
| Meta description | „…бензині й дизелі – для оренди подобово й помісячно.” | „…бензині й дизелі — для оренди подобово й помісячно.” | Typografia: w UK wszędzie indziej jest pauza „—”. To samo w meta `/uk/orenda-furgoniv` i `/uk/orenda-elektromobiliv`. |
| Nazwy modeli (RCS) | „7 os.”, „NOWY” | j.w. (DE) | Polskie dopiski w nazwach. |

### /de/transporter-mieten (2)

| Miejsce | Obecny tekst | Propozycja | Powód |
|---|---|---|---|
| H1 i H2 | H1 „Transporter zu vermieten” + H2 „Transporter zu vermieten” | H1 „Transporter mieten”, H2 „Verfügbare Transporter” | Zdublowany nagłówek. „zu vermieten” to perspektywa ogłoszenia („do wynajęcia”), a „Transporter mieten” to fraza, której szukają użytkownicy (zgodna ze slugiem). |
| Meta description | „Transporter ohne Kaution und ohne Kilometerbegrenzung in Polen – tage- und monatsweise. Verfügbare Modelle ansehen und online buchen.” | „Transporter L3H2 und L4H2 mit Schalt- oder Automatikgetriebe mieten – ohne Kaution und ohne Kilometerbegrenzung in Polen, tage- und monatsweise. Jetzt online buchen.” | Konkrety z EN/PL (L3H2/L4H2, skrzynia) są pominięte, a to długi ogon SEO. To nie nowa obietnica, bo jest w EN. Opcjonalne, jeśli celowo unikacie modeli w meta. |

Uwaga informacyjna: podtytuł EN/PL „On the spot / Od ręki, no deposit” w DE/UK to samo „Ohne Kaution” / „Без застави”. Rezygnacja z „sofort verfügbar” jest bezpieczna (nie obiecuje dostępności), więc nie zgłaszam jej jako błędu.

### /uk/orenda-furgoniv (2)

| Miejsce | Obecny tekst | Propozycja | Powód |
|---|---|---|---|
| H1 i H2 | H1 „Фургони напрокат” + H2 „Фургони напрокат” | H1 „Оренда фургонів”, H2 „Доступні фургони” | Zdublowany nagłówek. H1 zgodny z tytułem i slugiem. |
| Meta description | „Фургони без застави та без ліміту пробігу в Польщі – подобово й помісячно. …” | „Оренда фургонів L3H2 і L4H2 з механічною або автоматичною коробкою — без застави та без ліміту пробігу в Польщі, подобово й помісячно. …” | Jak w DE (konkrety z EN). Do tego pauza „—”. |

### /de/elektroauto-mieten (2)

| Miejsce | Obecny tekst | Propozycja | Powód |
|---|---|---|---|
| H1 / H2 | H1 „Elektroautos”, H2 „Elektroautos zu vermieten” | H1 „Elektroauto mieten”, H2 „Verfügbare Elektroautos” | Fraza SEO zgodna z tytułem i slugiem. „zu vermieten” j.w. |
| Meta description | „Elektroautos bei MobiCars ohne Kaution mieten – tage- und monatsweise. Preise prüfen und online buchen.” | „Elektroauto mieten bei MobiCars: MG4 mit ca. 350 km Reichweite, ohne Kaution. Mobiles Ladegerät optional. Preise prüfen und online buchen.” | EN/PL podają model, zasięg i ładowarkę. Opcjonalne: jeśli flota EV się zmienia, obecna ogólna wersja jest bezpieczniejsza. |

### /uk/orenda-elektromobiliv (2)

| Miejsce | Obecny tekst | Propozycja | Powód |
|---|---|---|---|
| H1 / H2 | H1 „Електромобілі”, H2 „Електромобілі напрокат” | H1 „Оренда електромобілів”, H2 „Доступні електромобілі” | Fraza z tytułu i slugu. |
| Meta description | „Електромобілі в MobiCars без застави – подобово й помісячно. …” | „Оренда електромобілів у MobiCars: MG4 із запасом ходу близько 350 км, без застави. Портативний зарядний пристрій — опційно. …” | Jak w DE (opcjonalnie). Do tego pauza „—”. |

---

## 3. Menu i stopka (/de, /uk)

| Miejsce | Obecny tekst | Propozycja | Powód |
|---|---|---|---|
| DE stopka, dane spółki | „© 2026 MobiCars Sp. z o.o. Sp. k.” / „NIP (Steuernr.) 5272887600 · KRS (Handelsregister) 0000778001” | Nazwa spółki zostaje bez zmian (poprawna, zgodna z PL, nazw prawnych się nie tłumaczy). Opcjonalnie: „NIP (Steuernummer)”. | „Steuernr.” to zbędny skrót. „KRS (Handelsregister)” to akceptowalny odpowiednik funkcjonalny, zostawić. |
| DE stopka, adres | „01-401 Warszawa, Polen” | Ujednolicić ze stroną Kontakt (patrz wyżej) | Niespójność Warschau/Warszawa. |
| UK stopka, dane spółki | „NIP 5272887600 · KRS 0000778001” | Opcjonalnie: „NIP (податковий номер) 5272887600 · KRS (Національний судовий реєстр) 0000778001” | DE i EN objaśniają skróty. |
| UK stopka, adres | „01-401 Warszawa” | „01-401 Warszawa, Польща” | Spójność z DE/EN i stroną Контакти. |
| `/de` i `/uk`, sekcja „In drei Schritten” / „Три кроки” | „Während der Bürozeiten antworten wir…” / „У робочі години офісу відповімо…” | „Während der Hotline-Zeiten…” / „У робочі години гарячої лінії…” | Wszystkie podstrony mówią o godzinach infolinii. Źródło niespójności to EN „office hours” na stronie głównej. |
| `/de`, `/uk` (i `/en`), alt zdjęcia | „Trzy samochody MG4 z floty MobiCars na parkingu” | DE: „Drei MG4 aus der MobiCars-Flotte auf einem Parkplatz”; UK: „Три MG4 з автопарку MobiCars на парковці” | Polski alt na stronach obcojęzycznych (dostępność i SEO obrazów). |

Do tego bez uwag: menu główne (DE „Tagesmiete, Monatsmiete, Für Unternehmen, Fahrzeuge, Standorte, Hilfe…”, UK „Оренда подобово, Оренда помісячно, Для бізнесу, Автомобілі, Локації…”), linki prawne z „(auf Englisch)” / „(англійською мовою)”, godziny w formacie 24 h, metody płatności. Stopka DE/UK nie ma pozycji z EN (Offers, Car sharing, Blog), co rozumiem jako celowe, bo tych stron nie ma w DE/UK. Polski pasek „Tryb podglądu treści” to element trybu podglądu, nie treść.

---

## 4. Slugi

Wszystkie slugi są poprawne, zrozumiałe i spójne z hreflang. **Nie ma wyraźnego błędu, więc nie rekomenduję zmiany żadnego slugu po publikacji.**

| Slug | Ocena | Rekomendacja |
|---|---|---|
| `/de/tagesmiete` | Naturalny termin („Tagesmiete” jest używane w kontekście aut). Słabszy od „mietwagen”/„auto-mieten”, ale poprawny. | Zostawić. Frazy kluczowe obsłużą `<title>` i H1. |
| `/de/monatsmiete` | Poprawny, ale wieloznaczny (czynsz za mieszkanie). | Zostawić. Doprecyzować `<title>`/H1 („Auto monatlich mieten”). Jeśli strona nie jest jeszcze zaindeksowana, można rozważyć `auto-monatlich-mieten` lub `auto-abo`, ale to nie jest błąd. |
| `/de/transporter-mieten` | Bardzo dobry (dokładna fraza wyszukiwania). | Zostawić. |
| `/de/elektroauto-mieten` | Bardzo dobry. | Zostawić. |
| `/de/flotte` | Poprawny. | Zostawić. |
| `/de/dokumente`, `/de/kontakt`, `/de/faq` | Poprawne, standardowe. | Zostawić. |
| `/uk/orenda-podobovo` | Poprawna transliteracja „оренда подобово”. | Zostawić. |
| `/uk/orenda-pomisyachno` | Czytelny. Według urzędowej transliteracji (KMU 2010) byłoby `pomisiachno`, ale wariant „ya” jest powszechny i czytelniejszy. | Zostawić. |
| `/uk/orenda-furgoniv`, `/uk/orenda-elektromobiliv` | Dobre, zgodne z frazami „оренда фургонів / електромобілів”. | Zostawić. |
| `/uk/avtopark` | Poprawny. | Zostawić. |
| `/uk/dokumenty`, `/uk/kontakty`, `/uk/faq` | Poprawne. | Zostawić. |

Pozostałe sprawdzone kwestie:

- **„Schutzpakete / пакети захисту”**: spójnie na stronach i w UI rezerwacji („Schutzpaket”, „пакет захисту”, zakładka „Захист”). OK.
- **Nazwa spółki i KRS**: „MobiCars Sp. z o.o. Sp. k.”, NIP 5272887600 i KRS 0000778001 są identyczne z PL. OK.
- **Godziny**: format 24 h wszędzie, pn–pt 7–20, sob 8–20, nd 12–20, zgodne z PL/EN. OK.
- **„9 von 10” i „ab 79 PLN”**: decyzja klienta, nie zgłaszam.

---

## 5. Podsumowanie liczby uwag

| Strona | Uwagi |
|---|---|
| /de/tagesmiete | 3 |
| /uk/orenda-podobovo | 1 |
| /de/monatsmiete | 3 |
| /uk/orenda-pomisyachno | 2 |
| /de/faq | 4 |
| /uk/faq | 4 |
| /de/dokumente | 2 |
| /uk/dokumenty | 2 |
| /de/kontakt | 3 |
| /uk/kontakty | 2 |
| /de/flotte | 2 |
| /uk/avtopark | 2 |
| /de/transporter-mieten | 2 |
| /uk/orenda-furgoniv | 2 |
| /de/elektroauto-mieten | 2 |
| /uk/orenda-elektromobiliv | 2 |
| Menu/stopka/strona główna DE+UK | 6 |
| **Razem** | **44** (błędy krytyczne: 0) |
