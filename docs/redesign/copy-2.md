> **DECYZJA UŻYTKOWNIKA (nadrzędna):** obietnice zostają w brzmieniu klienta – **BEZ KAUCJI**, bez limitu kilometrów, ponad 30 lokalizacji, „9/10” zostaje tam, gdzie jest. Rekomendacje „Zwykle bez kaucji”, hero B i usunięcie „9/10” w tym pliku są **nieaktualne**. Patrz PLAN.md.
> **2026-11-13: użytkownik potwierdził „bez kaucji” bez wyjątków (także wobec REG 6.3). Propozycje z wyjątkami w tym pliku są nieaktualne.**

# MobiCars – copy, część 2: obietnice, kanały kontaktu, strona „Dla firm”

Autor: UX copywriting. Data: 2026-11-13. Uzupełnia `redesign/copy.md` (i koryguje go – sekcja 0).
Zasada klienta: przekaz mocny, ale przede wszystkim prawdziwy i wiarygodny. Nie publikujemy twierdzeń, których nie możemy potwierdzić.

**Źródła (pobrane 2026-11-13)**

| Skrót | Dokument | URL / miejsce |
|---|---|---|
| REG | Regulamin rezerwacji pojazdu z 8.10.2026 | https://www.mobicars.pl/pl/dokumenty/regulamin → `cdn.mobicars.pl/uploads/Regulamin_rezerwacji_online_8_10_2026_df588231ed.pdf` |
| SWU | Standardowe Warunki Umowy, obowiązują od 1.10.2025 (z zał. 1 „Opłaty dodatkowe” i zał. 2 „Pakiety ochrony”) | https://www.mobicars.pl/pl/dokumenty/standardowe-warunki-umowy → `cdn.mobicars.pl/uploads/Standardowe_Warunki_Umowy_01_10_2025_480591d1e2.pdf` |
| FAQ | FAQ | https://www.mobicars.pl/pl/faq |
| HOME | Homepage (HTML + dane formularza rezerwacji w payloadzie strony) | https://www.mobicars.pl/ |
| DNI / MIES | Wynajem na dni / na miesiące | https://www.mobicars.pl/pl/wynajem-na-dni, https://www.mobicars.pl/pl/wynajem-na-miesiace |
| KONT | Kontakt | https://www.mobicars.pl/pl/kontakt |
| CMS | Lokalna baza Strapi, odczyt `sqlite3 -readonly mobicars-cms/.tmp/data.db` | tabele wskazane przy cytatach |
| FRONT | Nowy front | `mobicars-www/...` |

W CMS typ `regulation` ma tylko tytuły i slugi (Regulamin rezerwacji, SWU, Polityka prywatności, Polityka cookies, Pełnomocnictwo, regulamin konkursu). Treść regulaminów żyje w PDF-ach na CDN – to one są źródłem prawdy.

Oznaczenia: **[DO POTWIERDZENIA]** – fakt nie wynika ze źródeł albo źródła sobie przeczą. Ocena prawna w sekcji 1 to sygnał ryzyka od copywritera, nie opinia prawna – ostateczna decyzja należy do prawnika.

---

## 0. Korekty do `copy.md` po lekturze regulaminów

Regulamin z 8.10.2026 jest nowszy niż FAQ i nadpisuje część faktów, które przyjąłem w `copy.md`:

| Miejsce w copy.md | Było | Poprawnie (źródło) |
|---|---|---|
| 3.1 hero A, mikrolinia | „Bez kaucji dla kierowców od 21 lat z prawem jazdy od roku.” | Wiek i staż to **warunek wynajmu** (REG 2.2, SWU „Użytkownik”), nie warunek braku kaucji. Kaucja zależy od obywatelstwa lub stałego pobytu i oceny ryzyka (REG 6.3). Nowe brzmienie → 1.1(a) |
| 3.1 hero A, podtytuł | „w ponad 30 miejscach” | liczba z danych → 1.3 |
| 3.2 lokalizacje | „9 lotnisk” | formularz rezerwacji na mobicars.pl pokazuje **8 lotnisk** (Radom nie ma punktu lotniskowego) → 1.3 |
| 3.2 „Jak to działa”, 3.5 sukces | „W nocy i w święta odpowiemy najpóźniej w 12 godzin” | REG 3.2: **w godzinach pracy biura do 2 godzin, poza nimi do 24 godzin**. Ten sam błąd jest w FRONT `messages/pl.json:807` („nie później niż w ciągu 12 godzin”) – do poprawy |
| 3.6 FAQ 1 (kaucja) | wyjątki: wiek, spółka < 30 000 zł, pełny bak | REG 6.3: brak polskiego obywatelstwa / stałego pobytu → 500 zł (pakiet Komfort lub Premium) albo 1500 zł; negatywna historia płatnicza lub podwyższone ryzyko → 1000–9000 zł. Forma: preautoryzacja na karcie, firmy mogą przelewem (REG 6.5). Zwolnienie do 14 dni od zwrotu, w uzasadnionych przypadkach do 90 dni (REG 6.6). Spółka < 30 000 zł i pełny bak – tylko w FAQ [DO POTWIERDZENIA, czy nadal obowiązują] |
| 3.6 FAQ 6 (odwołanie) | brak skutków po 72 h | REG 5.1: ponad 72 h przed – zwrot całości wpłat; mniej niż 72 h – zaliczka (15% wartości, min. 100 zł) przepada |
| 3.6 FAQ 7 (płatność) | „link do zaliczki” | zaliczka = 15% wartości rezerwacji, min. 100 zł (REG 3.1). Firmy mogą płacić przelewem (REG 4.1b, SWU 26c) |
| FAQ (przedłużenie, poza homepage) | „najpóźniej dzień przed zwrotem” (FAQ) | SWU 22: **co najmniej 12 godzin** przed końcem najmu. FAQ i SWU różnią się – w UI podajemy SWU, FAQ do poprawy |
| 3.6 FAQ 4 (wiek) | – | REG/SWU nie przewidują wynajmu poniżej 21 lat z kaucją. FAQ 5 („nie skreśla… będzie wymagana kaucja”) jest sprzeczne z REG 2.2 → FAQ do poprawy [DO POTWIERDZENIA] |

---

## 1. Obietnice marketingowe

Ramy ryzyka (do weryfikacji przez prawnika):
- **Konsument**: ustawa z 23.08.2007 o przeciwdziałaniu nieuczciwym praktykom rynkowym – działanie wprowadzające w błąd (np. obietnica szersza niż warunki) i zaniechanie wprowadzające w błąd (np. istotny wyjątek ukryty w FAQ albo pod gwiazdką). Po nowelizacji wdrażającej dyrektywę Omnibus: obowiązek informowania, czy i jak weryfikowane są opinie; wybiórcze prezentowanie opinii może być praktyką wprowadzającą w błąd. Kompetencje: Prezes UOKiK (praktyki naruszające zbiorowe interesy konsumentów, kary do 10% obrotu).
- **Firmy**: ustawa o zwalczaniu nieuczciwej konkurencji (reklama wprowadzająca w błąd) i ryzyko sporu z konkurentem.
- **Wiarygodność**: klient porównuje nagłówek z regulaminem i z tym, co usłyszy przy odbiorze. Każda rozbieżność kosztuje zaufanie bardziej, niż zyskuje mocny nagłówek.

Reguła ogólna dla wszystkich obietnic: **warunek stoi obok obietnicy, tą samą czcionką, w tym samym widoku** – nie pod gwiazdką, nie tylko w FAQ.

### 1.1 Kaucja

**Obecne brzmienia**

| Gdzie | Cytat |
|---|---|
| HOME, hero H2 | „Bez kaucji i limitu kilometrów — jedź bez stresu!” |
| HOME, karta (CMS `components_shared_cards` id 183, grupa 47 strony `homepage`; ta sama karta na `/wynajem-na-dni` i stronach lokalnych) | „Brak kaucji*” / „Płacisz tylko za wynajem, (szczegóły w FAQ)” |
| HOME, tekst SEO | „MobiCars za swoje usługi nie pobiera kaucji. Posiadając polskie obywatelstwo, nie musisz martwić się o to, że będziesz narażony na jakiekolwiek koszta. […] istnieją szczególne przypadki, w których wynajęcie auta może zostać poprzedzone pobraniem kaucji zabezpieczającej.” |
| HOME, H3 | „Wynajmij auto szybko, łatwo i bez kaucji!” |
| DNI | „Oferujemy wypożyczenie samochodu bez konieczności wpłacania kaucji – wystarczy dowód osobisty i ważne prawo jazdy” |
| MIES | „Nie płacisz kaucji ani czynszu inicjalnego” |
| `/pl/flota` H2 | „Bez kaucji, bez limitu kilometrów w Polsce” |
| HOME `<title>` | „Wypożyczalnia samochodów Warszawa i Polska bez kaucji \| od 79 zł \| MobiCars” |
| FAQ 2 | „kaucja co do zasady nie jest pobierana. W szczególnych przypadkach […]” + spółka z kapitałem < 30 000 zł |
| FAQ 4 | pełny bak → „kaucja zabezpieczająca w wysokości 400-700 zł” |
| CMS nowego frontu (`components_elements_features` id 1) | „Brak kaucji / Wynajmujesz bez blokady środków na karcie.” |
| FRONT | karta auta i strona modelu pokazują „Kaucja {amount}” / „Kaucja: {price}”, gdy RentCarSoft zwraca kaucję w cenniku klasy (`components/reservation/offer-parts.tsx:104–105`, `app/[lang]/fleet/[slug]/page.tsx:156–157`) |

