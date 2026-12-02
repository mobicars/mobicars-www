# Audyt treści – strony miast i punktów lokalnych

Data: 2026-11-13. Autor: redakcja PL/EN. Tylko odczyt – w CMS i w kodzie nic nie zmieniono.
Źródło: `http://localhost:3000/sitemap.xml` → strony pobrane GET-em (wszystkie 200), z HTML wyciągnięte `<title>`, meta description i widoczny tekst `<main>`.
Zasady nadrzędne: dopiski na górze `copy-2.md` i decyzje z `PLAN.md` (2026-11-13): „bez kaucji” bez wyjątków; bez limitu km, ponad 30 lokalizacji, „9/10” i „od 79 zł” w title strony głównej zostają w brzmieniu klienta. Fakty potwierdzone (regulamin): potwierdzenie rezerwacji do 2 h w godzinach biura / do 24 h poza nimi; zaliczka 15%, min. 100 zł, przepada przy odwołaniu < 72 h; przedłużenie ≥ 12 h przed końcem; zakaz wjazdu do RU/BY/UA; podstawienie pod adres w wybranych miastach za opłatą zależną od miejsca. Infolinia (copy-2.md): pn–pt 7:00–20:00, sob. 8:00–20:00, nd. 12:00–20:00. Najniższa cena dzienna w systemie rezerwacji: 89 zł/doba przy najmie od 30 dni (1 doba od 179 zł).

## Zakres

**Sprawdzono 55 stron**: 23 miasta PL, 16 miast EN, 8 punktów lokalnych PL, 8 punktów lokalnych EN.

- Bez wersji EN: Łódź Lotnisko Reymonta, Poznań, Poznań Lotnisko Ławica, Rzeszów, Rzeszów Lotnisko Jasionka, Serock, Toruń (7 stron) – tylko informacyjnie.
- Bloki wspólne (formularz, „Polecane samochody”, „Gdzie odbierzesz auto”, opinie Google) oceniam tylko tam, gdzie wpływają na treść, np. polskie opinie na stronach EN.

---

## 1. Błędy krytyczne

Łącznie **42 pozycje** (część dotyczy kilku URL-i naraz). Kolejność: kaucja → ceny → obietnice i sprzeczności.

### 1A. Kaucja – 13 pozycji (zasada 1: „bez kaucji” dosłownie i bez wyjątków)

| # | URL | Obecny tekst | Propozycja |
|---|---|---|---|
| K1 | /pl/wypozyczalnia-samochodow-krakow | „Jedynie w szczególnych przypadkach pobieramy kaucję lub depozyt, ale zazwyczaj nie musisz martwić się o dodatkowe opłaty…” | „Nie pobieramy kaucji i nie liczymy kilometrów w Polsce – płacisz za wynajem i wybrane dodatki.” |
| K2 | /pl/wypozyczalnia-samochodow-krakow (FAQ „Ile trzeba mieć lat…”) | „…W przeciwnym wypadku jest możliwość wynajmu samochodu za kaucją.” | Usunąć zdanie. Zostaje: „Wystarczy ukończone 21 lat i prawo jazdy od co najmniej roku.” [DO POTWIERDZENIA: 21 lat / 1 rok; młodszych kierowców kierujemy do infolinii, bez wzmianki o kaucji] |
| K3 | /en/car-rental-krakow | „Only in special cases do we charge a deposit or security deposit, but usually…” | „We don't charge a deposit, and there's no mileage limit in Poland – you pay for the rental and any extras you choose.” |
| K4 | /en/car-rental-krakow (FAQ age) | „Otherwise, you can rent a car with a deposit.” | Usunąć zdanie. |
| K5 | /pl/wypozyczalnia-samochodow-lodz | „Wysokość kaucji – zazwyczaj nie wymagamy kaucji lub depozytu…, jednak w poszczególnych przypadkach może być ona wymagana.” | „Kaucja – nie pobieramy kaucji.” |
| K6 | /pl/wypozyczalnia-samochodow-lodz (FAQ) | „Czy wysokość kaucji zależy od rodzaju samochodu? Tak, w niektórych przypadkach… W większości przypadków nie pobieramy kaucji…” | Pytanie: „Czy pobieracie kaucję?” Odpowiedź: „Nie. Wynajmujemy auta bez kaucji.” |
| K7 | /en/car-rental-lodz | „Security deposit amount – we do not usually require a security deposit…, however in individual cases it may be required.” | „Deposit – we don't charge a deposit.” |
| K8 | /en/car-rental-lodz (FAQ) | „Does the deposit amount depend on the type of car? Yes, in some cases… In most cases, we do not charge…” | „Do you charge a deposit? No. We rent cars with no deposit.” |
| K9 | /pl/wypozyczalnia-samochodow-katowice-lotnisko-pyrzowice | „u nas nie zostawiasz kaucji, jeśli spełniasz warunki” | „u nas nie zostawiasz kaucji i nie liczysz kilometrów w Polsce.” |
| K10 | /en/car-rental-katowice-airport-pyrzowice | „you do not leave a deposit if you meet the conditions” | „you don't leave a deposit, and there's no mileage limit in Poland.” |
| K11 | /pl/wypozyczalnia-samochodow-warszawa-lotnisko-modlin | „Nie wymagamy wpłacania depozytu jeśli spełniasz warunki.” | „Nie pobieramy kaucji.” |
| K12 | /en/car-rental-warsaw-modlin-airport | „We do not require a deposit if you meet the conditions.” | „We don't charge a deposit.” |
| K13 | 7 stron EN punktów lokalnych: /en/local-car-rental/legionowo-center, warsaw-bemowo, warsaw-bialoleka, warsaw-bielany, wroclaw-downtown, wroclaw-krzyki, wroclaw-old-town | „Once you receive confirmation of vehicle availability, please pay a deposit to confirm your reservation.” – zaliczka nazwana „deposit”, czyli to samo słowo co w obietnicy „no deposit” | „Once we confirm the car is available, pay the advance payment (15%, min. PLN 100) to secure your booking.” (to samo nazewnictwo co w ścieżce rezerwacji: *advance payment*) |

Do decyzji (nie liczę jako błędu, bo gwiazdka pochodzi od klienta – PLAN, decyzja „przenosimy 1:1”): /pl/lokalna-wypozyczalnia-samochodow/warszawa-bemowo i …/warszawa-bielany mają „Brak kaucji*” i „Płacisz tylko za wynajem, (szczegóły w FAQ)”. FAQ na tych stronach nie ma żadnego pytania o kaucję, więc gwiazdka do niczego nie prowadzi i sugeruje wyjątek. Na pozostałych stronach jest „Brak kaucji / Płacisz tylko za wynajem”. Rekomendacja: zapytać klienta, czy można ujednolicić do wersji bez gwiazdki. Jeśli gwiazdka zostaje, trzeba poprawić przecinek: „Płacisz tylko za wynajem (szczegóły w FAQ)”.

### 1B. Ceny – 13 pozycji (zasada 2: na stronach miast każda kwota jest do zgłoszenia; system rezerwacji podaje minimum 89 zł/doba przy 30+ dniach)

