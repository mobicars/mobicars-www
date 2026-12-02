# Audyt treści – 8 stron z menu (PL/EN)

Data: 2026-11-13. Autor: redakcja PL/EN. Tylko odczyt – w CMS i w kodzie nic nie zmieniono.
Źródło: `http://localhost:3000` (16 adresów, GET, wszystkie 200). Z HTML wyciągnięte `<title>`, meta description i widoczny tekst `<main>`.
Zasady nadrzędne: dopiski na górze `copy-2.md` i decyzje z `PLAN.md` (2026-11-13): „bez kaucji” dosłownie i bez wyjątków; bez limitu km w Polsce (za granicą 400 km/doba), ponad 30 lokalizacji, „9/10” i „od 79 zł” w tytułach zostają. Fakty potwierdzone (regulamin): potwierdzenie rezerwacji do 2 h w godzinach biura / do 24 h poza nimi; zaliczka 15%, min. 100 zł, przepada przy odwołaniu < 72 h; przedłużenie ≥ 12 h przed końcem; zakaz wjazdu do RU/BY/UA; podstawienie pod adres w wybranych miastach za opłatą zależną od miejsca; infolinia pn–pt 7–20, sob. 8–20, nd. 12–20; najem na miesiące 1–36 miesięcy. Ceny w serwisie pochodzą z RCS (najniższa dzienna 89 zł przy najmie od 30 dni, miesięczna od 1900 zł).

Oznaczenia: **[DO POTWIERDZENIA]** – fakt nie wynika z regulaminu; jeśli klient nie potwierdzi, zdanie usuwamy.

## Zakres

| Strona | PL | EN |
|---|---|---|
| Wynajem na dni | /pl/wynajem-na-dni | /en/rental-for-days |
| Wynajem na miesiące | /pl/wynajem-na-miesiace | /en/rent-for-months |
| FAQ | /pl/faq | /en/faq |
| Dokumenty | /pl/dokumenty | /en/documents |
| Kontakt | /pl/kontakt | /en/contact |
| Blog (lista) | /pl/blog | /en/blog |
| Promocje | /pl/promocje | /en/promotions |
| Carsharing | /pl/carsharing | /en/carsharing |

Bloki wspólne (wyszukiwarka, „Najczęściej wybierane / Cała flota”, opinie) oceniam tylko tam, gdzie wpływają na treść.

---

## 1. Błędy krytyczne

Łącznie **19 pozycji**. Kolejność: kaucja → ceny → fakty i ryzyko prawne.

### 1A. Kaucja – 14 pozycji

| # | URL | Obecny tekst | Propozycja |
|---|---|---|---|
| K1 | /pl/wynajem-na-dni (karta atutów) | „Brak kaucji*” / „Płacisz tylko za wynajem (szczegóły w FAQ)” – gwiazdka odsyła do FAQ z wyjątkami | „Bez kaucji” / „Płacisz za wynajem i wybrane dodatki”. To karta współdzielona (wg copy-2 §1.1 ta sama karta jest na stronie głównej i stronach lokalnych) – poprawka w jednym miejscu CMS. |
| K2 | /pl/wynajem-na-dni (sekcja „Jakie dokumenty…”) | „W MobiCars nie wymagamy blokowania wysokiej kaucji, co odróżnia nas od wielu innych wypożyczalni.” – sugeruje, że niska kaucja jest | „Nie pobieramy kaucji – nie blokujemy środków na Twojej karcie.” |
| K3 | /en/rental-for-days (to samo) | „At MobiCars, we don't require a high security deposit…” | „We don't charge a deposit, so nothing is blocked on your card.” |
| K4 | /pl/faq („Czy pobieracie kaucję/depozyt…”) | „…kaucja co do zasady nie jest pobierana. W szczególnych przypadkach…” + akapit o spółce z kapitałem < 30 000 zł | Pytanie: „Czy pobieracie kaucję?” Odpowiedź: „Nie. Wynajmujemy auta bez kaucji.” Akapit o spółce usunąć. |
| K5 | /en/faq (to samo) | „…a deposit is generally not required. However, in certain cases…” | „Do you charge a deposit?” / „No. We rent cars with no deposit.” |
| K6 | /pl/faq („Czy samochód będzie zatankowany…”) | „…konieczność wpłacenia kaucji zabezpieczającej w wysokości 400-700 zł…” | „Auto może mieć pełny bak albo inny poziom paliwa – oddaj je z takim samym. Jeśli chcesz odebrać auto z pełnym bakiem, zaznacz to w formularzu rezerwacji.” [DO POTWIERDZENIA: czy opcja pełnego baku nadal istnieje i czy jest płatna] |
| K7 | /en/faq (to samo) | „…this will require a security deposit of PLN 400–700…” | „The car may have a full tank or another fuel level – return it with the same level. If you want a full tank at pickup, tick this option in the booking form.” |
| K8 | /pl/faq („Jakie warunki…”) | „Brak spełnienia powyższych, nie skreśla z możliwości wynajmu, natomiast będzie wymagana kaucja.” | Usunąć zdanie. Zostaje: „Musisz mieć ukończone 21 lat i prawo jazdy od co najmniej roku.” |
| K9 | /en/faq (to samo) | „Failure to meet these requirements does not exclude you…; however, a deposit will be required.” | Usunąć zdanie. Zostaje: „You must be at least 21 and have held a driving licence for at least one year.” |
| K10 | /pl/faq (meta description) | „…Ile kaucja za wynajem?…” | „Kto może wynająć auto, jakie dokumenty są potrzebne, jak zapłacić i odwołać rezerwację – odpowiedzi na najczęstsze pytania o wynajem w MobiCars.” |
| K11 | /en/faq (meta description) | „…How much is the rental deposit?…” | „Who can rent a car, which documents you need, how to pay and how to cancel – answers to the most common questions about renting with MobiCars.” |
| K12 | /en/faq (kroki rezerwacji i „How can I pay…”) | „pay the deposit online with your card…”, „a link to pay the deposit”, „If you pay the deposit, the remaining amount…” – zaliczka nazwana „deposit” | „advance payment” we wszystkich trzech miejscach (pełne brzmienia w sekcji FAQ niżej). |
| K13 | /pl/carsharing | „Brak kaucji* i ukrytych kosztów” + przypis „*Jeśli posiadasz polskie obywatelstwo… kaucja co do zasady nie jest pobierana. W szczególnych przypadkach…” | „Bez kaucji”. Przypis usunąć. „Ukrytych kosztów” – [DO POTWIERDZENIA], patrz sekcja Carsharing. |
| K14 | /en/carsharing | to samo: „*If you are a Polish citizen… a security deposit is generally not required…” | „No deposit”. Przypis usunąć. |

### 1B. Ceny – 2 pozycje

