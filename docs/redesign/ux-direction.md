# Kierunek wizualny – runda 2 („pierwsze wrażenie”)

Przegląd 2026-11-13: SIXT, CarFree, Carnet, stara mobicars.pl i nowy front (desktop 1440, telefon 375).

## Co robi konkurencja
- **SIXT**: ciemne hero z autem premium, krótkie hasło wersalikami z akcentem koloru, wyszukiwarka w jednym rzędzie; niżej wysokie karty produktów ze zdjęciami (Drivesmart, Business) – zdjęcie robi całą robotę.
- **CarFree**: hero jako zaokrąglona karta ze zdjęciem i ciepłą warstwą koloru, oceny Google/Trustpilot w hero, rząd atutów z ptaszkami pod wyszukiwarką, potem rząd kart promocyjnych z grafiką i karuzela aut (duże zdjęcie, cena, przycisk).
- **Carnet**: kafle rodzajów aut ze zdjęciem (Miejski, Crossover, Kombi, SUV), duże karty promocyjne pół na pół: ciemny panel z tekstem + zdjęcie auta w plenerze.
- **Stara mobicars.pl**: własne, autentyczne zdjęcia (trzy niebieskie MG4 z logo, lifestyle w kabriolecie), zielony akcent przy nagłówkach, karty aut z kolorowymi zdjęciami.

## Diagnoza nowego frontu
Szybki, czytelny, dostępny – ale **generyczny**: biel + cienkie ramki + małe ikony, sekcje wyglądają tak samo, zdjęcia są tylko w hero, autach i blogu. Brak elementu, który zapada w pamięć.

## Kierunek (bez zmiany kolorów marki)
1. **Hero**: zdjęcie mniej przygaszone (gradient od lewej zamiast płaskiej 60% czerni), atuty jako wyraźne „pigułki” z zielonym ptaszkiem, ocena Google w hero (realne dane z synchronizacji).
2. **Karty ze zdjęciami**:
   - nowy wariant `photo` w bloku features: zdjęcie na górze karty (4:3), tytuł, zdanie, link – na „dlaczego MobiCars”, wynajem na miesiące, dla firm;
   - **kafle klas aut** ze zdjęciem najtańszego auta klasy i ceną „od” (jak Carnet, ale z naszą ceną) – układ `categories` bloku cars;
   - karty aut: większe zdjęcie, mocniejsza cena.
3. **Kroki** (`steps`): numery w zielonych kołach połączone linią, a nie trzy kolumny tekstu.
4. **Rytm sekcji**: naprzemiennie biel / tint / granat; co najmniej jedna pełnoszeroka sekcja ze zdjęciem floty (media-text z MG4) na stronie głównej.
5. **Nagłówki sekcji**: eyebrow z zieloną kreską (dziedzictwo starej strony), mocniejszy tytuł.
6. Ruch: subtelne uniesienie kart przy hover (shadow-lift), bez animacji przy prefers-reduced-motion.

## Wdrożenie
- Dyrektor: section.tsx, hero.tsx (wygląd), features.tsx (warianty photo/steps), reviews (nagłówek), components/blocks/car-categories.tsx.
- Sesja Strapi: enum features.variant += photo, steps; cars.layout += categories; złożenie strony głównej z nowymi wariantami i zdjęciami ze starej strony (MG4, lifestyle).
- Worker A: podpięcie układu `categories` w cars.tsx (jest w trakcie przebudowy bloku cars).