**Co mówią dokumenty**
- REG 6.3: „Co do zasady MobiCars nie wymaga pozostawienia Kaucji przy wynajmie.” Może jednak uzależnić rezerwację od kaucji, „w szczególności”: (a) brak polskiego obywatelstwa lub stałego miejsca zamieszkania w Polsce – 500 zł z pakietem ochrony Komfort lub Premium, 1500 zł w pozostałych przypadkach; (b) negatywna historia w rejestrach dłużników albo „podwyższone ryzyko” – 1000–9000 zł.
- REG 6.4: jeśli przesłanki wyjdą dopiero przy odbiorze, można odmówić wydania auta, chyba że klient wpłaci kaucję; zaliczka wtedy przepada.
- REG 6.5 / SWU 12a: kaucja to **blokada środków (preautoryzacja) na karcie**; firmy mogą przelewem.
- REG 6.6: zwolnienie do 14 dni od zwrotu; do 90 dni, jeśli zachodzi podejrzenie szkody, mandatu lub opłaty drogowej.
- SWU 12: kaucję można zażądać „w każdym czasie”, gdy wynajmujący uzna ryzyko za podwyższone.
- FAQ (starsze): pełny bak 400–700 zł; spółka z kapitałem < 30 000 zł. W REG tych przypadków nie ma.

**Ryzyko**: średnie–wysokie. „Brak kaucji” bez warunku i „Wynajmujesz bez blokady środków na karcie” są nieprawdziwe dla części klientów (cudzoziemcy bez stałego pobytu, osoby z negatywną historią płatniczą, ewentualnie pełny bak). Dla klienta z Ukrainy czy Niemiec – a serwis ma wersje uk i de – nagłówek „bez kaucji” jest wprost niezgodny z REG 6.3a. Do tego front wyświetla kwotę „Kaucja” przy aucie, co bez wyjaśnienia przeczy hasłu. „Płacisz tylko za wynajem” jest nieprawdziwe (dodatki, opłaty z zał. 1 SWU).

**Rekomendowane brzmienia**

(a) **Do publikacji od razu**
- Nagłówek / karta: **„Zwykle bez kaucji”** – opis: „Nie pobieramy kaucji od większości klientów. Wyjątki – np. brak stałego pobytu w Polsce – opisujemy w regulaminie.” [link: Kiedy pobieramy kaucję]
- Wersja do hero (krótka, z warunkiem w tym samym widoku): H1 „Wynajem samochodów bez kaucji i bez limitu kilometrów w Polsce” **tylko razem z** linią pod wyszukiwarką: „Kaucji co do zasady nie pobieramy. Wyjątki, np. brak stałego pobytu w Polsce, opisuje [regulamin].” Linia ma być widoczna bez rozwijania, kontrast AA.
- FAQ „Czy muszę wpłacić kaucję?”: „Co do zasady nie. Kaucję możemy pobrać, gdy kierowca nie ma polskiego obywatelstwa ani stałego pobytu w Polsce (500 zł z pakietem ochrony Komfort lub Premium, 1500 zł bez nich) albo gdy weryfikacja wykaże podwyższone ryzyko (1000–9000 zł). Kaucja to blokada środków na karcie; firmy mogą wpłacić ją przelewem. Zwalniamy ją do 14 dni po zwrocie auta.” (REG 6.3–6.6)
- Etykieta przy aucie w FRONT, gdy RCS zwraca kwotę: „Kaucja tylko w wyjątkowych przypadkach: do {amount}” [DO POTWIERDZENIA, co oznacza `cennik.kaucja` w RentCarSoft – kwotę dla wyjątków czy kaucję zawsze pobieraną dla tej klasy; od tego zależy etykieta].
- EN: „Usually no security deposit” / „We don't take a deposit from most customers. Exceptions – e.g. no permanent residence in Poland – are set out in the booking terms.”

(b) **Mocniejsze – po potwierdzeniu faktu**
- „Bez kaucji dla mieszkańców Polski” – po potwierdzeniu, że przy polskim obywatelstwie lub stałym pobycie kaucja jest pobierana wyłącznie po negatywnej weryfikacji (REG 6.3b), a reguły z FAQ (pełny bak, spółki < 30 000 zł) już nie obowiązują albo trafią do REG.
- „Bez kaucji” (bez kwalifikatora, w nagłówku) – po potwierdzeniu danymi, że kaucja dotyczy marginalnej części wynajmów (np. odsetek z RentCarSoft za ostatnie 12 miesięcy), i po akceptacji prawnika; warunek nadal w tym samym widoku.
- Wersja de/uk: hasło „bez kaucji” na stronach w tych językach dopiero po decyzji, jak traktujemy cudzoziemców z kartą pobytu (stały pobyt vs czasowy).

(c) **Nie używać**
- „Brak kaucji*” z gwiazdką i warunkiem gdzie indziej.
- „Wynajmujesz bez blokady środków na karcie” – kaucja to właśnie blokada.
- „Płacisz tylko za wynajem”.
- „nie musisz martwić się […] jakiekolwiek koszta”, „bez ponoszenia dodatkowych opłat”.
- „wystarczy dowód osobisty i ważne prawo jazdy” jako cały warunek wynajmu.
- „Nie płacisz kaucji ani czynszu inicjalnego” (MIES) – do potwierdzenia dla na miesiące albo do usunięcia.
- „bez kaucji” w `<title>` bez warunku na stronie docelowej.

### 1.2 Limit kilometrów

**Obecne brzmienia**

| Gdzie | Cytat |
|---|---|
| HOME hero H2 | „Bez kaucji i limitu kilometrów — jedź bez stresu!” |
| HOME karta (CMS id 184) | „Brak limitu kilometrów” / „przy wynajmie krajowym na dni” |
| DNI | „Ogromnym atutem jest również brak limitu kilometrów. Oznacza to, że możesz swobodnie podróżować po całej Polsce, nie martwiąc się o dodatkowe opłaty ani ograniczenia.” |
| `/pl/flota` H2 | „Bez kaucji, bez limitu kilometrów w Polsce” |
| FAQ 9 | „Nie, w naszej wypożyczalni nie ma limitów kilometrów, jeśli podróżujesz po Polsce. W przypadku wyjazdu za granicę RP obowiązuje limit 400 km/ doba.” |
| FAQ 16 | „Obowiązuje wówczas limit kilometrów 400 km/ doba.” |
| HOME tekst SEO | „wyjazd za granicę może być uzależniony od wykupionego limitu kilometrów” |
| MIES | „cena zależy […] od wybranego pakietu kilometrów” |
| CMS nowego frontu (id 2) | „Brak limitu kilometrów / Jedź, ile potrzebujesz, bez dopłat za kilometry.” |
| FRONT | na miesiące: limit 1000–6000 km/mies. (`lib/reservation/config.ts:40`), opłata za km ponad limit (`messages/pl.json:274`) |

**Co mówią dokumenty**: REG i SWU **nie regulują limitu kilometrów** dla wynajmu na dni (ani braku limitu, ani 400 km/doba za granicą). Limit zagraniczny i brak limitu w Polsce wynikają tylko z FAQ i z opisu stref wyjazdu w RentCarSoft („Wyjazd za granicę Strefa 1 (limit 400 km/ doba)”, wzorzec w `lib/reservation/extras.ts:187`). Na miesiące limit jest elementem oferty.

**Ryzyko**: niskie dla „bez limitu w Polsce przy wynajmie na dni”, wysokie dla „bez limitu” bez kwalifikatora (na miesiące jest limit i dopłata, za granicą 400 km/doba). Brak zapisu w SWU to słabość: obietnica handlowa nie ma oparcia w umowie.

**Rekomendowane brzmienia**

(a) **Od razu**
- **„Bez limitu kilometrów w Polsce”** – opis: „Przy wynajmie na dni jeździsz po Polsce bez limitu. Za granicą limit to 400 km na dobę.”
- Na stronach i w sekcjach wynajmu na miesiące: „Limit kilometrów wybierasz sam: od 1000 do 6000 km miesięcznie.” [DO POTWIERDZENIA, czy config frontu odpowiada ofercie]
- EN: „Unlimited mileage in Poland” / „On daily rentals, drive as far as you like within Poland. Abroad the limit is 400 km per day.”

(b) **Mocniejsze – po potwierdzeniu**
- „Jedź po Polsce, ile chcesz – bez dopłat za kilometry” – po dopisaniu braku limitu dla wynajmu na dni do SWU lub REG (wtedy obietnica ma oparcie w umowie).
- W hero „bez limitu kilometrów” bez „w Polsce” – tylko jeśli tuż obok jest „przy wynajmie na dni po Polsce”. Rekomenduję zostać przy (a).

(c) **Nie używać**
- „Bez limitu kilometrów” / „Brak limitu kilometrów” bez zakresu, szczególnie na stronach i w blokach wspólnych dla na dni i na miesiące.
- „bez dopłat za kilometry” w kontekście na miesiące.
- „nie martwiąc się o dodatkowe opłaty ani ograniczenia”.

### 1.3 Liczba lokalizacji

**Obecne brzmienia**

