# MobiCars – deutsche Inhalte für Strapi (Homepage, Navigation, Footer, „Für Unternehmen“)

Autor: Lokalisierung DE. Datum: 2026-11-13. Status: Vorschlag, zur Freigabe durch den Koordinator.
Quellen: `redesign/copy.md` (§3.1–3.4, §4.2) und `redesign/copy-2.md` (§0–§1 Korrekturen, §2.3 Kontakt, §3 „Dla firm“). Wo copy-2 copy.md korrigiert, ist die **korrigierte** PL-Fassung übersetzt.

Regeln für die Eingabe in Strapi:
- Anrede **Sie**, sachlich, ohne Ausrufezeichen in Überschriften und CTAs. Keine Versprechen, die nicht im PL-Text stehen.
- `[DO POTWIERDZENIA]` aus dem PL-Text bleibt als **[ZU BESTÄTIGEN]** stehen: nicht veröffentlichen, bevor das Business den Fakt bestätigt hat.
- Platzhalter `{points}`, `{cities}`, `{airports}`, `{deliveryCities}`, `{price}`, `{company}`, `{email}` unverändert lassen – sie werden auf dem Server aus RentCarSoft befüllt (copy-2 §1.3, §3.4).
- Beträge in CMS-Texten als „500 PLN“ (DACH-Leser kennen „zł“ selten). Preise in Komponenten formatiert Intl – nicht von Hand.
- Uhrzeiten 24 h: „7:00–20:00“, Tage abgekürzt „Mo–Fr, Sa, So“.
- Dokumente: Im CMS gibt es Rechtsdokumente nur auf PL und EN (keine DE-Seiten). Entscheidung (Koordinator): Dokumente mit EN-Fassung verlinken auf die englische Version mit Zusatz „(auf Englisch)“: [Buchungsbedingungen](/en/documents/regulations), [Allgemeine Mietbedingungen](/en/documents/standard-terms-and-conditions), [Datenschutzerklärung](/en/documents/privacy-policy), [Cookie-Richtlinie](/en/documents/cookie-policy), Übersicht [/en/documents](/en/documents). Nur Dokumente, die es ausschließlich auf Polnisch gibt, verlinken auf `/pl/dokumenty/...` mit „(auf Polnisch)“ – heute die [Vollmachtsvorlage](/pl/dokumenty/pelnomocnictwo-mobicars) (Pełnomocnictwo).
- Ortsnamen im Fließtext auf Deutsch, wie es DACH-Nutzer suchen: Warschau, Krakau, Breslau (Wrocław), Posen (Poznań), Kattowitz (Katowice), Lodz (Łódź); ohne deutschen Namen bleiben: Rzeszów, Radom, Legionowo, Serock, Ciechanów. Namen von Punkten aus RentCarSoft nicht übersetzen.

> Entscheidung (Nutzer, verbindlich): Die Kundenversprechen werden wörtlich übernommen – „ohne Kaution“, „ohne Kilometerbegrenzung“ und „über 30 Standorte“, ohne Einschränkung.

---

## 1. Homepage – Hero (`components_blocks_heroes` id 2)

| Schlüssel | PL | DE |
|---|---|---|
| `hero.badge` | Na dni i na miesiące | Tageweise und monatsweise |
| `hero.title` | Wynajem samochodów bez kaucji i bez limitu kilometrów | Mietwagen ohne Kaution und ohne Kilometerbegrenzung |
| `hero.subtitle` | Nowe auta w ponad 30 miejscach w Polsce. Odbierz je na lotnisku, na dworcu albo pod swoim adresem. | Neue Autos an über 30 Standorten in Polen. Holen Sie Ihr Auto am Flughafen oder am Bahnhof ab – oder wir bringen es zu Ihrer Adresse. |
| `hero.cta` | Pokaż auta | Autos anzeigen |
| `hero.searchHeading` (sr-only h2) | Znajdź auto | Auto finden |

## 2. Homepage – Vorteilsleiste unter dem Hero

| Schlüssel | PL | DE |
|---|---|---|
| `benefits.1` | Bez kaucji | Ohne Kaution |
| `benefits.2` | Bez limitu kilometrów | Ohne Kilometerbegrenzung |
| `benefits.3` | Bezpłatne odwołanie do 72 h | Kostenlose Stornierung bis 72 h vorher |
| `benefits.4` | Wydanie auta w ok. 15 minut | Übergabe in ca. 15 Minuten |
| `benefits.5` | Ponad 30 lokalizacji | Über 30 Standorte |

## 3. Homepage – Sektionen (Überschrift / Lead / CTA)

