# Uwagi klienta do ścieżki rezerwacji vs nowy front (sesja "Analiza ścieżki rezerwacji mobicars-www")
Skrót, stan na commit bf09702.

## Już rozwiązane w nowym froncie
Numer lotu poza wyszukiwarką (opcjonalnie w danych), data+godzina w jednym oknie, zwrot = godzina odbioru, data z przeszłości → najbliższy termin, sumy wyłącznie z RCS calculate, dodatki jako kafelki w grupach, przyklejone „Dalej”, kraje telefonu po polsku, ochrona bez zaznaczenia z plakietką, upgrade auta, „weź 4 dni zamiast 3”, osoba/firma na górze, walidacja przy polu, „dokończ rezerwację”.

## B1 – szybkie poprawki tekstów (Worker C)
- Promocja: „−10% przy odbiorze do 15 grudnia” (bez godziny, % od ceny przekreślonej).
- Baner „Rezerwację potwierdzi nasz zespół…” spod listy aut (`chooseCarIntro`) pod „Rezerwuj”, jako korzyść (musi zostać – pokazujemy zajęte auta).
- Zgody: „akceptuję” (2×), „Sp. z o.o. Sp. k.”, „…oraz zasady przetwarzania danych w niej zawarte” – treść ostatecznie akceptuje zarząd.
- Numer lotu: „ułatwi nam odbiór przy opóźnieniu lotu”.
- Kalendarz: późniejsza godzina zwrotu dolicza dobę.
- Linijka pod „Rezerwuj”: link do wpłaty przychodzi mailem po potwierdzeniu (paymentMethod 1) – NIE „Płatność w następnym kroku”.

## B2 – większe
- Cena na karcie auta z opłatą za podstawienie: jedno calculate na wyszukiwanie (opłata zależy od punktu), „w tym podstawienie X zł”.
- NIP jako pierwsze pole + „Pobierz dane z GUS” (klucz BIR, darmowy – decyzja/rejestracja klienta).
- GA4: brak pomiaru w nowym froncie – zdarzenia kroków rezerwacji i dodatków (potrzebne też do KPI z business-analysis.md).
- Oceny Google przy lokalizacjach – zależne od reviews-architecture.md (nieaktualne od 16.11.2026: synchronizacji z Google nie będzie; projekt w archive/).

## C – zmiany w RCS po stronie MobiCars (bez kodu)
Nazwy dodatków („Zwrot bez mycia”, „Zostawię własne auto”), opis Premium, grafika SUP, kolejność dodatków (sprawdzić czytanie pola „Kolejność”), podstawka „Automatyczne: Tak”.

## D – decyzje zarządu
Kamizelka/apteczka w cenie strefy; pakiety Europa/GOLD EU (jako typ 1 pojawią się same); elastyczna rezerwacja, gwarancja modelu, Premium przy krótkich najmach; domyślny termin: dziś +2 doby → klient chce jutro +3 doby (1 linijka konfiguracji – UWAGA: Worker A wdraża „jutro 10:00”, ujednolicić do jutro + 3 doby); weryfikacja 21 lat (czy RCS ma pole).

## E – do wyjaśnienia
Hasło opcjonalne (czy createReservation działa bez clientPassword); wszystkie godziny + opłata poza godzinami (potrzebne godziny punktu z RCS – patrz rcs-analysis.md); zmiany rezerwacji w panelu (czy RCS pozwala).