| Gdzie | Cytat |
|---|---|
| HOME tekst SEO | „Nasza wypożyczalnia samochodów dysponuje ponad 30 lokalizacjami wynajmu aut w całej Polsce, są to m.in. Warszawa i okolice (Piaseczno, Pruszków, Piastów, Marki, Ząbki, Legionowo, Nowy Dwór Mazowiecki, Serock), Wrocław, Kraków, Katowice, Gdańsk, Poznań, Kielce, Lublin, Łódź, Radom oraz Toruń.” |
| HOME H2 | „Wszędzie tam, gdzie potrzebujesz!” |
| KONT | „Jesteśmy w ponad 30 lokalizacjach” + CTA „Dokonaj rezerwacji!” |
| MIES | „Nasze punkty wynajmu dostępne są na terenie całej Polski” |
| CMS EN (`components_shared_text_with_images` id 17, 76) | „We're in over 30 locations in Poland!” |
| Stopka HOME | linki „Wypożyczalnia samochodów Gdańsk / Kielce / Lublin / Toruń / Lotnisko Radom…” |
| copy.md (moja propozycja) | „w ponad 30 miejscach” – wycofuję |

**Co mówią dane** – lista miejsc odbioru w formularzu rezerwacji na HOME (dane RentCarSoft w payloadzie strony, 2026-11-13):
- **32 pozycje**, z czego **9 to strefy adresowe** („Warszawa – własny adres”, „Warszawa – okolice miasta”, to samo dla Legionowa, Serocka, Krakowa, Wrocławia, Rzeszowa), a **23 to stałe punkty** odbioru.
- **8 lotnisk**: Warszawa Chopin, Warszawa Modlin, Kraków Balice, Wrocław, Poznań Ławica, Katowice Pyrzowice, Łódź, Rzeszów Jasionka.
- **Stałe punkty w 10 miastach**: Warszawa, Legionowo, Ciechanów, Kraków, Wrocław, Poznań, Katowice, Radom, Łódź, Rzeszów. Serock – tylko podstawienie pod adres.
- **Podstawienie pod adres**: Warszawa, Legionowo, Serock, Kraków, Wrocław, Rzeszów.
- **Brak miejsc do wyboru** dla miast, które mają strony lokalne i są w liście „ponad 30”: Gdańsk, Kielce, Lublin, Toruń, Piaseczno, Pruszków, Piastów, Marki, Ząbki, Nowy Dwór Mazowiecki (część może być obsługiwana przez „okolice miasta” – [DO POTWIERDZENIA]). Brak punktu „Lotnisko Radom”, choć jest strona `/pl/wypozyczalnia-samochodow-lotnisko-radom`.

**Ryzyko**: wysokie dla wiarygodności. „Ponad 30 lokalizacji” jest prawdą tylko po zliczeniu stref adresowych jako „lokalizacji” i nie zgadza się z tym, co klient zobaczy w formularzu, szukając Gdańska. „W całej Polsce” / „Wszędzie tam, gdzie potrzebujesz” – brak punktów na północy i wschodzie. Strony miast bez punktu do wyboru to ryzyko praktyki wprowadzającej w błąd (obiecana usługa, której nie da się zarezerwować) i ryzyko SEO (wysoki współczynnik odrzuceń).

**Rekomendacja: liczby liczone automatycznie z RentCarSoft**

Źródło: `listServicePoints({ lang })` z `mobicars-www/lib/rentcarsoft` (zwraca tylko aktywne punkty; pola `airport`, `trainStation`, `office`, `customAddresses`, `city`). Te dane już zasilają hero, menu „Lokalizacje” i wyszukiwarkę, więc liczby nie rozjadą się z formularzem.

| Wartość | Definicja | Dziś |
|---|---|---|
| `{points}` punkty odbioru | aktywne punkty z `customAddresses = false` | 23 |
| `{airports}` lotniska | `airport = true` | 8 |
| `{stations}` dworce | `trainStation = true` | do policzenia z danych |
| `{cities}` miasta | liczba różnych `city` wśród punktów stałych | 10 |
| `{deliveryCities}` miasta z podstawieniem | różne `city` wśród punktów z `customAddresses = true` | 6 |

Zasady:
- Liczymy tylko **stałe punkty**; strefy adresowe pokazujemy osobno jako usługę („podstawienie pod adres”), nie jako lokalizacje.
- Liczba dokładna, nie zaokrąglana w górę („23 punkty”, nie „20+” ani „ponad 30”). Odmiana przez reguły pluralizacji (`i18n/plural.ts`).
- Gdy `city` jest puste (pole własne RCS nr 3) – punkt nie wchodzi do liczby miast, a zespół danych dostaje alert; nie zgadujemy miasta z nazwy. [DO POTWIERDZENIA jakość pola `city` w RCS]
- Gdy RCS nie odpowie – tekst bez liczb (fallback poniżej), nie stara liczba na sztywno.
- Strony miast bez aktywnego punktu: albo dopisać w RCS punkt / strefę, albo zmienić stronę na „Dojazd z najbliższego punktu” – decyzja biznesowa.

**Rekomendowane brzmienia**

(a) **Od razu (z danych)**
- Krótko (hero, pasek korzyści): **„{points} punktów odbioru w {cities} miastach, w tym {airports} lotnisk”** → dziś „23 punkty odbioru w 10 miastach, w tym 8 lotnisk”.
- Lokalizacje: „Lotniska, dworce i biura MobiCars w {cities} miastach. W {deliveryCities} miastach podstawimy auto pod Twój adres.” + lista miast generowana z danych.
- Fallback bez danych: „Lotniska, dworce i biura MobiCars. Sprawdź punkty w wyszukiwarce.”
- EN: „{points} pickup points in {cities} cities, including {airports} airports” / „We deliver to your address in {deliveryCities} cities.”

(b) **Mocniejsze – po potwierdzeniu**
- „Ponad 30 miejsc odbioru, w tym podstawienie pod adres” – dopuszczalne, jeśli biznes akceptuje liczenie stref adresowych i liczba jest liczona automatycznie (`points + deliveryZones`), a tekst jasno mówi, że obejmuje podstawienie.
- „W całej Polsce” – dopiero gdy punkty będą we wszystkich dużych regionach albo podstawienie obejmie je z danych.
- „Odbiór na {airports} lotniskach” jako osobny claim – od razu prawdziwy, ale sprawdzić, czy obsługa lotnisk Poznań/Katowice/Łódź (w RCS przypisane do oddziału warszawskiego, `department 219`) działa w tych samych godzinach [DO POTWIERDZENIA].

(c) **Nie używać**
- „Ponad 30 lokalizacji” jako stały tekst w CMS.
- „Wszędzie tam, gdzie potrzebujesz”, „w całej Polsce”, „na wyciągnięcie ręki” bez danych.
- Listy miast, w których nie da się wybrać punktu (Gdańsk, Kielce, Lublin, Toruń…).
- „Wrocław-Strachowice” i „Lotnisko Kopernika” zamiennie – jedna nazwa z RCS.

### 1.4 „9/10 klientów poleca”

**Obecne brzmienia**

| Gdzie | Cytat |
|---|---|
| HOME (opublikowane, CMS `components_shared_cards` id 186, grupa 47 strony `homepage`) | „Wysoka jakość usług” / „9/10 klientów poleca nas i ponownie korzysta z naszych usług” |
| DNI, strona `archicom-design-days`, strony lokalne (warszawa-bielany, warszawa-bialoleka, warszawa-bemowo, wroclaw-krzyki, wroclaw-srodmiescie + wersje EN) | ta sama karta (CMS, łącznie ok. 30 rekordów kart z tym tekstem) |
| Blog „Zamknięte lotnisko we Wrocławiu…” PL/EN (CMS `components_shared_texts` id 257–265) | „Doskonałe opinie - 9/10 naszych klientów poleca nas i do nas wraca.” / „Excellent reviews — 9/10 of our customers recommend us and return to us.” |

**Co mówią źródła**: żaden dokument ani dane nie opisują, skąd jest „9/10” (ankieta? NPS? opinie Google? odsetek powrotów?). W CMS tabela `ratings` ma **16 opublikowanych opinii z Google, wszystkie 5/5, z okresu 15.09–6.10.2025** – to wybór redakcyjny, nie próba. Zdanie łączy dwie różne miary („poleca” i „ponownie korzysta”) w jednej liczbie.

**Ryzyko**: wysokie. Liczbowy claim bez metodologii i bez możliwości wykazania na żądanie UOKiK. Pokazywanie wyłącznie opinii 5/5 jako „opinii klientów” bez informacji o doborze – ryzyko w świetle zasad Omnibus o opiniach. „Wysoka jakość usług” jako nagłówek to pusty frazes, który osłabia wiarygodność pozostałych kart.

**Rekomendowane brzmienia**

(a) **Od razu**
- Usunąć „9/10” ze wszystkich bloków (CMS) i zastąpić kartą z faktem: **„Nowe auta”** – „Samochody we flocie mają najwyżej 4 lata.” [DO POTWIERDZENIA: FAQ mówi „3–4 lata”] albo **„Odbiór w kwadrans”** – „Formalności przy odbiorze trwają ok. 10–15 minut.” (FAQ 13).
- Sekcja opinii: „Opinie klientów z Google” + pod nagłówkiem „Wybraliśmy kilka opinii z naszego profilu w Google. Wszystkie opinie przeczytasz tutaj: [Opinie MobiCars w Google].” Bez liczby, bez gwiazdek-średniej, dopóki nie mamy prawdziwej.
- Opinie publikujemy z imieniem/inicjałem, datą i źródłem, bez poprawiania treści (literówki klientów zostają – to element autentyczności).
- EN: „Reviews from Google” / „A few reviews from our Google profile. Read them all on [Google].”