| Schlüssel | PL | DE |
|---|---|---|
| `features.title` (`components_blocks_features` id 1) | Wynajem bez niespodzianek | Mieten ohne Überraschungen |
| `features.lead` | Zasady poznajesz przed rezerwacją, a cenę za cały wynajem widzisz, zanim cokolwiek wyślesz. | Sie kennen die Regeln vor der Buchung und sehen den Preis für die gesamte Miete, bevor Sie etwas absenden. |
| `fleet.title` | Wybierz klasę auta | Wählen Sie eine Fahrzeugklasse |
| `fleet.lead` | Od małych aut miejskich po 9-osobowe busy. Rezerwujesz klasę, a konkretny model potwierdzimy przed odbiorem. | Vom kleinen Stadtauto bis zum 9-Sitzer. Sie buchen eine Klasse, das genaue Modell bestätigen wir vor der Abholung. |
| `fleet.cta` | Wszystkie samochody | Alle Fahrzeuge |
| `steps.title` | Trzy kroki do kluczyków | In drei Schritten zum Schlüssel |
| `steps.lead` | Rezerwujesz online, my potwierdzamy, Ty odbierasz auto. | Sie buchen online, wir bestätigen, Sie holen das Auto ab. |
| `steps.cta` | Zarezerwuj auto | Auto buchen |
| `locations.title` | Odbierz auto tam, gdzie Ci wygodnie | Abholen, wo es Ihnen passt |
| `locations.lead` (copy-2 §1.3) | Lotniska, dworce i biura MobiCars w {cities} miastach. W {deliveryCities} miastach podstawimy auto pod Twój adres. | Flughäfen, Bahnhöfe und MobiCars-Büros in {cities} Städten. In {deliveryCities} Städten bringen wir das Auto zu Ihrer Adresse. |
| `locations.leadFallback` | Lotniska, dworce i biura MobiCars. Sprawdź punkty w wyszukiwarce. | Flughäfen, Bahnhöfe und MobiCars-Büros. Alle Abholpunkte finden Sie in der Suche. |
| `locations.cta` | Zobacz lokalizacje | Standorte ansehen |
| `monthly.title` | Auto na miesiące w jednej stałej racie | Monatsmiete – eine feste Rate |
| `monthly.lead` | Ubezpieczenie OC i AC, serwis, przeglądy i sezonowa wymiana opon są w cenie. Wybierasz liczbę miesięcy i limit kilometrów. | Haftpflicht- und Vollkaskoversicherung, Wartung, Inspektionen und saisonaler Reifenwechsel sind im Preis enthalten. Sie wählen die Anzahl der Monate und das Kilometerlimit. |
| `monthly.cta` | Sprawdź ceny na miesiące | Monatspreise ansehen |
| `reviews.title` (copy-2 §1.4 a) | Opinie klientów z Google | Kundenbewertungen auf Google |
| `reviews.lead` | Wybraliśmy kilka opinii z naszego profilu w Google. Wszystkie opinie przeczytasz tutaj: [Opinie MobiCars w Google]. | Wir haben einige Bewertungen aus unserem Google-Profil ausgewählt. Alle Bewertungen lesen Sie hier: [MobiCars-Bewertungen auf Google]. |
| `faq.title` | Zanim zarezerwujesz | Bevor Sie buchen |
| `faq.lead` | Odpowiedzi na pytania o kaucję, kilometry, ubezpieczenie i odbiór auta. | Antworten zu Kaution, Kilometern, Versicherung und Abholung. |
| `faq.cta` (`components_elements_links` id 12) | Wszystkie pytania | Alle Fragen |
| `blog.title` (`components_blocks_blog_posts` id 1) | Porady na drogę | Tipps für unterwegs |
| `blog.lead` | Przepisy, trasy i praktyczne wskazówki dla kierowców. | Verkehrsregeln, Routen und praktische Tipps für Autofahrer. |
| `blog.cta` | Wszystkie wpisy | Alle Beiträge |
| `cta.title` | Ruszasz w drogę? | Bereit für die Fahrt? |
| `cta.lead` | Sprawdź wolne auta w swoim terminie. Rezerwacja online zajmie kilka minut, a w razie pytań jesteśmy pod telefonem. | Prüfen Sie freie Autos für Ihren Zeitraum. Die Online-Buchung dauert wenige Minuten, und bei Fragen sind wir telefonisch für Sie da. |
| `cta.primary` | Pokaż auta | Autos anzeigen |
| `cta.secondary` | Zadzwoń: +48 881 328 328 | Anrufen: +48 881 328 328 |

### 3.1 „Wynajem bez niespodzianek“ – 6 Karten (`components_elements_features`)

| Schlüssel | PL (Titel – Text) | DE (Titel – Text) |
|---|---|---|
| `feature.1` (id 1) | **Bez kaucji** – Nie blokujemy środków na Twojej karcie. | **Ohne Kaution** – Wir blockieren kein Geld auf Ihrer Karte. |
| `feature.2` (id 2) | **Bez limitu kilometrów** – Jeździsz, ile potrzebujesz. | **Ohne Kilometerbegrenzung** – Fahren Sie so viel, wie Sie brauchen. |
| `feature.3` (id 3) | **Bezpłatne odwołanie** – Plany się zmieniły? Odwołasz rezerwację bez kosztów do 72 h przed odbiorem. | **Kostenlose Stornierung** – Pläne geändert? Bis 72 Stunden vor der Abholung stornieren Sie kostenlos. |
| `feature.4` (id 4) | **Nowe auta** – Samochody mają najwyżej 4 lata. [DO POTWIERDZENIA] | **Neue Autos** – Unsere Fahrzeuge sind höchstens 4 Jahre alt. [ZU BESTÄTIGEN] |
| `feature.5` (id 5) | **Rezerwacja online w kilka minut** | **Online in wenigen Minuten gebucht** |
| `feature.5b` (Alternative) | **Odbiór w 15 minut** – Umowę podpisujesz na tablecie, protokół dostajesz e-mailem. [DO POTWIERDZENIA czas] | **Abholung in 15 Minuten** – Sie unterschreiben auf dem Tablet, das Übergabeprotokoll erhalten Sie per E-Mail. [ZU BESTÄTIGEN] |
| `feature.6` (id 6) | **Pełne ubezpieczenie** – Każde auto ma OC, AC, NNW i Assistance. Pakietem ochrony ograniczasz własne koszty szkody. | **Umfassend versichert** – Jedes Auto hat Haftpflicht, Vollkasko, Insassenunfallversicherung und Assistance. Mit einem Schutzpaket senken Sie Ihre eigenen Kosten im Schadensfall. |
| `feature.11` (id 11) | usunąć (tekst testowy) | löschen (Testtext) |

### 3.2 „Trzy kroki do kluczyków“ (Antwortzeit korrigiert nach copy-2 §0 / REG 3.2)

| Schlüssel | PL | DE |
|---|---|---|
| `step.1` | **Wybierz auto i termin** – Wskaż miejsce, daty i dodatki. Cenę za cały wynajem zobaczysz od razu. | **Auto und Zeitraum wählen** – Wählen Sie Ort, Daten und Extras. Den Preis für die gesamte Miete sehen Sie sofort. |
| `step.2` | **Potwierdzamy rezerwację** – Sprawdzimy dostępność i wyślemy e-mail z linkiem do zaliczki. W godzinach pracy infolinii odpowiadamy w 2 godziny, poza nimi – w 24 godziny. | **Wir bestätigen die Buchung** – Wir prüfen die Verfügbarkeit und senden Ihnen eine E-Mail mit einem Link zur Anzahlung. Während der Hotline-Zeiten antworten wir innerhalb von 2 Stunden, sonst innerhalb von 24 Stunden. |
| `step.3` | **Odbierz kluczyki** – W punkcie, na lotnisku albo pod adresem. Resztę kwoty zapłacisz kartą przy odbiorze lub online. | **Schlüssel abholen** – Im Büro, am Flughafen oder an Ihrer Adresse. Den Restbetrag zahlen Sie bei Abholung mit Karte oder online. |

---

## 4. Navigation (Header)

