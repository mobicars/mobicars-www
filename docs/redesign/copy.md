> **DECYZJA UŻYTKOWNIKA (nadrzędna):** obietnice zostają w brzmieniu klienta – **BEZ KAUCJI**, bez limitu kilometrów, ponad 30 lokalizacji, „9/10” zostaje tam, gdzie jest. Rekomendacje „Zwykle bez kaucji”, hero B i usunięcie „9/10” w tym pliku są **nieaktualne**. Patrz PLAN.md.

# MobiCars – audyt copy, głos marki i teksty do wdrożenia

Autor: UX copywriting (sesja copy). Data: 2026-11-13. Status: propozycja do akceptacji koordynatora.
Zakres: homepage, header, footer, mikrocopy rezerwacji i formularzy, FAQ. Język główny PL, dla elementów UI także EN.

Źródła:
- obecny serwis: mobicars.pl (homepage, `/pl/wynajem-na-dni`, `/pl/wynajem-na-miesiace`, `/pl/flota`, `/pl/faq`, strona miasta Warszawa), pobrane 2026-11-13;
- konkurencja: carfree.pl, carnet.pl (sixt.pl odrzucił pobranie automatyczne – HTTP 403, więc porównanie z Sixt pomijam);
- nowy front: `mobicars-www/messages/*.json`, `components/layout/site-chrome.tsx`, `components/blocks/*`, `components/reservation/*`;
- CMS: `mobicars-cms/data/data.json` to **seed startowy Strapi** (blog „Strapi Blog”, lorem ipsum) i nie zawiera homepage, nawigacji ani stopki. Faktyczne treści nowego frontu są w lokalnej bazie Strapi (`mobicars-cms/.tmp/data.db`, odczyt tylko do audytu).

Oznaczenie **[DO POTWIERDZENIA]** = fakt nie wynika jednoznacznie ze źródeł albo źródła sobie przeczą. Nie wymyślałem warunków oferty.

---

## 0. Fakty oferty użyte w tekstach (stan ze źródeł)

| Temat | Co mówią źródła | Uwagi |
|---|---|---|
| Wiek i staż | 21 lat, prawo jazdy od co najmniej roku (FAQ 5) | Homepage: „nie zakładamy wyjątku nawet na jeden dzień”, a FAQ 5: przy niespełnieniu warunków wynajem jest możliwy z kaucją. **Sprzeczność** → [DO POTWIERDZENIA] |
| Kaucja | Co do zasady brak. Wyjątki: niespełnione warunki wieku/stażu, „szczególne przypadki”, sp. z o.o. z kapitałem poniżej 30 000 zł, opcja pełnego baku (kaucja 400–700 zł zależnie od klasy) | Homepage zawęża „bez kaucji” do obywateli PL i cudzoziemców z kartą stałego pobytu. Nowy front ma pole „Kaucja {amount}” przy aucie, więc kaucja bywa naliczana per auto |
| Limit km | Bez limitu w Polsce. Za granicą 400 km/doba, sumowane na cały wynajem | Na miesiące: limit km wybierany w wyszukiwarce (pakiety) |
| Wyjazd za granicę | Za zgodą wypożyczalni i za opłatą z cennika; w rezerwacji wybór strefy | |
| Ubezpieczenie | Każde auto: OC, AC, NNW, Assistance. Odpowiedzialność klienta zależy od pakietu ochrony | |
| Odwołanie | Bezpłatne do 72 h przed rozpoczęciem wynajmu (strona „Wynajem na dni”) | CMS (nowy front): „Anulujesz bez kosztów” – bez warunku 72 h. [DO POTWIERDZENIA] czy 72 h obowiązuje też na miesiące |
| Proces | Wysyłasz rezerwację → sprawdzamy dostępność → e-mail z linkiem do zaliczki → po wpłacie rezerwacja potwierdzona. W nocy i w święta odpowiedź do 12 h | Homepage obiecuje „zatwierdzasz jednym kliknięciem i… gotowe! Rezerwacja zostaje potwierdzona” – **nieprawda wobec procesu** |
| Płatności | Tylko bezgotówkowo: Tpay, VIVA, Visa, BLIK. Reszta kartą przy odbiorze albo online | |
| Wydanie auta | FAQ: ok. 10–15 min. Homepage: „odbiór i zdanie nie przekroczy 20–30 minut” | **Sprzeczność** – używam „ok. 15 minut” [DO POTWIERDZENIA] |
| Zwrot | do 5 minut, jeśli auto jest w stanie z protokołu wydania | |
| Lotnisko | Pracownik czeka na parkingu przy Przylotach i dzwoni | |
| Pod adres | Kierowca dzwoni kilka minut przed przyjazdem. Podstawienie: Warszawa i okolice, Legionowo, Wrocław, Kraków (homepage) | [DO POTWIERDZENIA] aktualna lista miast z podstawieniem |
| Lokalizacje | „ponad 30” punktów, m.in. lotniska Chopina, Modlin, Wrocław, Kraków-Balice, Katowice-Pyrzowice, Poznań-Ławica, Łódź, Rzeszów-Jasionka, Radom | |
| Wiek aut | „nie starsze niż 3–4 lata” | [DO POTWIERDZENIA] czy można pisać „do 4 lat” |
| Paliwo | Zwrot z takim samym poziomem jak przy wydaniu | |
| Dodatkowy kierowca | Tak, jeśli wcześniej przekażesz kopię jego prawa jazdy | [DO POTWIERDZENIA] czy płatne |
| Przedłużenie | Najpóźniej dzień przed zwrotem, telefonicznie lub e-mailem; płatność z góry | |
| Na miesiące | W cenie OC i AC, serwis, przeglądy, sezonowa wymiana i przechowanie opon; jedna stała rata | |
| Infolinia | +48 881 328 328; pn–pt 7:00–20:00, sob 8:00–20:00, nd 12:00–20:00. Rezerwacje online i e-maile 24/7 | |
| Cena od | Title homepage: „od 79 zł” | [DO POTWIERDZENIA] aktualność |
| Opinie | Tabela `ratings` w CMS, źródło Google | [DO POTWIERDZENIA] średnia ocena i liczba opinii |

---

## 1. Audyt copy obecnego mobicars.pl

### 1.1 Najważniejsze wnioski

1. **Najsilniejsze obietnice są schowane albo rozmyte.** H1 „Wypożyczalnia Samochodów” nie mówi nic poza kategorią. Prawdziwa przewaga („Bez kaucji i limitu kilometrów”) siedzi w H2, a pod nią są listy miast i SEO-ściana tekstu.
2. **Tekst SEO udaje treść dla ludzi.** Pod wyszukiwarką jest ok. 1500 słów w stylu „Marzysz o tym, aby wynajem samochodu okazał się prosty…”, „doskonale trafiłeś!”, „Zostań z nami i dowiedz się, jakie to proste!”. Ton jest infomercialowy i ukrywa fakty, a te same informacje (wydanie, płatność) powtarzają się dwa razy, prawie dosłownie.
3. **Treści przeczą sobie w kwestiach, które budzą obawy klienta**: kaucja (bez wyjątków / z wyjątkami / kaucja za pełny bak), wiek kierowcy (bez wyjątku / możliwe z kaucją), czas wydania (20–30 min / 10–15 min), potwierdzenie rezerwacji (natychmiast / po weryfikacji i zaliczce). Przy wynajmie auta to sprawa zaufania i ryzyka prawnego (wprowadzające w błąd twierdzenia reklamowe).
4. **Jedna rzecz ma kilka nazw**: wypożyczalnia / wynajem / najem / wypożyczenie, krótkoterminowy / na dni, długoterminowy / na miesiące / abonamentowy, samochody / flota / auta, kaucja / depozyt / kaucja zabezpieczająca, rezerwacja / zamówienie, punkty / oddziały / lokalizacje / biura.
5. **Słabe CTA**: „Zobacz wszystkie”, „Nasza flota”, „FAQ”, „Kontakt”, „Zaloguj”. Brak czasownika z korzyścią. Jedyny wyraźny apel („Zarezerwuj już teraz!”) jest nagłówkiem akapitu bez przycisku.
6. **Błędy i niedoróbki techniczne widoczne dla klienta.**

### 1.2 Lista znalezisk

