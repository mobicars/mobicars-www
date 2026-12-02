# „MobiCars dla firm” – projekt strony B2B (dyrektor kreatywny)

Cel: osobny produkt sprzedażowy dla firm, a nie zwykła podstrona. Odbiorcy: właściciel MŚP, office/fleet manager, CFO, kierownik projektu (budowa, event, sezon), dział HR (auta dla nowych osób), firmy potrzebujące auta zastępczego.
Strona jest stroną CMS (`page`, slug np. `dla-firm` / `for-business` / `fur-unternehmen` / `dlia-biznesu`) złożoną z bloków. Ten sam zestaw bloków może zbudować później inne strony ofertowe (np. dostawcze). Teksty: redesign/copy-2.md (copywriter). Wszystko z CMS, w 4 językach.

## Narracja (kolejność = argumentacja decydenta)
1. **Hero (dark, split)** – propozycja wartości w jednym zdaniu, lead, 2 CTA: „Zapytaj o ofertę” (→ #zapytanie) i telefon. Po prawej karta „W skrócie” – 3–4 konkrety (np. faktura VAT, jeden opiekun, od 1 dnia do wielu miesięcy, odbiór pod adresem) – tylko prawdziwe fakty. → `blocks.hero` + nowe pole `highlights` (lista krótkich tekstów z ikoną), wariant `split`.
2. **Dlaczego firmy wynajmują zamiast kupować** – 4 karty problem→rozwiązanie (koszt i ryzyko własnej floty, sezonowe piki, nowi pracownicy, auto zastępcze). → `blocks.features` (cards).
3. **Scenariusze współpracy** – zakładki (React Aria Tabs): każdy scenariusz = dla kogo, jak działa, co dostajesz (lista), opcjonalne zdjęcie, CTA. Na telefonie zakładki jako przewijany rząd chipów. → NOWY `blocks.scenarios`.
4. **Flota dla firm** – wybrane klasy (osobowe, dostawcze, 7–9 os.) z ceną „od” z RCS. → `blocks.cars` (wariant wybrane klasy, custom field) – zależne od rcs-analysis.md.
5. **Jak zaczynamy współpracę** – 4 kroki: zapytanie → oferta → umowa i wydanie aut → opieka i rozliczenie. → `blocks.features` wariant steps.
6. **Najem vs leasing vs zakup** – uczciwe porównanie bez liczb, których nie mamy (kryteria: wkład własny, zobowiązanie, serwis i opony, ubezpieczenie, elastyczność liczby aut, czas do pierwszego auta, ryzyko utraty wartości). Kolumna MobiCars wyróżniona. Desktop: tabela; telefon: karta na kryterium z trzema wartościami. → NOWY `blocks.comparison`.
7. **Zaufanie** – opinie (`blocks.reviews`), opcjonalnie logotypy klientów (`blocks.logos`, pusty = niewidoczny), liczba punktów z RCS.
8. **FAQ dla firm** – `blocks.faq`.
9. **Formularz zapytania ofertowego** (kotwica `zapytanie`) – obok formularza: osoba kontaktowa / dział, telefon, e-mail, godziny, „co będzie dalej” (3 kroki). → NOWY `blocks.lead-form`.
10. **Końcowe CTA** (dark) – jedno zdanie + przycisk do formularza i telefon. → NOWY `blocks.cta-band`.

## Formularz B2B – UX
- Minimum obowiązkowych: firma, imię i nazwisko, e-mail lub telefon (jedno z dwóch), zgoda. Reszta opcjonalna, ale podpowiadana: NIP, liczba aut (chipy 1 · 2–5 · 6–20 · 20+), rodzaj aut (osobowe · dostawcze · 7–9 os. · elektryczne – wielokrotny wybór), okres (dni · tygodnie · miesiące · nie wiem), od kiedy (data), lokalizacja, wiadomość.
- React Aria: TextField, NumberField/ToggleButtonGroup (chipy), CheckboxGroup, DatePicker (lazy), Checkbox zgody, FieldError przy polu, `validationBehavior="aria"`, focus na pierwsze błędne pole, stan wysyłania na przycisku, ekran sukcesu w miejscu formularza (aria-live).
- Wysyłka: Server Action z walidacją po stronie serwera, honeypot + limit czasu wypełnienia (antyspam bez CAPTCHA). Dostarczenie leada: **decyzja klienta** (e-mail/SMTP, CRM, webhook, ewentualnie RCS jeśli analiza wykaże endpoint). Implementacja przez adapter: zmienna `LEAD_WEBHOOK_URL`; bez konfiguracji w produkcji formularz zgłasza błąd z telefonem i e-mailem, w dev loguje. Nigdy nie udajemy sukcesu.
- GUS/NIP autouzupełnienie: opcjonalne, po kluczu BIR (decyzja klienta) – wspólne z formularzem rezerwacji.

## Kontrakty nowych bloków (CMS – Worker B; komponenty – dyrektor kreatywny)
- `blocks.scenarios`: eyebrow?, title, lead?, items[]: { label (krótka nazwa zakładki), title, audience (dla kogo), text, benefits[] (lista tekstów), image?, cta? (elements.link) }, section (elements.section).
- `blocks.comparison`: eyebrow?, title, lead?, columns[]: { label, highlighted bool }, rows[]: { criterion, values[]: { kind: yes|no|partial|text, text? } (długość = liczba kolumn) }, footnote?.
- `blocks.lead-form`: eyebrow?, title, lead?, variant (business – na przyszłość: contact), contactTitle?, contactText?, phone/email z site.contact (bez duplikowania), steps[] („co dalej”), consent (rich text), successTitle, successText.
- `blocks.cta-band`: title, text?, primary (elements.link), secondary? (elements.link), tone (dark|tint).
- `blocks.logos`: title?, items[]: { name, image } – opcjonalny.
- `blocks.hero`: + `highlights[]` ({ icon?, text }), + layout `split`.