| Schlüssel | PL | DE |
|---|---|---|
| `nav.daily` | Wynajem na dni | Tagesmiete |
| `nav.monthly` | Wynajem na miesiące | Monatsmiete |
| `nav.business` (copy-2 §3.4) | Dla firm | Für Unternehmen |
| `nav.cars` (`components_menu_items` id 6, heute „Test“) | Samochody | Fahrzeuge |
| `nav.locations` (`components_menu_items` id 7, heute „Oddziały“) | Lokalizacje | Standorte |
| `nav.help` | Pomoc | Hilfe |
| `nav.help.faq` | Pytania i odpowiedzi | Fragen und Antworten |
| `nav.help.howToBook` | Jak zarezerwować | So buchen Sie |
| `nav.help.documents` | Dokumenty | Dokumente |
| `nav.help.contact` | Kontakt | Kontakt |
| `nav.blog` | Blog | Blog |
| `nav.phone.label` (aria) | Zadzwoń na infolinię +48 881 328 328 | Hotline anrufen: +48 881 328 328 |
| `nav.account` | Moje konto | Mein Konto |
| `nav.cars.quick.vans` | Auta dostawcze | Transporter |
| `nav.cars.quick.electric` | Auta elektryczne | Elektroautos |
| `nav.cars.quick.offers` | Promocje | Aktionen |
| `nav.mobile.open` / `close` | Menu / Zamknij menu | Menü / Menü schließen |
| `nav.mobile.book` | Zarezerwuj auto | Auto buchen |
| `nav.mobile.call` | Zadzwoń | Anrufen |
| `nav.mobile.hours` | pn–pt 7:00–20:00, sob 8:00–20:00, nd 12:00–20:00 | Mo–Fr 7:00–20:00, Sa 8:00–20:00, So 12:00–20:00 |
| `nav.mobile.back` | Wróć do menu | Zurück zum Menü |
| `nav.mobile.language` | Język: Polski | Sprache: Deutsch |
| `nav.status.open` (copy-2 §2.3) | Czynna do 20:00 | Erreichbar bis 20:00 |
| `nav.status.opensToday` | Czynna od 8:00 | Erreichbar ab 8:00 |
| `nav.status.opensTomorrow` | Czynna jutro od 7:00 | Morgen ab 7:00 erreichbar |
| `nav.contact.caption.open` | Infolinia czynna do 20:00 | Hotline erreichbar bis 20:00 |
| `nav.contact.caption.closed` | Infolinia od 7:00 · rezerwacje online całą dobę | Hotline ab 7:00 · Online-Buchung rund um die Uhr |

Entschieden (Koordinator): Produktname für „wynajem na miesiące“ ist überall **Monatsmiete** – Navigation, CMS und App (`messages/de.json`). „Langzeitmiete“ nicht verwenden.

### 4.1 Außerhalb der Hotline-Zeiten (Panel mobil, Popover desktop)

| Schlüssel | PL | DE |
|---|---|---|
| `closed.title` | Infolinia jest teraz nieczynna | Die Hotline ist gerade nicht erreichbar |
| `closed.back` | Wracamy {jutro / w sobotę} o {8:00}. | Wir sind {morgen / am Samstag} ab {8:00} wieder da. |
| `closed.book` | **Chcesz zarezerwować auto?** Rezerwacja online działa całą dobę. Odpowiemy najpóźniej w 24 godziny, a w godzinach pracy infolinii – w 2 godziny. | **Sie möchten ein Auto buchen?** Die Online-Buchung funktioniert rund um die Uhr. Wir antworten spätestens innerhalb von 24 Stunden, während der Hotline-Zeiten innerhalb von 2 Stunden. |
| `closed.bookCta` | Zarezerwuj auto | Auto buchen |
| `closed.question` | **Masz pytanie?** Napisz na kontakt@mobicars.pl – odpowiemy po otwarciu infolinii. | **Sie haben eine Frage?** Schreiben Sie an kontakt@mobicars.pl – wir antworten, sobald die Hotline wieder erreichbar ist. |
| `closed.questionCta` | Napisz e-mail | E-Mail schreiben |
| `closed.emergency` (nur wenn `emergency` im CMS) | Awaria lub kolizja w trakcie wynajmu? Zadzwoń pod {numer} – ten numer działa całą dobę. | Panne oder Unfall während der Miete? Rufen Sie {numer} an – diese Nummer ist rund um die Uhr erreichbar. |
| `closed.callAnyway` [DO POTWIERDZENIA] | Zadzwoń mimo to | Trotzdem anrufen |

---

## 5. Footer

| Schlüssel | PL | DE |
|---|---|---|
| `layouts.footer_text` | MobiCars to polska wypożyczalnia samochodów. Wynajmujemy nowe auta na dni i na miesiące w ponad 30 miejscach w Polsce – z odbiorem na lotnisku, na dworcu albo pod Twoim adresem. | MobiCars ist eine polnische Autovermietung. Wir vermieten neue Autos tage- und monatsweise an über 30 Standorten in Polen – mit Abholung am Flughafen, am Bahnhof oder an Ihrer Adresse. |
| `footer.contact.title` | Kontakt | Kontakt |
| `footer.contact.phone` | +48 881 328 328 | +48 881 328 328 |
| `footer.contact.hours` | Infolinia: pn–pt 7:00–20:00, sob 8:00–20:00, nd 12:00–20:00 | Hotline: Mo–Fr 7:00–20:00, Sa 8:00–20:00, So 12:00–20:00 |
| `footer.contact.hours.sr` | poniedziałek–piątek … | Montag bis Freitag 7:00–20:00, Samstag 8:00–20:00, Sonntag 12:00–20:00 |
| `footer.contact.email` | kontakt@mobicars.pl | kontakt@mobicars.pl |
| `footer.contact.online` | Rezerwacje online i e-maile przyjmujemy całą dobę. | Online-Buchungen und E-Mails nehmen wir rund um die Uhr entgegen. |
| `footer.address` | MobiCars Sp. z o.o. Sp. k., ul. Górczewska 53, 01-401 Warszawa | MobiCars Sp. z o.o. Sp. k., ul. Górczewska 53, 01-401 Warszawa, Polen |
| `footer.group.rental` | Wynajem | Mieten |
| `footer.rental.daily` | Na dni | Tageweise |
| `footer.rental.monthly` | Na miesiące | Monatsweise |
| `footer.rental.business` | Dla firm | Für Unternehmen |
| `footer.rental.vans` | Auta dostawcze | Transporter |
| `footer.rental.electric` | Auta elektryczne | Elektroautos |
| `footer.rental.offers` | Promocje | Aktionen |
| `footer.rental.carsharing` | Carsharing | Carsharing |
| `footer.group.help` | Pomoc | Hilfe |
| `footer.help.faq` | Pytania i odpowiedzi | Fragen und Antworten |
| `footer.help.howToBook` | Jak zarezerwować | So buchen Sie |
| `footer.help.documents` | Dokumenty | Dokumente |
| `footer.help.contact` | Kontakt | Kontakt |
| `footer.group.locations` | Lokalizacje | Standorte |
| `footer.locations.example` | Warszawa – Lotnisko Chopina | Warschau – Flughafen Chopin |
| `footer.locations.all` | Wszystkie lokalizacje | Alle Standorte |
| `footer.group.company` | MobiCars | MobiCars |
| `footer.company.about` | O nas | Über uns |
| `footer.company.blog` | Blog | Blog |
| `footer.company.sales` | Sprzedaż samochodów | Fahrzeugverkauf |
| `footer.company.account` | Moje konto | Mein Konto |
| `footer.follow` | Obserwuj nas | Folgen Sie uns |
| `footer.social.facebook` (aria) | MobiCars na Facebooku | MobiCars auf Facebook |
| `footer.social.instagram` (aria) | MobiCars na Instagramie | MobiCars auf Instagram |
| `footer.social.newTab` | (otwiera się w nowej karcie) | (öffnet in neuem Tab) |
| `footer.copyright` | © {rok} MobiCars Sp. z o.o. Sp. k. | © {rok} MobiCars Sp. z o.o. Sp. k. |
| `footer.legal.terms` | Regulamin | Buchungsbedingungen (auf Englisch) → /en/documents/regulations |
| `footer.legal.privacy` | Polityka prywatności | Datenschutzerklärung (auf Englisch) → /en/documents/privacy-policy |
| `footer.legal.cookies` | Cookies | Cookies (auf Englisch) → /en/documents/cookie-policy |
| `footer.registry` | NIP 5272887600 · KRS 0000778001 | NIP (Steuernr.) 5272887600 · KRS (Handelsregister) 0000778001 |
| `footer.nav.label` (aria) | Linki w stopce | Links im Footer |