| # | Gdzie | Obecnie | Problem | Kierunek |
|---|---|---|---|---|
| A1 | Header | „Infolnia +48 881 328 328” | literówka | „Infolinia” |
| A2 | Header (PL) | „Open main menu”, „Proszę czekać” | angielski w wersji PL; komunikat ładowania widoczny w treści | „Otwórz menu”; ładowanie tylko jako stan |
| A3 | Header | „Pn.-pt. 7 00 -20 00” | brak dwukropków, łącznik zamiast półpauzy | „pn–pt 7:00–20:00” |
| A4 | Blog (homepage) | „blog.readMore” | **niewyrenderowany klucz tłumaczenia** | „Czytaj dalej” |
| A5 | Hero | H1 „Wypożyczalnia Samochodów” | brak obietnicy, wielkie litery jak w tytule angielskim | H1 z korzyścią + słowo kluczowe |
| A6 | Hero | „Bez kaucji i limitu kilometrów — jedź bez stresu!” | dobra treść, ale H2; „bez stresu!” to wypełniacz; brak „w Polsce” przy limicie | korzyść do H1, dopowiedzieć zakres |
| A7 | Hero badge | „Szybka i prosta rezerwacja” | ogólnik, który mówi każdy | konkret: „Na dni i na miesiące” |
| A8 | Homepage H2 | „Wypożyczalnia samochodów - wynajem krótkoterminowy i długoterminowy - Warszawa, Wrocław, Legionowo, Kraków i inne lokalizacje” | upychanie słów kluczowych, łącznik zamiast półpauzy | krótki nagłówek, miasta w treści |
| A9 | Homepage | „Wszędzie tam, gdzie potrzebujesz!” | obietnica bez pokrycia (podstawienie tylko w kilku miastach) | „Lotnisko, dworzec albo Twój adres” |
| A10 | Homepage | „Wynajem samochodów w MobiCars jest możliwy tylko dla osób, które […] są szczęśliwymi posiadaczami prawa jazdy. […] nie zakładamy wyjątku […] nawet na jeden dzień.” | infantylne „szczęśliwymi”, sprzeczne z FAQ 5 | rzeczowo, jedna wersja zasad |
| A11 | Homepage | „Kolejno zatwierdzasz zamówienie jednym kliknięciem i... gotowe! Rezerwacja zostaje potwierdzona.” | **niezgodne z procesem** (weryfikacja + zaliczka) | opisać prawdziwe 3 kroki |
| A12 | Homepage | „Wliczając czas […] odebrania, jak i zdania pojazdu […] nie przekroczymy czasu 20-30 minut!” | „zdanie pojazdu” (żargon), sprzeczne z FAQ (10–15 min); akapit powtórzony prawie dosłownie | jedna liczba, jedno miejsce |
| A13 | Homepage | „nie musisz martwić się […] że będziesz narażony na jakiekolwiek koszta” | „koszta” (potocznie), obietnica szersza niż prawda | „koszty”; konkret o kaucji |
| A14 | Homepage | „warto wybrać takie usługi ponadprogramowe, jak: uszkodzenie karoserii, opon…” | „usługa: uszkodzenie karoserii” – zdanie bez sensu | „ochrona przed kosztami uszkodzeń…” |
| A15 | Homepage | „Wypożyczalnie samochodów MobiCars […] oferują najlepszą ofertę” | superlatyw bez dowodu, „oferują ofertę” | usunąć |
| A16 | Homepage | „Większość wypożyczalni samochodów, w tym MobiCars, oferuje opcję wstępnej rezerwacji…” | mówienie o konkurencji, rozmycie | usunąć |
| A17 | Listy miast | „Wypożyczalnia Samochodów Poznań Lotnisko ławica”, „…Poznań Lotnisko Ławica” | niespójna wielkość liter, „ławica” małą literą | „Poznań – Lotnisko Ławica” |
| A18 | Homepage | „Wrocław-Strachowice” w treści, „Wrocław Lotnisko Kopernika” w linkach | dwie nazwy jednego lotniska | „Lotnisko Wrocław (Strachowice)” albo jedna nazwa |
| A19 | Footer | link „Home” w PL | angielski | „Strona główna” albo usunąć |
| A20 | Footer | link „Rezerwacje ze strony internetowej oraz wiadomości mailowe obsługujemy 24 h/7.” | zdanie jako link; „24 h/7” | zwykły tekst przy infolinii: „Rezerwacje online i e-maile – całą dobę” |
| A21 | Footer | „© 2026 mobicars .pl Wszelkie prawa zastrzeżone. Code with ❤” | spacja w domenie, mała litera marki | „© 2026 MobiCars Sp. z o.o. Sp. k.” |
| A22 | Footer | „✆ Infolinia” | znak jako ikona, czytnik ekranu go odczyta | ikona `aria-hidden` |
| A23 | Footer | aria-label „facebook social icon” | angielskie, techniczne | „MobiCars na Facebooku” |
| A24 | Na dni | H1 „Krótkoterminowy wynajem samochodów” + H2 „czyli wynajem samochodów na dni” | nazwa ofertowa w nagłówku, wyjaśnienie w podtytule małą literą | H1 „Wynajem samochodu na dni” |
| A25 | Na dni | H4 „Jak wynająć samochód z MobiCars? To proste!” | H4 bez H3; „To proste!” | „Jak to działa” |
| A26 | Na dni | „wystarczy dowód osobisty i ważne prawo jazdy” | pomija wymóg wieku/stażu | dopowiedzieć |
| A27 | Na miesiące | H1 „Długoterminowy wynajem samochodu” pod sekcjami H2 (H1 w środku strony) | zła hierarchia | H1 na górze |
| A28 | Na miesiące | „Dlaczego wynajem abonamentowy (długoterminowy) samochodu zamiast leasingu…”, „Auto na krótszy okres czasu?” | trzecia nazwa produktu; pleonazm „okres czasu” | „na miesiące”; „Potrzebujesz auta na krócej?” |
| A29 | Na miesiące | „Ustaw parametry w formularzu i poznaj naszą ofertę” | żargon „parametry” | „Wybierz liczbę miesięcy i limit kilometrów” |
| A30 | Na miesiące | „płacisz wyłącznie jedną stałą ratę” + „pakiet kilometrów” | OK, ale „brak dodatkowych opłat” obok opłat za km ponad limit | dopowiedzieć: „poza kilometrami ponad limit” |
| A31 | FAQ | H1 „Wynajem aut” | nagłówek nie mówi, że to FAQ | „Pytania i odpowiedzi” |
| A32 | FAQ | „Jak mogę opłacić swoją rezerwacje?” | literówka | „rezerwację” |
| A33 | FAQ | „Jakie warunki trzeba spełnić aby…”, „Co należy zrobić gdy…” | brak przecinków | interpunkcja |
| A34 | FAQ | „Czy pobieracie kaucję/depozyt”, „Dla Państwa wygody”, „zostaną Państwu wysłane” | miesza „Ty” i „Państwo”; „depozyt” jako synonim | konsekwentnie „Ty”; tylko „kaucja” |
| A35 | FAQ | „Posiadacze innego niż wymienione w wyżej opisanych dyrektywach, winni przedstawić…” | urzędowy, niegramatyczny | prosto: kto potrzebuje IDP |
| A36 | FAQ | numery pytań jako treść przycisków („1”, „2”…) | czytnik ekranu odczyta „przycisk 1” | przyciskiem ma być pytanie |
| A37 | Flota | „NOWY Peugeot 308 SW 2024”, „Toyota Yaris AUTOMAT” | wielkie litery w nazwie modelu | tag „Nowość”, „automat” jako cecha |
| A38 | Flota | przyciski „Parametry” / „Rezerwuj” | „Parametry” – żargon | „Szczegóły” / „Zarezerwuj” |
| A39 | Flota | H2 „Bez kaucji, bez limitu kilometrów w Polsce” | dobrze – jedyne miejsce, gdzie zakres limitu jest poprawny | wzór dla hero |
| A40 | Cały serwis | „Mobicars”, „mobicars”, „MobiCars”, „Mobi” | niespójny zapis marki | zawsze „MobiCars” |

### 1.3 Porównanie z konkurencją (ton i mikrocopy)

- **CarFree**: H1 „Ogólnopolska wypożyczalnia samochodów” – też kategoria bez obietnicy. Mocny pasek korzyści WIELKIMI LITERAMI („BRAK KAUCJI”, „BEZPŁATNE ANULOWANIE”), superlatywy („NR 1 W POLSCE”), miesza „Ty” i „Państwo”. Warto wziąć: pasek 4–5 konkretnych korzyści tuż pod wyszukiwarką i FAQ odpowiadające na realne obawy (wiek, zwrot po godzinach, stłuczka, paliwo). Nie brać: superlatywów i krzyku.
- **Carnet**: hero promocyjne („Zarezerwuj już dziś taniej”), etykiety formularza wzorcowo proste („Miejsce odbioru”, „Data odbioru”), CTA „Wyszukaj auto”, link „Wybierz inne miejsce zwrotu”. Dużo wykrzykników w nagłówkach („Pełna elastyczność!”). Warto wziąć: proste etykiety i CTA z rzeczownikiem („…auto”). Nie brać: wykrzykników i nagłówka „Przydatne wpisy i porady” (nowy front ma go dosłownie w CMS – patrz 4.2).
- **Wniosek dla MobiCars**: konkurencja jest głośna i sprzedażowa. „Premium” u nas to spokój i precyzja: konkretne liczby, zero wykrzykników, uczciwe dopowiedzenia (np. „w Polsce”, „do 72 h”). To wyróżnia bardziej niż kolejne „NR 1”.

---

## 2. Przewodnik głosu marki MobiCars

### 2.1 Jednym zdaniem
MobiCars mówi jak doświadczony, życzliwy doradca z wypożyczalni: krótko, konkretnie, z liczbami. Bez wykrzykników i bez gwiazdek drobnym drukiem.

### 2.2 Zasady