| # | URL | Pole | Obecny tekst | Propozycja |
|---|---|---|---|---|
| C1 | /pl/…-warszawa, …-krakow, …-krakow-lotnisko-balice, …-legionowo, …-warszawa-lotnisko-chopina, …-warszawa-lotnisko-modlin, …-wroclaw (7) | title | „… bez kaucji \| od 79 zł” | „Wypożyczalnia samochodów {Miasto} bez kaucji \| MobiCars”. „Od 79 zł” zostaje tylko w title strony głównej (decyzja klienta). Ewentualną cenę w title stron miast trzeba brać z systemu, z warunkiem („od 89 zł/doba przy najmie od 30 dni”), a to się w title nie zmieści. |
| C2 | /pl/wypozyczalnia-samochodow-wroclaw-lotnisko-kopernika | description + akapit 2 | „auta od 79 zł/dzień”; „Samochody dostępne są już od 79 zł za dobę” | Usunąć kwotę: „Aktualne ceny zobaczysz po wybraniu terminu – im dłuższy najem, tym niższa stawka za dobę.” |
| C3 | /pl/wypozyczalnia-samochodow-warszawa-lotnisko-chopina | akapit 2 + FAQ „Ile kosztuje…” | „Samochody dostępne są już od 79 zł za dobę”; „zaczynają się od 79 zł za dobę” | jak C2 |
| C4 | /pl/wypozyczalnia-samochodow-gdansk | akapit | „rozpoczynają się już od 79 złotych za jeden dzień. To najtańszy wynajem aut w Gdańsku i całym Trójmieście.” | „Cena zależy od klasy auta i długości najmu – sprawdzisz ją w wyszukiwarce. Im dłuższy najem, tym niższa stawka za dobę.” (usunąć „najtańszy”) |
| C5 | /pl/wypozyczalnia-samochodow-katowice | „Ile kosztuje…” | „ceny za dobę rozpoczynają się już od blisko 75 złotych” | jak C4 |
| C6 | /pl/wypozyczalnia-samochodow-torun | „Skorzystaj z naszej oferty…” | „wynająć samochód możesz już od 70 złotych za dzień!” | jak C4 |
| C7 | /pl/wypozyczalnia-samochodow-kielce | FAQ | „kosztuje od kilkudziesięciu złotych za dobę” – poniżej minimum z systemu | „Cenę zobaczysz po wybraniu terminu i miejsca odbioru; zależy od klasy auta i długości najmu.” |
| C8 | /en/car-rental-krakow, …-krakow-balice-airport, …-legionowo, …-warsaw, …-warsaw-modlin-airport, …-wroclaw („From €19/day”), …-warsaw-chopin-airport („from 19€”), …-wroclaw-copernicus-airport (description „€19/ day”) | title / description | Kwota w euro: serwis liczy w PLN, a 19 € to też nie jest wartość z systemu | „Car rental {City} with no deposit \| MobiCars” |
| C9 | /en/car-rental-warsaw-chopin-airport | akapit 2 vs FAQ | „from just 19€ per day” obok „start at PLN 79 per day” – dwie różne ceny na jednej stronie | Obie kwoty usunąć; wersja jak C2 po angielsku: „You'll see current prices once you pick your dates – the longer the rental, the lower the daily rate.” |
| C10 | /en/car-rental-wroclaw-copernicus-airport | akapit 2 | „from just 79 PLN per day” | jak C9 |
| C11 | /en/car-rental-gdansk | akapit | „starting from just 79 PLN for one day. This is the cheapest car rental in Gdańsk…” | jak C9, bez „cheapest” |
| C12 | /en/car-rental-katowice | „How much…” | „prices per day start at nearly 75 PLN” | jak C9 |
| C13 | /en/car-rental-kielce | FAQ | „from several dozen złoty per day” | jak C9 |

### 1C. Nieprawdziwe lub niepotwierdzone obietnice i sprzeczności – 16 pozycji