| # | URL | Obecny tekst | Propozycja |
|---|---|---|---|
| C1 | /en/rental-for-days (`<title>`) | „Short-Term Car Rental No Deposit \| From €19/day” – kwota w euro bez pokrycia w RCS (ceny w PLN) | „Car rental by the day – no deposit, from PLN 79 \| MobiCars” (ta sama kwota co w tytule PL, zgodnie z decyzją „od 79 zł”) |
| C2 | /pl/promocje (meta description) | „Taniej - nawet do 30%. … promocje się łączą.” – rabat i łączenie promocji bez pokrycia | „Aktualne promocje na wynajem aut w MobiCars. Bez kaucji i bez limitu kilometrów w Polsce – sprawdź auta w promocyjnych cenach.” |

### 1C. Fakty, błędy widoczne, ryzyko prawne – 3 pozycje

| # | URL | Obecny tekst | Propozycja |
|---|---|---|---|
| F1 | /en/contact | „Sunday: 12:00 AM - 8:00 PM” – 12:00 AM to północ; infolinia działa w niedzielę od 12:00 | „Sunday: 12:00–20:00” (i pozostałe dni w tym samym formacie 24 h, patrz sekcja Kontakt) |
| F2 | /en/rental-for-days (H2) | „Wynajem samochodu bez kaucji i bez limitu kilometrów” – polski nagłówek na stronie EN | „No deposit and unlimited mileage in Poland” |
| F3 | /pl/carsharing, /en/carsharing (title, description) | „Carsharing w Mobicars jak w Panku! Dostępny 24/7…”, „…just like at Panek!”; w treści „np. Panek, Traficar, Bolt Drive lub Mobicars” | Nazwa konkurenta w meta i porównanie – ryzyko z ustawy o zwalczaniu nieuczciwej konkurencji (reklama porównawcza). Do tego usługa niepotwierdzona (24/7, aplikacja). Do decyzji klienta, patrz sekcja 8. Do tego czasu: usunąć nazwy konkurentów. |

---

## 2. Wynajem na dni – /pl/wynajem-na-dni, /en/rental-for-days

| Pole / sekcja | Obecny tekst (skrócony) | Propozycja PL | Propozycja EN | Powód |
|---|---|---|---|---|
| `<title>` | PL „Wynajem krótkoterminowy samochodu bez kaucji \| już od 79 zł/dzień”; EN „Short-Term Car Rental No Deposit \| From €19/day” | „Wynajem samochodu na dni – bez kaucji, od 79 zł \| MobiCars” | „Car rental by the day – no deposit, from PLN 79 \| MobiCars” | EN: C1. Nazwa zgodna z menu („na dni”), marka w tytule, EN bez Title Case. „od 79 zł” zostaje. |
| Meta description | „…Szybka rezerwacja online… – zarezerwuj w 1 minutę!” / „…reserve in 1 minute!” | „Wynajmij auto na kilka dni bez kaucji i bez limitu kilometrów w Polsce. Rezerwacja online, odbiór w ponad 30 lokalizacjach.” | „Rent a car for a few days with no deposit and unlimited mileage in Poland. Book online and pick up at over 30 locations.” | „W 1 minutę” sugeruje gotową rezerwację; potwierdzenie przychodzi do 2 h / 24 h. Wykrzyknik. |
| H1 + podtytuł | „Krótkoterminowy wynajem samochodów” / „czyli wynajem samochodów na dni”; EN „Short-term car rental” / „So, car rental by the day.” | H1: „Wynajem samochodu na dni”. Podtytuł: „Auto na weekend, delegację albo na czas naprawy własnego – bez kaucji i bez limitu kilometrów w Polsce.” | H1: „Car rental by the day”. Subtitle: „A car for the weekend, a business trip or while yours is in the garage – no deposit and unlimited mileage in Poland.” | „czyli…” to dopisek SEO, nie podtytuł; EN „So, …” to kalka. |
| „Jak wynająć…?” krok 4 | „Podaj swoje dane i...gotowe!” / „Zaloguj się lub zarejestruj i klikaj Rezerwuj! Rent & Go - z Mobicars to proste!” | „Podaj dane i wyślij rezerwację” / „Potwierdzimy ją do 2 godzin w godzinach pracy infolinii, poza nimi do 24 godzin.” | „Enter your details and send the booking” / „We'll confirm it within 2 hours during phone-line hours, or within 24 hours outside them.” | Wykrzykniki, „klikaj”, „Mobicars” (marka: MobiCars), „…gotowe” obiecuje natychmiastowość sprzeczną z REG 3.2. Nagłówek „Jak wynająć samochód z MobiCars? To proste!” → „Jak wynająć auto w MobiCars” / „How to rent a car with MobiCars”. |
| H2 „bez kaucji” (EN) | polski H2 na stronie EN | „Wynajem bez kaucji i bez limitu kilometrów” | „No deposit and unlimited mileage in Poland” | F2. |
| Akapit „bez kaucji” | „…bez konieczności wpłacania kaucji – wystarczy dowód osobisty i ważne prawo jazdy… znajdzie u nas prostą i jasną odpowiedź – tak!” | „Nie pobieramy kaucji. Do odbioru auta potrzebujesz dowodu osobistego lub paszportu, prawa jazdy i karty płatniczej.” | „We don't charge a deposit. To pick up the car, you need an ID card or passport, a driving licence and a payment card.” | Pomija kartę, którą ta sama strona wymienia niżej. Pytanie retoryczne z „– tak!” do usunięcia. |
| Akapit „brak limitu km” | „…cena obejmuje pełną swobodę przejazdu.” (bez informacji o zagranicy) | Dopisać na końcu: „Za granicą obowiązuje limit 400 km na dobę, liczony łącznie dla całego najmu.” | „Abroad, a limit of 400 km per day applies, counted across the whole rental.” | Fakt z FAQ i strony głównej; bez niego „pełna swoboda” jest za szeroka. |
| Akapit „przejrzyste zasady” | „Dzięki przejrzystym zasadom i brakowi dodatkowych kosztów, nasza oferta to najlepsze rozwiązanie…” / „no additional costs… the best solution” | „Wszystkie opcje i opłaty widzisz w podsumowaniu, zanim wyślesz rezerwację.” | „You see every option and fee in the summary before you send your booking.” | „Brak dodatkowych kosztów” przeczy załącznikowi „Opłaty dodatkowe” do SWU; „najlepsze” – superlatyw bez pokrycia. |
| Kroki rezerwacji – płatność | „Opłać rezerwację samochodu – … przelewem online, Blikiem lub kartą.” | „Wpłać zaliczkę – gdy potwierdzimy dostępność auta, wyślemy e-mailem link do zaliczki (15% wartości rezerwacji, min. 100 zł). Zapłacisz BLIK-iem, kartą lub szybkim przelewem.” | „Pay the advance payment – once we confirm the car is available, we'll email you a link to pay the advance (15% of the booking value, min. PLN 100) by BLIK, card or online transfer.” | Pomija zaliczkę i potwierdzenie dostępności; „Blik” → BLIK. |
| Kroki rezerwacji – odbiór | „Odbierz pojazd pod wskazanym adresem – … odbiór trwa zaledwie kilka minut.” | „Odbierz auto w wybranym punkcie albo pod adresem – podstawienie działa w wybranych miastach, za opłatą zależną od miejsca.” | „Pick up the car at your chosen location or have it delivered – delivery is available in selected cities for a fee that depends on the address.” | Fakt z regulaminu; „kilka minut” [DO POTWIERDZENIA] – copy.md podaje ok. 15 min. |
| Karta „Bezpłatne odwołanie” | „do 72 godzin przed wynajmem” / „Up to 72 hours before the rental” | „najpóźniej 72 godziny przed odbiorem” | „up to 72 hours before pickup” | „do 72 godzin przed” czyta się dwuznacznie. |
| „Jakie dokumenty…” – prawo jazdy | „W większości przypadków wystarczy dokument krajowy… honorujemy międzynarodowe dokumenty.” | „Prawo jazdy – ważne prawo jazdy z UE lub z kraju konwencji wiedeńskiej. Przy prawie jazdy z innego kraju potrzebne jest też międzynarodowe prawo jazdy.” | „Driving licence – a valid licence from the EU or a Vienna Convention country. Other licences must be accompanied by an International Driving Permit.” | Zgodnie z FAQ; obecne „honorujemy międzynarodowe dokumenty” jest nieprecyzyjne. |
| „Jakie dokumenty…” – karta | „Karta kredytowa lub debetowa – … nie wymagamy blokowania wysokiej kaucji…” | „Karta kredytowa lub debetowa – do zapłaty za wynajem przy odbiorze lub online. Nie pobieramy kaucji.” | „Credit or debit card – to pay for the rental at pickup or online. We don't charge a deposit.” | K2/K3. |
| Opcje dodatkowe | „specjalne pakiety ochronnych ubezpieczeń…” / „special insurance packages”; „…swobodę poruszania się również na terenie Europy.” | „Pakiety ochrony zmniejszają Twój udział w kosztach szkody. Wyjazd za granicę wymaga naszej zgody i wybrania tej opcji w rezerwacji. Za granicą obowiązuje limit 400 km na dobę, a wjazd do Rosji, Białorusi i Ukrainy jest zabroniony.” | „Protection packages reduce your share of damage costs. Driving abroad requires our consent and selecting this option when booking. Abroad, a 400 km/day limit applies, and entering Russia, Belarus or Ukraine is not allowed.” | Błąd gramatyczny („pakiety ochronnych ubezpieczeń”); „cała Europa” przeczy zakazowi RU/BY/UA. |
| Zwrot auta | „Auto możesz oddać w wybranym przez siebie miejscu… bez problemu zwrócisz auto wcześniej…” | „Auto oddajesz w punkcie wybranym w rezerwacji – może być inny niż punkt odbioru. Chcesz oddać je wcześniej albo przedłużyć najem? Zadzwoń na infolinię; przedłużenie zgłoś najpóźniej 12 godzin przed końcem najmu.” [DO POTWIERDZENIA: opłata za inny punkt zwrotu, rozliczenie wcześniejszego zwrotu] | „You return the car at the location chosen in your booking – it can differ from the pickup point. Want to return it early or extend the rental? Call us; extensions must be requested at least 12 hours before the rental ends.” | „W wybranym przez siebie miejscu” obiecuje dowolny adres; brak zasady 12 h. |
| Odwołanie | „…bezpłatne odwołanie… do 72 godzin… nie poniesiesz dodatkowych kosztów ani ukrytych opłat.” | „Rezerwację odwołasz bezpłatnie najpóźniej 72 godziny przed odbiorem – zwrócimy wszystkie wpłaty. Przy późniejszym odwołaniu zaliczka przepada.” | „Cancel free of charge up to 72 hours before pickup and we'll refund everything you've paid. If you cancel later, the advance payment is non-refundable.” | Zaniechanie istotnej informacji (REG 5.1); „ukryte opłaty” – [DO POTWIERDZENIA]. |
| „Wszystkie auta są nowe” (2×), „nowoczesny, bezpieczny” | „wszystkie samochody w naszej flocie są nowe, sprawne…” / „new, functional” | „Wszystkie auta są regularnie serwisowane i przygotowane do drogi.” | „All our cars are regularly serviced and ready to drive.” | Wiek aut [DO POTWIERDZENIA]; EN „functional” – kalka. |
| Flota | „eleganckie limuzyny” / „elegant limousines” | bez zmian w PL albo „auta klasy premium” | „premium saloons” | EN „limousine” = auto z kierowcą/limuzyna wydłużona – fałszywy przyjaciel. |
| Zakończenie sekcji „na dni czy długoterminowy” | „Zarezerwuj samochód online już dziś i sprawdź…!” | „Sprawdź dostępne auta i zarezerwuj online.” | „Check available cars and book online.” | Wykrzyknik. |
| Struktura | Dwie sekcje kroków („Jak wynająć…? To proste!” i „Jak przebiega rezerwacja…”), dwie sekcje korzyści („…na dni czy długoterminowy?” i „Dlaczego warto…”); „idealne rozwiązanie” 4×, „elastyczn-” 5×, fraza „wynajem samochodu na dni” 4× | Zostawić jedną sekcję kroków (kafelki) i scalić dwie sekcje korzyści w jedną: „Dlaczego wynajem na dni”. | Analogicznie; ujednolicić nazwę: „by the day” (dziś: „for days”, „for a few days”, „for a day”). | Powtórzenia i keyword stuffing; ta sama treść wraca na stronie „na miesiące”. |