1. **Konkret zamiast przymiotnika.** „Wydanie auta trwa ok. 15 minut” zamiast „szybko i sprawnie”. Jeśli nie umiesz podać liczby, sprawdź, czy zdanie jest potrzebne.
2. **Uczciwe granice.** Każda obietnica ma zakres, gdy go potrzebuje: „bez limitu kilometrów w Polsce”, „bezpłatne odwołanie do 72 h przed odbiorem”. Wyjątki są w FAQ, ale nie są ukryte.
3. **Na „Ty”, ale z szacunkiem.** Zawsze „Ty/Twój” (wielką literą w treściach marketingowych i UI). Nigdy „Państwo”. Bez poufałości („mega”, „ziomek”) i bez emotek.
4. **Formy neutralne płciowo.** Zamiast „zapoznałem się”, „gotowy?”, „sam” piszemy „znam i akceptuję”, „ruszasz w drogę?”, „samodzielnie”/„wybiorę”.
5. **Jedno zdanie, jedna myśl.** Zdania do ok. 20 słów, akapity do 3 zdań. Najważniejsze na początku.
6. **Spokojna pewność.** Zero wykrzykników w nagłówkach i CTA. Wykrzyknik dopuszczalny raz, w komunikacie sukcesu. Bez WIELKICH LITER w treści (jeśli projekt chce kapitalików – CSS `text-transform`, tekst w sentence case).
7. **Klient działa, my pomagamy.** Strona czynna, podmiot jasny: „Sprawdzimy dostępność i wyślemy e-mail”, nie „Zamówienie zostanie zweryfikowane”.
8. **Nie mówimy o konkurencji ani o „najlepszej ofercie”.** Pokazujemy fakty, wnioski zostawiamy klientowi.
9. **SEO nie psuje UI.** Słowa kluczowe („wypożyczalnia samochodów Warszawa”) w title, H1 stron miast, URL i akapicie wstępnym, nie w przyciskach i etykietach.

### 2.3 Słownik

| Używamy | Unikamy | Uwagi / EN |
|---|---|---|
| **wynajem** (auta, samochodu) | wypożyczenie, najem (poza dokumentami prawnymi) | EN: rental |
| **wypożyczalnia** | – | tylko jako nazwa kategorii w SEO i o firmie („polska wypożyczalnia samochodów”) |
| **wynajem na dni** | wynajem krótkoterminowy (w UI) | „krótkoterminowy” wolno w meta/SEO. EN: daily rental, zakładka „By the day” |
| **wynajem na miesiące** | wynajem długoterminowy (w UI), abonamentowy, „auto na abonament” | j.w. EN: monthly rental, zakładka „By the month” |
| **auto** (UI, CTA), **samochód** (nagłówki, SEO) | pojazd (poza dokumentami), autko, maszyna | EN: car |
| **Samochody** (nawigacja), flota (w treści) | Nasza flota (jako CTA) | EN: Cars |
| **klasa auta** | segment, kategoria (w treści) | „Rezerwujesz klasę, nie konkretny model”. EN: car class |
| **odbiór / zwrot** (z perspektywy klienta) | wydanie (w UI), zdanie auta | „wydanie” tylko w tekście procesu („wydamy auto”). EN: pickup / return |
| **podstawienie pod adres / odbiór spod adresu** | dostawa, „odbiór auta” jako opłata za zwrot | EN: delivery / collection |
| **punkt odbioru**, **lokalizacje** (nawigacja) | oddziały, placówki, biura (w UI) | EN: pickup point, Locations |
| **rezerwacja** | zamówienie | cały proces i numer: „numer rezerwacji”. EN: booking |
| **kaucja** | depozyt, kaucja zabezpieczająca, blokada | EN: **security deposit** |
| **zaliczka** | przedpłata, depozyt | EN: **advance payment** (nigdy „deposit” – myli się z kaucją) |
| **pakiet ochrony** | ubezpieczenie (dla pakietów), wariant ubezpieczenia | „ubezpieczenie OC/AC” tylko o polisie auta. EN: protection package |
| **dodatki** | opcje dodatkowe, usługi ponadprogramowe, akcesoria (w UI) | EN: extras |
| **limit kilometrów** | pakiet kilometrów, kilometraż | EN: mileage limit |
| **doba** (rozliczenie, cena), **dzień** (mowa potoczna) | – | „129 zł / doba”, „na 3 dni”. EN: day |
| **infolinia** / **Zadzwoń** (CTA) | hotline (PL), call center | EN: Phone / Call us |
| **Moje konto** | panel klienta, strefa klienta | EN: My account |
| **e-mail** | mail, maila, wiadomość mailowa | EN: email |
| **MobiCars** | Mobicars, mobicars, Mobi | zawsze tak samo, także w EN |
| **brutto** (domyślnie, nie piszemy) / **netto** (zawsze z etykietą) | – | |

### 2.4 Styl CTA

- **Czasownik w trybie rozkazującym + obiekt**, 1–3 słowa: „Pokaż auta”, „Zarezerwuj auto”, „Sprawdź ceny na miesiące”.
- CTA mówi, **co się stanie po kliknięciu**, nie „Kliknij tutaj”, „Dowiedz się więcej”, „Sprawdź” bez obiektu.
- **Bez wykrzyknika**, bez WIELKICH LITER, bez „już teraz”.
- W lejku rezerwacji przycisk „Dalej” zawsze **z nazwą następnego kroku**: „Dalej: ochrona”.
- Przycisk wysyłający dane opisuje skutek: „Wyślij rezerwację”, „Zapisz zmiany”, „Wyślij kod”.
- Stan w trakcie: ten sam czasownik w formie ciągłej + wielokropek „…”: „Wysyłamy rezerwację…”.
- Potwierdzenia w dialogach: przycisk powtarza akcję („Tak, zmień auto” / „Zostaw obecne”), nie „Tak, potwierdzam” / „Anuluj”.
- Link tekstowy w treści: opisowy („Wszystkie pytania o kaucję”), nigdy „tutaj”.
- EN: sentence case, czasownik na początku: „Show cars”, „Book a car”, „Send booking”.

### 2.5 Liczby, ceny, daty, godziny

| Element | PL | EN |
|---|---|---|
| Cena | `129 zł` (spacja nierozdzielająca przed „zł”); tysiące ze spacją: `1 290 zł` | `PLN 129`, `PLN 1,290` |
| Grosze | na listach i w nagłówkach bez groszy (`129 zł`); w podsumowaniu i płatności z groszami (`556,40 zł`) | `PLN 556.40` |
| Cena „od” | `od 129 zł / doba` (kompakt), `od 129 zł za dobę` (zdanie) | `from PLN 129/day` |
| Netto | zawsze z etykietą: `1 050 zł netto` | `PLN 1,050 net` |
| Zakresy | półpauza bez spacji: `400–700 zł`, `7:00–20:00`, `pn–pt` | en dash: `7:00–20:00`, `Mon–Fri` |
| Godzina | 24 h z dwukropkiem: `9:00`, `14:30` | 24 h w serwisie PL-centric: `9:00` (spójnie z rezerwacją) |
| Data krótka | `pt, 14 lis` / `14.11.2026` | `Fri, 14 Nov` / `14 Nov 2026` |
| Data pełna | `14 listopada 2026, 10:00` | `14 November 2026, 10:00` |
| Liczebniki | cyframi od 2 w górę w UI (`3 doby`, `2 minuty`), słownie tylko w tekstach ciągłych do 10 wg uznania | digits |
| Odmiana | zawsze przez reguły pluralizacji (`1 doba / 3 doby / 5 dób`) – nie „doba(y)” | |
| Telefon | `+48 881 328 328` (link `tel:+48881328328`) | ten sam zapis |
| Kilometry | `400 km / doba`, `bez limitu kilometrów` | `400 km/day`, `unlimited mileage` |
| Procenty | `−15%` (minus typograficzny, bez spacji) | `−15%` |

### 2.6 Błędy i walidacja

- **Najpierw co zrobić, potem dlaczego.** „Wpisz numer z kierunkowym, np. +48 600 100 200.” zamiast „Numer telefonu wygląda na błędny.”
- **Bez obwiniania** („Podałeś błędny…”) i bez słów „niepoprawny/nieprawidłowy” tam, gdzie da się podać wzór.
- **Komunikat przy polu**, połączony z polem (`aria-describedby`); podsumowanie nad przyciskiem mówi, ile pól poprawić, i przenosi fokus do pierwszego.
- **Walidacja przy opuszczeniu pola**, nie w trakcie pisania. Błąd znika, gdy wartość jest poprawna.
- **Błędy systemu**: przeprosiny raz, krótko, i zawsze wyjście: „Spróbuj ponownie” + telefon. Nie piszemy „błąd serwera”, „timeout”, kodów.
- **Nie tracimy danych.** Gdy coś się nie uda, mówimy, że wybór został zapisany.
- Ton: spokojny, rzeczowy, bez wykrzykników i bez emotek.

### 2.7 Dostępność tekstu