(b) **Mocniejsze – po potwierdzeniu**
- **„{średnia} na 5 – {liczba} opinii w Google (stan na {data})”** – po pobraniu aktualnej średniej i liczby z profilu Google (najlepiej automatycznie, np. raz dziennie; inaczej z datą). To najmocniejszy prawdziwy dowód społeczny, jaki MobiCars może mieć.
- „{X} na 10 klientów poleca MobiCars” – tylko jeśli istnieje badanie (np. ankieta po zwrocie auta) z opisaną metodą, liczebnością i okresem; przypis z tymi danymi w tym samym widoku.
- „{X}% klientów wraca do nas” – tylko z danych RentCarSoft (klienci z ≥ 2 wynajmami w okresie / wszyscy klienci), z okresem.

(c) **Nie używać**
- „9/10 klientów poleca nas i ponownie korzysta z naszych usług” (bez źródła).
- „Doskonałe opinie”, „Wysoka jakość usług”, „najlepsza oferta”, „nr 1”.
- Gwiazdki 5/5 przy sekcji wybranych opinii (sugerują średnią).
- Liczby opinii lub średniej wpisane ręcznie bez daty.

### 1.5 Pozostałe twierdzenia do weryfikacji (wyszły przy okazji)

| Twierdzenie | Gdzie | Problem | Zalecenie |
|---|---|---|---|
| „Rezerwacja w 2 minuty” / EN „You can book a car at the airport in 2-3 minutes” | CMS nowego frontu id 5; blog Wrocław | brak pomiaru | „Rezerwacja online w kilka minut” albo pomiar z analityki (mediana czasu od wyszukania do wysłania) |
| „Anulujesz bez kosztów” | CMS nowego frontu id 3 | REG 5.1: tylko > 72 h | „Bezpłatne odwołanie do 72 h przed odbiorem” |
| „odbiór i zdanie nie przekroczy 20–30 minut” | HOME | FAQ: 10–15 min | jedna liczba po potwierdzeniu |
| „całodobowa pomoc assistance”, „samochód zastępczy w razie wypadku” | MIES | SWU 21a: zastępczy do 12 h, w Polsce, bezpłatny lub płatny zależnie od pakietu | dopisać warunki [DO POTWIERDZENIA dla na miesiące] |
| „wynajem nie obciąża zdolności kredytowej tak jak leasing” | MIES | twierdzenie finansowe bez źródła | nie używać (sekcja 3, porównanie) |
| „możliwość rezygnacji z umowy wcześniej, bez skomplikowanych procedur i bez ryzyka utraty dużych środków” | MIES | brak warunków w dokumentach | [DO POTWIERDZENIA] warunki wcześniejszego zakończenia na miesiące |
| „od 79 zł” | HOME `<title>` | cena zmienna | liczyć z cennika RCS (`minPrice`) albo usunąć z title |

---

## 2. Kanały kontaktu

### 2.1 Godziny i kanały – dokładnie ze starej strony

| Źródło (URL) | Dosłownie |
|---|---|
| Header na każdej stronie, np. https://www.mobicars.pl/ | „Pn.-pt. 7 00 -20 00 \| Sb. 8 00 -20 00 \| Nd. 12 00 -20 00” oraz „Infolnia +48 881 328 328” (literówka w oryginale) |
| https://www.mobicars.pl/pl/kontakt – sekcja „Infolinia” | „Najszybszy sposób kontaktu z nami w godzinach pracy biura.” / „Poniedziałek-piątek: 7:00-20:00 Sobota: 8:00-20:00 Niedziela: 12:00-20:00” / „☎ +48 881 328 328” / „✉ kontakt@mobicars.pl” |
| https://www.mobicars.pl/pl/kontakt | „Rezerwacje ze strony internetowej oraz wiadomości mailowe obsługujemy 24 h/7” |
| https://www.mobicars.pl/pl/kontakt – „Dane firmowe” | „Auta - dane techniczne, usterki, awarie: email: flota@mobicars.pl”; „Płatności i finanse: email: rozliczenia@mobicars.pl”; infolinia jak wyżej |
| https://www.mobicars.pl/pl/kontakt – formularz | „Uzupełnij formularz, aby wysłać do nas wiadomość. Kopia wiadomości zostanie wysłana również na Twoją skrzynkę e-mail.” Pola: Imię i nazwisko*, Miasto, Adres e-mail*, Numer telefonu, Wiadomość*, zgoda z etykietą „contact.checkboxLablel” (**niewyrenderowany klucz tłumaczenia** – błąd na produkcji) |
| Stopka na każdej stronie | „✆ Infolinia +48 881 328 328 Poniedziałek-piątek: 7:00-20:00 Sobota: 8:00-20:00 Niedziela: 12:00-20:00 e-mail: kontakt@mobicars.pl”; w grupie „Informacje” link-zdanie „Rezerwacje ze strony internetowej oraz wiadomości mailowe obsługujemy 24 h/7.” |
| https://www.mobicars.pl/pl/faq – pyt. 17 | kolizja: „niezwłocznie powiadomić o tym fakcie wypożyczalnię pod nr +48 881 328 328”; dokumenty na flota@mobicars.pl |
| https://www.mobicars.pl/pl/faq – pyt. 18 | przedłużenie: „+48 881 328 328 lub drogą mailową na adres: kontakt@mobicars.pl nie później niż dzień przed planowanym zwrotem” |
| REG 3.2 | odpowiedź na rezerwację: „w godzinach pracy biura – do 2 godzin od otrzymania zamówienia; poza godzinami pracy biura – do 24 godzin” |
| REG 5.1 | anulowanie: Panel Klienta, „telefonicznie w godzinach pracy BOK (+48 881 328 328)” lub e-mail na kontakt@mobicars.pl |
| REG 7 | reklamacje: e-mail kontakt@mobicars.pl, w tytule „Reklamacja”; odpowiedź w 14 dni |
| SWU 22 | przedłużenie: co najmniej 12 h przed końcem, „telefonicznie, na numer infolinii […] w godzinach pracy Biura Obsługi Klienta zamieszczonych na stronie” |
| SWU (odblokowanie pojazdu) | „w ciągu 1 godziny (w godzinach pracy Infolinii) lub maksymalnie w ciągu 12 godzin, jeżeli zgłoszenie nastąpiło poza godzinami jej pracy” |
| SWU (zdarzenie drogowe) | kontakt z wynajmującym „nie później niż w ciągu 1 godziny od zdarzenia” |

Wnioski:
- **Infolinia / Biuro Obsługi Klienta: pn–pt 7:00–20:00, sob 8:00–20:00, nd 12:00–20:00.** Dokumenty używają zamiennie „godziny pracy biura”, „BOK”, „Infolinia” – zakładam, że to te same godziny [DO POTWIERDZENIA, czy biuro stacjonarne Górczewska 53 ma te same godziny].
- **Całą dobę: rezerwacje online i e-maile** (przyjmowanie; odpowiedź na rezerwację poza godzinami do 24 h wg REG 3.2).
- **Brak informacji o godzinach w święta** [DO POTWIERDZENIA].
- **Luka krytyczna**: SWU każe zgłosić zdarzenie w ciągu 1 godziny, a jedyny podany numer działa do 20:00. Nie wiemy, czy istnieje numer alarmowy / assistance 24 h (polisa ma Assistance, MIES pisze o „całodobowej pomocy assistance”). **[DO POTWIERDZENIA – priorytet]**: numer i zasady kontaktu w razie awarii lub kolizji poza godzinami. Bez tego stan „poza godzinami” nie może mówić klientowi, co zrobić przy wypadku w nocy.

### 2.2 Model danych w CMS (rekomendacja dla zespołu CMS)

Dziś `site.contact` ma `phone`, `email`, `address` i tekstowe `opening_hours` (varchar). Z tekstu nie da się policzyć „czynne teraz”. Propozycja (bez usuwania istniejących pól):
- `hours`: powtarzalny komponent `{ days: pn–pt | sob | nd | …, opens: "07:00", closes: "20:00" }`, strefa czasowa stała: Europe/Warsaw.
- `hoursExceptions`: `{ date, closed: bool, opens, closes, label }` – święta, Wigilia itp.
- `channels`: powtarzalny komponent `{ type: phone | email | whatsapp | chat | messenger, value, label, purpose (np. „Awarie i usterki”), enabled: bool, followsHours: bool }`.
- `emergency`: `{ phone, label }` – tylko jeśli numer 24 h istnieje.
- `opening_hours` (tekst) zostaje jako fallback dla starych treści.

Dopóki `hours` nie jest wypełnione, interfejs **nie pokazuje statusu „czynne/zamknięte”** – tylko godziny.

### 2.3 Prezentacja kanałów

Status liczony w małej wyspie klienckiej (`Intl.DateTimeFormat` z `timeZone: "Europe/Warsaw"`), bo strony są prerenderowane. HTML z serwera zawsze zawiera numer i godziny; status dopisuje się po hydratacji. Bez biblioteki dat.

**Header – desktop**
- Zielona pigułka: ikona telefonu + „+48 881 328 328” (link `tel:`), nazwa dostępna „Zadzwoń na infolinię +48 881 328 328”.
- Pod numerem (lub w tooltipie React Aria na hover/focus) jedna linia statusu:
  - w godzinach: „Czynna do 20:00”
  - przed otwarciem tego dnia: „Czynna od 8:00”
  - po zamknięciu: „Czynna jutro od 7:00” (lub „w poniedziałek od 7:00”)
- EN: „Open until 20:00” / „Opens at 8:00” / „Opens tomorrow at 7:00”.