Hinweis Datenschutz: Laut CMS gibt es keine deutsche Fassung; DE verlinkt auf die englische (Entscheidung Koordinator). Eine deutsche Fassung bleibt eine offene Frage für Business/Recht (DSGVO Art. 12).

---

## 6. Seite „Für Unternehmen“ (copy-2.md §3.3)

Slug DE (entschieden): **`fuer-unternehmen`** (statt `fur-unternehmen` aus b2b.md).

| Schlüssel | PL | DE |
|---|---|---|
| `seo.title` | Wynajem samochodów dla firm – na projekt, na miesiące, dla floty \| MobiCars | Mietwagen für Unternehmen – für Projekte, monatsweise, als Flotte \| MobiCars |
| `seo.description` | Auta dla firm na dni i na miesiące: faktura VAT, przelew, upoważnieni kierowcy, auto zastępcze. {points} punktów odbioru w {cities} miastach. Zapytaj o ofertę. | Autos für Unternehmen, tage- und monatsweise: Rechnung mit MwSt., Überweisung, bevollmächtigte Fahrer, Ersatzfahrzeug. {points} Abholpunkte in {cities} Städten. Jetzt Angebot anfragen. |

### S1. Hero

| Schlüssel | PL | DE |
|---|---|---|
| `hero.eyebrow` | MobiCars dla firm | MobiCars für Unternehmen |
| `hero.title` | Auta dla Twojej firmy. Bez kupowania floty. | Autos für Ihr Unternehmen. Ohne eigene Flotte. |
| `hero.lead` | Wynajmij jedno auto na projekt albo kilka na miesiące. Ubezpieczenie, serwis i opony są po naszej stronie, a Ty dostajesz fakturę VAT i jedno miejsce kontaktu. | Mieten Sie ein Auto für ein Projekt oder mehrere für Monate. Versicherung, Wartung und Reifen übernehmen wir – Sie erhalten eine Rechnung mit MwSt. und einen Ansprechpartner für alles. |
| `hero.highlights.1` | Od 1 do 36 miesięcy | 1 bis 36 Monate |
| `hero.highlights.2` | {points} punktów odbioru, w tym {airports} lotnisk | {points} Abholpunkte, davon {airports} Flughäfen |
| `hero.highlights.3` | Faktura VAT, płatność przelewem | Rechnung mit MwSt., Zahlung per Überweisung |
| `hero.cta.primary` | Zapytaj o ofertę | Angebot anfragen |
| `hero.cta.secondary` | Zarezerwuj auto online | Online buchen |
| `hero.note` [DO POTWIERDZENIA] | Odpowiadamy w dni robocze w godzinach pracy infolinii. | Wir antworten werktags während der Hotline-Zeiten. [ZU BESTÄTIGEN] |
| `hero.title.alt1` | Flota na tyle aut i na tak długo, jak potrzebujesz. | So viele Autos, wie Sie brauchen – so lange, wie Sie brauchen. |
| `hero.title.alt2` | Samochody dla firm na dni i na miesiące. | Firmenwagen tage- und monatsweise. |

Hinweis: „einen Ansprechpartner für alles“ übersetzt „jedno miejsce kontaktu“ (eine Kontaktstelle), nicht „persönlicher Betreuer“ – der ist laut copy-2 §3.1 nicht bestätigt.

### S2. Für wen

| Schlüssel | PL | DE |
|---|---|---|
| `audience.title` | Dla kogo pracujemy | Für wen wir arbeiten |
| `audience.1` | **Małe i średnie firmy** – Auto dla handlowca albo zespołu bez wiązania kapitału w leasingu. | **Kleine und mittlere Unternehmen** – Ein Auto für den Außendienst oder das Team, ohne Kapital in Leasing zu binden. |
| `audience.2` | **Duże firmy i fleet managerowie** – Dodatkowe auta na piki, nowych pracowników i czas naprawy własnych. | **Großunternehmen und Fuhrparkmanager** – Zusätzliche Autos für Spitzenzeiten, neue Mitarbeitende und Werkstattzeiten der eigenen Flotte. |
| `audience.3` | **Budowa i serwis w terenie** – Auta dostawcze i busy na czas kontraktu. | **Bau und Außendienst** – Transporter und Kleinbusse für die Dauer des Auftrags. |
| `audience.4` | **Eventy i produkcje** – Kilka aut i busów na kilka dni, z odbiorem na lotnisku lub dworcu. | **Events und Produktionen** – Mehrere Autos und Kleinbusse für einige Tage, Abholung am Flughafen oder Bahnhof. |
| `audience.5` [DO POTWIERDZENIA] | **Kurierzy i logistyka** – Auta dostawcze na sezon albo w zastępstwie. | **Kurierdienste und Logistik** – Transporter für die Saison oder als Ersatz. [ZU BESTÄTIGEN] |
| `audience.6` | **Firmy, którym auto stoi w serwisie** – Auto zastępcze na czas naprawy własnego samochodu. | **Wenn der Firmenwagen in der Werkstatt steht** – Ein Ersatzfahrzeug für die Dauer der Reparatur. |

### S3. Probleme, die wir lösen

