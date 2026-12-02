# MobiCars – modernizacja UX/UI, Design System i performance (brief klienta)

Koordynator: dyrektor kreatywny, sesja "MobiCars UX/UI i Design System" (local_c40202c6-837e-4361-98ef-7b64e0cf5b00).
Ten plik to skrót briefu od użytkownika. Wszystkie decyzje i przydziały: `redesign/PLAN.md`.

## Cel
Nowoczesny, premium serwis wynajmu aut: intuicyjny, bardzo szybki i lekki, mobile first, spójny na wszystkich podstronach, gotowy do rozbudowy. Ma wyznaczać standard w branży, nie tylko "wyglądać lepiej".

## Analiza
- Obecny serwis: https://www.mobicars.pl/ (design, homepage, header, footer, powtarzalne komponenty, komponenty z CMS, formularze/CTA, mobile).
- Konkurencja: https://www.sixt.pl/, https://carfree.pl/, https://carnet.pl/ – bierzemy najlepsze rozwiązania, nie kopiujemy 1:1. Także funkcjonalność, nie tylko wygląd.

## Branding
Kolory MobiCars bez zmian (tokeny w `mobicars-www/app/globals.css`: blue-dark #083052, blue-medium #0e5595, blue-light #d5e4f2, green-dark #32510d, green-medium #5b9318, green-light #dcebc8). Odważnie rozwijamy typografię, hierarchię, odstępy, kompozycję, mikrointerakcje, stany interaktywne.

## Komponenty CMS
Ujednolicić, uelastycznić, usunąć zbędne warianty, uporządkować odpowiedzialność, zachować kompatybilność z treściami w Strapi. Cały serwis = jeden ekosystem komponentów.

## React Aria
Standard dla wszystkiego interaktywnego (select, dialog, menu, popover, tooltip, date picker, checkbox/radio/switch, pola). Bez własnej obsługi focusu/klawiatury, ale też bez zbędnej abstrakcji. WCAG, klawiatura, focus, przewidywalne stany, minimalny narzut.

## Mobile first
Pełnoprawne doświadczenie, nie pomniejszony desktop. Szczególnie: header, formularz rezerwacji, karty aut, sekcje ofertowe, CTA. Płynnie na słabszych telefonach.

## Performance
Wysoki PageSpeed i Core Web Vitals (lab i field). Mało JS, RSC wszędzie gdzie się da, client JS tylko w interaktywnych wyspach, optymalizacja obrazów/fontów/CSS, priorytet dla LCP, brak ciężkich bibliotek i zbędnych animacji.

## Zakres
1. Homepage 2. Header 3. Footer 4. Powtarzalne komponenty CMS 5. Formularze i CTA 6. Komponenty interaktywne (React Aria) 7. Responsywność 8. Performance.

## Autonomia i granice
Działamy samodzielnie i wdrażamy, nie tylko raportujemy. NIE bez analizy/zgody: zmiany logiki biznesowej wynajmu i cen, zmiany integracji/kontraktów API (RentCarSoft), usuwanie funkcji/danych CMS/możliwości edycji, regresje (funkcjonalne, SEO, a11y, perf), ciężkie biblioteki, operacje nieodwracalne i produkcyjne (deploy, migracje na produkcji, push). Problem wymagający decyzji biznesowej → zatrzymać się w tym zakresie, opisać problem + rekomendację, resztę kontynuować.

## Weryfikacja
Audyt → problemy → kierunek → analiza CMS → wdrożenie → test desktop/mobile → skrajne dane CMS → a11y/klawiatura → pomiary perf → przegląd końcowy. Po każdej większej zmianie sprawdzić regresje.

## Rezultat końcowy (podsumowanie)
Co przebudowano, co nowego, które komponenty CMS zmieniono, usprawnienia mobile, optymalizacje perf, wykonane testy i pomiary, otwarte problemy.