- Zdania proste, strona czynna, jedno polecenie na zdanie. Celujemy w poziom B1.
- **Etykieta pola zawsze widoczna** (nie tylko placeholder). Placeholder to przykład („np. LO 3912”), nie instrukcja.
- Pola opcjonalne oznaczamy „(opcjonalnie)”; wymaganych nie oznaczamy gwiazdką, jeśli większość pól jest wymagana. Jeśli gwiazdka zostaje – legenda nad formularzem.
- **Przyciski z samymi ikonami** mają nazwę dostępną: „Zamknij menu”, „Zadzwoń na infolinię +48 881 328 328”, „MobiCars na Instagramie”.
- **Alt-teksty**: zdjęcie auta – `Toyota Corolla kombi, srebrna, widok z przodu` (model + nadwozie + co widać; bez „zdjęcie”, „obrazek”). Zdjęcie hero dekoracyjne – `alt=""`. Logo w linku – „MobiCars – strona główna”. Ikony obok tekstu – `aria-hidden`. Logotypy płatności – nazwa („BLIK”, „Visa”).
- Linki rozróżnialne poza kontekstem: „Wszystkie samochody”, nie trzy razy „Zobacz wszystkie”.
- Nie przekazujemy informacji tylko kolorem ani tylko ikoną (np. „Promocja” jako tekst, nie tylko zielony znaczek).
- WIELKIE LITERY tylko przez CSS – czytniki ekranu potrafią przeliterować „DALEJ”.
- Liczby i skróty czytelne dla czytnika: „pn–pt” w atrybucie `title`/tekście pełnym „poniedziałek–piątek” w stopce.

---

## 3. Teksty gotowe do wdrożenia

### 3.1 Hero homepage

**Wariant A – rekomendowany (konkret + SEO)**
- Badge: Na dni i na miesiące
- H1: **Wynajem samochodów bez kaucji i bez limitu kilometrów**
- Podtytuł: Nowe auta w ponad 30 miejscach w Polsce. Odbierz je na lotnisku, na dworcu albo pod swoim adresem.
- CTA (przycisk wyszukiwarki): Pokaż auta
- Mikrolinia pod wyszukiwarką: Bez kaucji dla kierowców od 21 lat z prawem jazdy od roku. Bez limitu kilometrów w Polsce. [Zasady wynajmu]
- EN: badge „Daily and monthly” · H1 „Car rental with no deposit and no mileage limit” · sub „New cars at 30+ locations across Poland. Pick yours up at the airport, the station or your own address.” · CTA „Show cars” · microline „No security deposit for drivers aged 21+ with a licence held for at least a year. Unlimited mileage within Poland. [Rental terms]”

Dlaczego: H1 zawiera frazę „wynajem samochodów” i dwie największe przewagi, które klienci znają z obecnej strony. Mikrolinia uczciwie dopowiada warunki – bez niej „bez kaucji” i „bez limitu” w nagłówku są ryzykowne (sprzeczności z FAQ). [DO POTWIERDZENIA] zgoda biznesu/prawnika na hasło „bez kaucji” w H1 przy istniejących wyjątkach; jeśli nie – wariant B.

**Wariant B – ludzki, elastyczność**
- H1: **Auto na weekend, na miesiąc albo na dłużej**
- Podtytuł: Wynajem samochodów bez kaucji, z odbiorem na lotnisku, na dworcu albo pod Twoim adresem.
- CTA: Pokaż auta
- EN: „A car for the weekend, the month or longer” · „Car rental with no deposit, with pickup at the airport, the station or your door.” · „Show cars”

**Wariant C – usługa premium**
- H1: **Twoje auto czeka tam, gdzie jesteś**
- Podtytuł: Podstawimy nowy samochód na lotnisko, na dworzec albo pod drzwi. Bez kaucji i bez limitu kilometrów w Polsce.
- CTA: Pokaż auta
- EN: „Your car, waiting where you are” · „We bring a new car to the airport, the station or your door. No deposit and unlimited mileage in Poland.” · „Show cars”
- Ryzyko: podstawienie pod adres działa tylko w części miast – C obiecuje za dużo poza dużymi miastami.

### 3.2 Sekcje homepage

| Sekcja | Nagłówek PL | Lead PL | CTA PL | EN (nagłówek / lead / CTA) |
|---|---|---|---|---|
| Wyszukiwarka | (bez nagłówka – część hero; ukryty `h2`: „Znajdź auto”) | – | Pokaż auta | Find a car / – / Show cars |
| Pasek korzyści (4 elementy pod hero) | – | Bez kaucji · Bez limitu km w Polsce · Bezpłatne odwołanie do 72 h · Wydanie auta w ok. 15 minut | – | No deposit · Unlimited mileage in Poland · Free cancellation up to 72 h · Handover in about 15 minutes |
| Dlaczego MobiCars | **Wynajem bez niespodzianek** | Zasady poznajesz przed rezerwacją, a cenę za cały wynajem widzisz, zanim cokolwiek wyślesz. | – | **Rental without surprises** / You see the rules before you book and the full price before you send anything. |
| Flota / klasy | **Wybierz klasę auta** | Od małych aut miejskich po 9-osobowe busy. Rezerwujesz klasę, a konkretny model potwierdzimy przed odbiorem. | Wszystkie samochody | **Choose a car class** / From small city cars to 9-seat minibuses. You book a class; we confirm the exact model before pickup. / All cars |
| Jak to działa | **Trzy kroki do kluczyków** | Rezerwujesz online, my potwierdzamy, Ty odbierasz auto. | Zarezerwuj auto | **Three steps to the keys** / You book online, we confirm, you pick up the car. / Book a car |
| Lokalizacje | **Odbierz auto tam, gdzie Ci wygodnie** | Ponad 30 punktów w Polsce, w tym 9 lotnisk. W wybranych miastach podstawimy auto pod Twój adres. | Zobacz lokalizacje | **Pick up where it suits you** / Over 30 points across Poland, including 9 airports. In selected cities we deliver to your address. / See locations |
| Na miesiące | **Auto na miesiące w jednej stałej racie** | Ubezpieczenie OC i AC, serwis, przeglądy i sezonowa wymiana opon są w cenie. Wybierasz liczbę miesięcy i limit kilometrów. | Sprawdź ceny na miesiące | **A car by the month, one fixed rate** / Third-party and comprehensive insurance, servicing, inspections and seasonal tyre changes are included. You choose the number of months and the mileage limit. / See monthly prices |
| Opinie | **Co mówią nasi klienci** | Średnia {ocena} z {liczba} opinii w Google. [DO POTWIERDZENIA] | Wszystkie opinie w Google | **What our customers say** / Rated {rating} from {count} Google reviews. / All reviews on Google |
| FAQ | **Zanim zarezerwujesz** | Odpowiedzi na pytania o kaucję, kilometry, ubezpieczenie i odbiór auta. | Wszystkie pytania | **Before you book** / Answers about the deposit, mileage, insurance and pickup. / All questions |
| Blog | **Porady na drogę** | Przepisy, trasy i praktyczne wskazówki dla kierowców. | Wszystkie wpisy | **Tips for the road** / Rules, routes and practical advice for drivers. / All posts |
| Końcowe CTA | **Ruszasz w drogę?** | Sprawdź wolne auta w swoim terminie. Rezerwacja online zajmie kilka minut, a w razie pytań jesteśmy pod telefonem. | Pokaż auta · Zadzwoń: +48 881 328 328 | **Ready to hit the road?** / Check available cars for your dates. Booking online takes a few minutes, and we're a call away if you need us. / Show cars · Call +48 881 328 328 |

Uwaga: „9 lotnisk” policzone z listy linków (Chopina, Modlin, Kraków-Balice, Katowice-Pyrzowice, Wrocław, Poznań-Ławica, Łódź, Rzeszów-Jasionka, Radom) – [DO POTWIERDZENIA].

**Dlaczego MobiCars – 6 kart** (tytuł / tekst)

| PL | EN |
|---|---|
| **Bez kaucji** – Nie blokujemy środków na Twojej karcie. Wyjątki opisujemy w FAQ. | **No security deposit** – We don't block funds on your card. Exceptions are listed in the FAQ. |
| **Bez limitu kilometrów w Polsce** – Jeździsz, ile potrzebujesz. Za granicą limit to 400 km na dobę. | **Unlimited mileage in Poland** – Drive as much as you need. Abroad the limit is 400 km per day. |
| **Bezpłatne odwołanie** – Plany się zmieniły? Odwołasz rezerwację bez kosztów do 72 h przed odbiorem. [DO POTWIERDZENIA] | **Free cancellation** – Plans changed? Cancel free of charge up to 72 h before pickup. |
| **Nowe auta** – Samochody mają najwyżej 4 lata. [DO POTWIERDZENIA] | **New cars** – Our cars are at most 4 years old. |
| **Odbiór w 15 minut** – Umowę podpisujesz na tablecie, protokół dostajesz e-mailem. [DO POTWIERDZENIA czas] | **Pickup in 15 minutes** – Sign on a tablet, get the handover report by email. |
| **Pełne ubezpieczenie** – Każde auto ma OC, AC, NNW i Assistance. Pakietem ochrony ograniczasz własne koszty szkody. | **Fully insured** – Every car has third-party, comprehensive, personal accident and assistance cover. A protection package limits your own costs. |