---

## 3. Wynajem na miesiące – /pl/wynajem-na-miesiace, /en/rent-for-months

| Pole / sekcja | Obecny tekst (skrócony) | Propozycja PL | Propozycja EN | Powód |
|---|---|---|---|---|
| `<title>` | „Wynajem długoterminowy samochodu \| Kalkulator” / „Long-term car rental \| Calculator” | „Wynajem samochodu na miesiące – auto na abonament \| MobiCars” | „Monthly car rental – car subscription \| MobiCars” | Nazwa z menu; na stronie nie ma kalkulatora, jest wyszukiwarka; szyk „wynajem długoterminowy samochodu”. |
| Meta description | „…floty samochodowej dla firm i osób prywatnych. Bez kaucji, z pełnym ubezpieczeniem!” | „Wynajmij auto na 1–36 miesięcy bez kaucji. Stała opłata miesięczna, pakiet kilometrów do wyboru, odbiór w ponad 30 lokalizacjach.” | „Rent a car for 1–36 months with no deposit. One fixed monthly fee, a mileage package of your choice and pickup at over 30 locations.” | „Pełne ubezpieczenie” [DO POTWIERDZENIA]; wykrzyknik; 1–36 mies. to fakt z regulaminu. |
| Eyebrow + H1 + lead | „Auto na abonament” / „Długoterminowy wynajem samochodu” / „Ustaw parametry w formularzu i poznaj naszą ofertę” | Eyebrow „Auto na abonament”; H1 „Wynajem samochodu na miesiące”; lead „Od 1 do 36 miesięcy, jedna stała opłata miesięczna, bez kaucji.” | „Car subscription” / „Monthly car rental” / „From 1 to 36 months, one fixed monthly fee, no deposit.” | Spójność z menu i tytułem; lead z konkretem zamiast instrukcji. |
| H2 „Dlaczego…” | EN „Why subscribed (long-term) car rental instead of leasing or a loan?” | „Dlaczego auto na abonament zamiast leasingu lub kredytu?” | „Why a car subscription instead of leasing or a loan?” | EN niegramatyczne. |
| Intro – zdolność kredytowa | „Nie płacisz kaucji ani czynszu inicjalnego, nie musisz także martwić się o swoją zdolność kredytową, ponieważ wynajem nie obciąża jej…” / „initial rent” | „Nie płacisz kaucji ani opłaty wstępnej.” Zdanie o zdolności kredytowej – [DO POTWIERDZENIA] albo usunąć (wraca też w liście korzyści). | „You pay no deposit and no upfront fee.” | „Czynsz inicjalny” / „initial rent” – żargon leasingowy, w EN kalka; obietnica finansowa bez źródła. |
| Akapit „pełne ubezpieczenie… samochód zastępczy od razu” | „…pełne ubezpieczenie, obsługę serwisową i pomoc assistance… W przypadku awarii otrzymujesz od razu samochód zastępczy… Leasing… wymaga dodatkowych opłat” | „W cenie abonamentu są ubezpieczenie, przeglądy, serwis i sezonowa wymiana opon [DO POTWIERDZENIA: zakres ubezpieczenia, assistance, auto zastępcze]. W odróżnieniu od leasingu nie wpłacasz opłaty wstępnej i nie wiążesz się na kilka lat.” | „The subscription includes insurance, inspections, servicing and seasonal tyre changes. Unlike leasing, there's no upfront fee and no multi-year commitment.” | „Pełne ubezpieczenie”, „od razu auto zastępcze”, „całodobowe assistance” – niepotwierdzone; porównanie z leasingiem złagodzone do faktu. |
| „Dla osób prywatnych i klientów indywidualnych” | PL i EN „individuals and individual customers” | „Dla klientów indywidualnych…” | „For private customers…” | Tautologia. |
| „Od ręki” / „bez ukrytych opłat” | „mobilność od ręki… bez dodatkowych kosztów”, „Auto jest dostępne od ręki… bez ukrytych opłat”, „Opłata jest zawsze stała… nie musisz martwić się o ukryte opłaty” | „Rezerwację wyślesz online w kilka minut. Potwierdzimy ją do 2 godzin w godzinach pracy infolinii, poza nimi do 24 godzin. Całkowity koszt widzisz przed wysłaniem rezerwacji.” | „You can send your booking online in minutes. We'll confirm it within 2 hours during phone-line hours, or within 24 hours outside them. You see the total cost before you send it.” | „Od ręki” przeczy REG 3.2; „bez ukrytych / dodatkowych opłat” pada na tej stronie 7× – [DO POTWIERDZENIA], SWU ma załącznik opłat dodatkowych. |
| „Rata” | „płacisz jedną, stałą ratę… tak długo, jak tego potrzebujesz” / „fixed installment” | „płacisz jedną stałą opłatę miesięczną – na okres od 1 do 36 miesięcy” | „you pay one fixed monthly fee – for 1 to 36 months” | „Rata” kojarzy się z kredytem, który strona krytykuje; „ile potrzebujesz” → limit 36 mies. |
| Elastyczność umowy | „możesz wydłużyć lub skrócić okres wynajmu, zmienić model pojazdu albo pakiet kilometrów… możliwość rezygnacji z umowy wcześniej… bez ryzyka utraty dużych środków” | „Chcesz zmienić okres najmu, auto albo pakiet kilometrów? Zadzwoń – sprawdzimy, co możemy zrobić. Przedłużenie zgłoś najpóźniej 12 godzin przed końcem najmu.” [DO POTWIERDZENIA: warunki skrócenia i wcześniejszego zakończenia] | „Want to change the rental period, the car or your mileage package? Call us and we'll see what we can do. Extensions must be requested at least 12 hours before the rental ends.” | Obietnice bez pokrycia w regulaminie; brak zasady 12 h. |
| H2 „Co obejmuje nasza oferta? Pełna obsługa i brak dodatkowych opłat” + lista | „pełne ubezpieczenie OC i AC, … całodobową pomoc assistance, samochód zastępczy…” | H2 „Co jest w cenie abonamentu”. Lista: „ubezpieczenie OC i AC”, „przeglądy i serwis”, „sezonowa wymiana opon”, „naprawy w razie awarii” – każda pozycja [DO POTWIERDZENIA]; „całodobowe assistance” i „auto zastępcze” – tylko po potwierdzeniu. | „What the subscription includes” – „third-party liability and comprehensive insurance”, „inspections and servicing”, „seasonal tyre changes”, „repairs after a breakdown”. | Kluczowa lista sprzedażowa w całości niepotwierdzona; „24-hour assistance” to obietnica 24/7. |
| Punkty wynajmu | „…zwrócić go w innej lokalizacji… pełna swoboda podróżowania bez ograniczeń”, „biura i punkty… przy lotniskach, dworcach i w centrach” | „Auto odbierzesz w ponad 30 lokalizacjach w Polsce, także na lotniskach. Możesz je oddać w innym punkcie [DO POTWIERDZENIA: opłata]. W wybranych miastach podstawimy auto pod adres – za opłatą zależną od miejsca.” | „Pick up your car at over 30 locations in Poland, including airports. You can return it at a different location. In selected cities we can deliver the car to your address for a fee that depends on the location.” | „Bez ograniczeń”, „dworce” – niepotwierdzone; brak warunku podstawienia. |
| Kroki – dokumenty, płatność, odbiór | „wymagany jest dowód osobisty oraz ważne prawo jazdy”; „Opłać rezerwację – (Blik, przelew, karta)”; „samochód podstawimy pod wskazany adres lub czeka…” | „Przygotuj dokumenty – dowód osobisty lub paszport, prawo jazdy i kartę płatniczą.” / „Wpłać zaliczkę – po potwierdzeniu dostępności wyślemy link (15% wartości, min. 100 zł; BLIK, karta, przelew).” / „Odbierz auto w wybranym punkcie albo – w wybranych miastach – pod adresem, za opłatą zależną od miejsca.” | „Prepare your documents – ID card or passport, driving licence and a payment card.” / „Pay the advance payment – after we confirm availability, we'll send a link (15%, min. PLN 100; BLIK, card or transfer).” / „Pick up the car at your chosen location or, in selected cities, at your address for a fee that depends on the location.” | Zaliczka, podstawienie – fakty z regulaminu. |
| Formy najmu | „Długoterminowy wynajem – … przez wiele miesięcy lub nawet kilka lat.” | „…przez wiele miesięcy – do 36.” | „…for many months – up to 36.” | Fakt: maks. 36 miesięcy. |
| Korzyści | „szczególnie korzystne warunki finansowe – … nie obciąża zdolności kredytowej”, „brak dodatkowych kosztów” | Usunąć dwa punkty albo [DO POTWIERDZENIA]; zostają „stała opłata miesięczna” i „bez kaucji”. | „one fixed monthly fee”, „no deposit” | Jak wyżej. |
| Flota | „komfortowe limuzyny” / „comfortable limousines”; EN „larger tasks requiring a large payload” | PL bez zmian | „premium saloons”; „…or jobs that need a large payload” | Fałszywy przyjaciel; powtórzenie „large”. |
| EN – podsumowanie sekcji klientów | „complete freedom in car ownership” | – | „complete freedom in using a car” | Najem to nie posiadanie – zdanie przeczy sensowi strony. |
| EN – znaki niewidoczne | 4 zera szerokości (U+200B) w „values ​​convenience”, „– ​​that's”, „– ​​renting” | – | Usunąć znaki U+200B. | Artefakt tłumacza maszynowego; psuje wyszukiwanie i czytniki ekranu. |
| Zakończenie | „…to idealne rozwiązanie dla Ciebie!” | „Sprawdź dostępne auta i wyślij rezerwację online.” | „Check available cars and book online.” | Wykrzyknik; „idealne” 6× na stronie, „elastyczn-” 11×. |
| Powtórzenia | Tekst ma 3 sekcje „dla firm i osób prywatnych”, 3 listy korzyści „w cenie” i powtarza akapity z „na dni” (leasing, auto zastępcze, „przewidywalność”) | Scalić w 4 sekcje: „Jak to działa” – „Co jest w cenie” – „Dla kogo” – „Jak wynająć krok po kroku”. | analogicznie | Długość i powtórzenia obniżają czytelność na mobile (80–90% ruchu). |