**Header – mobile**
- Ikona telefonu 44×44 px, nazwa dostępna jak wyżej.
- W godzinach: bezpośredni link `tel:` (bez dodatkowego kroku).
- Poza godzinami: przycisk otwiera dolny panel (React Aria `Modal`/`Dialog`) „Infolinia jest teraz nieczynna” – treść stanu „poza godzinami” poniżej. Telefon nadal jest w panelu („Zadzwoń mimo to”), bo klient może chcieć zostawić wiadomość – [DO POTWIERDZENIA, czy poza godzinami działa poczta głosowa; jeśli nie, przycisk ukrywamy].

**Menu mobile – punkt „Kontakt”** (na górze panelu, pod przyciskami „Zarezerwuj auto” / „Zadzwoń”)
- Etykieta: **Kontakt** (EN: Contact)
- Podpis pod etykietą (dynamicznie): „Infolinia czynna do 20:00” / „Infolinia od 7:00 · rezerwacje online całą dobę”
- Po wejściu: lista kanałów jak w stopce + link „Wszystkie sprawy i adresy e-mail” → strona Kontakt.

**Stopka**

> **Kontakt**
> **+48 881 328 328**
> Infolinia: pn–pt 7:00–20:00, sob 8:00–20:00, nd 12:00–20:00
> kontakt@mobicars.pl
> Rezerwacje online i e-maile przyjmujemy całą dobę.
> MobiCars Sp. z o.o. Sp. k., ul. Górczewska 53, 01-401 Warszawa

EN: „Phone line: Mon–Fri 7:00–20:00, Sat 8:00–20:00, Sun 12:00–20:00” · „Online bookings and emails are received around the clock.”
W tekście dla czytnika: dni pełnymi nazwami („poniedziałek–piątek”) przez `<abbr title>` lub tekst `sr-only`.

**Stan „poza godzinami”** (panel mobile, popover desktop, sekcja na stronie Kontakt)

> **Infolinia jest teraz nieczynna**
> Wracamy {jutro / w sobotę} o {8:00}.
> **Chcesz zarezerwować auto?** Rezerwacja online działa całą dobę. Odpowiemy najpóźniej w 24 godziny, a w godzinach pracy infolinii – w 2 godziny. [Zarezerwuj auto]
> **Masz pytanie?** Napisz na kontakt@mobicars.pl – odpowiemy po otwarciu infolinii. [Napisz e-mail]
> **Awaria lub kolizja w trakcie wynajmu?** {jeśli `emergency` w CMS: „Zadzwoń pod {numer} – ten numer działa całą dobę.” | jeśli brak: tej linii nie pokazujemy, dopóki biznes nie potwierdzi procedury}

EN: „Our phone line is closed now” / „We're back {tomorrow} at {8:00}.” / „Want to book a car? Online booking works around the clock. We reply within 24 hours, and within 2 hours during phone-line hours.” / „Have a question? Email kontakt@mobicars.pl – we'll reply when we reopen.”

Uwaga do „Odpowiemy… w 24 godziny / w 2 godziny” – to REG 3.2, więc prawdziwe; w FRONT `confirmation.text` (`messages/pl.json:807`) trzeba zmienić „12 godzin” na te same wartości.

**Strona Kontakt** (struktura i teksty)

- H1: **Kontakt** · lead: „Napisz albo zadzwoń – podpowiemy, gdzie najszybciej załatwisz swoją sprawę.”
- Blok statusu (dynamiczny, jak wyżej) + godziny infolinii.
- „W czym możemy pomóc?” – karty według sprawy, nie według kanału:

| Karta | Tekst | Akcje |
|---|---|---|
| **Chcę zarezerwować auto** | Rezerwacja online działa całą dobę. Wolisz rozmowę? Zadzwoń w godzinach infolinii. | Zarezerwuj auto · Zadzwoń |
| **Mam rezerwację** | Zmiana terminu, przedłużenie albo odwołanie. Przedłużenie zgłoś co najmniej 12 godzin przed zwrotem. | Moje konto · Zadzwoń · kontakt@mobicars.pl |
| **Awaria, usterka, kolizja** | Zadzwoń od razu – zdarzenie trzeba zgłosić w ciągu godziny. Dokumenty i zdjęcia wyślij na flota@mobicars.pl. {numer 24 h, jeśli istnieje} | Zadzwoń · flota@mobicars.pl |
| **Płatności i faktury** | Rozliczenia, zwroty, faktury VAT. | rozliczenia@mobicars.pl |
| **Reklamacja** | Napisz z adresu podanego w rezerwacji, w tytule wpisz „Reklamacja”. Odpowiemy w ciągu 14 dni. | kontakt@mobicars.pl |
| **Oferta dla firmy** | Kilka aut, wynajem na miesiące, faktury zbiorcze. | Zapytaj o ofertę dla firmy → strona Dla firm |

- Formularz kontaktowy: etykiety „Imię i nazwisko”, „E-mail”, „Telefon (opcjonalnie)”, „W jakiej sprawie?” (select: Rezerwacja, Moja rezerwacja, Płatności, Reklamacja, Inne), „Wiadomość”; usunąć „Miasto” (nie wpływa na obsługę) [DO POTWIERDZENIA]; zgoda z poprawną etykietą: „Wyrażam zgodę na przetwarzanie moich danych w celu odpowiedzi na wiadomość. [Polityka prywatności]” [DO POTWIERDZENIA prawnie, czy wymagana jest zgoda, czy wystarczy informacja – przy odpowiedzi na zapytanie podstawą może być uzasadniony interes]. Przycisk: „Wyślij wiadomość”. Sukces: „Wiadomość wysłana. Kopię znajdziesz w swojej skrzynce. Odpowiemy {w godzinach pracy infolinii}.”
- Dane firmy: nazwa, adres, NIP, KRS, REGON 382886269 (REG 1.2).
- Mapa / biura: z RCS (`office = true`), nie z ręcznej listy.

### 2.4 Czat i WhatsApp – miejsce bez obietnic

- **Nie pokazujemy niczego, czego nie ma.** Żadnych ikon „wkrótce”, nieaktywnych przycisków ani pustych slotów. Kanał pojawia się w headerze, menu, stopce i na stronie Kontakt dopiero, gdy w CMS ma `enabled = true` i wypełnione `value`.
- **Miejsce przygotowujemy w kodzie, nie w layoucie**: komponent listy kanałów renderuje dowolną liczbę pozycji z `channels`; układ stopki i strony Kontakt projektujemy tak, by 2 i 5 pozycji wyglądały dobrze (testy „skrajnych danych CMS”).
- **Warunki włączenia** (checklista dla biznesu): kto odpowiada; w jakich godzinach (`followsHours`); deklarowany czas odpowiedzi; aktualizacja polityki prywatności (WhatsApp/Meta jako odbiorca danych); zakaz przesyłania skanów dokumentów tym kanałem albo procedura dla nich.
- **Copy po włączeniu**: „WhatsApp – odpowiadamy w godzinach infolinii” (EN: „WhatsApp – we reply during phone-line hours”). Link `https://wa.me/48…` z gotowym tekstem bez danych osobowych: „Dzień dobry, mam pytanie o wynajem auta.”
- **Czat na stronie**: tylko jako lekka fasada (przycisk) ładująca skrypt dostawcy po kliknięciu – bez ładowania widgetu przy starcie strony (LCP/INP). Poza godzinami fasada pokazuje stan „poza godzinami”, a nie formularz udający rozmowę na żywo. Bota nie nazywamy „konsultantem”.

---

## 3. Strona „Dla firm”

### 3.1 Co wiemy na pewno (fakty do użycia na stronie)

| Fakt | Źródło |
|---|---|
| Najemcą może być przedsiębiorca z siedzibą w Polsce (JDG, spółka, inny podmiot) | SWU „Najemca” |
| Firma może upoważnić **reprezentanta** (rezerwacje, zmiany, upoważnianie kierowców) i **kierowców** (odbiór, podpis umowy, jazda) – pełnomocnictwo na wzorze MobiCars z podpisem kwalifikowanym lub zaufanym | REG 2.3–2.4; wzór: /pl/dokumenty/pelnomocnictwo-mobicars |
| Umowę firma może podpisać elektronicznie przed odbiorem | REG 6.2 |
| Przelew bankowy dla firm; kaucję firma może wpłacić przelewem | REG 4.1b, 6.5; SWU 12a, 26c |
| Faktura VAT na życzenie (domyślnie paragon) | FRONT `messages/pl.json:759–760` |
| Faktury zbiorcze – „Jedna faktura za kilka wynajmów w okresie rozliczeniowym” (ustawienie konta) | FRONT `messages/pl.json:239–241` [DO POTWIERDZENIA: dla kogo i na jakich warunkach] |
| Opiekun rezerwacji („Twój opiekun”) widoczny w koncie | FRONT `messages/pl.json:118` [DO POTWIERDZENIA: czy firmy mają stałego opiekuna] |
| Konto klienta: rezerwacje, płatności, historia, dane firmy, NIP | FRONT `account.*`, `accountDetails.*` |
| Na miesiące: 1–36 miesięcy, limit 1000–6000 km/mies.; w racie OC i AC, serwis i przeglądy, sezonowa wymiana i przechowanie opon, naprawy, assistance, auto zastępcze | FRONT `lib/reservation/config.ts:38–40`; MIES [DO POTWIERDZENIA: config = oferta; zakres assistance i auta zastępczego dla na miesiące] |
| Auto zastępcze przy awarii lub szkodzie: do 12 h, w Polsce, bezpłatne lub płatne zależnie od pakietu ochrony | SWU 21a, zał. 2 |
| Pakiety ochrony Standard / Komfort / Premium z udziałem własnym od 0 zł (Premium) | SWU zał. 2 |
| Flota: od aut miejskich po 9-osobowe busy i auta dostawcze, auta elektryczne; klasy: małe, kompaktowe, duże, eko, dostawcze | FRONT `fleet.*`, stopka HOME |
| Punkty odbioru, lotniska, podstawienie pod adres | z RCS, sekcja 1.3 |
| Płatności online przez Tpay (karta, BLIK, przelew online) | HOME, SWU 26a |
| Wiek aut „nie starsze niż 3–4 lata” | FAQ [DO POTWIERDZENIA] |
| Spółka z o.o. z kapitałem < 30 000 zł – kaucja | FAQ [DO POTWIERDZENIA: brak w REG] |
| Partnerzy mogą zrealizować rezerwację za zgodą klienta | REG 9.7 |