| Schlüssel | PL | DE |
|---|---|---|
| `problems.title` | Mniej aut na stanie, mniej problemów | Weniger eigene Autos, weniger Aufwand |
| `problems.1` | **Własna flota zamraża pieniądze i czas.** – Nie kupujesz auta, nie ubezpieczasz go, nie umawiasz serwisu ani wymiany opon. To wszystko jest w racie najmu na miesiące. | **Eine eigene Flotte bindet Geld und Zeit.** – Sie kaufen kein Auto, versichern es nicht und kümmern sich weder um Wartung noch um Reifenwechsel. All das ist in der Monatsrate enthalten. |
| `problems.2` | **Sezonowe piki nie pasują do stałej floty.** – Dobierasz auta na tyle miesięcy, ile trwa sezon, i oddajesz je, gdy ruch spada. | **Saisonspitzen passen nicht zu einer festen Flotte.** – Sie mieten Autos für die Monate der Saison und geben sie zurück, wenn es ruhiger wird. |
| `problems.3` | **Nowy pracownik potrzebuje auta od pierwszego dnia.** – Auto na miesiąc lub kilka, zanim zdecydujesz o długim finansowaniu. | **Neue Mitarbeitende brauchen ab dem ersten Tag ein Auto.** – Ein Auto für einen oder mehrere Monate, bevor Sie über eine langfristige Finanzierung entscheiden. |
| `problems.4` | **Firmowe auto w naprawie wyłącza człowieka z pracy.** – Wynajmiesz zastępstwo na dni lub tygodnie. | **Ein Firmenwagen in der Werkstatt legt einen Mitarbeitenden lahm.** – Sie mieten Ersatz für Tage oder Wochen. |
| `problems.5` | **Księgowość chce porządku w dokumentach.** – Faktura VAT do każdego wynajmu, przelew dla firm, a na życzenie jedna faktura za kilka wynajmów. [DO POTWIERDZENIA ostatniej części] | **Die Buchhaltung will Ordnung.** – Rechnung mit MwSt. zu jeder Miete, Überweisung für Unternehmen und auf Wunsch eine Sammelrechnung für mehrere Mieten. [ZU BESTÄTIGEN: Sammelrechnung] |
| `problems.6` | **Każda sprawa idzie przez inną osobę.** – Jedna infolinia, jedno konto firmy z historią rezerwacji i płatności. | **Jedes Anliegen landet bei jemand anderem.** – Eine Hotline, ein Firmenkonto mit allen Buchungen und Zahlungen. |

### S4. Szenarien

| Schlüssel | PL | DE |
|---|---|---|
| `scenarios.title` | Wybierz sposób, który pasuje do Twojej pracy | Wählen Sie das Modell, das zu Ihrer Arbeit passt |
| `scenarios.labels` (Tab-Überschriften) | Dla kogo / Jak działa / Co dostajesz | Für wen / So funktioniert es / Das erhalten Sie |
| `scenario.1.label` | Na projekt lub delegację (na dni) | Für Projekt oder Dienstreise (tageweise) |
| `scenario.1.audience` | zespoły w podróży, eventy, krótkie kontrakty. | Teams auf Reisen, Events, kurze Aufträge. |
| `scenario.1.how` | rezerwujesz online lub przez infolinię, odbierasz w punkcie, na lotnisku albo pod adresem. | Sie buchen online oder über die Hotline und holen das Auto im Büro, am Flughafen oder an Ihrer Adresse ab. |
| `scenario.1.benefits` | cena za dobę maleje z długością wynajmu, bez limitu kilometrów w Polsce, faktura VAT. | Der Tagespreis sinkt mit der Mietdauer, ohne Kilometerbegrenzung, Rechnung mit MwSt. |
| `scenario.2.label` | Na miesiące zamiast leasingu | Monatsmiete statt Leasing |
| `scenario.2.audience` | firmy, które chcą stałego kosztu bez zakupu i odsprzedaży auta. | Unternehmen, die feste Kosten wollen – ohne Kauf und Wiederverkauf. |
| `scenario.2.how` | wybierasz klasę auta, liczbę miesięcy (1–36) i limit kilometrów (1000–6000 km miesięcznie). | Sie wählen Fahrzeugklasse, Anzahl der Monate (1–36) und Kilometerlimit (1000–6000 km pro Monat). |
| `scenario.2.benefits` | jedna rata z ubezpieczeniem OC i AC, serwisem, przeglądami, sezonową wymianą i przechowaniem opon. | Eine Rate inklusive Haftpflicht- und Vollkaskoversicherung, Wartung, Inspektionen, saisonalem Reifenwechsel und Einlagerung. |
| `scenario.3.label` | Flota sezonowa | Saisonflotte |
| `scenario.3.audience` | firmy z pikiem pracy w sezonie – budowa, logistyka, sprzedaż w terenie. | Unternehmen mit Saisonspitzen – Bau, Logistik, Außendienst. |
| `scenario.3.how` | zapytanie o kilka aut na konkretne miesiące; potwierdzamy dostępność klas i miejsca odbioru. | Sie fragen mehrere Autos für bestimmte Monate an; wir bestätigen Verfügbarkeit der Klassen und Abholort. |
| `scenario.3.benefits` | auta na czas sezonu, jedna osoba kontaktowa po stronie firmy (reprezentant), upoważnieni kierowcy. | Autos für die Saison, eine Kontaktperson auf Ihrer Seite (Bevollmächtigter), bevollmächtigte Fahrer. |
| `scenario.4.label` | Auta dostawcze i busy | Transporter und Kleinbusse |
| `scenario.4.audience` | budowa, przeprowadzki biur, eventy, serwis w terenie. | Bau, Büroumzüge, Events, Außendienst. |
| `scenario.4.how` | na dni albo na miesiące, jak auta osobowe. | Tage- oder monatsweise, wie Pkw. |
| `scenario.4.benefits` | auta dostawcze i busy do 9 osób z tymi samymi zasadami ochrony i rozliczeń. | Transporter und Kleinbusse bis 9 Sitzplätze – mit denselben Regeln für Schutz und Abrechnung. |
| `scenario.5.label` | Auto zastępcze dla Twojej firmy | Ersatzfahrzeug für Ihr Unternehmen |
| `scenario.5.audience` | firmy, których auto stoi w serwisie lub po szkodzie. | Unternehmen, deren Auto in der Werkstatt steht oder einen Schaden hat. |
| `scenario.5.how` | wynajem na dni lub tygodnie, z możliwością przedłużenia (co najmniej 12 h przed końcem). | Miete für Tage oder Wochen, verlängerbar (Anfrage mindestens 12 Stunden vor Mietende). |
| `scenario.5.benefits` | auto tej samej lub zbliżonej klasy, bez zakupu kolejnego samochodu. | Ein Auto derselben oder einer ähnlichen Klasse – ohne zusätzlichen Fahrzeugkauf. |
| `scenario.6.label` | Auto dla nowego pracownika | Auto für neue Mitarbeitende |
| `scenario.6.audience` | HR i office managerowie. | Personalabteilung und Office-Management. |
| `scenario.6.how` [DO POTWIERDZENIA] | wynajem na 1–3 miesiące, później przedłużenie albo zmiana klasy. | Miete für 1–3 Monate, danach Verlängerung oder Klassenwechsel. [ZU BESTÄTIGEN: Klassenwechsel] |
| `scenario.6.benefits` | auto od pierwszego dnia pracy, bez decyzji o długim finansowaniu. | Ein Auto ab dem ersten Arbeitstag – ohne Entscheidung über eine langfristige Finanzierung. |