Uwaga: wyszukiwarka i tekst mówią o „limicie / pakiecie kilometrów” – to zgodne z FAQ copy.md (limit wybierany przy najmie na miesiące) i z kartą „Brak limitu kilometrów przy wynajmie krajowym na dni”. Nie zgłaszam jako sprzeczności z obietnicą, ale pytanie 4 do klienta.

---

## 4. FAQ – /pl/faq, /en/faq

| Pole / sekcja | Obecny tekst (skrócony) | Propozycja PL | Propozycja EN | Powód |
|---|---|---|---|---|
| `<title>` | „FAQ - pytania i odpowiedzi \| Jak wypożyczyć samochód?” / „FAQ – Questions and Answers \| How to rent a car?” | „FAQ – najczęstsze pytania o wynajem auta \| MobiCars” | „FAQ – common questions about renting a car \| MobiCars” | Marka, EN bez Title Case, myślnik. |
| Meta description | K10/K11 | K10 | K11 | Kaucja. |
| Nagłówki | PL: „Najczęściej zadawane pytania” i zaraz „Najczęstsze pytania” | Zostawić jeden: „Najczęstsze pytania” | „Frequently asked questions” | Podwójny nagłówek (EN ma jeden). |
| „Jak wynająć…” – wstęp | „Aby wynająć samochód z MobiCars , należy…” | „Zarezerwuj auto online w kilku krokach:” | „Book a car online in a few steps:” | Spacja przed przecinkiem, styl urzędowy. |
| „Jak wynająć…” – krok 6 | „Po otrzymaniu potwierdzenia dostępności pojazdu, wpłać zaliczkę aby potwierdzić rezerwację” / „pay the deposit online with your card” | „Gdy potwierdzimy dostępność auta (do 2 godzin w godzinach pracy infolinii, poza nimi do 24 godzin), wpłać zaliczkę – 15% wartości rezerwacji, min. 100 zł. Wtedy rezerwacja jest potwierdzona.” | „Once we confirm the car is available (within 2 hours during phone-line hours, within 24 hours outside them), pay the advance payment – 15% of the booking value, min. PLN 100. Your booking is then confirmed.” | K12; fakty z REG 3.1–3.2. |
| „Jak wynająć…” – zakończenie | „Dla Państwa wygody oferujemy również…” | „Auto zarezerwujesz też przez infolinię: +48 881 328 328 (pn–pt 7:00–20:00, sob. 8:00–20:00, nd. 12:00–20:00).” | „You can also book by phone: +48 881 328 328 (Mon–Fri 7:00–20:00, Sat 8:00–20:00, Sun 12:00–20:00).” | Zwrot „Państwa” przy „Ty” w reszcie strony; „w naszym biurze” – [DO POTWIERDZENIA], czy biuro przyjmuje klientów. |
| Kaucja | K4/K5 | K4 | K5 | Kaucja. |
| Płatność – pytanie | „Jak mogę opłacić swoją rezerwacje?” | „Jak zapłacić za rezerwację?” | „How do I pay for my booking?” | Literówka „rezerwacje”. |
| Płatność – odpowiedź | „…linkiem do płatności zaliczki. W przypadku wpłacenia zaliczki, pozostałą część… Nie przyjmujemy płatności gotówką!” / „link to pay the deposit… If you pay the deposit…” | „Gdy potwierdzimy dostępność auta, wyślemy e-mail z linkiem do zaliczki (15% wartości rezerwacji, min. 100 zł). Resztę zapłacisz kartą przy odbiorze. Nie przyjmujemy gotówki.” | „Once we confirm the car is available, we'll email you a link to pay the advance payment (15% of the booking value, min. PLN 100). Pay the rest by card at pickup. We don't accept cash.” | K12; wykrzyknik; kwota zaliczki. |
| Paliwo | K6/K7 | K6 | K7 | Kaucja. |
| Warunki | K8/K9; „prawo jazdy .” | K8 | K9 | Kaucja; spacja przed kropką. |
| Dokumenty | „Wymagamy przynajmniej dwóch dokumentów – dokumentu tożsamości… oraz prawo jazdy .” | „Potrzebujesz dokumentu tożsamości (dowodu osobistego lub paszportu), prawa jazdy i karty płatniczej.” | „You need an ID document (ID card or passport), a driving licence and a payment card.” | Błąd przypadku („oraz prawo jazdy”), spacja przed kropką; karta – zgodnie ze stroną „na dni”. Akapit o pełnomocnictwie zostaje (12 h, podpis elektroniczny, kontakt@mobicars.pl) – drobna redakcja: „wg. KRS” → „według KRS lub CEIDG”. |
| Prawo jazdy z innego kraju | „Posiadacze innego niż wymienione w wyżej opisanych dyrektywach, winni przedstawić…” | „Prawo jazdy z UE i z krajów konwencji wiedeńskiej jest ważne w Polsce. Jeśli Twoje prawo jazdy wydał inny kraj, pokaż też międzynarodowe prawo jazdy.” | „Licences issued in the EU or in Vienna Convention countries are valid in Poland. If your licence was issued elsewhere, you also need an International Driving Permit.” | Zdanie urzędowe i niegramatyczne („winni”, „dyrektywach” – konwencja to nie dyrektywa). |
| Ubezpieczenie | „…pełne ubezpieczenie AC, OC, NNW, ASSISTANCE.” / „full insurance” | „Każde auto ma ubezpieczenie OC, AC, NNW i Assistance. Twoja odpowiedzialność za szkodę zależy od pakietu ochrony wybranego w rezerwacji.” [DO POTWIERDZENIA: zakres polis] | „Every car has third-party liability, comprehensive, personal accident and assistance cover. Your liability for damage depends on the protection package you choose when booking.” | „Pełne ubezpieczenie” sugeruje brak udziału własnego, a zdanie dalej mówi co innego; wersaliki. |
| Limit km | „…limit 400 km/ doba. Limit sumuje się…” / „Republic of Poland” | „Nie, jeśli jeździsz po Polsce. Za granicą obowiązuje limit 400 km na dobę, liczony łącznie dla całego najmu.” | „Not within Poland. Abroad, a limit of 400 km per day applies, counted across the whole rental.” | Spacja w „km/ doba”; EN „Republic of Poland” – urzędowe. |
| Wiek aut | „nie starsze niż 3-4 lata” / EN dodatkowo „…a fresh, brand-new vehicle” | „Większość aut ma kilka lat lub mniej, a flotę regularnie odnawiamy.” [DO POTWIERDZENIA: maks. wiek aut] | „Most of our cars are only a few years old, and we renew the fleet regularly.” | Liczba niepotwierdzona; EN ma zdanie, którego nie ma w PL. |
| Brakujące pytania (dodać) | Brak: odwołanie, przedłużenie, wyjazd za granicę, czas potwierdzenia | „Czy mogę odwołać rezerwację?” – „Tak. Najpóźniej 72 godziny przed odbiorem odwołasz ją bezpłatnie i zwrócimy wszystkie wpłaty. Przy późniejszym odwołaniu zaliczka przepada.” / „Jak przedłużyć wynajem?” – „Zgłoś to online lub telefonicznie najpóźniej 12 godzin przed końcem najmu. Potwierdzimy przedłużenie, jeśli auto jest dostępne.” / „Czy mogę wyjechać autem za granicę?” – „Tak, za naszą zgodą – wybierz tę opcję w rezerwacji. Za granicą obowiązuje limit 400 km na dobę. Wjazd do Rosji, Białorusi i Ukrainy jest zabroniony.” | „Can I cancel my booking?” – „Yes. Cancel up to 72 hours before pickup and we'll refund everything you've paid. If you cancel later, the advance payment is non-refundable.” / „How do I extend my rental?” – „Let us know online or by phone at least 12 hours before the rental ends. We'll confirm if the car is available.” / „Can I take the car abroad?” – „Yes, with our consent – select this option when booking. Abroad, a 400 km/day limit applies. Entering Russia, Belarus or Ukraine is not allowed.” | Fakty potwierdzone w regulaminie, których klient szuka najczęściej; dziś ich na stronie FAQ nie ma. |