**Jak to działa – 3 kroki**

| # | PL | EN |
|---|---|---|
| 1 | **Wybierz auto i termin** – Wskaż miejsce, daty i dodatki. Cenę za cały wynajem zobaczysz od razu. | **Choose a car and dates** – Pick the place, dates and extras. You see the full price straight away. |
| 2 | **Potwierdzamy rezerwację** – Sprawdzimy dostępność i wyślemy e-mail z linkiem do zaliczki. W nocy i w święta odpowiemy najpóźniej w 12 godzin. | **We confirm your booking** – We check availability and email you a link to pay the advance. At night and on holidays we reply within 12 hours. |
| 3 | **Odbierz kluczyki** – W punkcie, na lotnisku albo pod adresem. Resztę kwoty zapłacisz kartą przy odbiorze lub online. | **Pick up the keys** – At a branch, the airport or your address. Pay the rest by card at pickup or online. |

### 3.3 Nawigacja

**Desktop (kolejność)**

| PL | EN | Cel |
|---|---|---|
| Wynajem na dni | Daily rental | /wynajem-na-dni |
| Wynajem na miesiące | Monthly rental | /wynajem-na-miesiace |
| Samochody | Cars | panel z klasami (submenu `fleet`) |
| Lokalizacje | Locations | panel z miastami (submenu `locations`; dziś w CMS „Oddziały”) |
| Pomoc | Help | panel: Pytania i odpowiedzi, Jak zarezerwować, Dokumenty, Kontakt |
| Blog | Blog | |
| (telefon) +48 881 328 328 | +48 881 328 328 | nazwa dostępna: „Zadzwoń na infolinię +48 881 328 328” / „Call us on +48 881 328 328” |
| Moje konto | My account | |

Promocje, auta dostawcze i elektryczne – w panelu „Samochody” jako szybkie linki: „Auta dostawcze”, „Auta elektryczne”, „Promocje” (EN: Vans, Electric cars, Offers).

**Mobile (menu rozwijane)**
- Przycisk: „Menu” / „Zamknij menu” (EN: Menu / Close menu).
- Na górze panelu dwa duże przyciski: **Zarezerwuj auto** (EN: Book a car) i **Zadzwoń** (EN: Call us) z podpisem „pn–pt 7:00–20:00, sob 8:00–20:00, nd 12:00–20:00”.
- Lista: Wynajem na dni · Wynajem na miesiące · Samochody · Lokalizacje · Pomoc · Blog · Moje konto · Język: Polski.
- Panel podrzędny: przycisk powrotu „Wróć do menu” (EN: Back to menu).

### 3.4 Footer

**Opis firmy (pod logo)**
- PL: MobiCars to polska wypożyczalnia samochodów. Wynajmujemy nowe auta na dni i na miesiące w ponad 30 miejscach w Polsce – z odbiorem na lotnisku, na dworcu albo pod Twoim adresem.
- EN: MobiCars is a Polish car rental company. We rent new cars by the day and by the month at over 30 locations across Poland – with pickup at the airport, the station or your address.

**Kontakt**
- Nagłówek (wizualny lub `sr-only`): Kontakt / Contact
- Telefon: **+48 881 328 328**
- Pod telefonem: Infolinia: pn–pt 7:00–20:00, sob 8:00–20:00, nd 12:00–20:00
- Druga linia: Rezerwacje online i e-maile przyjmujemy całą dobę.
- EN: „Phone line: Mon–Fri 7:00–20:00, Sat 8:00–20:00, Sun 12:00–20:00” · „Online bookings and emails are handled around the clock.”

**Grupy linków**

| Nagłówek PL | Linki PL | Nagłówek EN | Linki EN |
|---|---|---|---|
| Wynajem | Na dni · Na miesiące · Auta dostawcze · Auta elektryczne · Promocje · Carsharing | Rental | By the day · By the month · Vans · Electric cars · Offers · Car sharing |
| Pomoc | Pytania i odpowiedzi · Jak zarezerwować · Dokumenty · Kontakt | Help | FAQ · How to book · Documents · Contact |
| Lokalizacje | (miasta i lotniska, format: „Warszawa”, „Warszawa – Lotnisko Chopina”) + Wszystkie lokalizacje | Locations | (j.w.) + All locations |
| MobiCars | O nas · Blog · Sprzedaż samochodów · Moje konto | MobiCars | About us · Blog · Cars for sale · My account |

- Obserwuj nas: nazwy dostępne „MobiCars na Facebooku”, „MobiCars na Instagramie” (EN: „MobiCars on Facebook”, „MobiCars on Instagram”).
- Pasek dolny: `© 2026 MobiCars Sp. z o.o. Sp. k.` · Regulamin · Polityka prywatności · Cookies (EN: Terms · Privacy policy · Cookies). Rok dynamiczny.
- Dane rejestrowe (mały tekst): MobiCars Sp. z o.o. Sp. k., ul. Górczewska 53, 01-401 Warszawa · NIP 5272887600 · KRS 0000778001.
- `aria-label` nawigacji stopki: „Linki w stopce” / „Footer links”.

### 3.5 Mikrocopy

**Przyciski**

| Kontekst | PL | EN |
|---|---|---|
| Wyszukiwarka | Pokaż auta | Show cars |
| Zakładki wyszukiwarki | Na dni · Na miesiące | By the day · By the month |
| Inne miejsce zwrotu | Zwrot w innym miejscu | Return elsewhere |
| Karta auta | Zarezerwuj · Szczegóły | Book · Details |
| Krok 1 → 2 | Dalej: ochrona | Next: protection |
| Krok 2 → 3 | Dalej: dodatki | Next: extras |
| Krok 3 → 4 | Dalej: Twoje dane | Next: your details |
| Wysłanie rezerwacji | Wyślij rezerwację | Send booking |
| W trakcie | Wysyłamy rezerwację… | Sending your booking… |
| Kod rabatowy | Zastosuj · Usuń | Apply · Remove |
| Zmiana w podsumowaniu | Zmień | Change |
| Dialog zmiany auta | Tak, zmień auto · Zostaw obecne | Yes, change car · Keep current |
| Dialog zmiany pakietu | Tak, zmień pakiet · Zostaw obecny | Yes, change package · Keep current |
| Zgody | Zaznacz wszystkie zgody | Select all consents |
| Sukces | Dodaj do kalendarza · Moje rezerwacje · Nowa rezerwacja | Add to calendar · My bookings · New booking |
| Ogólne | Zadzwoń · Spróbuj ponownie · Wróć | Call us · Try again · Back |

**Stany puste**

| Kontekst | PL | EN |
|---|---|---|
| Brak aut w terminie | **Brak wolnych aut w tym terminie.** Zmień godzinę, datę albo miejsce odbioru – często wystarczy przesunąć odbiór o kilka godzin. Możesz też zadzwonić: +48 881 328 328. | **No cars available for these dates.** Try a different time, date or pickup point – moving pickup by a few hours often helps. Or call us on +48 881 328 328. |
| Filtry floty | Żadne auto nie pasuje do tych filtrów. [Wyczyść filtry] | No car matches these filters. [Clear filters] |
| Wyszukiwanie miejsca | Nie mamy punktu „{query}”. Wpisz miasto albo wybierz z listy popularnych. | We have no location called “{query}”. Type a city or pick one from the list. |
| Brak rezerwacji (konto) | Nie masz jeszcze zaplanowanych wynajmów. [Zarezerwuj auto] | You have no upcoming rentals. [Book a car] |
| Historia pusta | Tu zobaczysz zakończone wynajmy. | Your past rentals will appear here. |
| Brak dodatków | Do tego auta i terminu nie ma dodatków. | No extras are available for this car and dates. |

**Ładowanie**

| Kontekst | PL | EN |
|---|---|---|
| Wyniki wyszukiwania | Szukamy wolnych aut… | Finding available cars… |
| Przeliczanie ceny | Liczymy cenę… | Calculating the price… |
| Zmiana auta / pakietu | Zmieniamy auto… / Zmieniamy pakiet… | Changing your car… / Changing your package… |
| Wysyłka | Wysyłamy rezerwację… | Sending your booking… |
| Ogólne | Wczytujemy… | Loading… |
| Lokalizacja | Sprawdzamy Twoją lokalizację… | Finding your location… |

**Walidacja**