### S5. Ablauf

| Schlüssel | PL | DE |
|---|---|---|
| `process.title` | Od zapytania do kluczyków | Von der Anfrage zum Schlüssel |
| `process.1` | **Wysyłasz zapytanie** – Ile aut, jakich, na jak długo i gdzie. Wystarczy kilka pól. | **Sie senden eine Anfrage** – Wie viele Autos, welche, wie lange und wo. Ein paar Felder genügen. |
| `process.2` [DO POTWIERDZENIA] | **Dostajesz ofertę** – Klasy aut, stawki, limit kilometrów i warunki ochrony – na piśmie. | **Sie erhalten ein Angebot** – Fahrzeugklassen, Preise, Kilometerlimit und Schutzbedingungen – schriftlich. [ZU BESTÄTIGEN] |
| `process.3` | **Upoważniasz kierowców** – Pełnomocnictwo na naszym wzorze, podpisane kwalifikowanym podpisem elektronicznym lub zaufanym. Umowę możesz podpisać elektronicznie przed odbiorem. | **Sie bevollmächtigen Fahrer** – Vollmacht nach unserer Vorlage, unterschrieben mit qualifizierter elektronischer Signatur oder polnischem Profil Zaufany. Den Vertrag können Sie vor der Abholung elektronisch unterschreiben. |
| `process.4` | **Odbierasz auta** – W punkcie, na lotnisku albo pod adresem firmy. Wydanie trwa ok. 10–15 minut. | **Sie holen die Autos ab** – Im Büro, am Flughafen oder an Ihrer Firmenadresse. Die Übergabe dauert ca. 10–15 Minuten. |
| `process.5` | **Rozliczamy się przejrzyście** – Faktura VAT, przelew; opłaty dodatkowe wynikają z [Standardowych Warunków Umowy]. | **Transparente Abrechnung** – Rechnung mit MwSt., Überweisung; Zusatzgebühren regeln die [Allgemeine Mietbedingungen] (auf Englisch, /en/documents/standard-terms-and-conditions). |

Hinweis „podpis zaufany“: Das ist eine polnische E-Government-Signatur (Profil Zaufany), die nur Personen mit polnischer PESEL-Nummer haben. Für deutsche Firmen bleibt in der Praxis die qualifizierte elektronische Signatur (eIDAS). Die Formulierung oben bleibt sachlich richtig.

### S6. Miete, Leasing oder Kauf

| Schlüssel | PL | DE |
|---|---|---|
| `compare.title` | Najem, leasing czy zakup – uczciwie | Miete, Leasing oder Kauf – ehrlich verglichen |
| `compare.lead` | Każda forma ma sens w innej sytuacji. Porównujemy zasady, nie stawki – te zależą od auta i okresu. | Jede Form passt zu einer anderen Situation. Wir vergleichen Regeln, nicht Preise – die hängen von Auto und Dauer ab. |
| `compare.col.1` | Najem na miesiące (MobiCars) | Monatsmiete (MobiCars) |
| `compare.col.2` | Leasing | Leasing |
| `compare.col.3` | Zakup | Kauf |
| `compare.row.start` | Opłata na start: brak wpłaty własnej [DO POTWIERDZENIA]; zaliczka przy rezerwacji wg REG / zwykle wpłata własna / pełna cena albo kredyt | Kosten zum Start: keine Sonderzahlung [ZU BESTÄTIGEN]; Anzahlung bei Buchung laut Buchungsbedingungen / meist Sonderzahlung / voller Preis oder Kredit |
| `compare.row.term` | Okres: od 1 do 36 miesięcy / zwykle kilka lat / bezterminowo | Laufzeit: 1 bis 36 Monate / meist mehrere Jahre / unbegrenzt |
| `compare.row.service` | Ubezpieczenie, serwis, opony: w racie / zwykle po stronie firmy, chyba że wykupisz pakiet / po stronie firmy | Versicherung, Wartung, Reifen: in der Rate / meist Sache des Unternehmens, außer mit Servicepaket / Sache des Unternehmens |
| `compare.row.value` | Utrata wartości i sprzedaż auta: po naszej stronie / zależy od wykupu / po stronie firmy | Wertverlust und Verkauf: unsere Sache / abhängig von der Übernahme / Sache des Unternehmens |
| `compare.row.availability` | Kiedy auto jest dostępne: z dostępnej floty, po potwierdzeniu rezerwacji / po dostawie nowego auta / po zakupie | Verfügbar ab: aus der vorhandenen Flotte, nach Bestätigung der Buchung / nach Lieferung des Neuwagens / nach dem Kauf |
| `compare.row.model` | Wybór modelu: klasa auta z naszej floty, model potwierdzany przed odbiorem / dowolna konfiguracja / dowolny | Modellwahl: Fahrzeugklasse aus unserer Flotte, Modell wird vor Abholung bestätigt / freie Konfiguration / frei |
| `compare.row.replacement` | Auto zastępcze przy awarii: w Polsce, do 12 h, warunki zależą od pakietu ochrony / zależy od umowy / we własnym zakresie | Ersatzfahrzeug bei Panne: in Polen, innerhalb von 12 h, Bedingungen je nach Schutzpaket / je nach Vertrag / selbst organisieren |
| `compare.row.bestFor` | Dla kogo najlepiej: zmienne potrzeby, okres do 3 lat, brak chęci zarządzania autem / stała potrzeba na lata, konkretny model / auto na wiele lat, własny serwis | Am besten für: wechselnden Bedarf, bis 3 Jahre, kein Aufwand mit dem Auto / festen Bedarf über Jahre, ein bestimmtes Modell / viele Jahre Nutzung, eigene Werkstatt |
| `compare.footnote` | Skutki podatkowe (np. odliczenie VAT i limity kosztów dla aut osobowych) zależą od sytuacji firmy – omów je ze swoim księgowym. | Steuerliche Folgen (z. B. Vorsteuerabzug und Kostengrenzen für Pkw) hängen von Ihrer Situation ab – besprechen Sie sie mit Ihrer Steuerberatung. |