---

## 5. Dokumenty – /pl/dokumenty, /en/documents

| Pole / sekcja | Obecny tekst (skrócony) | Propozycja PL | Propozycja EN | Powód |
|---|---|---|---|---|
| Nagłówki (zasada 5) | H1 „Dokumenty” + „Najważniejsze dokumenty, dotyczące Twojego wynajmu” + H2 „Najważniejsze dokumenty zawsze pod ręką” + nagłówek listy „Dokumenty” | Jeden nagłówek: H1 „Dokumenty”, pod nim jedno zdanie: „Regulamin rezerwacji, warunki umowy i wzór pełnomocnictwa – aktualne wersje do pobrania.” Usunąć H2, akapit powitalny i nagłówek listy „Dokumenty”. | H1 „Documents”; lead: „Booking terms, rental conditions and our privacy policies – current versions to download.” | Cztery nagłówki o tym samym; przecinek w „dokumenty, dotyczące”; akapit „Witamy w sekcji…!” nic nie mówi (wykrzyknik, „zawsze pod ręką” 2×). |
| `<title>` / description | „Dokumenty \| Wypożyczalnia samochodów” / „Sprawdź najważniejsze dokumenty, dotyczące Twojego wynajmu”; EN „Documents \| Car Rental” | „Dokumenty – regulamin i warunki umowy \| MobiCars” / „Regulamin rezerwacji, Standardowe Warunki Umowy, wzór pełnomocnictwa i polityka prywatności MobiCars do pobrania.” | „Documents – booking terms and rental conditions \| MobiCars” / „Download MobiCars booking terms, standard rental conditions and privacy policies.” | Brak marki, błąd interpunkcji, EN Title Case. |
| Lista PL | „Pełnomocnictwo Mobicars”, „Regulamin konkursu #bumobicarshalloween” | „Pełnomocnictwo – wzór” | – | Pisownia marki; konkurs halloweenowy po terminie – [DO POTWIERDZENIA], czy zostaje jako archiwum. |
| Lista EN | Brak pełnomocnictwa (jest w PL) | – | „Power of attorney – template (PDF in Polish)” | FAQ EN odsyła do pełnomocnictwa, a na liście go nie ma (PLAN: linki do wersji PL dopuszczalne). Uwaga z PLAN: EN regulamin i polityka prywatności mają dziś podpięte polskie PDF-y – opis linku powinien to mówić albo trzeba podpiąć EN. |