Czego **nie mamy** i nie piszemy, dopóki nie ma potwierdzenia: rabaty flotowe i progi cenowe, SLA podstawienia auta, rozliczenia bezgotówkowe z ubezpieczycielem sprawcy (auto zastępcze z OC sprawcy), raporty kosztów / panel flotowy, karty paliwowe, liczba klientów firmowych, logotypy klientów, dedykowany opiekun dla każdej firmy, minimalna liczba aut w ofercie flotowej, umowy ramowe.

### 3.2 Co przekonuje decydentów – i jak to stosujemy

| Decydent | Pytanie w głowie | Argument na stronie (tylko prawdziwy) |
|---|---|---|
| **CFO / właściciel** | Ile to kosztuje naprawdę i czy nie będzie niespodzianek? | Jedna rata miesięczna z ubezpieczeniem, serwisem i oponami; brak zakupu i odsprzedaży auta; okres od 1 miesiąca; faktura VAT; jasne opłaty dodatkowe w SWU (link). Zero obietnic podatkowych – „Rozliczenie podatkowe omów ze swoim księgowym.” |
| **Fleet manager** | Czy auto będzie, kiedy i gdzie trzeba? Co jak się zepsuje? | Punkty i lotniska z danych; podstawienie pod adres; auto zastępcze do 12 h w Polsce (warunki w pakiecie); pakiety ochrony z udziałem własnym od 0 zł; kierowcy upoważnieni pełnomocnictwem. |
| **Office manager / HR** | Ile roboty z formalnościami? | Upoważnienie kierowców raz, na wzorze; umowa podpisana elektronicznie przed odbiorem; konto z historią rezerwacji; przelew zamiast karty; jedna faktura za wiele wynajmów [DO POTWIERDZENIA]. |
| **Wszyscy** | Czy to poważny partner? | Dane rejestrowe (KRS, NIP, REGON), publiczne regulaminy, konkretne liczby z danych, realne opinie z datą i źródłem. Brak superlatywów. |

Ton: konkretny, rzeczownikowy, krótkie zdania, liczby z danych. Bez „kompleksowych rozwiązań”, „synergii”, „szytych na miarę”, „partnerskiego podejścia”. Forma „Ty” zostaje (spójność marki), ale bez poufałości.

### 3.3 Narracja sekcja po sekcji

**URL**: `/pl/dla-firm`, `/en/business` [DO POTWIERDZENIA slug]. **Title**: „Wynajem samochodów dla firm – na projekt, na miesiące, dla floty | MobiCars”. **Meta description**: „Auta dla firm na dni i na miesiące: faktura VAT, przelew, upoważnieni kierowcy, auto zastępcze. {points} punktów odbioru w {cities} miastach. Zapytaj o ofertę.”

**S1. Hero**
- Eyebrow: MobiCars dla firm · EN: MobiCars for business
- H1: **Auta dla Twojej firmy. Bez kupowania floty.**
  EN: **Cars for your business. Without buying a fleet.**
- Lead: „Wynajmij jedno auto na projekt albo kilka na miesiące. Ubezpieczenie, serwis i opony są po naszej stronie, a Ty dostajesz fakturę VAT i jedno miejsce kontaktu.”
- Lista dowodów (3 punkty, ikony): „Od 1 do 36 miesięcy” · „{points} punktów odbioru, w tym {airports} lotnisk” · „Faktura VAT, płatność przelewem”
- CTA główne: **Zapytaj o ofertę** (przewija do formularza) · EN: Request a quote
- CTA drugie: **Zarezerwuj auto online** (wyszukiwarka z zakładką „Na miesiące”) · EN: Book online
- Pod CTA: „Odpowiadamy w dni robocze w godzinach pracy infolinii.” [DO POTWIERDZENIA deklarowany czas odpowiedzi na zapytanie B2B – nie ma go w dokumentach; jeśli biznes poda np. „do końca następnego dnia roboczego”, wpisać konkret]
- Alternatywne H1 (do testu A/B): „Flota na tyle aut i na tak długo, jak potrzebujesz.” / „Samochody dla firm na dni i na miesiące.”

**S2. Dla kogo** – H2 **„Dla kogo pracujemy”** · EN: Who we work with
Kafle (tytuł + jedno zdanie):
- **Małe i średnie firmy** – Auto dla handlowca albo zespołu bez wiązania kapitału w leasingu.
- **Duże firmy i fleet managerowie** – Dodatkowe auta na piki, nowych pracowników i czas naprawy własnych.
- **Budowa i serwis w terenie** – Auta dostawcze i busy na czas kontraktu.
- **Eventy i produkcje** – Kilka aut i busów na kilka dni, z odbiorem na lotnisku lub dworcu.
- **Kurierzy i logistyka** – Auta dostawcze na sezon albo w zastępstwie. [DO POTWIERDZENIA biznesowo: SWU pkt 19 nie zakazuje wprost przewozu przesyłek, ale zakazuje udostępniania auta osobie innej niż wskazany Użytkownik (19e) – każdy kurier musi być upoważnionym kierowcą. Jeśli biznes nie chce tego segmentu, kafel usunąć]
- **Firmy, którym auto stoi w serwisie** – Auto zastępcze na czas naprawy własnego samochodu.

**S3. Problemy, które rozwiązujemy** – H2 **„Mniej aut na stanie, mniej problemów”** · EN: Fewer cars to own, fewer problems
Format: problem (pogrubiony) → co robimy.
1. **Własna flota zamraża pieniądze i czas.** – Nie kupujesz auta, nie ubezpieczasz go, nie umawiasz serwisu ani wymiany opon. To wszystko jest w racie najmu na miesiące.
2. **Sezonowe piki nie pasują do stałej floty.** – Dobierasz auta na tyle miesięcy, ile trwa sezon, i oddajesz je, gdy ruch spada.
3. **Nowy pracownik potrzebuje auta od pierwszego dnia.** – Auto na miesiąc lub kilka, zanim zdecydujesz o długim finansowaniu.
4. **Firmowe auto w naprawie wyłącza człowieka z pracy.** – Wynajmiesz zastępstwo na dni lub tygodnie.
5. **Księgowość chce porządku w dokumentach.** – Faktura VAT do każdego wynajmu, przelew dla firm, a na życzenie jedna faktura za kilka wynajmów. [DO POTWIERDZENIA ostatniej części]
6. **Każda sprawa idzie przez inną osobę.** – Jedna infolinia, jedno konto firmy z historią rezerwacji i płatności. {Jeśli potwierdzone: „i stały opiekun Twojej firmy.”}

**S4. Scenariusze współpracy** – H2 **„Wybierz sposób, który pasuje do Twojej pracy”** · EN: Pick the setup that fits your work
Każda karta: *Dla kogo / Jak działa / Co dostajesz*.

1. **Na projekt lub delegację (na dni)** · EN: For a project or business trip
   - Dla kogo: zespoły w podróży, eventy, krótkie kontrakty.
   - Jak działa: rezerwujesz online lub przez infolinię, odbierasz w punkcie, na lotnisku albo pod adresem.
   - Co dostajesz: cena za dobę maleje z długością wynajmu, bez limitu kilometrów w Polsce, faktura VAT.
2. **Na miesiące zamiast leasingu** · EN: Monthly rental instead of leasing
   - Dla kogo: firmy, które chcą stałego kosztu bez zakupu i odsprzedaży auta.
   - Jak działa: wybierasz klasę auta, liczbę miesięcy (1–36) i limit kilometrów (1000–6000 km miesięcznie).
   - Co dostajesz: jedna rata z ubezpieczeniem OC i AC, serwisem, przeglądami, sezonową wymianą i przechowaniem opon.
3. **Flota sezonowa** · EN: Seasonal fleet
   - Dla kogo: firmy z pikiem pracy w sezonie – budowa, logistyka, sprzedaż w terenie.
   - Jak działa: zapytanie o kilka aut na konkretne miesiące; potwierdzamy dostępność klas i miejsca odbioru.
   - Co dostajesz: auta na czas sezonu, jedna osoba kontaktowa po stronie firmy (reprezentant), upoważnieni kierowcy.
4. **Auta dostawcze i busy** · EN: Vans and minibuses
   - Dla kogo: budowa, przeprowadzki biur, eventy, serwis w terenie.
   - Jak działa: na dni albo na miesiące, jak auta osobowe.
   - Co dostajesz: auta dostawcze i busy do 9 osób z tymi samymi zasadami ochrony i rozliczeń.