### S7. Flotte

| Schlüssel | PL | DE |
|---|---|---|
| `fleet.title` | Auta na każde zadanie | Autos für jede Aufgabe |
| `fleet.lead` | Rezerwujesz klasę auta – konkretny model potwierdzamy przed odbiorem. | Sie buchen eine Fahrzeugklasse – das genaue Modell bestätigen wir vor der Abholung. |
| `fleet.netNote` [DO POTWIERDZENIA] | netto na fakturze: {price} netto | auf der Rechnung: {price} netto |
| `fleet.cta` | Zobacz całą flotę | Gesamte Flotte ansehen |

### S8. Vertrauen

| Schlüssel | PL | DE |
|---|---|---|
| `trust.title` | Sprawdź nas, zanim podpiszesz | Prüfen Sie uns, bevor Sie unterschreiben |
| `trust.numbers` | {points} punktów odbioru · {airports} lotnisk · {cities} miast | {points} Abholpunkte · {airports} Flughäfen · {cities} Städte |
| `trust.documents` | Regulamin rezerwacji i Standardowe Warunki Umowy są dostępne przed podpisaniem. | Buchungsbedingungen und Allgemeine Mietbedingungen (beide auf Englisch) können Sie vor der Unterschrift lesen. |
| `trust.registry` | MobiCars Sp. z o.o. Sp. k. · KRS 0000778001 · NIP 5272887600 · REGON 382886269 · ul. Górczewska 53, Warszawa | MobiCars Sp. z o.o. Sp. k. · KRS 0000778001 · NIP 5272887600 · REGON 382886269 · ul. Górczewska 53, Warschau |
| `trust.payments` | Faktura VAT · przelew dla firm · płatności online przez Tpay | Rechnung mit MwSt. · Überweisung für Unternehmen · Online-Zahlung über Tpay |
| `trust.protection` | Każde auto z OC, AC, NNW i Assistance. Pakiet Premium: 0 zł udziału własnego. | Jedes Auto mit Haftpflicht, Vollkasko, Insassenunfallversicherung und Assistance. Paket Premium: 0 PLN Selbstbeteiligung. |
| `trust.logos.title` | Zaufali nam | Diese Unternehmen vertrauen uns |
| `trust.reviews.title` | Opinie klientów z Google | Kundenbewertungen auf Google |

### S9. Fragen von Unternehmen

| Schlüssel | PL | DE |
|---|---|---|
| `faq.title` | Pytania firm | Fragen von Unternehmen |
| `faq.1.q` | Czy wynajmujecie auta firmom z każdą formą prawną? | Vermieten Sie an Unternehmen jeder Rechtsform? |
| `faq.1.a` | Tak, jednoosobowym działalnościom, spółkom i innym podmiotom z siedzibą w Polsce (SWU). Przy spółce z o.o. z kapitałem zakładowym poniżej 30 000 zł możemy poprosić o kaucję. [DO POTWIERDZENIA drugiego zdania] | Ja, an Einzelunternehmen, Gesellschaften und andere Organisationen mit Sitz in Polen (SWU). Bei einer Sp. z o.o. mit Stammkapital unter 30 000 PLN können wir eine Kaution verlangen. [ZU BESTÄTIGEN: zweiter Satz] | **NIEAKTUALNE: zdanie o kaucji dla sp. z o.o. < 30 000 zł nie trafia na stronę (decyzja: bez kaucji bez wyjątków).**
| `faq.2.q` | Kto może odebrać auto w imieniu firmy? | Wer darf das Auto für das Unternehmen abholen? |
| `faq.2.a` | Osoba reprezentująca firmę według KRS lub CEIDG albo kierowca upoważniony pełnomocnictwem na naszym wzorze, podpisanym kwalifikowanym podpisem elektronicznym lub podpisem zaufanym. Bez niego nie wydamy auta innej osobie. Pełnomocnictwo wyślij najpóźniej 12 h przed odbiorem. [DO POTWIERDZENIA terminu] | Eine laut KRS oder CEIDG (polnische Register) vertretungsberechtigte Person oder ein Fahrer mit Vollmacht nach unserer Vorlage, unterschrieben mit qualifizierter elektronischer Signatur oder Profil Zaufany. Ohne Vollmacht übergeben wir das Auto keiner anderen Person. Senden Sie die Vollmacht spätestens 12 Stunden vor der Abholung. [ZU BESTÄTIGEN: Frist] |
| `faq.3.q` | Czy dostanę fakturę VAT i czy mogę zapłacić przelewem? | Erhalte ich eine Rechnung mit MwSt. und kann ich per Überweisung zahlen? |
| `faq.3.a` | Tak. Fakturę zaznaczasz w rezerwacji, a firmy mogą płacić przelewem. | Ja. Die Rechnung wählen Sie bei der Buchung aus, und Unternehmen können per Überweisung zahlen. |
| `faq.4.q` | Czy firma płaci kaucję? | Zahlt das Unternehmen eine Kaution? |
| `faq.4.a` | Nie. Wynajmujemy auta bez kaucji – także firmom. Pełne zasady najmu opisuje regulamin. | Nein. Wir vermieten ohne Kaution – auch an Unternehmen. Alle Mietbedingungen finden Sie in unseren Buchungsbedingungen (auf Englisch). |
| `faq.5.q` | Co obejmuje rata przy wynajmie na miesiące? | Was ist in der Monatsrate enthalten? |
| `faq.5.a` | Ubezpieczenie OC i AC, serwis i przeglądy, sezonową wymianę i przechowanie opon. Limit kilometrów wybierasz od 1000 do 6000 km miesięcznie; kilometry ponad limit są płatne według stawki w ofercie. [DO POTWIERDZENIA zakres assistance i auta zastępczego] | Haftpflicht- und Vollkaskoversicherung, Wartung und Inspektionen, saisonaler Reifenwechsel und Einlagerung. Das Kilometerlimit wählen Sie zwischen 1000 und 6000 km pro Monat; Mehrkilometer kosten den Satz aus dem Angebot. [ZU BESTÄTIGEN: Assistance und Ersatzfahrzeug] |
| `faq.6.q` | Co jeśli auto ulegnie awarii albo szkodzie? | Was passiert bei einer Panne oder einem Schaden? |
| `faq.6.a` | Zgłoś to od razu, najpóźniej w ciągu godziny. W Polsce zapewnimy auto zastępcze w ciągu 12 godzin – bezpłatnie lub za opłatą, zależnie od pakietu ochrony. Udział własny w szkodzie zależy od pakietu: w Premium wynosi 0 zł. | Melden Sie es sofort, spätestens innerhalb einer Stunde. In Polen stellen wir innerhalb von 12 Stunden ein Ersatzfahrzeug – kostenlos oder gegen Gebühr, je nach Schutzpaket. Die Selbstbeteiligung hängt vom Paket ab: bei Premium beträgt sie 0 PLN. |
| `faq.7.q` | Czy mogę przedłużyć wynajem albo zmienić auto? | Kann ich die Miete verlängern oder das Auto wechseln? |
| `faq.7.a` | Przedłużenie zgłoś co najmniej 12 godzin przed końcem najmu; zgoda zależy od dostępności auta, a dodatkowy okres opłacasz z góry. Zmiana na wyższą klasę jest możliwa za dopłatą, jeśli auto jest dostępne. [DO POTWIERDZENIA zasady zmiany auta w trakcie wynajmu na miesiące] | Melden Sie eine Verlängerung mindestens 12 Stunden vor Mietende an; sie hängt von der Verfügbarkeit ab, die zusätzliche Zeit zahlen Sie im Voraus. Ein Wechsel in eine höhere Klasse ist gegen Aufpreis möglich, wenn ein Auto verfügbar ist. [ZU BESTÄTIGEN: Wechsel während der Monatsmiete] |
| `faq.8.q` | Czy pracownicy mogą wyjechać autem za granicę? | Dürfen Mitarbeitende mit dem Auto ins Ausland fahren? |
| `faq.8.a` | Tak, po naszej zgodzie i za opłatą zależną od kraju; obowiązuje limit 400 km na dobę. Wyjazd do Rosji, Białorusi i Ukrainy jest zabroniony. | Ja, mit unserer Zustimmung und gegen eine länderabhängige Gebühr; es gilt ein Limit von 400 km pro Tag. Fahrten nach Russland, Belarus und in die Ukraine sind nicht erlaubt. |