---

## 6. Kontakt – /pl/kontakt, /en/contact

| Pole / sekcja | Obecny tekst (skrócony) | Propozycja PL | Propozycja EN | Powód |
|---|---|---|---|---|
| `<title>` | „Kontakt \| Wypożyczalnia samochodów” / „Contact \| Car Rental” | „Kontakt – infolinia i e-mail \| MobiCars” | „Contact – phone and email \| MobiCars” | Marka, konkret. |
| Meta description | „…m.in.: Warszawa, Kraków, Łódź Poznań, Wrocław… Skontaktuj się z nami!” | „Infolinia MobiCars: +48 881 328 328, pn–pt 7:00–20:00, sob. 8:00–20:00, nd. 12:00–20:00. E-mail: kontakt@mobicars.pl. Ponad 30 lokalizacji w Polsce.” | „MobiCars phone line: +48 881 328 328, Mon–Fri 7:00–20:00, Sat 8:00–20:00, Sun 12:00–20:00. Email: kontakt@mobicars.pl. Over 30 locations in Poland.” | Brak przecinka „Łódź Poznań”; wykrzyknik; opis nie mówi o kontakcie. |
| Lead | „Bądźmy w kontakcie” / „Napisz, zadzwoń, przyjedź!” | „Zadzwoń albo napisz – pomożemy w rezerwacji i w trakcie wynajmu.” | „Call or email us – we'll help with your booking and during your rental.” | Wykrzyknik; „przyjedź” – [DO POTWIERDZENIA], czy biuro na Górczewskiej przyjmuje klientów. |
| Godziny – powtórzone | Godziny podane 2× (w „Dane kontaktowe” i w bloku „Infolinia”) | Zostawić tylko w bloku „Infolinia”: „Pon.–pt. 7:00–20:00 · Sob. 8:00–20:00 · Niedz. 12:00–20:00” | „Mon–Fri 7:00–20:00 · Sat 8:00–20:00 · Sun 12:00–20:00” | Powtórzenie; EN miesza format 24 h i AM/PM i ma błąd F1. |
| Blok „Infolinia” | „Najszybszy sposób kontaktu z nami w godzinach pracy biura.” | „Najszybszy kontakt w godzinach pracy infolinii.” | „The fastest way to reach us during phone-line hours.” | „Biuro” ≠ „infolinia” – dwa różne pojęcia na jednej stronie. |
| 24/7 | „Rezerwacje ze strony internetowej oraz wiadomości mailowe obsługujemy 24 h/7” / „…handled 24/7.” | „Rezerwacje online i e-maile przyjmujemy całą dobę. Odpowiadamy do 2 godzin w godzinach pracy infolinii, poza nimi do 24 godzin.” | „We accept online bookings and emails around the clock. We reply within 2 hours during phone-line hours, or within 24 hours outside them.” | „Obsługujemy 24/7” sugeruje odpowiedź w nocy; brzmienie zgodne z copy-2 §2.1 i REG 3.2. Zapis „24 h/7” błędny. |
| Adres EN | „53 Górczewska Street, 01-401 Warsaw, Poland” | – | „ul. Górczewska 53, 01-401 Warsaw, Poland” | Polską nazwę ulicy łatwiej wpisać do nawigacji. |
| Brak: awaria/kolizja | Strona nie mówi, co robić w razie wypadku poza 7–20 | [DO POTWIERDZENIA: numer alarmowy 24 h] – po potwierdzeniu: „Awaria lub kolizja? Zadzwoń pod {numer} – działa całą dobę.” | „Breakdown or accident? Call {number} – available 24/7.” | Luka z copy-2 §2.1: SWU każe zgłosić zdarzenie w 1 h. |