| Pole / sytuacja | PL | EN |
|---|---|---|
| Wymagane (ogólne) | Uzupełnij to pole. | Please fill in this field. |
| Wymagane (konkretne) | Wpisz imię. / Wpisz nazwisko. / Wybierz miejsce odbioru. | Enter your first name. / Enter your last name. / Choose a pickup point. |
| E-mail | Wpisz adres e-mail w formacie nazwa@domena.pl. | Enter an email address like name@example.com. |
| Telefon | Wpisz numer telefonu z kierunkowym, np. +48 600 100 200. | Enter a phone number with the country code, e.g. +48 600 100 200. |
| Telefon – inny kraj | Ten numer nie pasuje do kraju {country}. Sprawdź cyfry albo zmień kraj. | This number doesn't match {country}. Check the digits or change the country. |
| NIP | Wpisz 10 cyfr NIP, bez kresek i prefiksu PL. | Enter the 10-digit Polish tax ID (NIP), without dashes or the PL prefix. |
| Data odbioru w przeszłości | Ten termin już minął. Wybierz późniejszą godzinę odbioru. | This time has passed. Choose a later pickup time. |
| Za mało czasu do odbioru | Potrzebujemy co najmniej {minutes}, żeby przygotować auto. Proponujemy odbiór {point}. | We need at least {minutes} to get the car ready. We suggest pickup at {point}. |
| Zwrot przed odbiorem | Zwrot musi być później niż odbiór. | Return must be after pickup. |
| Brak daty | Wybierz datę i godzinę odbioru. / …zwrotu. | Choose the pickup date and time. / …return… |
| Hasło za krótkie | Hasło musi mieć co najmniej {count} znaków. | Use at least {count} characters. |
| Hasła różne | Hasła nie są takie same. | The passwords don't match. |
| Zgody | Zaznacz wymagane zgody, żeby wysłać rezerwację. | Tick the required consents to send your booking. |
| Za długi tekst | Skróć tekst do {max} znaków. | Shorten this to {max} characters. |
| Podsumowanie formularza | Popraw {count} pola, aby kontynuować. (z pluralizacją) | Fix {count} fields to continue. |
| Kod rabatowy | Ten kod nie działa w wybranym terminie. Sprawdź pisownię albo usuń kod. | This code doesn't work for these dates. Check the spelling or remove it. |
| Cena się zmieniła | Cena zmieniła się od chwili wyliczenia. Nowa kwota to {price}. Sprawdź ją i wyślij rezerwację ponownie. | The price has changed to {price}. Check it and send your booking again. |
| Błąd systemu | Coś poszło nie tak po naszej stronie. Twój wybór jest zapisany – spróbuj ponownie za chwilę albo zadzwoń: +48 881 328 328. | Something went wrong on our side. Your choices are saved – try again in a moment or call +48 881 328 328. |
| Brak odpowiedzi | Nie dostaliśmy odpowiedzi na czas. Zanim spróbujesz ponownie, sprawdź skrzynkę e-mail – rezerwacja mogła już dotrzeć. | We didn't get a response in time. Before trying again, check your inbox – your booking may already have arrived. |

**Sukces**

| Kontekst | PL | EN |
|---|---|---|
| Rezerwacja wysłana – tytuł | **Rezerwacja wysłana** | **Booking sent** |
| Lead | Dziękujemy! Sprawdzamy dostępność auta. Potwierdzenie wyślemy na {email} – zwykle szybko, a w nocy i w święta najpóźniej w 12 godzin. | Thank you! We're checking the car's availability. We'll email {email} – usually soon, and within 12 hours at night or on holidays. |
| Co dalej (lista) | 1. Dostaniesz e-mail z linkiem do zaliczki. 2. Po wpłacie rezerwacja jest potwierdzona. 3. Resztę zapłacisz kartą przy odbiorze albo online. | 1. You'll get an email with a link to pay the advance. 2. Once paid, your booking is confirmed. 3. Pay the rest by card at pickup or online. |
| Numer | Numer rezerwacji | Booking number |
| Zapis danych konta | Zmiany zapisane. | Changes saved. |
| Hasło | Hasło zmienione. | Password changed. |
| Link skopiowany | Link skopiowany. | Link copied. |
| Kod rabatowy | Kod {code} dodany. Rabat jest już w cenie. | Code {code} applied. The discount is included in the price. |

### 3.6 FAQ – 8 pytań usuwających obawy

1. **Czy muszę wpłacić kaucję?**
   Zwykle nie. Kaucji nie pobieramy, jeśli masz co najmniej 21 lat i prawo jazdy od co najmniej roku. Kaucja jest potrzebna, gdy: nie spełniasz tych warunków, rezerwujesz na spółkę z o.o. z kapitałem zakładowym poniżej 30 000 zł albo chcesz odebrać auto z pełnym bakiem (400–700 zł zależnie od klasy). O kaucji poinformujemy przed potwierdzeniem rezerwacji. [DO POTWIERDZENIA: czy obywatelstwo / karta pobytu nadal ma znaczenie; jakie są „szczególne przypadki”; kiedy kaucja jest zwracana]
   EN: *Do I have to pay a security deposit?* Usually not. We don't take a deposit if you're 21 or older and have held your licence for at least a year. A deposit applies if you don't meet these conditions, book for a limited company with share capital below PLN 30,000, or want the car with a full tank (PLN 400–700 depending on class).

2. **Czy jest limit kilometrów?**
   W Polsce nie – jeździsz, ile potrzebujesz. Przy wyjeździe za granicę obowiązuje limit 400 km na dobę, liczony łącznie dla całego wynajmu. Przy wynajmie na miesiące limit kilometrów wybierasz w rezerwacji.
   EN: *Is there a mileage limit?* Not in Poland. Abroad the limit is 400 km per day, counted across the whole rental. For monthly rental you choose the limit when booking.

3. **Jak auto jest ubezpieczone?**
   Każde auto ma ubezpieczenie OC, AC, NNW i Assistance. To, ile zapłacisz w razie szkody, zależy od pakietu ochrony, który wybierzesz w rezerwacji. Wyższy pakiet zmniejsza Twój udział w kosztach szkody, a niektóre obejmują auto zastępcze. [DO POTWIERDZENIA: kwoty udziału własnego w pakietach]
   EN: *How is the car insured?* Every car has third-party, comprehensive, personal accident and assistance cover. What you pay after damage depends on the protection package you choose.

4. **Kto może wynająć auto i jakie dokumenty są potrzebne?**
   Kierowca musi mieć co najmniej 21 lat i prawo jazdy od co najmniej roku. Przy odbiorze pokaż dowód osobisty albo paszport oraz prawo jazdy. Prawo jazdy spoza UE i spoza konwencji wiedeńskiej wymaga międzynarodowego prawa jazdy. Jeśli wynajmujesz na firmę i nie reprezentujesz jej według KRS lub CEIDG, potrzebne jest pełnomocnictwo z podpisem elektronicznym – wzór wyślemy e-mailem.
   EN: *Who can rent and what documents do I need?* Drivers must be 21+ with a licence held for at least a year. Bring an ID card or passport and your driving licence.

5. **Jak wygląda odbiór auta?**
   Wydanie trwa około 15 minut. Podpisujesz umowę na tablecie, razem z pracownikiem opisujecie stan auta w elektronicznym protokole, a resztę kwoty płacisz kartą. Dokumenty dostaniesz e-mailem. Na lotnisku czekamy na parkingu przy hali przylotów i dzwonimy, żeby ustalić miejsce. Przy podstawieniu pod adres kierowca zadzwoni kilka minut przed przyjazdem. [DO POTWIERDZENIA: 10–15 czy 20–30 minut]
   EN: *How does pickup work?* Handover takes about 15 minutes: sign on a tablet, check the car together in the digital report and pay the rest by card.

6. **Czy mogę odwołać albo zmienić rezerwację?**
   Tak. Rezerwację na dni odwołasz bezpłatnie do 72 godzin przed odbiorem. Zmianę terminu albo miejsca ustalisz z infolinią: +48 881 328 328 lub kontakt@mobicars.pl. [DO POTWIERDZENIA: warunki po 72 h i dla wynajmu na miesiące; los wpłaconej zaliczki]
   EN: *Can I cancel or change my booking?* Yes. Daily bookings can be cancelled free of charge up to 72 hours before pickup.

7. **Jak i kiedy płacę?**
   Po wysłaniu rezerwacji sprawdzimy dostępność i wyślemy e-mail z linkiem do zaliczki. Po jej wpłacie rezerwacja jest potwierdzona. Resztę zapłacisz kartą przy odbiorze albo online. Przyjmujemy tylko płatności bezgotówkowe: BLIK, karty i przelewy online przez Tpay i VIVA.
   EN: *How and when do I pay?* After you send your booking, we check availability and email a link to pay the advance. Pay the rest by card at pickup or online. Cashless only.

8. **Czy mogę wyjechać autem za granicę?**
   Tak, po uzyskaniu naszej zgody i za opłatą z cennika. W rezerwacji wybierz strefę z krajami, do których jedziesz. Za granicą obowiązuje limit 400 km na dobę. [DO POTWIERDZENIA: wyłączone kraje i minimalna długość wynajmu]
   EN: *Can I drive abroad?* Yes, with our consent and for a fee from the price list. Choose the zone with your destination countries when booking.

Pytania dodatkowe do strony FAQ (nie na homepage): paliwo („Zwróć auto z takim poziomem paliwa, jak przy odbiorze.”), dodatkowy kierowca, przedłużenie wynajmu, kolizja i awaria, wiek aut.

---

## 4. Teksty w nowym froncie do podmiany

Numery linii w `messages/en.json` są takie same jak w `pl.json` (identyczna struktura) – dla EN używaj tych samych numerów.

### 4.1 `mobicars-www/messages/pl.json` (i odpowiedniki EN)