5. **Auto zastępcze dla Twojej firmy** · EN: Replacement car for your business
   - Dla kogo: firmy, których auto stoi w serwisie lub po szkodzie.
   - Jak działa: wynajem na dni lub tygodnie, z możliwością przedłużenia (co najmniej 12 h przed końcem).
   - Co dostajesz: auto tej samej lub zbliżonej klasy, bez zakupu kolejnego samochodu.
   - Nie piszemy: „rozliczymy z OC sprawcy” – [DO POTWIERDZENIA, czy MobiCars współpracuje z ubezpieczycielami].
6. **Auto dla nowego pracownika** · EN: A car for a new hire
   - Dla kogo: HR i office managerowie.
   - Jak działa: wynajem na 1–3 miesiące, później przedłużenie albo zmiana klasy [DO POTWIERDZENIA możliwość zmiany auta w trakcie na miesiące].
   - Co dostajesz: auto od pierwszego dnia pracy, bez decyzji o długim finansowaniu.

**S5. Jak wygląda współpraca** – H2 **„Od zapytania do kluczyków”** · EN: From enquiry to keys
1. **Wysyłasz zapytanie** – Ile aut, jakich, na jak długo i gdzie. Wystarczy kilka pól.
2. **Dostajesz ofertę** – Klasy aut, stawki, limit kilometrów i warunki ochrony – na piśmie. [DO POTWIERDZENIA forma i czas]
3. **Upoważniasz kierowców** – Pełnomocnictwo na naszym wzorze, podpisane kwalifikowanym podpisem elektronicznym lub zaufanym. Umowę możesz podpisać elektronicznie przed odbiorem.
4. **Odbierasz auta** – W punkcie, na lotnisku albo pod adresem firmy. Wydanie trwa ok. 10–15 minut.
5. **Rozliczamy się przejrzyście** – Faktura VAT, przelew; opłaty dodatkowe wynikają z [Standardowych Warunków Umowy].

**S6. Najem, leasing czy zakup** – H2 **„Najem, leasing czy zakup – uczciwie”** · EN: Rental, leasing or buying – an honest comparison
Lead: „Każda forma ma sens w innej sytuacji. Porównujemy zasady, nie stawki – te zależą od auta i okresu.”

| | **Najem na miesiące (MobiCars)** | **Leasing** | **Zakup** |
|---|---|---|---|
| Opłata na start | brak wpłaty własnej [DO POTWIERDZENIA: MIES „bez czynszu inicjalnego”]; zaliczka przy rezerwacji wg REG | zwykle wpłata własna | pełna cena albo kredyt |
| Okres | od 1 do 36 miesięcy | zwykle kilka lat | bezterminowo |
| Ubezpieczenie, serwis, opony | w racie | zwykle po stronie firmy, chyba że wykupisz pakiet | po stronie firmy |
| Utrata wartości i sprzedaż auta | po naszej stronie | zależy od wykupu | po stronie firmy |
| Kiedy auto jest dostępne | z dostępnej floty, po potwierdzeniu rezerwacji | po dostawie nowego auta | po zakupie |
| Wybór modelu | klasa auta z naszej floty, model potwierdzany przed odbiorem | dowolna konfiguracja | dowolny |
| Auto zastępcze przy awarii | w Polsce, do 12 h, warunki zależą od pakietu ochrony | zależy od umowy | we własnym zakresie |
| Dla kogo najlepiej | zmienne potrzeby, okres do 3 lat, brak chęci zarządzania autem | stała potrzeba na lata, konkretny model | auto na wiele lat, własny serwis |

Pod tabelą: „Skutki podatkowe (np. odliczenie VAT i limity kosztów dla aut osobowych) zależą od sytuacji firmy – omów je ze swoim księgowym.”
Nie piszemy: „taniej niż leasing”, „nie obciąża zdolności kredytowej”, „brak dodatkowych kosztów”.

**S7. Flota dla firm** – H2 **„Auta na każde zadanie”** · EN: Cars for every job
Lead: „Rezerwujesz klasę auta – konkretny model potwierdzamy przed odbiorem.”
Blok dynamiczny z klas floty (RCS/`lib/fleet`): Małe · Kompaktowe · Duże · Eko · Dostawcze – przy każdej „od {price} / mies. brutto” z cennika na miesiące (gdy dostępny), inaczej „od {price} / doba”. Ceny dla firm pokazujemy brutto z dopiskiem „netto na fakturze: {price} netto”, jeśli dane pozwalają [DO POTWIERDZENIA, czy RCS daje netto].
CTA: **Zobacz całą flotę** · EN: See the whole fleet

**S8. Zaufanie** – H2 **„Sprawdź nas, zanim podpiszesz”** · EN: Check us before you sign
Tylko prawdziwe elementy:
- **Liczby z danych**: „{points} punktów odbioru · {airports} lotnisk · {cities} miast” (sekcja 1.3).
- **Dokumenty publicznie**: „Regulamin rezerwacji i Standardowe Warunki Umowy są dostępne przed podpisaniem.” [linki]
- **Dane rejestrowe**: „MobiCars Sp. z o.o. Sp. k. · KRS 0000778001 · NIP 5272887600 · REGON 382886269 · ul. Górczewska 53, Warszawa”.
- **Płatności**: „Faktura VAT · przelew dla firm · płatności online przez Tpay”.
- **Ochrona**: „Każde auto z OC, AC, NNW i Assistance. Pakiet Premium: 0 zł udziału własnego.” (SWU zał. 2; FAQ 8)
- **Opinie**: blok „Opinie klientów z Google” wg 1.4(a)/(b).
- **Opcjonalne bloki CMS (puste = niewidoczne)**:
  - „Logotypy klientów” – nagłówek „Zaufali nam” · EN: „Trusted by”. Renderuje się, gdy jest co najmniej 4 logotypy z potwierdzoną zgodą klienta na publikację (pole „zgoda na publikację” w CMS jako wymagane). Alt: nazwa firmy.
  - „Case study” – szablon: Firma i branża · Wyzwanie · Co zrobiliśmy (liczba aut, okres, klasy) · Efekt (tylko liczby od klienta, z jego zgodą) · cytat z imieniem i stanowiskiem. Renderuje się od 1 kompletnego wpisu.
  - Żadnych atrap, placeholderów ani „Tu może być Twoje logo”.

**S9. FAQ dla firm** – H2 **„Pytania firm”** · EN: Questions from businesses
1. **Czy wynajmujecie auta firmom z każdą formą prawną?** – Tak, jednoosobowym działalnościom, spółkom i innym podmiotom z siedzibą w Polsce (SWU). Przy spółce z o.o. z kapitałem zakładowym poniżej 30 000 zł możemy poprosić o kaucję. [DO POTWIERDZENIA drugiego zdania – jest w FAQ, nie ma w REG]
   EN: *Do you rent to all types of companies?*
2. **Kto może odebrać auto w imieniu firmy?** – Osoba reprezentująca firmę według KRS lub CEIDG albo kierowca upoważniony pełnomocnictwem na naszym wzorze, podpisanym kwalifikowanym podpisem elektronicznym lub podpisem zaufanym. Bez niego nie wydamy auta innej osobie. (REG 2.3–2.4) Pełnomocnictwo wyślij najpóźniej 12 h przed odbiorem (FAQ 6) [DO POTWIERDZENIA terminu].
   EN: *Who can collect the car on behalf of the company?*
3. **Czy dostanę fakturę VAT i czy mogę zapłacić przelewem?** – Tak. Fakturę zaznaczasz w rezerwacji, a firmy mogą płacić przelewem (REG 4.1b). {Jeśli potwierdzone: „Na życzenie wystawimy jedną fakturę zbiorczą za wszystkie wynajmy w okresie rozliczeniowym.”}
   EN: *Will I get a VAT invoice, and can I pay by bank transfer?*
4. **Czy firma płaci kaucję?** – Co do zasady nie. Kaucję możemy pobrać w przypadkach opisanych w regulaminie; firma może ją wpłacić przelewem zamiast blokady na karcie (REG 6.3–6.5).
   EN: *Does the company pay a security deposit?*
5. **Co obejmuje rata przy wynajmie na miesiące?** – Ubezpieczenie OC i AC, serwis i przeglądy, sezonową wymianę i przechowanie opon. Limit kilometrów wybierasz od 1000 do 6000 km miesięcznie; kilometry ponad limit są płatne według stawki w ofercie. [DO POTWIERDZENIA zakres assistance i auta zastępczego dla na miesiące]
   EN: *What does the monthly rate include?*
6. **Co jeśli auto ulegnie awarii albo szkodzie?** – Zgłoś to od razu, najpóźniej w ciągu godziny. W Polsce zapewnimy auto zastępcze w ciągu 12 godzin – bezpłatnie lub za opłatą, zależnie od pakietu ochrony (SWU 21a). Udział własny w szkodzie zależy od pakietu: w Premium wynosi 0 zł.
   EN: *What if the car breaks down or is damaged?*
7. **Czy mogę przedłużyć wynajem albo zmienić auto?** – Przedłużenie zgłoś co najmniej 12 godzin przed końcem najmu; zgoda zależy od dostępności auta, a dodatkowy okres opłacasz z góry (SWU 22–24). Zmiana na wyższą klasę jest możliwa za dopłatą, jeśli auto jest dostępne (REG 3.5). [DO POTWIERDZENIA zasady zmiany auta w trakcie wynajmu na miesiące]
   EN: *Can I extend the rental or change the car?*
8. **Czy pracownicy mogą wyjechać autem za granicę?** – Tak, po naszej zgodzie i za opłatą zależną od kraju; obowiązuje limit 400 km na dobę. Wyjazd do Rosji, Białorusi i Ukrainy jest zabroniony (SWU 20).
   EN: *Can employees drive abroad?*