---

## 7. Blog (lista) – /pl/blog, /en/blog

| Pole / sekcja | Obecny tekst (skrócony) | Propozycja PL | Propozycja EN | Powód |
|---|---|---|---|---|
| `<title>` | „Blog motoryzacyjny MobiCars \| Ciekawostki i aktualności motoryzacyjne” / „MobiCars Automotive Blog \| Automotive News and Insights” | „Blog MobiCars – poradniki o wynajmie aut i przepisach drogowych” | „MobiCars blog – car rental guides and Polish road rules” | Powtórzenie „motoryzacyjny/Automotive”; Title Case w EN; tytuł nie mówi, o czym naprawdę jest blog. |
| Meta description | „Odkryj pasję do motoryzacji z blogiem MobiCars! Poznaj najnowsze testy samochodów…” | „Poradniki o wynajmie aut, cenach i przepisach drogowych w Polsce. Praktyczne wskazówki przed wyjazdem.” | „Guides to renting a car in Poland, prices and road rules. Practical tips before your trip.” | Na liście nie ma żadnego testu auta; wykrzyknik. |
| Lead | „Wiadomości, testy, ciekawostki i opinie o samochodach.” / „News, reviews, facts, and opinions about cars.” | „Poradniki o wynajmie aut, przepisy drogowe i ciekawostki motoryzacyjne.” | „Car rental guides, road rules and motoring facts.” | Jak wyżej. |
| Kategoria wpisu | „Promocje • 06.10.2026 – Wynajem busa 9-osobowego – cena, prawo jazdy kat. B…” | Kategoria „Porady” | – | Wpis nie jest promocją – myli czytelnika. |
| Daty | 8 wpisów z datą 06.10.2026; EN „06/10/2026” | [DO POTWIERDZENIA: czy to daty publikacji czy migracji] | „6 Oct 2026” | Data migracji wygląda jak sztuczna aktualność; „06/10” Amerykanin czyta jako 10 czerwca. |
| Tytuły EN | Mieszanka Title Case i sentence case; „Deposit-Free Car Rental in Warsaw — How to Rent a Car Without a Down Payment” | – | Jeden styl (sentence case, jak w PL); „…How to rent a car without a security deposit” | „Down payment” = zaliczka/wpłata własna, nie kaucja – myli dokładnie to rozróżnienie, które chronimy. |
| Zajawki EN | Brak zajawek i kategorii (PL ma przy 3 wpisach) | – | Uzupełnić zajawki w CMS albo ukryć je też w PL – spójnie. | Niespójność wersji. |

Poza zakresem (sygnał): wpis /pl/blog/wynajem-aut-bez-kaucji-w-warszawie-jak-wypozyczyc-samochod-bez-depozytu podaje ceny „149 zł … 319 zł” i pisze o „limicie kilometrów” jako czymś, co nadal obowiązuje przy braku kaucji – do osobnego przeglądu wpisów (zasada 2).

---

## 8. Promocje – /pl/promocje, /en/promotions

| Pole / sekcja | Obecny tekst (skrócony) | Propozycja PL | Propozycja EN | Powód |
|---|---|---|---|---|
| `<title>` | „Aktualne promocje w wypożyczalni samochodów” / „Current MobiCars promotions” | „Promocje na wynajem samochodów \| MobiCars” | „Car rental promotions \| MobiCars” | Marka w obu wersjach, ten sam szyk. |
| Meta description | C2; EN pusty | C2 | „Current car rental promotions at MobiCars. No deposit and unlimited mileage in Poland – see cars at promotional prices.” | Rabat bez pokrycia; brak opisu EN. |
| Hero (zasada 6) | Eyebrow „Promocje”, H1 „Ciesz się niższymi kosztami!”, „Aktualne promocje na wynajem samochodów” (w PL 2× pod rząd); EN „Current promotions on car rentals” + „Current car rental promotions” | Eyebrow „Promocje”; H1 „Aktualne promocje”; lead: „Tu znajdziesz auta w obniżonych cenach. Cena promocyjna i jej warunki pokażą się w wyszukiwarce po wybraniu dat.” | „Promotions” / „Current promotions” / „Find cars at reduced prices here. The promotional price and its terms appear in the search once you choose your dates.” | Wykrzyknik, podwójny nagłówek; lead bez kwot i bez obietnic, ceny i warunki z RCS. |
| „Auta w promocji” | Nagłówek sekcji bez aut pod nim | Gdy brak aut: „Teraz nie mamy aktywnych promocji. Sprawdź dostępne auta i ceny w swoim terminie.” + przycisk „Pokaż auta” | „There are no active promotions right now. Check available cars and prices for your dates.” / „Show cars” | Pusty nagłówek wygląda jak błąd strony. Tekst pustego stanu – do CMS (wszystko z CMS). |

---

## 9. Carsharing – /pl/carsharing, /en/carsharing (zasada 4 – opis, bez przepisywania)

**Co strona obiecuje**
- Usługa działa 24/7, „noc, weekend czy święta”, „nawet, kiedy infolinia jest nieczynna” (title, H2, sekcja „Dostępność 24/7 – wystarczy prawo jazdy!”).
- Aplikacja Mobicars: samodzielny odbiór i zwrot bez kontaktu z obsługą, otwieranie auta Bluetoothem, podgląd zasięgu, „przejechanych tras i stylu jazdy”, rezerwacja w aplikacji „wkrótce”.
- Model „hybrydowy”: rezerwacja przez stronę, auto udostępnione w wybranym miejscu i czasie; dokładna lokalizacja 30 minut przed startem; klucz w schowku z „żółtą pastylką na magnes”.
- Lokalizacje: „przy lotniskach i dworcach, a nawet na obrzeżach miasta”.
- Ogólny opis carsharingu: auta „na minuty, godziny lub dni”, „na ulicy”, opłata za czas/dystans, paliwo i mycie po stronie operatora – to opis rynku, ale czytelnik weźmie go za ofertę MobiCars.
- „Brak kaucji* i ukrytych kosztów” z przypisem „co do zasady” (K13/K14), „Nie musisz martwić się o koszty parkowania” (CTA: „Mobicars będzie najlepszym wyborem”).
- Porównanie z konkurencją: „jak w Panku!” w meta, lista „Panek, Traficar, Bolt Drive lub Mobicars” (F3).