| Ścieżka:linia | Obecnie | Propozycja PL | Propozycja EN | Powód |
|---|---|---|---|---|
| messages/pl.json:769 | „Oświadczam, że zapoznałem się i akceptację [Regulamin Rezerwacji]…” | „Znam i akceptuję [Regulamin rezerwacji](/pl/dokumenty/regulamin).” | „I have read and accept the [Booking Terms](/en/documents/regulations).” | **literówka „akceptację”**, forma męska |
| messages/pl.json:770 | „…zapoznałem się i akceptację [Standardowe Warunki Umowy (SWU)]…” | „Znam i akceptuję [Standardowe Warunki Umowy](…) – zasady najmu i korzystania z auta.” | „I have read and accept the [Standard Terms and Conditions](…) – the rules for renting and using the car.” | j.w. |
| messages/pl.json:771 | „…akceptuję [Politykę Prywatności] i zawartymi w niej zasadami…” | „Znam [Politykę prywatności](…) i zasady przetwarzania moich danych.” | „I have read the [Privacy Policy](…).” | błąd składni, forma męska |
| messages/pl.json:772 | „…MobiCars Sp.z o.o. Sp.k., wyrażam zgodę…” | „Jeśli nie będziemy mogli zrealizować rezerwacji, zgadzam się na jej przekazanie wraz z moimi danymi wypożyczalni partnerskiej MobiCars, aby zarezerwowała dla mnie auto.” | „If MobiCars can't fulfil my booking, I agree that it and my details may be passed to a partner rental company to book a car for me.” | spacje w nazwie spółki, długie zdanie. [DO POTWIERDZENIA prawnie] |
| messages/pl.json:765 | „Aby złożyć zamówienie zapoznaj się z poniższymi dokumentami, dostępnymi zawsze… [https://mobicars.pl/pl/dokumenty]… oznacz obowiązkowe pola oznaczone gwiazdką (*).” | „Przed wysłaniem rezerwacji przeczytaj [dokumenty wynajmu](/pl/dokumenty) i zaznacz wymagane zgody.” | „Before sending your booking, read the [rental documents](/en/documents) and tick the required consents.” | surowy URL jako tekst linku, „oznacz… oznaczone”, „zamówienie” |
| messages/pl.json:453, 493, 521 | „DALEJ” / EN „NEXT” | „Dalej: ochrona” / „Dalej: dodatki” / „Dalej: Twoje dane” | „Next: protection” / „Next: extras” / „Next: your details” | caps w treści, brak informacji o kolejnym kroku |
| messages/pl.json:594–595, 694–695 | „NA DNI”, „NA MIESIĄCE” / EN „DAILY”, „MONTHLY” | „Na dni”, „Na miesiące” (kapitaliki przez CSS, jeśli design wymaga) | „By the day”, „By the month” | caps w treści |
| messages/pl.json:596 | „Szukaj” / „Search” | „Pokaż auta” | „Show cars” | CTA z obiektem i skutkiem |
| messages/pl.json:599 | restartText z „Szukaj” | „Nie musisz klikać „Pokaż auta”: zmiana miejsca lub terminu od razu odświeża auta i ceny, a Twój wybór zostaje. Przycisk wraca do początku – do wyboru auta.” | analogicznie z „Show cars” | spójność po zmianie CTA |
| messages/pl.json:20–21, 692–693 | „Wynajem krótkoterminowy”, „Wynajem długoterminowy” | „Wynajem na dni”, „Wynajem na miesiące” | „Daily rental”, „Monthly rental” | jedna nazwa produktu w UI |
| messages/pl.json:774–775 | „Rezerwuj” / „Rezerwujemy…”; EN „Book now” | „Wyślij rezerwację” / „Wysyłamy rezerwację…” | „Send booking” / „Sending your booking…” | rezerwacja wymaga potwierdzenia; „Rezerwuj” sugeruje natychmiastową. Zmienić też odwołania w :794 i :799 |
| messages/pl.json:803–806 | „Zamówienie złożone”, „Zamówienie zostało złożone!”, „…wynajem krótkoterminowy samochodu w mobicars.” | meta: „Rezerwacja wysłana”; tytuł: „Rezerwacja wysłana”; lead: wg 3.5 Sukces | „Booking sent” + lead z 3.5 | „zamówienie” vs „rezerwacja”, marka małą literą |
| messages/pl.json:807–809 | trzy akapity urzędowe | lista „Co dalej” z 3.5 | lista z 3.5 | prościej, czynnie |
| messages/en.json:808–809 | „…a link to pay the **deposit**…”, „If you pay the deposit…” | – | „…a link to pay the **advance payment**…” | **błąd merytoryczny**: zaliczka ≠ kaucja; w EN obie są „deposit” |
| messages/en.json:110, 362, 465, 740 | „Deposit” | – | „Security deposit” / „Security deposit: {price}” | rozróżnienie od zaliczki |
| messages/pl.json:810 | „Numer zamówienia” | „Numer rezerwacji” | „Booking number” | spójność z :98 |
| messages/pl.json:784 | „Podany numer telefonu wygląda na błędny.” | „Wpisz numer telefonu z kierunkowym, np. +48 600 100 200.” | „Enter a phone number with the country code, e.g. +48 600 100 200.” | najpierw co zrobić; spójność z :206 |
| messages/pl.json:786 | „Podane hasła nie są jednakowe.” | „Hasła nie są takie same.” | „The passwords don't match.” | spójność z :146 |
| messages/pl.json:787 | „Zaznacz wymagane zgody.” | „Zaznacz wymagane zgody, żeby wysłać rezerwację.” | „Tick the required consents to send your booking.” | |
| messages/pl.json:782 | „To pole jest wymagane.” | „Uzupełnij to pole.” (lepiej per pole, jak w 3.5) | „Please fill in this field.” | polecenie zamiast stwierdzenia |
| messages/pl.json:796 | „Brak odpowiedzi serwera. Sprawdź swoją skrzynkę e-mail lub spróbuj ponownie.” | tekst „Brak odpowiedzi” z 3.5 | z 3.5 | żargon, brak wyjaśnienia |
| messages/pl.json:798 | „Wystąpił błąd serwera. Spróbuj ponownie.” | „Coś poszło nie tak po naszej stronie. Twój wybór jest zapisany – spróbuj ponownie za chwilę albo zadzwoń: +48 881 328 328.” | z 3.5 | żargon, brak wyjścia |
| messages/pl.json:742 | „Uzupełnij formularz lub zaloguj się, aby uzupełnić dane.” | „Wpisz dane kierowcy. Masz konto? Zaloguj się, a uzupełnimy je za Ciebie.” | „Enter the driver's details. Have an account? Sign in and we'll fill them in.” | powtórzenie „uzupełnij” |
| messages/pl.json:749 | contactPersonHint (34 słowa) | „Odbiera ktoś spoza KRS lub CEIDG? Wyślemy e-mailem link do pełnomocnictwa.” | „Someone not listed in the company register picking up? We'll email a link for the authorisation.” | długość |
| messages/pl.json:757 | passwordHint (21 słów) | „Hasło do Twojego konta. Dzięki niemu sprawdzisz rezerwacje i szybciej zarezerwujesz następnym razem.” | „Password for your account – check bookings and book faster next time.” | długość |
| messages/pl.json:758 | „Informacje dodatkowe / uwagi” | „Uwagi do rezerwacji (opcjonalnie)” | „Notes (optional)” | ukośnik, brak info o opcjonalności |
| messages/pl.json:697 | chooseCarIntro – dwie niezwiązane myśli | „Im dłużej wynajmujesz, tym niższa cena za dobę. Dostępność auta potwierdzimy e-mailem po wysłaniu rezerwacji.” | „The longer you rent, the lower the daily price. We'll confirm availability by email after you send your booking.” | jaśniej o procesie |
| messages/pl.json:703 | „Na miesiące wychodzi zwykle wyraźnie taniej…” | „Na miesiące płacisz stałą ratę i wybierasz limit kilometrów. Sprawdź, czy wyjdzie taniej.” | „Monthly rental means a fixed rate and a mileage limit you choose. See if it's cheaper.” | twierdzenie porównawcze bez danych [DO POTWIERDZENIA] |
| messages/pl.json:510 | „Wszystko może się zdarzyć, a dobra ochrona to podstawa. Czy na pewno chcesz zmienić pakiet ochrony?” | „Z niższym pakietem zapłacisz więcej w razie szkody. Zmienić pakiet?” | „With a lower package you'll pay more if there's damage. Change package?” | straszenie zamiast faktu |
| messages/pl.json:511–512 | „Anuluj” / „Tak, zmień” | „Zostaw obecny” / „Tak, zmień pakiet” | „Keep current” / „Yes, change package” | przyciski opisują skutek |
| messages/pl.json:548 | „Czy chcesz podnieść wariant ubezpieczenia i mieć spokojną głowę?” | „Zmienić pakiet ochrony na {name}?” | „Switch to the {name} protection package?” | słownik: pakiet ochrony, nie „ubezpieczenie” |
| messages/pl.json:541–542 | „Spokojniejsza jazda z pakietem {name}”, „Tylko +{price} {unit}” | „Pakiet {name}: mniejsze koszty w razie szkody”, „+{price} {unit}” | „{name} package: lower costs if there's damage”, „+{price} {unit}” | konkret zamiast emocji; „tylko” to presja |
| messages/pl.json:564–566 | „Czy chcesz zmienić klasę auta?”, „Nie, cofnij”, „Tak, potwierdzam” | „Zmienić auto na większe?”, „Zostaw obecne”, „Tak, zmień auto” | „Switch to a bigger car?”, „Keep current”, „Yes, change car” | |
| messages/pl.json:713 | „Czy chcesz wydłużyć okres najmu, aby obniżyć koszty dobowe?” | „Przedłużyć wynajem do {days}?” | „Extend your rental to {days}?” | żargon „koszty dobowe”, „najem” |
| messages/pl.json:681 | „Zmienię termin sam” | „Wybiorę inny termin” | „I'll pick another time” | forma męska |
| messages/pl.json:261–262 | „Podstawienie auta”, „Odbiór auta” | „Podstawienie pod adres”, „Odbiór spod adresu” | „Delivery to address”, „Collection from address” | „Odbiór auta” jako opłata za zwrot myli się z odbiorem przez klienta |
| messages/pl.json:536 | „Ilość: {name}” | „Liczba: {name}” | „Quantity: {name}” | rzeczy policzalne → „liczba” |
| messages/pl.json:629 | „Wpisz adres...” | „np. Marszałkowska 10, Warszawa” | „e.g. 10 Marszałkowska St, Warsaw” | placeholder jako przykład; trzy kropki |
| messages/pl.json:37 | „Panel klienta MobiCars: rezerwacje, płatności i dane konta.” | „Twoje rezerwacje, płatności i dane w jednym miejscu.” | „Your bookings, payments and details in one place.” | słownik: „Moje konto” |
| messages/pl.json:53, 155, 814 | „Panel klienta”, „…do panelu klienta”, „Zaloguj się do panelu klienta” | „Moje konto”, „…do Twojego konta”, „Zaloguj się” | „My account”, „Sign in” | j.w. |
| messages/pl.json:779 | „Mam już {mobi}konto.” | „Mam już konto MobiCars.” | „I already have a MobiCars account.” | [sprawdzić, co wstawia `{mobi}`] |
| messages/pl.json:820 | numer infolinii wpisany na sztywno | „…Infolinia MobiCars: {phone}.” | „…MobiCars phone: {phone}.” | jedno źródło numeru (CMS `contact`) |
| messages/pl.json:665 | „Pokażemy dostępne samochody, gdy podasz miejsce i termin wynajmu.” | „Podaj miejsce i termin, a pokażemy wolne auta i ceny.” | „Enter a place and dates to see available cars and prices.” | najpierw akcja |

### 4.2 Treści CMS nowego frontu (lokalny Strapi, wersja robocza strony `homepage` pl)

Do wpisania w Strapi przez redakcję – nie w kodzie.

| Gdzie (tabela CMS / pole) | Obecnie | Propozycja | Powód |
|---|---|---|---|
| `components_blocks_heroes` id 2: `title` | „Wypożyczalnia Samochodów” | Wariant A z 3.1 | brak obietnicy, wielkie litery |
| …`subtitle` | „Bez kaucji i limitu kilometrów — jedź bez stresu!” | podtytuł A | treść przeniesiona do H1 |
| …`badge` | „Szybka i prosta rezerwacja” | „Na dni i na miesiące” | ogólnik |
| `components_blocks_features` id 1 `title` | „Dlaczego MobiCars” | „Wynajem bez niespodzianek” | nagłówek z obietnicą |
| `components_elements_features` id 1 | „Brak kaucji / Wynajmujesz bez blokady środków na karcie.” | karta „Bez kaucji” z 3.2 | dopowiedzieć wyjątki |
| …id 2 | „Brak limitu kilometrów / Jedź, ile potrzebujesz, bez dopłat za kilometry.” | „Bez limitu kilometrów w Polsce” + tekst z 3.2 | brak zakresu (za granicą limit jest) |
| …id 3 | „Bezpłatne odwołanie / …Anulujesz bez kosztów.” | z warunkiem 72 h (3.2) | obietnica szersza niż regulamin |
| …id 4 | „Wysoka jakość usług / Nowe auta i pomoc na każdym etapie wynajmu.” | „Nowe auta / Samochody mają najwyżej 4 lata.” | pusty frazes |
| …id 5 | „Rezerwacja w 2 minuty” | „Rezerwacja online w kilka minut” | „2 minuty” niesprawdzalne [DO POTWIERDZENIA] |
| …id 6 | „Pełna ochrona / Pakiety ochrony dopasowane do trasy.” | „Pełne ubezpieczenie” + tekst z 3.2 | pakiety nie zależą od trasy |
| …id 11 | „Bez wpisu w KRD / Element z obrazem zamiast ikony.” | usunąć albo podać prawdziwą treść [DO POTWIERDZENIA, co oznacza] | **tekst testowy na produkcyjnej stronie** |
| `components_blocks_features` id 3 `title` | „Jak możemy pomóc” | „Wszystko, czego potrzebujesz przed wynajmem” albo rozbić na sekcje z 3.2 | ogólnik |
| `components_blocks_blog_posts` id 1 `title` | „Przydatne wpisy i porady” | „Porady na drogę” | **dosłownie taki sam nagłówek ma carnet.pl** |
| `components_elements_links` id 12, 15 | „Sprawdź”, „Sprawdź nasze opcje” | CTA z obiektem: „Zobacz pytania i odpowiedzi”, „Zobacz dodatki” | CTA bez obiektu |
| `components_menu_items` id 6 / `components_menu_groups` id 3 | „Test” | „Samochody” / nagłówki grup z 3.4 | dane testowe |
| `components_menu_items` id 7 | „Oddziały” | „Lokalizacje” | słownik |
| `announcements` id 2 | tekst testowy | wyłączyć albo wpisać prawdziwy komunikat | dane testowe |
| `components_site_contacts` | dane testowe (nie infolinia firmy) | +48 881 328 328, kontakt@mobicars.pl, ul. Górczewska 53, 01-401 Warszawa, godziny z 3.4 | dane testowe; godziny „12:00” to nie format godzin otwarcia |
| `layouts.footer_text` | pusty | opis firmy z 3.4 | brak treści |

### 4.3 Kod komponentów

| Ścieżka:linia | Obecnie | Propozycja | Powód |
|---|---|---|---|
| components/layout/site-chrome.tsx:181 | `© MobiCars` | `© {rok} MobiCars Sp. z o.o. Sp. k.` (rok dynamiczny) | pełna nazwa podmiotu |
| components/layout/site-chrome.tsx:169 | `aria-label="MobiCars"` | `aria-label={t.footerNav}` → „Linki w stopce” / „Footer links” | etykieta landmarku nie opisuje zawartości; dwa landmarki `nav` muszą się różnić |
| components/layout/site-chrome.tsx:74 | `sr-only` „Infolinia” obok numeru | nazwa linku: „Zadzwoń na infolinię {phone}” (nowy klucz `layout.callHotline`) | czytnik ekranu powinien usłyszeć akcję, nie samo słowo |
| components/layout/site-chrome.tsx:159 | `SOCIAL_NAMES[platform]` („Facebook”) | „MobiCars na Facebooku” (klucz w messages z `{platform}`) | link otwiera profil MobiCars w nowej karcie – warto dodać „(otwiera się w nowej karcie)” |
| components/layout/site-chrome.tsx:141 | `contact.openingHours` jako jeden ciąg | dwa wiersze: godziny infolinii + „Rezerwacje online i e-maile przyjmujemy całą dobę.” (nowy klucz `layout.onlineAlways`) | rozróżnienie obsługi telefonicznej i online |
| components/blocks/blog-posts.tsx:15 (komentarz) | „Zobacz wszystkie” jako domyślny przycisk | „Wszystkie wpisy” (klucz `layout.allPosts` już istnieje, pl.json:13) | rozróżnialne linki |
| components/ui/preview-banner.tsx:18–21 | tekst PL na sztywno | do `messages` (narzędzie redakcyjne, niski priorytet) | i18n |

---

## 5. Otwarte decyzje biznesowe

1. Czy „bez kaucji” może być w H1 przy wyjątkach (wiek, staż, pełny bak, spółki)? Rekomendacja: tak, z mikrolinią warunków pod wyszukiwarką (wariant A). Jeśli nie – wariant B.
2. Jedna wersja zasad dla kierowców poniżej 21 lat / ze stażem poniżej roku: „nie wynajmujemy” czy „wynajmujemy z kaucją”.
3. Czas wydania auta: 10–15 czy 20–30 minut.
4. Bezpłatne odwołanie: 72 h dla wszystkich rezerwacji? Co z zaliczką po tym terminie?
5. Wiek floty: „do 4 lat” czy „3–4 lata”.
6. Ostatni krok rezerwacji: „Wyślij rezerwację” (rekomendacja, zgodne z procesem) zamiast „Rezerwuj”.
7. Średnia ocena i liczba opinii Google do sekcji opinii.
8. Lista miast z podstawieniem pod adres i liczba lotnisk.