**S10. Formularz zapytania ofertowego** – H2 **„Zapytaj o ofertę dla firmy”** · EN: Request a business quote
Lead: „Pięć pól wystarczy, żebyśmy przygotowali ofertę. Resztę możesz dopisać, jeśli chcesz.”
Obowiązkowe są tylko: firma, osoba, e-mail **lub** telefon, liczba aut, zgoda/informacja RODO. Reszta opcjonalna, oznaczona „(opcjonalnie)”. Komponenty React Aria (`TextField`, `NumberField`, `Select`, `DatePicker`, `ComboBox`, `Checkbox`), walidacja przy opuszczeniu pola.

| Pole | Etykieta PL | Podpowiedź (description) | Błąd | Wymagane | EN (etykieta) |
|---|---|---|---|---|---|
| Firma | Nazwa firmy | – | Wpisz nazwę firmy. | tak | Company name |
| NIP | NIP (opcjonalnie) | 10 cyfr, bez kresek. Pomoże nam szybciej przygotować umowę. | Wpisz 10 cyfr NIP albo zostaw pole puste. | nie | Tax ID (NIP, optional) |
| Osoba | Imię i nazwisko | – | Wpisz imię i nazwisko. | tak | Your name |
| E-mail | E-mail służbowy | Na ten adres wyślemy ofertę. | Wpisz adres w formacie nazwa@firma.pl. | tak* | Work email |
| Telefon | Telefon | Zadzwonimy, jeśli coś trzeba doprecyzować. | Wpisz numer z kierunkowym, np. +48 600 100 200. | tak* | Phone |
| Liczba aut | Ile aut potrzebujesz? | Wystarczy szacunek. | Wpisz liczbę od 1 do 99. | tak | How many cars? |
| Typ aut | Jakie auta? (opcjonalnie) | Możesz wybrać kilka. | – | nie | Car types (optional) |
| Okres | Na jak długo? (opcjonalnie) | – | – | nie | For how long? (optional) |
| Od kiedy | Od kiedy? (opcjonalnie) | Przybliżona data wystarczy. | Wybierz dzisiejszą lub późniejszą datę. | nie | From when? (optional) |
| Lokalizacja | Gdzie odbierzesz auta? (opcjonalnie) | Miasto, lotnisko albo adres firmy. | – | nie | Pickup location (optional) |
| Wiadomość | Coś jeszcze? (opcjonalnie) | Np. auta z hakiem, automatyczna skrzynia, wyjazdy za granicę. | Skróć wiadomość do 2000 znaków. | nie | Anything else? (optional) |
| RODO | (checkbox lub tekst informacyjny – patrz niżej) | | Zaznacz zgodę, żebyśmy mogli odpowiedzieć. | tak | |

*E-mail lub telefon: wymagane jest jedno z dwóch. Komunikat przy obu polach, gdy oba puste: „Podaj e-mail albo telefon – jedno wystarczy.” · EN: „Give us an email or a phone number – one is enough.” [Jeśli zespół woli prostotę: e-mail wymagany, telefon opcjonalny.]

Opcje pól:
- *Jakie auta?* (checkboxy/`TagGroup`): Osobowe małe · Osobowe kompaktowe · Osobowe duże i SUV · Elektryczne i hybrydowe · Busy osobowe (do 9 osób) · Dostawcze. EN: Small cars · Compact cars · Large cars and SUVs · Electric and hybrid · Minibuses (up to 9 seats) · Vans. (Lista zgodna z klasami floty; dopasować do kategorii RCS.)
- *Na jak długo?* (`Select`): Kilka dni · 1–3 miesiące · 4–12 miesięcy · Ponad rok · Jeszcze nie wiem. EN: A few days · 1–3 months · 4–12 months · Over a year · Not sure yet.
- *Gdzie odbierzesz?* (`ComboBox`) – lista miast z RCS + wolny tekst.

NIP z autouzupełnieniem: **etap 2, nie na start.** Możliwe publiczne źródła danych firm (wykaz podatników VAT Ministerstwa Finansów, rejestr REGON GUS) to nowa integracja z zewnętrznym API – wymaga zgody (brief: zmiany integracji „nie bez analizy”), obsługi niedostępności i informacji w polityce prywatności. Na start: NIP opcjonalny, walidacja sumy kontrolnej lokalnie (bez API). Gdy integracja powstanie: przycisk „Uzupełnij dane z NIP” (nie automatyczne nadpisywanie), komunikat przy braku wyniku: „Nie znaleźliśmy firmy o tym NIP. Wpisz nazwę ręcznie.”

RODO [DO POTWIERDZENIA prawnie]: przy odpowiedzi na zapytanie ofertowe podstawą może być uzasadniony interes / działania przed zawarciem umowy – wtedy zamiast obowiązkowego checkboxa wystarczy tekst informacyjny pod przyciskiem: „Wysyłając formularz, przekazujesz nam dane, abyśmy przygotowali ofertę. Administrator: MobiCars Sp. z o.o. Sp. k. Szczegóły i Twoje prawa: [Polityka prywatności].” Zgoda marketingowa – osobny, nieobowiązkowy checkbox: „Chcę dostawać informacje o ofertach MobiCars dla firm (opcjonalnie).”

Przycisk: **Wyślij zapytanie** · w trakcie: „Wysyłamy…” · EN: Send enquiry / Sending…
Podsumowanie błędów nad przyciskiem: „Uzupełnij {count} pola, żeby wysłać zapytanie.” (pluralizacja) · EN: „Complete {count} fields to send your enquiry.”
Błąd systemu: „Nie udało się wysłać zapytania. Twoje dane zostały w formularzu – spróbuj ponownie albo napisz na kontakt@mobicars.pl.” [DO POTWIERDZENIA adres dla zapytań B2B]

**S11. Po wysłaniu** (zastępuje formularz, fokus na nagłówek)
- H3: **Dziękujemy, zapytanie dotarło** · EN: Thanks, we've got your enquiry
- „Przygotujemy ofertę dla {firma} i wyślemy ją na {email}. Odezwiemy się w godzinach pracy infolinii: pn–pt 7:00–20:00, sob 8:00–20:00, nd 12:00–20:00.” [DO POTWIERDZENIA deklaracja czasu, np. „w ciągu 1 dnia roboczego”]
- „Co możesz zrobić już teraz:” · Pobierz [wzór pełnomocnictwa dla kierowców] · Przeczytaj [Standardowe Warunki Umowy] · Potrzebujesz auta od razu? [Zarezerwuj online]
- EN: „We'll prepare a quote for {company} and send it to {email}.”
- Bez numeru zgłoszenia, jeśli system go nie generuje. Bez „Twój opiekun wkrótce się odezwie”, dopóki nie ma opiekunów.

**S12. Końcowe CTA** – H2 **„Policzmy, ile aut naprawdę potrzebujesz”** · EN: Let's work out how many cars you really need
- Lead: „Opisz zadanie – zaproponujemy klasy aut, okres i limit kilometrów.”
- CTA: **Zapytaj o ofertę** · drugi: **Zadzwoń: +48 881 328 328** (z godzinami pod spodem i stanem „poza godzinami” z 2.3).

### 3.4 Wymagania dla CMS i frontu (dla koordynatora)

- Strona budowana z istniejących bloków (`hero`, `features` warianty `cards`/`circles`, `cta`, FAQ) + nowe: tabela porównawcza, formularz B2B, opcjonalne „Logotypy” i „Case study” (puste = nie renderują się; pole zgody na publikację wymagane).
- Liczby (`{points}`, `{airports}`, `{cities}`) jako tokeny w tekstach CMS, podstawiane z RCS na serwerze – redakcja nie wpisuje liczb ręcznie.
- Formularz B2B: wysyłka do skrzynki/CRM [DO POTWIERDZENIA odbiorca], ochrona antyspamowa bez CAPTCHA (honeypot + limit), wyspa kliencka tylko dla formularza.
- Nawigacja: punkt „Dla firm” w headerze (desktop: po „Wynajem na miesiące”; mobile: w głównej liście) i w stopce w grupie „Wynajem”. EN: „For business”.

---

## 4. Otwarte decyzje (nowe)

1. Kaucja: które wyjątki z FAQ (pełny bak, spółki < 30 000 zł, wynajem poniżej 21 lat z kaucją) nadal obowiązują? Ujednolicić FAQ z REG.
2. Co oznacza kwota „kaucja” w cenniku RentCarSoft, którą front pokazuje przy aucie?
3. Brak limitu km w Polsce i 400 km/doba za granicą – dopisać do SWU/REG?
4. Strony miast bez punktu w RCS (Gdańsk, Kielce, Lublin, Toruń, Lotnisko Radom): dodać punkt/strefę czy zmienić treść?
5. „9/10” – usunąć z CMS (rekomendacja). Czy jest badanie, które to potwierdza?
6. **Numer alarmowy 24 h** dla awarii i kolizji (SWU wymaga zgłoszenia w 1 h) – priorytet.
7. Godziny w święta; czy biuro Górczewska ma godziny infolinii; czy poza godzinami działa poczta głosowa.
8. B2B: opiekun dla firm, faktury zbiorcze, deklarowany czas odpowiedzi na zapytanie, adres/CRM dla zapytań, wykorzystanie aut dostawczych do usług kurierskich, zmiana auta w trakcie na miesiące, zakres assistance i auta zastępczego na miesiące.