| # | URL | Obecny tekst | Problem | Propozycja |
|---|---|---|---|---|
| S1 | PL+EN: …-warszawa-lotnisko-chopina („działa… całą dobę, przez wszystkie dni roku”, „zawsze ktoś będzie czekać z kluczykami”), …-wroclaw-lotnisko-kopernika („całą dobę przez wszystkie dni roku”), /lokalna…/legionowo-centrum FAQ („podstawiamy samochody 24/7”), /lokalna…/warszawa-bielany FAQ („odbior jest możliwy 24/7”), …-gdansk i …-radom („o każdej porze dnia i nocy”), …-katowice-lotnisko-pyrzowice („wsparciem 24/7”) | 24/7 | [DO POTWIERDZENIA]. Sprzeczne z godzinami infolinii (pn–pt 7–20, sob. 8–20, nd. 12–20) | „Godzinę odbioru ustalamy przy rezerwacji – także wcześnie rano i późnym wieczorem [DO POTWIERDZENIA zakres]. Infolinia: pn–pt 7:00–20:00, sob. 8:00–20:00, nd. 12:00–20:00.” EN analogicznie, bez „24/7”. |
| S2 | /pl/wypozyczalnia-samochodow-rzeszow-lotnisko-jasionka | „Krzemieniec – z wynajętym samochodem w ciągu kilku godzin możesz dotrzeć do Krzemieńca…” | Krzemieniec leży na Ukrainie, a wjazd do UA jest zakazany | Usunąć punkt; w zamian np. „Przemyśl – twierdza i starówka nad Sanem, ok. 1,5 h jazdy.” |
| S3 | PL+EN: …-warszawa-lotnisko-chopina („Możesz też podróżować poza granicę – wystarczy wcześniejsze ustalenie”), …-wroclaw-lotnisko-kopernika (akapit + FAQ „Do Pragi 280 km, do Berlina 380 km”), …-krakow-lotnisko-balice („ruszać w Polskę i za granicę, gdzie tylko chcesz!”), …-kielce („nawet za granicę”) | wyjazd za granicę bez zastrzeżeń | Brak zakazu RU/BY/UA; „gdzie tylko chcesz” jest nieprawdą | „Wyjazd za granicę jest możliwy po zgłoszeniu przy rezerwacji. Nie można wjeżdżać do Rosji, Białorusi ani Ukrainy.” EN: „Trips abroad are possible if you tell us when booking. Driving into Russia, Belarus or Ukraine is not allowed.” |
| S4 | /pl/wypozyczalnia-samochodow-poznan-lotnisko-lawica | „odbierzesz auto spod Lotniska Balice bądź Dworca Głównego PKP” | Balice to Kraków | „…spod Lotniska Poznań-Ławica bądź dworca Poznań Główny” |
| S5 | /en/car-rental-gdansk | title „Car Rental in Cracow – Cheap Car Hire - Rent a Car” | Zła nazwa miasta w title | „Car rental Gdańsk with no deposit \| MobiCars” |
| S6 | „Carsharing” w meta description 21 stron (PL: Gdańsk, Katowice, Katowice-Pyrzowice, Kielce, Lublin, Łódź, Łódź-Reymonta, Poznań, Poznań-Ławica, Radom, Rzeszów, Rzeszów-Jasionka, Serock, Toruń; EN: Gdańsk, Katowice, Katowice-Pyrzowice, Kielce, Lublin, Łódź, Radom); treść: Pyrzowice („dzięki usłudze Carsharingu, który wdrażamy”), Modlin („odebrać auto naszą aplikacją”, „dokumenty podpisujesz elektronicznie”) | carsharing, aplikacja, e-podpis | [DO POTWIERDZENIA]. Usługa „wdrażana”, więc dziś jej nie ma | Usunąć „Carsharing” z description. W treści: „Odbiór auta umawiamy przy rezerwacji; dokumenty podpisujesz przy odbiorze.” [DO POTWIERDZENIA, czy umowę podpisuje się elektronicznie] |
| S7 | „Ubezpieczenie OC, AC i NNW jest wliczone w cenę”, „pełne ubezpieczenie w cenie” (…-warszawa-lotnisko-chopina, …-wroclaw-lotnisko-kopernika, …-wroclaw, …-legionowo, PL+EN); „jest w pełni ubezpieczony” (…-lublin); „brak kosztów ubezpieczenia i napraw” (…-gdansk, …-poznan, …-poznan-lotnisko-lawica, …-kielce) | ubezpieczenie | Sprzeczne z FAQ Krakowa (udział w szkodzie wg SWU, dopłata za Ochronę Komfort/Premium) i z FAQ samego Chopina („wszystko zależy od pakietu ochrony”) | Wzorzec W9 |
| S8 | /pl/…-wroclaw FAQ „Czy wynajem na lotnisku… jest droższy?” („Ceny… są takie same jak przy standardowym podstawieniu pod adres. Nie naliczamy dodatkowych opłat lotniskowych ani surcharge'u”); …-wroclaw („Żadnych dodatkowych opłat za oczekiwanie”); …-warszawa-lotnisko-chopina („Opłata lotniskowa jest wliczona w cenę”) | opłaty za miejsce | Regulamin: podstawienie za opłatą zależną od miejsca; front ma osobne opłaty za wydanie/zwrot i podstawienie | FAQ: „Opłata za wydanie lub podstawienie auta zależy od miejsca – widzisz ją w podsumowaniu przed wysłaniem rezerwacji.” Zdanie o oczekiwaniu usunąć [DO POTWIERDZENIA]. |
| S9 | …-radom („Płatności możesz dokonać online po zatwierdzeniu wynajmu, lub też na miejscu”; „Nie pobieramy dodatkowych opłat”); …-katowice FAQ („opłacić wynajem. Potwierdzenie… mailem i SMS-em”); …-chopina, …-wroclaw-lotnisko („to kwota, którą zapłacisz przy odbiorze”), PL+EN | płatność, zaliczka | Pomija zaliczkę (15%, min. 100 zł) i czas potwierdzenia; „nie pobieramy dodatkowych opłat” przeczy załącznikowi „Opłaty dodatkowe” do SWU | Wzorzec W11 |
| S10 | …-warszawa-lotnisko-chopina, …-wroclaw-lotnisko-kopernika („Możesz zarezerwować nawet kilka godzin przed odbiorem”, „Zarezerwuj samochód w 1 minutę… Potwierdzenie trafia na e-mail”), …-legionowo („rezerwacji online nawet na kilka godzin przed odbiorem”), PL+EN | czas rezerwacji | Potwierdzenie przychodzi do 2 h w godzinach biura / do 24 h poza nimi | Wzorzec W11 |
| S11 | /pl/…-legionowo FAQ (+EN) | „przedłużenie możliwe jest online lub przez telefon. Samochód możesz zatrzymać tak długo, jak potrzebujesz.” | Regulamin: przedłużenie zgłaszamy ≥ 12 h przed końcem; zależy od dostępności auta | „Tak – przedłużenie zgłoś online lub telefonicznie najpóźniej 12 godzin przed końcem najmu. Potwierdzimy je, jeśli auto jest dostępne.” |
| S12 | /pl/…-wroclaw-lotnisko-kopernika FAQ awaria („skontaktować się z infolinią… 881 328 328. Zapewniamy pomoc drogową i auto zastępcze”), …-chopina (to samo bez numeru), PL+EN | awaria | Infolinia działa w godzinach (PLAN: luka do potwierdzenia – czy jest numer alarmowy 24 h); auto zastępcze [DO POTWIERDZENIA] | „W razie awarii lub kolizji zadzwoń pod numer podany w umowie najmu. [DO POTWIERDZENIA: assistance 24 h, auto zastępcze – od pakietu]” |
| S13 | /pl/…-krakow, …-lodz („od 1 do 60 dni”, „od 1 do 36 miesięcy lub na czas nieokreślony”, „po upływie 6 miesięcy… wymiany samochodu na nowszy model”) vs /pl/…-legionowo („od 1 miesiąca do 6, a nawet do 12 miesięcy”); /pl/…-warszawa („Wybieraj wynajem samochodów na: godziny, dni, miesiące”) i /lokalna…/warszawa-mokotow („nawet na kilka godzin”) vs FAQ Mokotowa („od 1 dnia”) | zakres najmu | Sprzeczne zakresy i niepotwierdzone warunki | „Wynajmujemy auta na doby (od 1 dnia) i na miesiące [DO POTWIERDZENIA maks. okres i wymiana auta].” Usunąć „godziny”. |
| S14 | /pl/…-warszawa-lotnisko-chopina + EN | „Dzięki napędowi elektrycznemu możesz legalnie poruszać się buspasami… oraz bezpłatnie zaparkujesz w płatnych strefach” | Uprawnienie aut elektrycznych do buspasów wygasło 1.01.2026 [sprawdzić prawnie]; parkowanie – sprawdzić aktualne zasady SPPN | Usunąć zdanie o buspasach; parking: „W wielu strefach płatnego parkowania auta elektryczne parkują bezpłatnie – sprawdź zasady danej strefy.” |
| S15 | /pl/…-warszawa-lotnisko-chopina + EN | „Na terenie lotniska Chopina działają dwa terminale pasażerskie” | Od lat jeden zintegrowany terminal (Terminal A) | „Lotnisko ma jeden terminal pasażerski…” albo usunąć zdanie |
| S16 | /pl/wypozyczalnia-samochodow-warszawa (+EN) | „wystarczy dowód osobisty lub paszport, aby w krótkim czasie wynająć auto” | Pomija prawo jazdy i kartę płatniczą (inne strony: 3 dokumenty) | „wystarczy prawo jazdy, dowód osobisty lub paszport i karta płatnicza” |

---

## 2. Wzorce do poprawy hurtem

Jedna propozycja brzmienia na każdy wzorzec. Lista URL-i dotyczy obecnego stanu.

**W1. H1 z szablonu „Wypożyczalnia samochodów {X} – tani wynajem bez kaucji na lotnisku i w mieście”** – 18 stron PL (wszystkie miasta poza Kielcami, Lublinem, Serockiem, Toruniem i Legionowem). Na stronach lotnisk brzmi to „Lotnisko Chopina – … na lotnisku i w mieście”. „Tani” to obietnica cenowa bez pokrycia (minimum 89 zł przy 30 dniach).
- Miasta: „Wypożyczalnia samochodów {Miasto} – bez kaucji i bez limitu kilometrów”
- Lotniska: „Wypożyczalnia samochodów na lotnisku {Nazwa} – bez kaucji i bez limitu kilometrów”
- EN (wszystkie 16 miast, w tym „Cars on Rent …” w Łodzi, Radomiu, Warszawie i Wrocławiu – kalka z indyjskiego angielskiego; „Lódź” z błędnym znakiem): „Car rental in {City} – no deposit, unlimited mileage” / „Car rental at {Airport} – no deposit, unlimited mileage”.

**W2. Meta title w Title Case i z keyword stuffingiem** – PL: „… – Wynajem Aut Bez Kaucji” (Gdańsk, Katowice, Katowice-Pyrzowice, Kielce, Lublin, Łódź, Łódź-Reymonta, Poznań, Poznań-Ławica, Radom, Rzeszów, Rzeszów-Jasionka, Serock, Toruń), „– Tani Wynajem Aut Bez Kaucji | MobiCars” (Radom lotnisko), „Wypożyczalnia Samochodów Lotnisko Wrocław Strachowice Bez Kaucji”, „… | od 79 zł | Tani wynajem aut” (Legionowo). EN: „– Cheap Car Hire - Rent a Car”, „Car Rental … - Car Rental Without Deposit”.
- PL: „Wypożyczalnia samochodów {Miasto/Lotnisko} bez kaucji | MobiCars”
- EN: „Car rental {City/Airport} with no deposit | MobiCars”

**W3. Meta description z szablonu** – „Wypożyczalnia aut w {X}. Bez kaucji i bez limitu kilometrów. Atrakcyjne ceny, nowoczesna flota, rezerwacja online. Carsharing.” (14 PL + 7 EN). Do tego „Szybka rezerwacja online – zarezerwuj w 1 minutę!” (Warszawa, Kraków, Balice, Legionowo, Chopin, Modlin, Wrocław + EN).
- „Wynajem samochodu w {Mieście} bez kaucji i bez limitu kilometrów w Polsce. Odbiór w {punkt: przy dworcu / na lotnisku / pod adresem}. Sprawdź dostępne auta i zarezerwuj online.”
- EN: „Rent a car in {City} with no deposit and unlimited mileage in Poland. Pick-up {at the station / at the airport / at your address}. Check available cars and book online.”

**W4. Kaucja z wyjątkami** (K1–K12) – wszędzie jedno brzmienie: „Nie pobieramy kaucji. Płacisz za wynajem i wybrane dodatki.” / „No deposit. You pay for the rental and any extras you choose.” Na stronach EN zaliczkę zawsze nazywamy *advance payment*, nigdy *deposit* (K13).

**W5. Kwoty „od X zł” w treści** (C2–C7, C9–C13) – „Cenę zobaczysz po wybraniu terminu i miejsca odbioru. Zależy od klasy auta i długości najmu – im dłużej, tym niższa stawka za dobę.” Jeśli redakcja chce podać kwotę, to tylko z systemu i z warunkiem: „od 89 zł za dobę przy najmie od 30 dni”.

**W6. 24/7 i „o każdej porze dnia i nocy”** (S1) – „Godzinę odbioru ustalamy przy rezerwacji. Infolinia: pn–pt 7:00–20:00, sob. 8:00–20:00, nd. 12:00–20:00.” Odbiór poza tymi godzinami – [DO POTWIERDZENIA].

**W7. Blok „Jak wygląda odbiór na lotnisku”** (Pyrzowice, Balice, Radom lotnisko, Modlin; PL+EN): „Wpisz numer lotu…”, „Po wylądowaniu otrzymasz SMS z dokładną lokalizacją auta, a nasz kierowca będzie śledził numer lotu…”. To samo: „Śledzimy numery lotów i dostosowujemy podstawienie” (Katowice FAQ), „dostosowujemy godzinę podstawienia… do rzeczywistego czasu przylotu” (Wrocław), „gotowe do odbioru dokładnie na godzinę Twojego przylotu” (Chopin). Wszystko [DO POTWIERDZENIA].
- „Podaj numer lotu w rezerwacji. Przed przylotem skontaktujemy się z Tobą i przekażemy, gdzie czeka auto. Jeśli lot się opóźni, zadzwoń na infolinię – ustalimy nową godzinę odbioru.”

**W8. „Bez ukrytych opłat / kosztów”, „cena, którą widzisz, to cena, którą płacisz”, „nie pobieramy dodatkowych opłat”** – prawie wszystkie strony miast PL i EN. [DO POTWIERDZENIA]: SWU ma załącznik „Opłaty dodatkowe”.
- „Pełną cenę – z wybranymi dodatkami i opłatą za miejsce odbioru – widzisz przed wysłaniem rezerwacji.”

**W9. Ubezpieczenie** (S7)
- „Każde auto ma ubezpieczenie OC i AC. Zakres Twojej odpowiedzialności za szkody opisują Standardowe Warunki Umowy – możesz go zmniejszyć, wybierając pakiet ochrony przy rezerwacji.” (NNW – [DO POTWIERDZENIA])

**W10. Wyjazd za granicę** (S3)
- „Wyjazd za granicę jest możliwy po zgłoszeniu przy rezerwacji. Nie można wjeżdżać do Rosji, Białorusi ani Ukrainy.” (limit km za granicą wg SWU – [DO POTWIERDZENIA], czy go podawać)

**W11. Proces rezerwacji i płatności** (S9, S10 i lista kroków na 8 stronach punktów lokalnych)
- „Wybierz miejsce, termin i auto, a potem wyślij rezerwację. Potwierdzimy ją w godzinach pracy biura do 2 godzin, poza nimi do 24 godzin. Potem wpłacasz zaliczkę – 15% ceny, min. 100 zł. Resztę płacisz przy odbiorze. Zaliczka przepada, jeśli odwołasz rezerwację później niż 72 godziny przed odbiorem.”
- Szablon lokalny miesza formy: „Dla Państwa wygody oferujemy… Skontaktuj się z nami” (Państwo + Ty). Wersja: „Wolisz zarezerwować telefonicznie albo w biurze? Zadzwoń lub napisz – pomożemy.”

**W12. „Najtańsza / najlepsza wypożyczalnia”, „najlepszy wybór”** (Gdańsk, Katowice, Legionowo, Warszawa, Wrocław, Łódź + EN) – usunąć. Np. „Najtańsza wypożyczalnia samochodów z obsługą całej Polski” → „Punkty odbioru w całej Polsce”.

**W13. „Nowe auta / nowoczesna flota / nie starsze niż 4 lata / zatankowane”** (Gdańsk, Kielce, Radom, Toruń, Poznań, Kraków, Łódź, Wrocław, Modlin; meta „nowoczesna flota”) – [DO POTWIERDZENIA].
- „Auta są regularnie serwisowane, czyste i gotowe do drogi.”

**W14. Ucięte leady z wielokropkiem** – pierwszy akapit urywa się na „…”: Łódź Lotnisko Reymonta („gdzie…”), Poznań („do tego…”), Rzeszów („Warto tu zatrzymać się na dłużej,…”), Rzeszów Jasionka („masz pełną…”), Serock („w…”), Toruń („Dzięki dziennej stawce…”). Nad nimi H2 powtarza H1 („Wypożyczalnia samochodów - Toruń”). Przy kopiowaniu przeniesiono zajawkę zamiast pełnego tekstu. Trzeba dopisać pełne zdanie albo je skrócić, a H2 usunąć.

**W15. Zduplikowane treści** – /pl/…-poznan i /pl/…-poznan-lotnisko-lawica mają ten sam tekst (słowo w słowo). Chopin i Wrocław-lotnisko mają te same akapity o kaucji, opłatach i krokach. Opinie: 8 stron punktów lokalnych PL i EN pokazuje ten sam zestaw polskich opinii (także na stronach EN), a nagłówek „…naszą wypożyczalnię w Legionowie” stoi nad opiniami z Wrocławia. Propozycja: Ławica – osobny tekst o lotnisku. Nagłówek opinii neutralny: „Co mówią nasi klienci” / „What our customers say”, a na EN – adnotacja „Opinie w języku polskim” albo opinie EN.

**W16. Konkretne modele aut w treści** (Yaris, Corsa, 308 SW, Astra, Qashqai, RAV4, X-Trail, MG HS, MG4, Proace City) – dostępność per punkt [DO POTWIERDZENIA], a blok „Polecane samochody” i tak pokazuje auta z systemu. Lepiej: „np.” + link do floty. Usunąć zbitkę „Toyota Yaris Automat – … z automatyczną skrzynią biegów Skoda Fabia” (Chopin).

**W17. Nazwa marki** – „MobiCars” i „Mobicars” na zmianę, nawet w obrębie jednej strony (Warszawa, Katowice, Chopin, Wrocław-lotnisko). Ujednolicić do „MobiCars”.

**W18. Liczby i fakty niepotwierdzone** – „Zaufało nam już tysiące podróżnych” (Modlin), „Opinie klientów potwierdzają, że jesteśmy najlepszą wypożyczalnią w regionie” (Legionowo), „wieloletnie doświadczenie” (Gdańsk), „Obsługujemy punkt… od lat” (Chopin, Wrocław-lotnisko), „Odbiór… nie zajmie więcej niż kilka minut / 15 minut” (Łódź, Bielany, Pyrzowice), „Nie pobieramy opłaty przygotowawczej” (Legionowo-centrum, Mokotów, Legionowo EN), „preferencyjne warunki dla stałych klientów” (Katowice, Gdańsk), „zniżki przy wcześniejszej rezerwacji… pakiety weekendowe i tygodniowe” (Chopin, Wrocław-lotnisko) – wszystkie [DO POTWIERDZENIA]; do czasu potwierdzenia usunąć.

---

## 3. Tabela per strona

Tylko rzeczy warte poprawy, ponad pozycje z sekcji 1 i wzorce z sekcji 2. Skróty URL: `/pl/…-X` = `/pl/wypozyczalnia-samochodow-X`, `/lok/X` = `/pl/lokalna-wypozyczalnia-samochodow/X`.

### 3.1 Punkty lokalne PL

| URL | Pole | Obecny tekst (skrót) | Propozycja | Powód |
|---|---|---|---|---|
| /lok/legionowo-centrum | description | „…na delegację, rodzinny weekend i wypad na Mazury” (ok. 230 znaków) | „Wypożyczalnia samochodów w centrum Legionowa – biuro na dworcu PKP. Bez kaucji i bez limitu km w Polsce. Rezerwacja online.” | za długi (ucięty w SERP) |
| /lok/legionowo-centrum | akapit | „Legionowo jest naturalnym „bufferem”” | „…naturalnym przystankiem po drodze” | anglicyzm |
| /lok/legionowo-centrum | akapit | „na lot do Warsaw Modlin” | „na lot z Modlina” | angielska nazwa w PL |
| /lok/legionowo-centrum | FAQ | „Nasze biuro wypożyczalni mieście się na Dworcu PKP…” | „Nasze biuro mieści się na dworcu PKP Legionowo, ul. Tadeusza Kościuszki 8A, 05-120 Legionowo.” | literówka |
| /lok/legionowo-centrum | FAQ | „…podstawiamy samochody 24/7.” | wzorzec W6 | S1 |
| /lok/legionowo-centrum | FAQ | „Czy pobieracie opłatę przygotowawczą? Nie pobieramy…” | usunąć do potwierdzenia | W18 |
| /lok/warszawa-bemowo | atut | „Brak kaucji*” + „Płacisz tylko za wynajem, (szczegóły w FAQ)” | patrz uwaga pod 1A | gwiazdka bez odsyłacza, przecinek |
| /lok/warszawa-bemowo | akapit | „Nasze biuro mieści się przy ulica Górczewska 53” | „…przy ul. Górczewskiej 53” | błąd fleksji |
| /lok/warszawa-bemowo | H3 | „FAQ – Wypożyczalnia Samochodów Warszawa Bemowo” | „FAQ – wypożyczalnia samochodów Warszawa Bemowo” | Title Case |
| /lok/warszawa-bemowo | description | „Bemowo bez zjazdów do centrum: odbiór… w rejonie lotniska Babice. Elastyczne godziny…” | „Wypożyczalnia samochodów na Bemowie: odbiór przy Górczewskiej, Lazurowej, CH Bemowo lub pod adresem. Bez kaucji, rezerwacja online.” | „elastyczne godziny” [DO POTWIERDZENIA]; Babice to nie lotnisko pasażerskie |
| /lok/warszawa-bialoleka | akapit | „…formalności zamykasz w kilka minut”; „przeklikania się z komunikacji do auta” | „…formalności są krótkie”; „przesiadki z komunikacji do auta” | obietnica czasu; dziwne słowo |
| /lok/warszawa-bielany | akapit | „UWAGA – od niedawna Galeria Młociny wprowadziła płatne parkowanie… do zdecydowanie wystarczający czas… nie potrwa więcej niż 15 minut. Każda kolejna rozpoczęta godzina to 5 zł.” | „Wskazówka: na parkingu Galerii Młociny pierwsza godzina jest bezpłatna – na odbiór auta wystarczy.” | wersaliki, literówka („do” → „to”), cudza cena, która się zdezaktualizuje, obietnica 15 min |
| /lok/warszawa-bielany | FAQ | „Jeśli masz potwierdzoną rezerwację, to odbior jest możliwy 24/7.” | wzorzec W6 | S1, literówka |
| /lok/warszawa-bielany | atut | „Brak kaucji*” + „(szczegóły w FAQ)” | patrz uwaga pod 1A | jw. |
| /lok/warszawa-mokotow | akapit | „Auto możesz wynająć nawet na kilka godzin” | „Auto wynajmiesz już na jedną dobę.” | S13 |
| /lok/warszawa-mokotow | sekcja | dwa nagłówki o Królikarni: „Królikarnia – pałac i park rzeźby” i „Park Arkadia i Pałac Królikarnia” | drugi: „Park Arkadia – wąwozy i stare drzewa” | duplikat |
| /lok/warszawa-mokotow | akapit | „Mokotów to jedna z największych dzielnic biurowych w Polsce… Domaniewska (tzw. Mordor)” | „…jedno z największych zagłębi biurowych w Warszawie” | nadmierne uogólnienie; potoczne „Mordor” do decyzji |
| /lok/warszawa-mokotow | FAQ | „Tak, wynajem dostępny jest już od 1 dnia bez opłaty przygotowawczej!” | „Tak, wynajmujemy auta już od jednej doby.” | W18, wykrzyknik |
| /lok/wroclaw-krzyki | H3 | „Co wyróżnia naszą wypożyczalnie samochodów?” – pod nim tylko atrakcje dzielnicy | „Co warto zobaczyć w Krzykach?” | nagłówek nie pasuje do treści, literówka (wypożyczalnię) |
| /lok/wroclaw-krzyki | FAQ | „…daje pełen obraz Krzyków w wersji „light”” | „…to krótka wersja zwiedzania Krzyków” | anglicyzm |
| /lok/wroclaw-srodmiescie | H4 | „Ostrów Tumski – wyspa ciszy i światł” | „…wyspa ciszy i świateł” | literówka |
| /lok/wroclaw-srodmiescie | akapit | „spokojny mikrocity-break” | „krótki wypad do miasta” | anglicyzm |
| /lok/wroclaw-stare-miasto | akapit | „bez pospiechu” | „bez pośpiechu” | literówka |
| /lok/wroclaw-stare-miasto | FAQ | „W Mobicars podróż „One-Way” jest jak najbardziej możliwa.” | „Tak – możesz oddać auto w innym mieście. Wybierz miejsce zwrotu przy rezerwacji.” | anglicyzm, marka |
| wszystkie /lok/* | blok | „Dla Państwa wygody… Skontaktuj się z nami – chętnie pomożemy!” | W11 | mieszanie form |

### 3.2 Miasta PL

| URL | Pole | Obecny tekst (skrót) | Propozycja | Powód |
|---|---|---|---|---|
| /pl/…-gdansk | akapit | „MobiCars to najtańszy wynajem samochodów i najlepsze warunki dla klientów.” | usunąć | W12 |
| /pl/…-gdansk | akapit | „stolica polskiego pomorza” | „stolica Pomorza” | wielka litera |
| /pl/…-gdansk | akapit | „Wszystkie auta… są nowymi modelami… podstawione o każdej porze dnia i nocy pod Lotniskiem…” | „Auto odbierzesz na lotnisku lub przy dworcu Gdańsk Główny – godzinę ustalamy przy rezerwacji.” | W13, S1 |
| /pl/…-gdansk | akapit | „…oferujemy małe kompaktowe auta, luksusowe pojazdy o statusie premium czy samochody” | dokończyć zdanie albo uciąć po „premium” | urwane zdanie |
| /pl/…-gdansk | akapit | „regularnie serwisowane w autoryzowanych serwisach”; „na miesiące lub nawet lata” | „regularnie serwisowane”; „na miesiące” | [DO POTWIERDZENIA] |
| /pl/…-gdansk | akapit | „Możesz zwrócić samochód… na wskazany adres w Trójmieście.” | „…lub pod wskazanym adresem w Trójmieście (za opłatą zależną od miejsca).” | fakt z regulaminu |
| /pl/…-katowice-lotnisko-pyrzowice | akapit | „całość trwa mniej niż zamówienie jedzenia z dostawą” | usunąć | obietnica czasu |
| /pl/…-katowice-lotnisko-pyrzowice | akapit | „śląskie restauracje z prawdziwym roladami”; „zamków… w Ogrodzieńcu, Bobolicach czy Mirów” | „z prawdziwymi roladami”; „w Mirowie” | błędy fleksji |
| /pl/…-katowice-lotnisko-pyrzowice | akapit | „obsługuje ponad 5 milionów pasażerów rocznie” | sprawdzić aktualną liczbę albo „jedno z największych lotnisk w Polsce” | fakt zewnętrzny |
| /pl/…-katowice-lotnisko-pyrzowice | akapit | „Każdy samochód… pachnący… Bez ukrytych opłat… i wsparciem 24/7.” | „Każde auto jest czyste i gotowe do drogi.” | S1, W8 |
| /pl/…-katowice | akapit | „Mobicars to najtańsza wypożyczalnia samochodów w Katowicach” | usunąć | W12 |
| /pl/…-katowice | akapit | „wystarczy ważne prawo jazdy i dowód osobisty” (2×) | „…prawo jazdy, dowód osobisty i karta płatnicza” | sprzeczne z FAQ tej strony |
| /pl/…-katowice | akapit | „luksusowe limuzyny z silnikiem benzynowym lub diesla, z automatyczną skrzynią biegów” | „auta klasy premium” | [DO POTWIERDZENIA] flota |
| /pl/…-katowice | FAQ | „Auto podstawiamy w wybranym miejscu… wskazany adres klienta. Po dokonaniu rezerwacji otrzymasz SMS…” | „Auto odbierzesz w punkcie lub pod adresem (za opłatą zależną od miejsca). Szczegóły odbioru prześlemy po potwierdzeniu rezerwacji.” | fakt z regulaminu, W7 |
| /pl/…-kielce | akapit | „do którego tłumnie przebywają turyści” | „…tłumnie przybywają turyści” | literówka |
| /pl/…-kielce | akapit | „Nie zajmują Cię problemy związane z ubezpieczeniem, kaucjami…”; „jazdy nowym samochodem” | W9; „jazdy sprawnym samochodem” | S7, W13 |
| /pl/…-kielce | akapit | „samochody dostawcze… wynajem samochodów sportowych” | usunąć „sportowych” | [DO POTWIERDZENIA] flota |
| /pl/…-kielce | FAQ | „Podstawą jest dowód osobisty oraz prawo jazdy… karta płatnicza/kredytowa, blik, przelew bankowy.” | „Prawo jazdy, dowód osobisty lub paszport i karta płatnicza. Zaliczkę zapłacisz online (karta, BLIK).” | brak karty w wymaganiach; formy płatności [DO POTWIERDZENIA] |
| /pl/…-kielce | link | „flota samochodów” → `/flota` (bez `/pl`) | `/pl/flota` | link bez prefiksu języka |
| /pl/…-krakow | akapit | „od 1 do 60 dni”; „od 1 do 36 miesięcy lub na czas nieokreślony”; „po upływie 6 miesięcy… wymiany samochodu na nowszy model”; „Nie weryfikujemy Twojej zdolności kredytowej… dlatego też opłata traktowana jest jako koszt uzyskania przychodu” | S13; zdanie podatkowe przepisać: „Dla firm rata najmu może stanowić koszt uzyskania przychodu – szczegóły ustal z księgowym.” | sprzeczności; zły wniosek przyczynowy (zdolność kredytowa ≠ KUP) |
| /pl/…-krakow | akapit | „Warto również rozważyć wycieczkę do podkrakowskich Dolinek Podkrakowskich” | „…do Dolinek Podkrakowskich” | powtórzenie |
| /pl/…-krakow | akapit | emoji „🚗 TIP:” (3×); „wiele modeli również w nawigację GPS offline” | „Wskazówka:”; usunąć GPS offline | styl, [DO POTWIERDZENIA] |
| /pl/…-krakow | akapit | „benzyna + LPG”; „Toyota Yaris, Opel Corsa… Peugeot 308 SW, Opel Astra”; „zawsze znajdziesz nowe auta” | W16, W13 | [DO POTWIERDZENIA] |
| /pl/…-krakow | akapit | „Jedyne dokumenty… to dowód osobisty oraz prawo jazdy (w przypadku obywateli Polski).”; FAQ „Nie wymagamy karty kredytowej.” | „Prawo jazdy, dowód osobisty lub paszport i karta płatnicza (może być debetowa).” | spójność wymagań |
| /pl/…-krakow | FAQ (ubezpieczenie) | – | **zostawić** – najbliżej prawdy; wzorzec W9 bazuje na tym brzmieniu | – |
| /pl/…-krakow-lotnisko-balice | akapit | „nie musisz… zamawiać Ubera czy Bolta” | „…zamawiać przejazdu z aplikacji” | cudze marki |
| /pl/…-krakow-lotnisko-balice | akapit | „wybierasz model, termin, płacisz online i podpisujesz dokumenty” | W11 | zaliczka, e-podpis [DO POTWIERDZENIA] |
| /pl/…-krakow-lotnisko-balice | akapit | „Więcej atrakcjach w Krakowie… pisaliśmy na naszym” | „Więcej o atrakcjach Krakowa piszemy na naszym blogu.” | literówka |
| /pl/…-krakow-lotnisko-balice | akapit | „rocznie odwiedza ponad 2 miliony osób” | sprawdzić albo „odwiedzają go co roku miliony osób” | fakt zewnętrzny |
| /pl/…-krakow-lotnisko-balice | akapit | „…bez kaucji i formalności”; „Bez ukrytych opłat, bez zbędnych dopłat.” | „…bez kaucji i z prostymi formalnościami”; W8 | „bez formalności” to nieprawda |
| /pl/…-legionowo | title | „… bez kaucji \| od 79 zł \| Tani wynajem aut” | W2 | stuffing, C1 |
| /pl/…-legionowo | akapit | „arterami komunikacyjnymi” | „arteriami” | literówka |
| /pl/…-legionowo | akapit | „Pałac w Jabłonnie – … rezydencja… zbudowany w XVIII wieku” | „…zbudowana w XVIII wieku” | rodzaj |
| /pl/…-legionowo | akapit | „Twierdza Modlin – potężna forteca z XVIII wieku… Zaledwie 15 minut jazdy” | „…z XIX wieku… ok. 25–30 minut jazdy” | fakt (budowa od 1806) |
| /pl/…-legionowo | akapit | „Zamek w Czersku” wśród atrakcji okolic | usunąć albo „ok. 1,5 h jazdy” | Czersk leży na południe od Warszawy |
| /pl/…-legionowo | H3 | „Szybki i Łatwy Proces Wynajmu” | „Szybki i łatwy wynajem” | Title Case |
| /pl/…-legionowo | akapit | „Najtańsza wypożyczalnia w regionie…”, „Opinie klientów potwierdzają, że jesteśmy najlepszą wypożyczalnią w regionie” | usunąć | W12, W18 |
| /pl/…-legionowo | akapit | „z pełnym ubezpieczeniem, bez ukrytych kosztów i z możliwością wymiany auta” | „…z ubezpieczeniem OC i AC [wymiana auta – DO POTWIERDZENIA]” | S7 |
| /pl/…-legionowo | akapit | „odbioru auta przy popularnych atrakcjach, takich jak muzeum historyczne” | „podstawienia auta pod wskazany adres (za opłatą zależną od miejsca)” | fakt z regulaminu |
| /pl/…-legionowo | FAQ | „Czy możliwe jest podstawienie auta do Jabłonny, Serocka lub Nieporętu? Tak…” | „Tak, za opłatą zależną od miejsca – zobaczysz ją przy rezerwacji.” | fakt z regulaminu |
| /pl/…-lodz-lotnisko-reymonta | H2/H4 | H2 dubluje H1; „Łódź i Okolice – Z Wygodą, Krok Po Kroku”, „Korzyści z Wynajmu Samochodów w Łodzi” | usunąć H2; „Łódź i okolice krok po kroku”, „Korzyści z wynajmu auta w Łodzi” | Title Case, W14 |
| /pl/…-lodz-lotnisko-reymonta | akapit | „obowiązkowy punkt na mapie Łodź” | „…na mapie Łodzi” | fleksja |
| /pl/…-lodz | akapit | „klas od A do E Premium… VANy… klasy R”; „nie mają więcej niż 4 lata”; „bezpłatnego auta zastępczego (w określonych pakietach)” | W16, W13, [DO POTWIERDZENIA] | niepotwierdzone |
| /pl/…-lodz | akapit | „U nasz nie znajdziesz…”; „na naszej stornie”; „korzystna opcją”; „jego wnętrze zostanie dokładnie czyszczone” | „U nas…”; „stronie”; „opcja”; „…zostanie dokładnie wyczyszczone” | literówki |
| /pl/…-lodz | akapit | „Odbiór samochodu nie zajmie więcej niż kilka minut” | „Odbiór auta jest krótki – sprawdzamy dokumenty i stan auta.” | W18 |
| /pl/…-lodz | FAQ | „Płatność kartą kredytową jest najwygodniejszą i najczęściej wybieraną metodą” | „Tak. Możesz też zapłacić kartą debetową – karta kredytowa nie jest wymagana.” | spójność z „bez karty kredytowej” |
| /pl/…-lotnisko-radom | title | „…– Tani Wynajem Aut Bez Kaucji \| MobiCars” | W2 | Title Case |
| /pl/…-lotnisko-radom | H4 | „Brak ukrytych kosztów i formalności…”; „nie musisz obawiać się drobnych dopłat, obowiązkowych pakietów…” | „Przejrzyste warunki od pierwszego kliknięcia” + W8 | W8 |
| /pl/…-lotnisko-radom | akapit | „Zarezerwuj, podróżuj i ciesz się swobodą w życiu!” | „Zarezerwuj auto i ruszaj w drogę.” | patos, wykrzyknik |
| /pl/…-lublin | akapit | „formalności zajmą dosłownie kilka minut” | „formalności są proste” | W18 |
| /pl/…-lublin | akapit | „jest pełni ubezpieczony”; „opcji auta zastępczego… kiedy to koszty pokrywa OC sprawcy” | W9; drugie zdanie [DO POTWIERDZENIA] | literówka, S7 |
| /pl/…-lublin | akapit | „Wszystkie wypożyczane auta posiadają nowoczesną skrzynię biegów” | „Wybierzesz auto z manualną lub automatyczną skrzynią biegów.” | bez sensu |
| /pl/…-lublin | akapit | „do Nałęczowa-Zdrój”; „ściągają tłumnie turystów z całej Europy” | „do Nałęczowa”; „przyciągają turystów” | błąd nazwy, przesada |
| /pl/…-lublin | FAQ | „przy Porcie Lotniczym Lublin” | [DO POTWIERDZENIA] – czy to punkt odbioru z systemu | lokalizacja |
| /pl/…-poznan-lotnisko-lawica | akapit | „osobom jadącymi w delegację”; „wypełnić w formularz”; „zwiedzieć” | „jadącym”; „wypełnić formularz”; „zwiedzić” | literówki (tak samo /pl/…-poznan) |
| /pl/…-poznan-lotnisko-lawica | akapit | „Foteliki, czy tablety do odtwarzania bajek” | „Foteliki dziecięce” | [DO POTWIERDZENIA] tablety |
| /pl/…-poznan | całość | tekst identyczny z Ławicą | W15 | duplikat |
| /pl/…-radom | akapit | „skomplementować inny sprzęt”; „wyposażamy wybrany model o dodatkową nawigację”; „ile będzie kosztować się”; „a następne ruszyć” | „skompletować”; „w dodatkową”; „ile będzie kosztować”; „a następnie” | literówki |
| /pl/…-radom | akapit | „Wszystkie nasze samochody są nowe…” | W13 | W13 |
| /pl/…-rzeszow-lotnisko-jasionka | H4 | „Doskonała Lokalizacja na Początek Podróży”, „Zwiedzanie Rzeszowa i Okolicznych Miast”, „Korzyści z Wynajmu Samochodu w Rzeszowie” | zdaniowe | Title Case |
| /pl/…-rzeszow | akapit | „najwyższy szczyt Bieszczad” | „Bieszczadów” | fleksja |
| /pl/…-rzeszow | H5 | układ H4 → H5 | H3/H4 | hierarchia nagłówków |
| /pl/…-serock | H5 | „Zalew Zegrzyński – Raj dla miłośników wody”, „Park Dolina Wkry – Idealne miejsce…” | „raj…”, „idealne…” | wielka litera po myślniku |
| /pl/…-torun | akapit | „Kościoła Wniebowzięcia NMP i bł. Stefana Wincentego Frelichowskiego, docenianego za olbrzymi wkład w gotycką architekturę sakralną” | „…kościoła Wniebowzięcia NMP – jednego z najcenniejszych gotyckich kościołów Torunia” | błąd merytoryczny (bł. Frelichowski to ksiądz z XX w.) |
| /pl/…-torun | akapit | „Szlacheckie włości do dzisiaj zachwycają” | „Mieszczańskie kamienice…” | błąd znaczeniowy |
| /pl/…-torun | akapit | „podstawimy zatankowane auto”; „nowym, zatankowanym samochodem” | „podstawimy auto” | [DO POTWIERDZENIA] |
| /pl/…-warszawa-lotnisko-chopina | akapit | „…jest to jeden z nielicznych przypadków, gdzie wpis naprawdę się zgadza” | usunąć | dziwny komentarz |
| /pl/…-warszawa-lotnisko-chopina | akapit | „Parking przy pałacu jest duży i bezpłatny” (Wilanów) | usunąć | [DO POTWIERDZENIA] fakt zewnętrzny |
| /pl/…-warszawa-lotnisko-chopina | akapit | „Auta lotnisko Warszawa z Mobicars…”, „Wynajem samochodów Warszawa Okęcie Chopina przez Mobicars” | „Auta MobiCars z lotniska Chopina…” | keyword stuffing, składnia |
| /pl/…-warszawa-lotnisko-chopina | akapit | „punkt odbioru Mobicars znajduje się tuż przy hali przylotów” vs „na parkingu przy terminalu” | jedno miejsce [DO POTWIERDZENIA] | sprzeczność wewnętrzna |
| /pl/…-warszawa-lotnisko-modlin | H4 + akapit | „Dojazd do Warszawy – tylko 35 minut” vs „w niecałe 40 minut”; „Trasa S7 jest obecnie w remoncie…” | „Dojazd do Warszawy – ok. 40 minut”; usunąć zdanie o remoncie | niespójność, tekst się zdezaktualizuje |
| /pl/…-warszawa-lotnisko-modlin | akapit | „Zaufało nam już tysiące podróżnych”; „im wcześniej zarezerwujesz, tym… niższe ceny” | usunąć; „…tym większy wybór aut” | W18 |
| /pl/…-warszawa | lista | „Krótkoterminowy wynajem samochodów” 2× (drugi z opisem „korzystny dla firm”) | drugi: „Długoterminowy wynajem samochodów” | błąd w liście |
| /pl/…-warszawa | akapit | „kartą płatniczą płatniczą”; „na lotnisko Chopina, Modlinie, dworcu kolejowym” | „kartą płatniczą”; „na lotnisko Chopina lub Modlin, na dworzec…” | literówki |
| /pl/…-warszawa | akapit | „Reasumując, zwrotne auta dają nam szereg nieograniczonych możliwości… wypożycz wymarzony, spośród licznych samochodów…” | przepisać: „Wynajem na kilka dni czy na kilka miesięcy – dobierzesz okres do swoich planów.” | niezrozumiałe |
| /pl/…-warszawa | akapit | „Nasze wypożyczalnie aut znajdziesz w takich miastach jak: Kraków… Rzeszów.” | dodać Katowice, Legionowo, Serock albo „…w ponad 30 lokalizacjach w Polsce” | niepełna lista |
| /pl/…-warszawa | lista | „Wypożyczalnia aut Warszawa Lotnisko Babice” | [DO POTWIERDZENIA] – Babice to lotnisko niepasażerskie | lokalizacja |
| /pl/…-warszawa | akapit | „Wypożyczenie samochodu jeszcze nigdy nie było tak proste!” + seria wykrzykników w H4 | bez wykrzykników | styl |
| /pl/…-wroclaw-lotnisko-kopernika | title | „Wypożyczalnia Samochodów Lotnisko Wrocław Strachowice Bez Kaucji” | W2 | Title Case |
| /pl/…-wroclaw-lotnisko-kopernika | H3 | „Jak wypożyczyć samochód na Lotnisku Starachowice ? — krok po kroku” | „Jak wypożyczyć samochód na lotnisku Wrocław-Strachowice – krok po kroku” | zła nazwa (Starachowice to inne miasto), spacja przed „?” |
| /pl/…-wroclaw-lotnisko-kopernika | akapit | „Z Lotniska Kopernikajedzie się”; „35 km od Lotniska Copernicus”; „Z Wroclawia” | „Kopernika jedzie się”; „od lotniska Kopernika”; „Z Wrocławia” | literówki, angielska nazwa |
| /pl/…-wroclaw-lotnisko-kopernika | H4 + akapit | „Adršpašské Skalne Miasto”; „…dotrzesz do Adršpašské Skalne Miasto (czes. …) to jedno z…” | „Skalne Miasto w Adrszpachu (Czechy)”; rozbić zdanie | mieszany język, urwana składnia |
| /pl/…-wroclaw-lotnisko-kopernika | akapit | „Karpacz, Szklarska Poręba… w godzinę i kwadrans jazdy” | „ok. 1,5–2 godziny jazdy” | zaniżony czas |
| /pl/…-wroclaw-lotnisko-kopernika | akapit | „LG, Volvo, Credit Agricole, Nokia, Capgemini” | „…jeden z największych ośrodków biznesowych w Polsce” | cudze marki |
| /pl/…-wroclaw-lotnisko-kopernika | akapit | „Ostrów Tumski to jedyne miejsce w Polsce, gdzie… gazowe latarnie zapalane ręcznie” | „…miejsce, gdzie latarnik wciąż ręcznie zapala gazowe latarnie” | „jedyne” [DO POTWIERDZENIA] |
| /pl/…-wroclaw | akapit | „Szukaj krasnali razem z nami! Bez ograniczeń!” | „Szukaj wrocławskich krasnali – autem dojedziesz wszędzie.” | wykrzykniki |
| /pl/…-wroclaw | akapit | „Co więcej, nie obowiązuje żaden brak limitu kilometrów nie jest tu tylko obietnicą” | „Brak limitu kilometrów w Polsce to nie tylko hasło – …” | zdanie rozsypane |
| /pl/…-wroclaw | akapit | „możliwe jest anulowanie rezerwacji” | „Rezerwację możesz bezpłatnie odwołać do 72 godzin przed odbiorem; później zaliczka przepada.” | fakt z regulaminu |
| /pl/…-wroclaw | akapit | „wystarczy ważne prawo jazdy i dowód osobisty” (akapit + FAQ) | dodać kartę płatniczą | spójność |
| /pl/…-wroclaw | FAQ | „auta… mieszczące do 7–9 osób”; „Każdy model jest dostępny z opcją podstawienia…” | „do 7 osób [9 – DO POTWIERDZENIA]”; „…podstawienia (za opłatą zależną od miejsca)” | flota, regulamin |
| /pl/…-wroclaw | akapit | „Lokalizacja: Wrocław, ul. Grabiszyńska 165” | sprawdzić z danymi punktów w systemie | spójność adresów |

### 3.3 Miasta EN

Jeśli strona EN jest tłumaczeniem PL, poprawki z 3.2 obowiązują 1:1. Poniżej tylko problemy specyficzne dla EN.

| URL | Pole | Obecny tekst (skrót) | Propozycja | Powód |
|---|---|---|---|---|
| /en/car-rental-gdansk | title | „Car Rental in Cracow – Cheap Car Hire - Rent a Car” | „Car rental Gdańsk with no deposit \| MobiCars” | S5 |
| /en/car-rental-gdansk | akapit | „No security deposit or deposit is required.” | „No deposit required.” | tautologia |
| /en/car-rental-lodz, …-radom, …-warsaw, …-wroclaw | H1 | „Cars on Rent {City} – cheap rental without deposit…” | W1 | kalka |
| /en/car-rental-lodz | description, H1 | „Lódź” | „Łódź” (albo „Lodz”) | błędny znak |
| /en/car-rental-krakow | akapit | „If you have access to a car for a few days, MobiCars makes it possible! Possibility of using the short-term rental option…”; „A short-term car rental allows you to use the schedule so that it can be available in time.” | „Need a car for a few days? Rent one for anything from a single day upwards.” | nieczytelne tłumaczenie maszynowe – sekcję przetłumaczyć od nowa |
| /en/car-rental-krakow | akapit | „(for Polish citizens)” | „Driving licence, ID card or passport, and a payment card.” | niejasne dla cudzoziemców |
| /en/car-rental-katowice-airport-pyrzowice | akapit | „is clean, fragrant and ready to drive” | „is clean and ready to drive” | kalka („pachnący”) |
| /en/car-rental-krakow-balice-airport | akapit | „Why is it worth renting a car in Balice…”, „Where is it worth going by rented car from Balice?” | „Why rent a car at Kraków Airport with MobiCars?”, „Where to go from Kraków Airport” | kalka „czy warto” |
| /en/car-rental-krakow-balice-airport | lista kroków | „Select „Kraków Lotnisko Balice” as the pick-up location” | „Select ‘Kraków Airport (Balice)’” – zgodnie z nazwą w wyszukiwarce EN | polska nazwa i polskie cudzysłowy |
| /en/car-rental-warsaw-chopin-airport | title | „Car rental Warsaw Chopin Airport without deposit \| from 19€” | W2 | C8 |
| /en/car-rental-wroclaw-copernicus-airport | description | „cars from  €19/ day” (podwójna spacja, spacja po „/”) | W3 | C8, typografia |
| /en/car-rental-legionowo | akapit | „The cheapest rental company in the region…”, „with full insurance” | jak 3.2 Legionowo | W12, S7 |
| /en/car-rental-kielce, …-lublin | title | „Car Rental Kielce - Car Rental Without Deposit” | W2 | powtórzenie |
| wszystkie /en/car-rental-* | wybór słów | „car rental” jako nazwa firmy („our car rental offers…”) | „MobiCars offers…” / „our rental company” | kalka z „wypożyczalnia” |

### 3.4 Punkty lokalne EN

Poprawki z 3.1 obowiązują 1:1. Do tego:

| URL | Pole | Obecny tekst (skrót) | Propozycja | Powód |
|---|---|---|---|---|
| /en/local-car-rental/warsaw-bemowo | H3 | „Where is the most convenient place to pick up and drop off a car in Bemowo?Drag” | usunąć „Drag” | śmieć z edytora w nagłówku |
| /en/local-car-rental/warsaw-bemowo | description | „Bemowo, without exits to the city center: pickup at… Forty Bema Shopping Center…” | „Car rental in Bemowo: pick-up on Górczewska or Lazurowa Street, at Bemowo Shopping Centre or at your address. No deposit, online booking.” | kalka; „Forty Bema” to forty, nie centrum handlowe |
| /en/local-car-rental/warsaw-bemowo | akapit | „the ancient aviation traditions of Babice”; „no need to descend to Śródmieście” | „Babice's aviation heritage”; „no need to head into the city centre” | kalki |
| /en/local-car-rental/warsaw-bemowo | H4 | „WAT Campus – Science, Sports and Daily Logistics” | „WAT campus – science, sport and everyday errands” | Title Case niespójny z resztą |
| /en/local-car-rental/warsaw-bielany | akapit | „…which will take no longer than 15 minutes. Each additional hour costs 5 PLN.” | jak w 3.1 Bielany | W18 |
| /en/local-car-rental/legionowo-center, …/warsaw-bielany | FAQ | „we provide cars 24/7”, „pickup is available 24/7” | W6 | S1 |
| /en/local-car-rental/wroclaw-downtown | title | „Car rental Wrocław Downtown- pick-up…” | „Car rental Wrocław city centre – pick-up in the heart of the city” | brak spacji; „Downtown” jako nazwa własna – rozważyć „city centre” |
| /en/local-car-rental/* (8) | opinie | blok opinii w całości po polsku | W15 | strona EN |

---

## 4. Uwagi techniczne (poza copy, do przekazania)

- `/pl/…-kielce`: link „flota samochodów” prowadzi do `/flota` (bez `/pl`).
- 6 stron PL ma lead uciętą zajawką z „…” (W14) – przy migracji przeniesiono pole „excerpt” zamiast pełnego tekstu. Warto sprawdzić, czy w starym CMS jest dłuższa wersja.
- Hierarchia nagłówków: Rzeszów, Serock i Toruń używają H5 jako głównych śródtytułów. Wiele stron ma H3 bez H2 nad sobą.