**Problemy redakcyjne (do poprawy dopiero po decyzji, czy strona zostaje)**: wewnętrzna sprzeczność („rezerwujesz przez stronę, a my dodajemy rezerwację do systemu” vs „bez formalności, na minuty”); akapit „Cały proces odbywa się online…” powtórzony dosłownie 2×; „Już wkrótce…” bez daty; emoji w nagłówkach (🔑 🚗 📌); spacje „24/ 7”, „miast , którzy”, „rezerwacją/ umową”, „non stop. - nawet”; wykrzykniki w liście funkcji; Title Case w title; EN „Pick up your car without any maintenance!” (kalka „bezobsługowo” – powinno być „self-service”), „completely maintenance-free”.

**Rekomendacja**: do odpowiedzi klienta nie publikować strony na nowym froncie (albo noindex i usunąć link ze stopki). Jeśli usługa działa – napisać stronę od nowa na podstawie odpowiedzi na pytania 12–17.

---

## 10. Powtórzenia i spójność między stronami

| Wzorzec | Gdzie | Propozycja |
|---|---|---|
| Pisownia marki „Mobicars” | dni (kroki), miesiące („W Mobicars wynajmiesz…”), FAQ (płatność), dokumenty, carsharing (cała strona) | Zawsze „MobiCars” (nazwa aplikacji – [DO POTWIERDZENIA]). |
| „Blik” | dni, miesiące | „BLIK”. |
| „bez ukrytych opłat / brak dodatkowych kosztów” | dni (3×), miesiące (7×), carsharing | Jedno zdanie: „Całkowity koszt widzisz przed wysłaniem rezerwacji.” [DO POTWIERDZENIA, czy to prawda dla podstawienia i opłat z SWU] |
| „wszystkie auta są nowe” | dni (2×), miesiące, FAQ („3–4 lata”) | „regularnie serwisowane” do czasu potwierdzenia wieku floty. |
| Kroki rezerwacji bez zaliczki i bez czasu potwierdzenia | dni (2 sekcje), miesiące, FAQ | Jedna wersja kroków z zaliczką 15% / min. 100 zł i 2 h / 24 h (wzór w sekcji 2). |
| Akapit „leasing vs najem” i „auto zastępcze” | dni („Dlaczego warto…”), miesiące (3×) | Zostawić tylko na stronie „na miesiące”, raz. |
| EN: „licence” vs „license”, „tire” vs „tyre” | dni, miesiące, FAQ | Ujednolicić do brytyjskiej odmiany (jak w audycie miast: „licence”). |
| „biuro” vs „infolinia” | kontakt, FAQ, dni | „infolinia” dla telefonu; „biuro” tylko jeśli klient potwierdzi obsługę stacjonarną. |

---

## 11. Pytania do klienta

1. **Kaucja przy pełnym baku** – czy opcja „odbiór z pełnym bakiem” nadal istnieje? Jeśli tak: czy jest płatna i ile kosztuje (żeby FAQ nie mówiło o kaucji 400–700 zł)?
2. **Spółki z kapitałem < 30 000 zł i kierowcy poniżej 21 lat / ze stażem < 1 roku** – czy w ogóle wynajmujecie? FAQ obiecywało „tak, za kaucją”; po usunięciu kaucji trzeba wiedzieć, co odpowiadać.
3. **Wiek floty** – jaki jest maksymalny wiek aut (FAQ: „3–4 lata”; strony: „wszystkie auta są nowe”)?
4. **Limit km przy najmie na miesiące** – potwierdzacie, że obietnica „bez limitu kilometrów” dotyczy tylko najmu na dni, a na miesiące klient wybiera pakiet?
5. **Abonament – co jest w cenie**: OC/AC (z jakim udziałem własnym), NNW, assistance 24 h, auto zastępcze (od razu? po ilu dniach naprawy?), naprawy, wymiana i przechowanie opon?
6. **Abonament – elastyczność**: czy można skrócić umowę, zmienić auto lub pakiet km w trakcie i na jakich warunkach? Czy jest opłata wstępna?
7. **„Nie obciąża zdolności kredytowej”** – czy możecie to potwierdzić (np. brak wpisu do BIK)?
8. **Opłaty** – czy hasło „bez ukrytych opłat / bez dodatkowych kosztów” możemy utrzymać przy opłatach z załącznika do SWU (podstawienie, inny punkt zwrotu, wyjazd za granicę)?
9. **Zwrot w innym punkcie i wcześniejszy zwrot** – czy są płatne i jak rozliczacie niewykorzystane doby?
10. **Biuro na ul. Górczewskiej 53** – czy przyjmuje klientów (rezerwacje „bezpośrednio w biurze”, „przyjedź”)? W jakich godzinach?
11. **Numer alarmowy 24 h** dla awarii i kolizji (SWU: zgłoszenie w 1 h; infolinia do 20:00) – czy istnieje? (powtórzone z copy-2, priorytet)
12. **Carsharing – czy usługa działa?** Jeśli nie – usuwamy stronę i link ze stopki.
13. Jeśli działa: w jakich miastach i punktach, ile aut, czy naprawdę 24/7 (także w święta)?
14. Czy aplikacja MobiCars jest dostępna publicznie (App Store / Google Play, nazwa)? Które funkcje działają dziś (otwieranie Bluetooth, zasięg, „trasy i styl jazdy” – to dane o kliencie, potrzebna informacja RODO)?
15. Jak wygląda cennik carsharingu – za doby jak zwykły najem, czy za minuty/godziny?
16. Jak klient zamawia carsharing – zwykła rezerwacja + dopisek, czy osobny proces? Czy obowiązuje zaliczka 15%?
17. Czy zgadzacie się usunąć nazwy konkurentów (Panek, Traficar, Bolt Drive) z meta i treści?
18. **Promocje** – czy „do 30%” i „promocje się łączą” były kiedykolwiek prawdą? Jeśli nie ma aktywnej promocji: zgoda na tekst pustego stanu z sekcji 8?
19. **Regulamin konkursu #bumobicarshalloween** – zostaje na liście dokumentów (archiwum) czy usuwamy?
20. **Dokumenty EN** – czy macie angielskie wersje regulaminu, SWU i polityki prywatności (dziś pod EN podpięte są polskie PDF-y)?
21. **Blog** – czy 8 wpisów z datą 06.10.2026 ma prawdziwą datę publikacji? Kto poprawia kategorię „Promocje” przy wpisie o busie 9-osobowym?