### S10. Anfrageformular (Überschriften und Texte aus dem CMS; Feldlabels kommen aus `i18n/business-form.ts`)

| Schlüssel | PL | DE |
|---|---|---|
| `leadForm.title` | Zapytaj o ofertę dla firmy | Angebot für Ihr Unternehmen anfragen |
| `leadForm.lead` | Pięć pól wystarczy, żebyśmy przygotowali ofertę. Resztę możesz dopisać, jeśli chcesz. | Fünf Felder genügen für ein Angebot. Alles Weitere können Sie ergänzen, wenn Sie möchten. |
| `leadForm.privacyInfo` [DO POTWIERDZENIA prawnie] | Wysyłając formularz, przekazujesz nam dane, abyśmy przygotowali ofertę. Administrator: MobiCars Sp. z o.o. Sp. k. Szczegóły i Twoje prawa: [Polityka prywatności]. | Mit dem Absenden übermitteln Sie uns Ihre Daten, damit wir ein Angebot erstellen. Verantwortlich: MobiCars Sp. z o.o. Sp. k. Details und Ihre Rechte: [Datenschutzerklärung] (auf Englisch, /en/documents/privacy-policy). |
| `leadForm.marketingConsent` | Chcę dostawać informacje o ofertach MobiCars dla firm (opcjonalnie). | Ich möchte Informationen zu MobiCars-Angeboten für Unternehmen erhalten (optional). |
| `leadForm.successTitle` | Dziękujemy, zapytanie dotarło | Vielen Dank, Ihre Anfrage ist da |
| `leadForm.successText` [DO POTWIERDZENIA czas] | Przygotujemy ofertę dla {firma} i wyślemy ją na {email}. Odezwiemy się w godzinach pracy infolinii: pn–pt 7:00–20:00, sob 8:00–20:00, nd 12:00–20:00. | Wir erstellen ein Angebot für {company} und senden es an {email}. Wir melden uns während der Hotline-Zeiten: Mo–Fr 7:00–20:00, Sa 8:00–20:00, So 12:00–20:00. |
| `leadForm.nextTitle` | Co możesz zrobić już teraz: | Was Sie schon jetzt tun können: |
| `leadForm.next.1` | Pobierz [wzór pełnomocnictwa dla kierowców] | [Vollmachtsvorlage für Fahrer] (auf Polnisch, /pl/dokumenty/pelnomocnictwo-mobicars) herunterladen |
| `leadForm.next.2` | Przeczytaj [Standardowe Warunki Umowy] | [Allgemeine Mietbedingungen] (auf Englisch, /en/documents/standard-terms-and-conditions) lesen |
| `leadForm.next.3` | Potrzebujesz auta od razu? [Zarezerwuj online] | Sie brauchen sofort ein Auto? [Online buchen] |
| `leadForm.steps` („co dalej“) | Wysyłasz zapytanie · Dostajesz ofertę · Odbierasz auta | Anfrage senden · Angebot erhalten · Autos abholen |

### S12. Abschluss-CTA (`blocks.cta-band`)

| Schlüssel | PL | DE |
|---|---|---|
| `ctaBand.title` | Policzmy, ile aut naprawdę potrzebujesz | Finden wir heraus, wie viele Autos Sie wirklich brauchen |
| `ctaBand.text` | Opisz zadanie – zaproponujemy klasy aut, okres i limit kilometrów. | Beschreiben Sie die Aufgabe – wir schlagen Fahrzeugklassen, Mietdauer und Kilometerlimit vor. |
| `ctaBand.primary` | Zapytaj o ofertę | Angebot anfragen |
| `ctaBand.secondary` | Zadzwoń: +48 881 328 328 | Anrufen: +48 881 328 328 |

---

## 7. Offene Punkte für DE

1. ~~Kaution auf DE-Seiten~~ – entschieden (Nutzer): Versprechen wörtlich, ohne Einschränkung.
2. Rechtsdokumente: DE verlinkt auf die EN-Fassungen („auf Englisch“), nur PL-exklusive Dokumente auf /pl/. Offen: deutsche Fassungen erstellen?
3. ~~Begriff für „wynajem na miesiące“~~ – entschieden: Monatsmiete.
4. ~~Slug der B2B-Seite~~ – entschieden: `fuer-unternehmen`.
5. Unternehmen mit Sitz in Deutschland: Laut SWU muss der Mieter (Unternehmen) seinen Sitz in Polen haben. Die DE-Seite „Für Unternehmen“ spricht damit faktisch polnische Firmen an (bzw. deutsche mit polnischer Niederlassung). [ZU BESTÄTIGEN, ob die DE-Version der B2B-Seite überhaupt veröffentlicht wird.]
