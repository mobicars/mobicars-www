# MobiCars — ukraińskie treści CMS (homepage, nawigacja, stopka, „Dla firm”)

Autor: lokalizacja UK. Data: 2026-11-13. Źródła: `redesign/copy.md` (sekcje 3.1–3.4, 4.2) i `redesign/copy-2.md` (sekcje 0, 1, 2.3, 3). Do wpisania w Strapi w lokalizacji `uk` (w bazie nie ma jeszcze żadnej strony `uk` — `pages`: pl 50, en 34).

## Zasady wersji ukraińskiej

- Forma grzecznościowa **„ви”**, małą literą (norma UI; wielka litera „Ви” tylko w listach do jednej osoby). Bez „ти”.
- Apostrof **’** (U+2019), myślnik w zdaniu **—** ze spacjami, półpauza **–** bez spacji w zakresach (`7:00–20:00`, `400–700 zł`).
- Ceny: `129 zł` (waluta po polsku, jak na paragonie i w RCS), „за добу”, „/ доба”.
- Terminy: **застава** = kaucja, **передоплата** = zaliczka (nigdy „депозит/застава”), **пакет захисту** = pakiet ochrony (страхування — tylko o polisie OC/AC), **отримання / повернення авто** = odbiór / zwrot, **ліміт пробігу** = limit kilometrów, **подача авто за адресою** = podstawienie pod adres.
- Dokumenty prawne: Regulamin rezerwacji, Standardowe Warunki Umowy, Polityka prywatności, Polityka cookies i strona „Dokumenty” mają wersję angielską (Strapi `regulations`, locale `en`) — link do `/en/documents/...`, nazwa po ukraińsku, dopisek „(англійською мовою)”. Tylko po polsku: Pełnomocnictwo MobiCars (i regulamin konkursu) — link do `/pl/dokumenty/...`, polska nazwa + ukraiński opis, dopisek „(польською мовою)”. Strony `/uk/documents/...` nie istnieją (404).
- Liczba lokalizacji: zgodnie z decyzją klienta stały tekst „понад 30 локацій” (bez tokenów RCS).
- Wiersze z **[DO POTWIERDZENIA]** w PL mają ten sam status w UK — nie publikować przed decyzją.

## Decyzja klienta (nadrzędna)

Obietnice zostają dosłownie: „без застави”, „без ліміту пробігу” i „понад 30 локацій” bez warunków i kwalifikatorów. Warianty osłabione z copy-2.md (1.1a, 1.2a, 1.3a) usunięte z tej wersji.

---

## 1. Homepage — hero (`components_blocks_heroes` id 2)

| Klucz (CMS / pole) | PL | UK |
|---|---|---|
| hero.badge | Na dni i na miesiące | Подобово й помісячно |
| hero.title | Wynajem samochodów bez kaucji i bez limitu kilometrów | Оренда авто без застави та без ліміту пробігу |
| hero.subtitle | Nowe auta w ponad 30 miejscach w Polsce. Odbierz je na lotnisku, na dworcu albo pod swoim adresem. | Нові авто в понад 30 локаціях у Польщі. Заберіть авто в аеропорту, на вокзалі або за своєю адресою. |
| hero.title — wariant C (ryzyko: podstawienie tylko w części miast) | Twoje auto czeka tam, gdzie jesteś | Ваше авто чекає там, де ви |
| hero.cta (przycisk wyszukiwarki) | Pokaż auta | Показати авто |
| search.hiddenHeading (`sr-only` h2) | Znajdź auto | Знайдіть авто |


## 2. Pasek korzyści pod hero (4 elementy)

| Klucz | PL | UK |
|---|---|---|
| benefits.1 | Bez kaucji | Без застави |
| benefits.2 | Bez limitu kilometrów | Без ліміту пробігу |
| benefits.3 | Bezpłatne odwołanie do 72 h | Безкоштовне скасування до 72 год |
| benefits.4 [DO POTWIERDZENIA czas] | Wydanie auta w ok. 15 minut | Видача авто — близько 15 хвилин |

## 3. Sekcje homepage

| Klucz | PL | UK |
|---|---|---|
| features.why.title (`components_blocks_features` id 1) | Wynajem bez niespodzianek | Оренда без несподіванок |
| features.why.lead | Zasady poznajesz przed rezerwacją, a cenę za cały wynajem widzisz, zanim cokolwiek wyślesz. | Правила ви знаєте ще до бронювання, а ціну за всю оренду бачите, перш ніж щось надіслати. |
| fleet.title | Wybierz klasę auta | Виберіть клас авто |
| fleet.lead | Od małych aut miejskich po 9-osobowe busy. Rezerwujesz klasę, a konkretny model potwierdzimy przed odbiorem. | Від малих міських авто до 9-місних мікроавтобусів. Ви бронюєте клас, а конкретну модель ми підтвердимо перед отриманням. |
| fleet.cta | Wszystkie samochody | Усі автомобілі |
| how.title | Trzy kroki do kluczyków | Три кроки до ключів |
| how.lead | Rezerwujesz online, my potwierdzamy, Ty odbierasz auto. | Ви бронюєте онлайн, ми підтверджуємо, ви забираєте авто. |
| how.cta | Zarezerwuj auto | Забронювати авто |
| locations.title | Odbierz auto tam, gdzie Ci wygodnie | Заберіть авто там, де вам зручно |
| locations.lead | Ponad 30 punktów w Polsce, w tym 9 lotnisk [DO POTWIERDZENIA liczba lotnisk]. W wybranych miastach podstawimy auto pod Twój adres. | Понад 30 локацій у Польщі, зокрема {airports} аеропортів. У деяких містах подамо авто за вашою адресою. |
| locations.cta | Zobacz lokalizacje | Переглянути локації |
| monthly.title | Auto na miesiące w jednej stałej racie | Авто на місяці за фіксованим щомісячним платежем |
| monthly.lead | Ubezpieczenie OC i AC, serwis, przeglądy i sezonowa wymiana opon są w cenie. Wybierasz liczbę miesięcy i limit kilometrów. | Страхування OC і AC, сервіс, техогляди й сезонна заміна шин входять у вартість. Ви вибираєте кількість місяців і ліміт пробігу. |
| monthly.cta | Sprawdź ceny na miesiące | Ціни на оренду на місяці |
| reviews.title (copy-2 1.4a) | Opinie klientów z Google | Відгуки клієнтів із Google |
| reviews.lead (copy-2 1.4a) | Wybraliśmy kilka opinii z naszego profilu w Google. Wszystkie opinie przeczytasz tutaj: [Opinie MobiCars w Google]. | Ми вибрали кілька відгуків із нашого профілю в Google. Усі відгуки читайте тут: [Відгуки про MobiCars у Google]. |
| reviews.lead — po potwierdzeniu średniej (copy-2 1.4b) | {średnia} na 5 – {liczba} opinii w Google (stan na {data}) | {rating} з 5 — відгуків у Google: {count} (станом на {date}) |
| faq.title | Zanim zarezerwujesz | Перед бронюванням |
| faq.lead | Odpowiedzi na pytania o kaucję, kilometry, ubezpieczenie i odbiór auta. | Відповіді на запитання про заставу, пробіг, страхування й отримання авто. |
| faq.cta | Wszystkie pytania | Усі запитання |
| blog.title (`components_blocks_blog_posts` id 1) | Porady na drogę | Поради в дорогу |
| blog.lead | Przepisy, trasy i praktyczne wskazówki dla kierowców. | Правила, маршрути й практичні поради для водіїв. |
| blog.cta | Wszystkie wpisy | Усі статті |
| cta.title | Ruszasz w drogę? | Вирушаєте в дорогу? |
| cta.lead | Sprawdź wolne auta w swoim terminie. Rezerwacja online zajmie kilka minut, a w razie pytań jesteśmy pod telefonem. | Перевірте вільні авто на ваші дати. Онлайн-бронювання займе кілька хвилин, а з питаннями ми на зв’язку телефоном. |
| cta.primary | Pokaż auta | Показати авто |
| cta.secondary | Zadzwoń: +48 881 328 328 | Зателефонувати: +48 881 328 328 |

## 4. „Wynajem bez niespodzianek” — 6 kart (`components_elements_features` id 1–6, 11)

| Klucz | PL (tytuł / tekst) | UK (tytuł / tekst) |
|---|---|---|
| card.deposit.title | Bez kaucji | Без застави |
| card.deposit.text | Nie blokujemy środków na Twojej karcie. | Ми не блокуємо кошти на вашій картці. |
| card.mileage.title | Bez limitu kilometrów | Без ліміту пробігу |
| card.mileage.text | Jeździsz, ile potrzebujesz. | Їздьте стільки, скільки потрібно. |
| card.cancel.title | Bezpłatne odwołanie | Безкоштовне скасування |
| card.cancel.text (REG 5.1) | Plany się zmieniły? Odwołasz rezerwację bez kosztów do 72 h przed odbiorem. | Плани змінилися? Скасуйте бронювання безкоштовно не пізніше ніж за 72 год до отримання авто. |
| card.new.title [DO POTWIERDZENIA wiek] | Nowe auta | Нові авто |
| card.new.text | Samochody mają najwyżej 4 lata. | Автомобілям не більше 4 років. |
| card.pickup.title [DO POTWIERDZENIA czas] | Odbiór w 15 minut | Отримання за 15 хвилин |
| card.pickup.text | Umowę podpisujesz na tablecie, protokół dostajesz e-mailem. | Договір ви підписуєте на планшеті, а протокол отримуєте електронною поштою. |
| card.insurance.title | Pełne ubezpieczenie | Повне страхування |
| card.insurance.text | Każde auto ma OC, AC, NNW i Assistance. Pakietem ochrony ograniczasz własne koszty szkody. | Кожне авто має OC, AC, NNW та Assistance. Пакет захисту зменшує ваші витрати в разі пошкодження. |
| card.booking.title (id 5) | Rezerwacja online w kilka minut | Онлайн-бронювання за кілька хвилин |
| card id 11 „Bez wpisu w KRD” | usunąć (tekst testowy) [DO POTWIERDZENIA] | — nie tłumaczyć |
| karta „9/10 klientów poleca” (`components_shared_cards` id 186) | usunąć (copy-2 1.4c) | — nie tłumaczyć |

Objaśnienie dla redakcji: OC = обов’язкове страхування цивільної відповідальності, AC = автокаско, NNW = страхування від нещасних випадків. W UI zostawiam polskie skróty, bo takie klient zobaczy w umowie i na polisie.

## 5. „Jak to działa” — 3 kroki

| Klucz | PL | UK |
|---|---|---|
| how.1.title | Wybierz auto i termin | Виберіть авто й дати |
| how.1.text | Wskaż miejsce, daty i dodatki. Cenę za cały wynajem zobaczysz od razu. | Вкажіть місце, дати й додаткові послуги. Ціну за всю оренду ви побачите одразу. |
| how.2.title | Potwierdzamy rezerwację | Ми підтверджуємо бронювання |
| how.2.text (skorygowane wg copy-2 sekcja 0 / REG 3.2) | Sprawdzimy dostępność i wyślemy e-mail z linkiem do zaliczki. W godzinach pracy infolinii odpowiemy w 2 godziny, poza nimi – najpóźniej w 24 godziny. | Перевіримо наявність і надішлемо лист із посиланням для внесення передоплати. У робочі години гарячої лінії відповімо протягом 2 годин, в інший час — не пізніше ніж за 24 години. |
| how.3.title | Odbierz kluczyki | Отримайте ключі |
| how.3.text | W punkcie, na lotnisku albo pod adresem. Resztę kwoty zapłacisz kartą przy odbiorze lub online. | У пункті, в аеропорту або за адресою. Решту суми ви сплатите карткою під час отримання авто або онлайн. |

Uwaga: copy.md podawał „w nocy i w święta w 12 godzin” — copy-2 koryguje to na 2 h / 24 h (REG 3.2). W UK stosuję wersję z copy-2.

## 6. Nawigacja (`components_menu_items`, `components_menu_groups`)

**Desktop**

| Klucz | PL | UK |
|---|---|---|
| nav.daily | Wynajem na dni | Оренда подобово |
| nav.monthly | Wynajem na miesiące | Оренда на місяці |
| nav.business (copy-2 3.4) | Dla firm | Для бізнесу |
| nav.cars (menu_items id 6; dziś „Test”) | Samochody | Автомобілі |
| nav.cars.quick.vans | Auta dostawcze | Вантажні авто |
| nav.cars.quick.electric | Auta elektryczne | Електромобілі |
| nav.cars.quick.offers | Promocje | Акції |
| nav.locations (menu_items id 7; dziś „Oddziały”) | Lokalizacje | Локації |
| nav.help | Pomoc | Допомога |
| nav.help.faq | Pytania i odpowiedzi | Запитання й відповіді |
| nav.help.howToBook | Jak zarezerwować | Як забронювати |
| nav.help.documents | Dokumenty | Документи |
| nav.help.contact | Kontakt | Контакти |
| nav.blog | Blog | Блог |
| nav.phone.ariaLabel | Zadzwoń na infolinię +48 881 328 328 | Зателефонувати на гарячу лінію +48 881 328 328 |
| nav.account | Moje konto | Мій акаунт |

**Status infolinii w headerze (copy-2 2.3)**

| Klucz | PL | UK |
|---|---|---|
| hotline.openUntil | Czynna do 20:00 | Працює до 20:00 |
| hotline.opensAt | Czynna od 8:00 | Працює з 8:00 |
| hotline.opensTomorrow | Czynna jutro od 7:00 | Працює завтра з 7:00 |
| hotline.opensMonday | Czynna w poniedziałek od 7:00 | Працює в понеділок з 7:00 |

**Mobile**

| Klucz | PL | UK |
|---|---|---|
| menu.open | Menu | Меню |
| menu.close | Zamknij menu | Закрити меню |
| menu.book | Zarezerwuj auto | Забронювати авто |
| menu.call | Zadzwoń | Зателефонувати |
| menu.callHours | pn–pt 7:00–20:00, sob 8:00–20:00, nd 12:00–20:00 | пн–пт 7:00–20:00, сб 8:00–20:00, нд 12:00–20:00 |
| menu.contact | Kontakt | Контакти |
| menu.contact.statusOpen | Infolinia czynna do 20:00 | Гаряча лінія працює до 20:00 |
| menu.contact.statusClosed | Infolinia od 7:00 · rezerwacje online całą dobę | Гаряча лінія з 7:00 · онлайн-бронювання цілодобово |
| menu.contact.allLink | Wszystkie sprawy i adresy e-mail | Усі питання та адреси електронної пошти |
| menu.language | Język: Polski | Мова: Українська |
| menu.back | Wróć do menu | Назад до меню |

**Stan „poza godzinami” (copy-2 2.3)**

| Klucz | PL | UK |
|---|---|---|
| closed.title | Infolinia jest teraz nieczynna | Гаряча лінія зараз не працює |
| closed.back | Wracamy {jutro / w sobotę} o {8:00}. | Повернемося {завтра / у суботу} о {8:00}. |
| closed.book.title | Chcesz zarezerwować auto? | Хочете забронювати авто? |
| closed.book.text | Rezerwacja online działa całą dobę. Odpowiemy najpóźniej w 24 godziny, a w godzinach pracy infolinii – w 2 godziny. | Онлайн-бронювання працює цілодобово. Ми відповімо не пізніше ніж за 24 години, а в робочі години гарячої лінії — протягом 2 годин. |
| closed.book.cta | Zarezerwuj auto | Забронювати авто |
| closed.question.title | Masz pytanie? | Маєте запитання? |
| closed.question.text | Napisz na kontakt@mobicars.pl – odpowiemy po otwarciu infolinii. | Напишіть на kontakt@mobicars.pl — ми відповімо, коли гаряча лінія запрацює. |
| closed.question.cta | Napisz e-mail | Написати листа |
| closed.emergency (tylko gdy `emergency` w CMS) | Zadzwoń pod {numer} – ten numer działa całą dobę. | Телефонуйте на {numer} — цей номер працює цілодобово. |
| closed.callAnyway [DO POTWIERDZENIA poczta głosowa] | Zadzwoń mimo to | Усе одно зателефонувати |

## 7. Stopka (`layouts.footer_text`, `components_site_contacts`, grupy linków)

| Klucz | PL | UK |
|---|---|---|
| footer.description | MobiCars to polska wypożyczalnia samochodów. Wynajmujemy nowe auta na dni i na miesiące w ponad 30 miejscach w Polsce – z odbiorem na lotnisku, na dworcu albo pod Twoim adresem. | MobiCars — польська компанія з оренди автомобілів. Ми здаємо нові авто подобово й на місяці в понад 30 локаціях у Польщі — з отриманням в аеропорту, на вокзалі або за вашою адресою. |
| footer.contact.title | Kontakt | Контакти |
| footer.contact.phone | +48 881 328 328 | +48 881 328 328 |
| footer.contact.hours | Infolinia: pn–pt 7:00–20:00, sob 8:00–20:00, nd 12:00–20:00 | Гаряча лінія: пн–пт 7:00–20:00, сб 8:00–20:00, нд 12:00–20:00 |
| footer.contact.hours.srOnly | poniedziałek–piątek, sobota, niedziela | понеділок–п’ятниця, субота, неділя |
| footer.contact.email | kontakt@mobicars.pl | kontakt@mobicars.pl |
| footer.contact.online | Rezerwacje online i e-maile przyjmujemy całą dobę. | Онлайн-бронювання та листи приймаємо цілодобово. |
| footer.contact.address | MobiCars Sp. z o.o. Sp. k., ul. Górczewska 53, 01-401 Warszawa | MobiCars Sp. z o.o. Sp. k., ul. Górczewska 53, 01-401 Warszawa |
| footer.group.rental | Wynajem | Оренда |
| footer.rental.daily | Na dni | Подобово |
| footer.rental.monthly | Na miesiące | На місяці |
| footer.rental.business | Dla firm | Для бізнесу |
| footer.rental.vans | Auta dostawcze | Вантажні авто |
| footer.rental.electric | Auta elektryczne | Електромобілі |
| footer.rental.offers | Promocje | Акції |
| footer.rental.carsharing | Carsharing | Каршеринг |
| footer.group.help | Pomoc | Допомога |
| footer.help.faq | Pytania i odpowiedzi | Запитання й відповіді |
| footer.help.howToBook | Jak zarezerwować | Як забронювати |
| footer.help.documents | Dokumenty | Документи |
| footer.help.contact | Kontakt | Контакти |
| footer.group.locations | Lokalizacje | Локації |
| footer.locations.example | Warszawa – Lotnisko Chopina | Варшава — аеропорт Шопена |
| footer.locations.all | Wszystkie lokalizacje | Усі локації |
| footer.group.mobicars | MobiCars | MobiCars |
| footer.mobicars.about | O nas | Про нас |
| footer.mobicars.blog | Blog | Блог |
| footer.mobicars.carsForSale | Sprzedaż samochodów | Продаж автомобілів |
| footer.mobicars.account | Moje konto | Мій акаунт |
| footer.follow | Obserwuj nas | Стежте за нами |
| footer.social.facebook (aria) | MobiCars na Facebooku | MobiCars у Facebook |
| footer.social.instagram (aria) | MobiCars na Instagramie | MobiCars в Instagram |
| footer.social.newTab | (otwiera się w nowej karcie) | (відкривається в новій вкладці) |
| footer.nav.ariaLabel | Linki w stopce | Посилання у футері |
| footer.copyright | © {rok} MobiCars Sp. z o.o. Sp. k. | © {рік} MobiCars Sp. z o.o. Sp. k. |
| footer.legal.terms → `/en/documents/regulations` | Regulamin | Правила бронювання (англійською мовою) |
| footer.legal.privacy → `/en/documents/privacy-policy` | Polityka prywatności | Політика конфіденційності (англійською мовою) |
| footer.legal.cookies → `/en/documents/cookie-policy` | Cookies | Політика cookie (англійською мовою) |
| footer.registry | MobiCars Sp. z o.o. Sp. k., ul. Górczewska 53, 01-401 Warszawa · NIP 5272887600 · KRS 0000778001 | MobiCars Sp. z o.o. Sp. k., ul. Górczewska 53, 01-401 Warszawa · NIP 5272887600 · KRS 0000778001 |

Nazwy miast w liście lokalizacji: jeśli pochodzą z RCS, zostaną po polsku. Przy ręcznym wpisie w CMS: Варшава, Краків, Вроцлав, Познань, Катовіце, Лодзь, Ряшів, Радом, Легіоново, Цехнув; lotniska: аеропорт Шопена, Модлін, Краків-Балиці, Катовіце-Пижовіце, Познань-Лавиця, Ряшів-Ясьонка.

---

## 8. Strona „Dla firm” (copy-2.md, sekcja 3.3)

URL: `/uk/dlya-biznesu` [DO POTWIERDZENIA slug; transliteracja ASCII jak w `i18n/routes.ts`].

**SEO**

| Klucz | PL | UK |
|---|---|---|
| b2b.metaTitle | Wynajem samochodów dla firm – na projekt, na miesiące, dla floty \| MobiCars | Оренда авто для бізнесу — на проєкт, на місяці, для автопарку \| MobiCars |
| b2b.metaDescription | Auta dla firm na dni i na miesiące: faktura VAT, przelew, upoważnieni kierowcy, auto zastępcze. Ponad 30 lokalizacji w Polsce. Zapytaj o ofertę. | Авто для компаній подобово й на місяці: фактура VAT, банківський переказ, уповноважені водії, підмінне авто. Понад 30 локацій у Польщі. Запитайте пропозицію. |

**S1. Hero**

| Klucz | PL | UK |
|---|---|---|
| b2b.hero.eyebrow | MobiCars dla firm | MobiCars для бізнесу |
| b2b.hero.title | Auta dla Twojej firmy. Bez kupowania floty. | Авто для вашої компанії. Без купівлі автопарку. |
| b2b.hero.lead | Wynajmij jedno auto na projekt albo kilka na miesiące. Ubezpieczenie, serwis i opony są po naszej stronie, a Ty dostajesz fakturę VAT i jedno miejsce kontaktu. | Орендуйте одне авто на проєкт або кілька — на місяці. Страхування, сервіс і шини — на нашому боці, а ви отримуєте фактуру VAT і один контакт для всіх питань. |
| b2b.hero.proof.1 | Od 1 do 36 miesięcy | Від 1 до 36 місяців |
| b2b.hero.proof.2 | Ponad 30 lokalizacji w Polsce | Понад 30 локацій у Польщі |
| b2b.hero.proof.3 | Faktura VAT, płatność przelewem | Фактура VAT, оплата переказом |
| b2b.hero.ctaPrimary | Zapytaj o ofertę | Запитати пропозицію |
| b2b.hero.ctaSecondary | Zarezerwuj auto online | Забронювати онлайн |
| b2b.hero.note [DO POTWIERDZENIA czas odpowiedzi] | Odpowiadamy w dni robocze w godzinach pracy infolinii. | Відповідаємо в робочі дні в години роботи гарячої лінії. |
| b2b.hero.titleAlt.1 (A/B) | Flota na tyle aut i na tak długo, jak potrzebujesz. | Стільки авто й на такий термін, скільки вам потрібно. |
| b2b.hero.titleAlt.2 (A/B) | Samochody dla firm na dni i na miesiące. | Автомобілі для бізнесу подобово й на місяці. |

**S2. Dla kogo**

| Klucz | PL | UK |
|---|---|---|
| b2b.who.title | Dla kogo pracujemy | Для кого ми працюємо |
| b2b.who.sme | **Małe i średnie firmy** – Auto dla handlowca albo zespołu bez wiązania kapitału w leasingu. | **Малий і середній бізнес** — авто для менеджера з продажу чи команди без заморожування капіталу в лізингу. |
| b2b.who.enterprise | **Duże firmy i fleet managerowie** – Dodatkowe auta na piki, nowych pracowników i czas naprawy własnych. | **Великі компанії та флот-менеджери** — додаткові авто на пікові періоди, для нових працівників і на час ремонту власних. |
| b2b.who.construction | **Budowa i serwis w terenie** – Auta dostawcze i busy na czas kontraktu. | **Будівництво та виїзний сервіс** — вантажні авто й мікроавтобуси на час контракту. |
| b2b.who.events | **Eventy i produkcje** – Kilka aut i busów na kilka dni, z odbiorem na lotnisku lub dworcu. | **Події та зйомки** — кілька авто й мікроавтобусів на кілька днів, з отриманням в аеропорту чи на вокзалі. |
| b2b.who.couriers [DO POTWIERDZENIA biznesowo] | **Kurierzy i logistyka** – Auta dostawcze na sezon albo w zastępstwie. | **Кур’єри та логістика** — вантажні авто на сезон або на заміну. |
| b2b.who.replacement | **Firmy, którym auto stoi w serwisie** – Auto zastępcze na czas naprawy własnego samochodu. | **Компанії, чиє авто в сервісі** — підмінне авто на час ремонту власного. |

**S3. Problemy**

| Klucz | PL | UK |
|---|---|---|
| b2b.problems.title | Mniej aut na stanie, mniej problemów | Менше авто на балансі — менше клопоту |
| b2b.problems.1 | **Własna flota zamraża pieniądze i czas.** – Nie kupujesz auta, nie ubezpieczasz go, nie umawiasz serwisu ani wymiany opon. To wszystko jest w racie najmu na miesiące. | **Власний автопарк заморожує гроші й час.** — Ви не купуєте авто, не страхуєте його, не записуєтеся на сервіс і заміну шин. Усе це входить у щомісячний платіж за оренду. |
| b2b.problems.2 | **Sezonowe piki nie pasują do stałej floty.** – Dobierasz auta na tyle miesięcy, ile trwa sezon, i oddajesz je, gdy ruch spada. | **Сезонні піки не вкладаються в постійний автопарк.** — Ви берете авто на стільки місяців, скільки триває сезон, і повертаєте, коли попит спадає. |
| b2b.problems.3 | **Nowy pracownik potrzebuje auta od pierwszego dnia.** – Auto na miesiąc lub kilka, zanim zdecydujesz o długim finansowaniu. | **Новому працівникові авто потрібне з першого дня.** — Авто на місяць або кілька, поки ви не ухвалите рішення про довгострокове фінансування. |
| b2b.problems.4 | **Firmowe auto w naprawie wyłącza człowieka z pracy.** – Wynajmiesz zastępstwo na dni lub tygodnie. | **Службове авто в ремонті — працівник без колес.** — Ви орендуєте заміну на дні чи тижні. |
| b2b.problems.5 [DO POTWIERDZENIA ostatniej części] | **Księgowość chce porządku w dokumentach.** – Faktura VAT do każdego wynajmu, przelew dla firm, a na życzenie jedna faktura za kilka wynajmów. | **Бухгалтерія хоче порядку в документах.** — Фактура VAT за кожну оренду, переказ для компаній, а на запит — одна фактура за кілька оренд. |
| b2b.problems.6 | **Każda sprawa idzie przez inną osobę.** – Jedna infolinia, jedno konto firmy z historią rezerwacji i płatności. | **Кожне питання — через іншу людину.** — Одна гаряча лінія, один акаунт компанії з історією бронювань і платежів. |
| b2b.problems.6.optional (jeśli potwierdzone) | i stały opiekun Twojej firmy. | і постійний менеджер вашої компанії. |

**S4. Scenariusze** (etykiety kart: Dla kogo / Jak działa / Co dostajesz → Для кого / Як це працює / Що ви отримуєте)

| Klucz | PL | UK |
|---|---|---|
| b2b.scenarios.title | Wybierz sposób, który pasuje do Twojej pracy | Виберіть формат, який пасує вашій роботі |
| b2b.sc1.title | Na projekt lub delegację (na dni) | На проєкт чи відрядження (подобово) |
| b2b.sc1.who | zespoły w podróży, eventy, krótkie kontrakty. | команди у відрядженнях, події, короткі контракти. |
| b2b.sc1.how | rezerwujesz online lub przez infolinię, odbierasz w punkcie, na lotnisku albo pod adresem. | бронюєте онлайн або через гарячу лінію, забираєте авто в пункті, в аеропорту чи за адресою. |
| b2b.sc1.get | cena za dobę maleje z długością wynajmu, bez limitu kilometrów, faktura VAT. | що довша оренда, то нижча ціна за добу; без ліміту пробігу; фактура VAT. |
| b2b.sc2.title | Na miesiące zamiast leasingu | Оренда на місяці замість лізингу |
| b2b.sc2.who | firmy, które chcą stałego kosztu bez zakupu i odsprzedaży auta. | компанії, яким потрібні сталі витрати без купівлі й перепродажу авто. |
| b2b.sc2.how | wybierasz klasę auta, liczbę miesięcy (1–36) i limit kilometrów (1000–6000 km miesięcznie). | вибираєте клас авто, кількість місяців (1–36) і ліміт пробігу (1000–6000 км на місяць). |
| b2b.sc2.get | jedna rata z ubezpieczeniem OC i AC, serwisem, przeglądami, sezonową wymianą i przechowaniem opon. | один щомісячний платіж, що включає страхування OC і AC, сервіс, техогляди, сезонну заміну та зберігання шин. |
| b2b.sc3.title | Flota sezonowa | Сезонний автопарк |
| b2b.sc3.who | firmy z pikiem pracy w sezonie – budowa, logistyka, sprzedaż w terenie. | компанії з піком роботи в сезон — будівництво, логістика, виїзні продажі. |
| b2b.sc3.how | zapytanie o kilka aut na konkretne miesiące; potwierdzamy dostępność klas i miejsca odbioru. | запит на кілька авто на конкретні місяці; ми підтверджуємо наявність класів і місце отримання. |
| b2b.sc3.get | auta na czas sezonu, jedna osoba kontaktowa po stronie firmy (reprezentant), upoważnieni kierowcy. | авто на час сезону, одна контактна особа з боку компанії (представник), уповноважені водії. |
| b2b.sc4.title | Auta dostawcze i busy | Вантажні авто й мікроавтобуси |
| b2b.sc4.who | budowa, przeprowadzki biur, eventy, serwis w terenie. | будівництво, переїзди офісів, події, виїзний сервіс. |
| b2b.sc4.how | na dni albo na miesiące, jak auta osobowe. | подобово або на місяці, як і легкові авто. |
| b2b.sc4.get | auta dostawcze i busy do 9 osób z tymi samymi zasadami ochrony i rozliczeń. | вантажні авто й мікроавтобуси до 9 місць за тими самими правилами захисту та розрахунків. |
| b2b.sc5.title | Auto zastępcze dla Twojej firmy | Підмінне авто для вашої компанії |
| b2b.sc5.who | firmy, których auto stoi w serwisie lub po szkodzie. | компанії, чиє авто в сервісі або після пошкодження. |
| b2b.sc5.how | wynajem na dni lub tygodnie, z możliwością przedłużenia (co najmniej 12 h przed końcem). | оренда на дні або тижні з можливістю продовження (не пізніше ніж за 12 год до завершення). |
| b2b.sc5.get | auto tej samej lub zbliżonej klasy, bez zakupu kolejnego samochodu. | авто того самого або подібного класу без купівлі ще одного автомобіля. |
| b2b.sc6.title | Auto dla nowego pracownika | Авто для нового працівника |
| b2b.sc6.who | HR i office managerowie. | HR та офіс-менеджери. |
| b2b.sc6.how [DO POTWIERDZENIA zmiana klasy] | wynajem na 1–3 miesiące, później przedłużenie albo zmiana klasy. | оренда на 1–3 місяці, потім продовження або зміна класу. |
| b2b.sc6.get | auto od pierwszego dnia pracy, bez decyzji o długim finansowaniu. | авто з першого робочого дня без рішення про довгострокове фінансування. |

**S5. Jak wygląda współpraca**

| Klucz | PL | UK |
|---|---|---|
| b2b.process.title | Od zapytania do kluczyków | Від запиту до ключів |
| b2b.process.1 | **Wysyłasz zapytanie** – Ile aut, jakich, na jak długo i gdzie. Wystarczy kilka pól. | **Ви надсилаєте запит** — скільки авто, яких, на який термін і де. Достатньо кількох полів. |
| b2b.process.2 [DO POTWIERDZENIA forma i czas] | **Dostajesz ofertę** – Klasy aut, stawki, limit kilometrów i warunki ochrony – na piśmie. | **Ви отримуєте пропозицію** — класи авто, ставки, ліміт пробігу й умови захисту — у письмовій формі. |
| b2b.process.3 | **Upoważniasz kierowców** – Pełnomocnictwo na naszym wzorze, podpisane kwalifikowanym podpisem elektronicznym lub zaufanym. Umowę możesz podpisać elektronicznie przed odbiorem. | **Ви уповноважуєте водіїв** — довіреність за нашим зразком, підписана кваліфікованим електронним підписом або podpis zaufany (довірений підпис). Договір можна підписати електронно ще до отримання авто. |
| b2b.process.4 | **Odbierasz auta** – W punkcie, na lotnisku albo pod adresem firmy. Wydanie trwa ok. 10–15 minut. | **Ви забираєте авто** — у пункті, в аеропорту або за адресою компанії. Видача триває близько 10–15 хвилин. |
| b2b.process.5 | **Rozliczamy się przejrzyście** – Faktura VAT, przelew; opłaty dodatkowe wynikają z [Standardowych Warunków Umowy]. | **Прозорі розрахунки** — фактура VAT, переказ; додаткові платежі визначені в [Стандартних умовах договору] (англійською мовою, `/en/documents/standard-terms-and-conditions`). |

**S6. Najem, leasing czy zakup**

| Klucz | PL | UK |
|---|---|---|
| b2b.compare.title | Najem, leasing czy zakup – uczciwie | Оренда, лізинг чи купівля — чесне порівняння |
| b2b.compare.lead | Każda forma ma sens w innej sytuacji. Porównujemy zasady, nie stawki – te zależą od auta i okresu. | Кожен варіант доречний у своїй ситуації. Ми порівнюємо умови, а не ставки — вони залежать від авто й терміну. |
| b2b.compare.col.rental | Najem na miesiące (MobiCars) | Оренда на місяці (MobiCars) |
| b2b.compare.col.leasing | Leasing | Лізинг |
| b2b.compare.col.purchase | Zakup | Купівля |
| b2b.compare.row.start | Opłata na start | Стартовий платіж |
| b2b.compare.start.rental [DO POTWIERDZENIA] | brak wpłaty własnej; zaliczka przy rezerwacji wg REG | без власного внеску; передоплата під час бронювання згідно з правилами бронювання |
| b2b.compare.start.leasing | zwykle wpłata własna | зазвичай власний внесок |
| b2b.compare.start.purchase | pełna cena albo kredyt | повна ціна або кредит |
| b2b.compare.row.term | Okres | Термін |
| b2b.compare.term.rental | od 1 do 36 miesięcy | від 1 до 36 місяців |
| b2b.compare.term.leasing | zwykle kilka lat | зазвичай кілька років |
| b2b.compare.term.purchase | bezterminowo | безстроково |
| b2b.compare.row.costs | Ubezpieczenie, serwis, opony | Страхування, сервіс, шини |
| b2b.compare.costs.rental | w racie | у щомісячному платежі |
| b2b.compare.costs.leasing | zwykle po stronie firmy, chyba że wykupisz pakiet | зазвичай на боці компанії, якщо не придбати пакет |
| b2b.compare.costs.purchase | po stronie firmy | на боці компанії |
| b2b.compare.row.value | Utrata wartości i sprzedaż auta | Втрата вартості та продаж авто |
| b2b.compare.value.rental | po naszej stronie | на нашому боці |
| b2b.compare.value.leasing | zależy od wykupu | залежить від викупу |
| b2b.compare.value.purchase | po stronie firmy | на боці компанії |
| b2b.compare.row.availability | Kiedy auto jest dostępne | Коли авто доступне |
| b2b.compare.availability.rental | z dostępnej floty, po potwierdzeniu rezerwacji | з наявного автопарку, після підтвердження бронювання |
| b2b.compare.availability.leasing | po dostawie nowego auta | після доставки нового авто |
| b2b.compare.availability.purchase | po zakupie | після купівлі |
| b2b.compare.row.model | Wybór modelu | Вибір моделі |
| b2b.compare.model.rental | klasa auta z naszej floty, model potwierdzany przed odbiorem | клас авто з нашого автопарку, модель підтверджуємо перед отриманням |
| b2b.compare.model.leasing | dowolna konfiguracja | будь-яка комплектація |
| b2b.compare.model.purchase | dowolny | будь-яка |
| b2b.compare.row.replacement | Auto zastępcze przy awarii | Підмінне авто в разі поломки |
| b2b.compare.replacement.rental | w Polsce, do 12 h, warunki zależą od pakietu ochrony | у Польщі, до 12 год, умови залежать від пакета захисту |
| b2b.compare.replacement.leasing | zależy od umowy | залежить від договору |
| b2b.compare.replacement.purchase | we własnym zakresie | власними силами |
| b2b.compare.row.bestFor | Dla kogo najlepiej | Кому підходить найкраще |
| b2b.compare.bestFor.rental | zmienne potrzeby, okres do 3 lat, brak chęci zarządzania autem | змінні потреби, термін до 3 років, без бажання займатися авто |
| b2b.compare.bestFor.leasing | stała potrzeba na lata, konkretny model | стала потреба на роки, конкретна модель |
| b2b.compare.bestFor.purchase | auto na wiele lat, własny serwis | авто на багато років, власний сервіс |
| b2b.compare.footnote | Skutki podatkowe (np. odliczenie VAT i limity kosztów dla aut osobowych) zależą od sytuacji firmy – omów je ze swoim księgowym. | Податкові наслідки (наприклад, відрахування VAT і ліміти витрат на легкові авто) залежать від ситуації компанії — обговоріть їх зі своїм бухгалтером. |

**S7. Flota**

| Klucz | PL | UK |
|---|---|---|
| b2b.fleet.title | Auta na każde zadanie | Авто для будь-якого завдання |
| b2b.fleet.lead | Rezerwujesz klasę auta – konkretny model potwierdzamy przed odbiorem. | Ви бронюєте клас авто — конкретну модель ми підтверджуємо перед отриманням. |
| b2b.fleet.priceMonthly | od {price} / mies. brutto | від {price} / міс. з ПДВ |
| b2b.fleet.priceDaily | od {price} / doba | від {price} / доба |
| b2b.fleet.net [DO POTWIERDZENIA] | netto na fakturze: {price} netto | у фактурі без ПДВ: {price} |
| b2b.fleet.cta | Zobacz całą flotę | Переглянути весь автопарк |

**S8. Zaufanie**

| Klucz | PL | UK |
|---|---|---|
| b2b.trust.title | Sprawdź nas, zanim podpiszesz | Перевірте нас, перш ніж підписати |
| b2b.trust.numbers | Ponad 30 lokalizacji w Polsce | Понад 30 локацій у Польщі |
| b2b.trust.documents → `/en/documents/regulations`, `/en/documents/standard-terms-and-conditions` | Regulamin rezerwacji i Standardowe Warunki Umowy są dostępne przed podpisaniem. | [Правила бронювання] і [Стандартні умови договору] доступні ще до підписання (англійською мовою). |
| b2b.trust.registry | MobiCars Sp. z o.o. Sp. k. · KRS 0000778001 · NIP 5272887600 · REGON 382886269 · ul. Górczewska 53, Warszawa | MobiCars Sp. z o.o. Sp. k. · KRS 0000778001 · NIP 5272887600 · REGON 382886269 · ul. Górczewska 53, Warszawa |
| b2b.trust.payments | Faktura VAT · przelew dla firm · płatności online przez Tpay | Фактура VAT · переказ для компаній · онлайн-оплата через Tpay |
| b2b.trust.protection | Każde auto z OC, AC, NNW i Assistance. Pakiet Premium: 0 zł udziału własnego. | Кожне авто має OC, AC, NNW та Assistance. Пакет Premium: 0 zł власної участі (франшизи). |
| b2b.trust.reviews | Opinie klientów z Google | Відгуки клієнтів із Google |
| b2b.trust.logos.title (opcjonalny blok) | Zaufali nam | Нам довіряють |

**S9. FAQ dla firm**

| Klucz | PL | UK |
|---|---|---|
| b2b.faq.title | Pytania firm | Запитання від компаній |
| b2b.faq.1.q | Czy wynajmujecie auta firmom z każdą formą prawną? | Чи здаєте ви авто компаніям будь-якої організаційно-правової форми? |
| b2b.faq.1.a | Tak, jednoosobowym działalnościom, spółkom i innym podmiotom z siedzibą w Polsce. | Так — ФОП (JDG), товариствам та іншим суб’єктам із зареєстрованим місцезнаходженням у Польщі. |
| b2b.faq.2.q | Kto może odebrać auto w imieniu firmy? | Хто може отримати авто від імені компанії? |
| b2b.faq.2.a [DO POTWIERDZENIA terminu 12 h] | Osoba reprezentująca firmę według KRS lub CEIDG albo kierowca upoważniony pełnomocnictwem na naszym wzorze, podpisanym kwalifikowanym podpisem elektronicznym lub podpisem zaufanym. Bez niego nie wydamy auta innej osobie. Pełnomocnictwo wyślij najpóźniej 12 h przed odbiorem. | Особа, яка представляє компанію згідно з KRS або CEIDG, або водій, уповноважений довіреністю за нашим зразком, підписаною кваліфікованим електронним підписом або podpis zaufany (довіреним підписом). Без довіреності ми не видамо авто іншій особі. Надішліть довіреність не пізніше ніж за 12 год до отримання. |
| b2b.faq.3.q | Czy dostanę fakturę VAT i czy mogę zapłacić przelewem? | Чи отримаю я фактуру VAT і чи можна оплатити переказом? |
| b2b.faq.3.a | Tak. Fakturę zaznaczasz w rezerwacji, a firmy mogą płacić przelewem. | Так. Фактуру ви позначаєте під час бронювання, а компанії можуть платити банківським переказом. |
| b2b.faq.3.a.optional (jeśli potwierdzone) | Na życzenie wystawimy jedną fakturę zbiorczą za wszystkie wynajmy w okresie rozliczeniowym. | На запит ми виставимо одну зведену фактуру за всі оренди в розрахунковому періоді. |
| b2b.faq.4.q | Czy firma płaci kaucję? | Чи платить компанія заставу? |
| b2b.faq.4.a | Nie. Wynajmujemy bez kaucji. | Ні. Ми здаємо авто без застави. |
| b2b.faq.5.q | Co obejmuje rata przy wynajmie na miesiące? | Що входить у щомісячний платіж за оренду на місяці? |
| b2b.faq.5.a [DO POTWIERDZENIA assistance] | Ubezpieczenie OC i AC, serwis i przeglądy, sezonową wymianę i przechowanie opon. Limit kilometrów wybierasz od 1000 do 6000 km miesięcznie; kilometry ponad limit są płatne według stawki w ofercie. | Страхування OC і AC, сервіс і техогляди, сезонна заміна та зберігання шин. Ліміт пробігу ви вибираєте від 1000 до 6000 км на місяць; кілометри понад ліміт оплачуються за ставкою з пропозиції. |
| b2b.faq.6.q | Co jeśli auto ulegnie awarii albo szkodzie? | Що робити, якщо авто зламається або буде пошкоджене? |
| b2b.faq.6.a | Zgłoś to od razu, najpóźniej w ciągu godziny. W Polsce zapewnimy auto zastępcze w ciągu 12 godzin – bezpłatnie lub za opłatą, zależnie od pakietu ochrony. Udział własny w szkodzie zależy od pakietu: w Premium wynosi 0 zł. | Повідомте нас одразу, не пізніше ніж протягом години. У Польщі ми надамо підмінне авто протягом 12 годин — безкоштовно або платно, залежно від пакета захисту. Власна участь у збитках залежить від пакета: у Premium вона становить 0 zł. |
| b2b.faq.7.q | Czy mogę przedłużyć wynajem albo zmienić auto? | Чи можна продовжити оренду або змінити авто? |
| b2b.faq.7.a [DO POTWIERDZENIA na miesiące] | Przedłużenie zgłoś co najmniej 12 godzin przed końcem najmu; zgoda zależy od dostępności auta, a dodatkowy okres opłacasz z góry. Zmiana na wyższą klasę jest możliwa za dopłatą, jeśli auto jest dostępne. | Про продовження повідомте щонайменше за 12 годин до завершення оренди; погодження залежить від наявності авто, а додатковий період оплачується наперед. Перехід на вищий клас можливий за доплату, якщо авто є в наявності. |
| b2b.faq.8.q | Czy pracownicy mogą wyjechać autem za granicę? | Чи можуть працівники виїжджати на авто за кордон? |
| b2b.faq.8.a | Tak, po naszej zgodzie i za opłatą zależną od kraju; obowiązuje limit 400 km na dobę. Wyjazd do Rosji, Białorusi i Ukrainy jest zabroniony. | Так, за нашою згодою та за плату, що залежить від країни; діє ліміт 400 км на добу. Виїзд до Росії, Білорусі та України заборонено. |

Uwaga do faq.8.a: zakaz wjazdu do Ukrainy (SWU 20) dotyczy bezpośrednio odbiorców tej wersji — tekst musi zostać, nie łagodzić go. Zapisuję „Росії, Білорусі” wielką literą (norma słownikowa); w ukraińskich mediach częsta jest pisownia małą literą — decyzja redakcyjna.

**S10. Formularz** (etykiety interfejsu formularza są w kodzie: `i18n/business-form.ts`, obiekt `uk`; tu tylko treści CMS)

| Klucz | PL | UK |
|---|---|---|
| b2b.form.title | Zapytaj o ofertę dla firmy | Запитайте пропозицію для компанії |
| b2b.form.lead | Pięć pól wystarczy, żebyśmy przygotowali ofertę. Resztę możesz dopisać, jeśli chcesz. | П’яти полів достатньо, щоб ми підготували пропозицію. Решту можете додати за бажанням. |
| b2b.form.gdprInfo [DO POTWIERDZENIA prawnie] | Wysyłając formularz, przekazujesz nam dane, abyśmy przygotowali ofertę. Administrator: MobiCars Sp. z o.o. Sp. k. Szczegóły i Twoje prawa: [Polityka prywatności]. | Надсилаючи форму, ви передаєте нам дані, щоб ми підготували пропозицію. Адміністратор даних: MobiCars Sp. z o.o. Sp. k. Деталі та ваші права: [Політика конфіденційності] (англійською мовою, `/en/documents/privacy-policy`). |
| b2b.form.marketingConsent | Chcę dostawać informacje o ofertach MobiCars dla firm (opcjonalnie). | Хочу отримувати інформацію про пропозиції MobiCars для бізнесу (необов’язково). |

**S11. Po wysłaniu**

| Klucz | PL | UK |
|---|---|---|
| b2b.success.title | Dziękujemy, zapytanie dotarło | Дякуємо, запит отримано |
| b2b.success.text [DO POTWIERDZENIA czas] | Przygotujemy ofertę dla {firma} i wyślemy ją na {email}. Odezwiemy się w godzinach pracy infolinii: pn–pt 7:00–20:00, sob 8:00–20:00, nd 12:00–20:00. | Ми підготуємо пропозицію для {company} і надішлемо її на {email}. Зв’яжемося з вами в години роботи гарячої лінії: пн–пт 7:00–20:00, сб 8:00–20:00, нд 12:00–20:00. |
| b2b.success.nextTitle | Co możesz zrobić już teraz: | Що можна зробити вже зараз: |
| b2b.success.next.poa | Pobierz [wzór pełnomocnictwa dla kierowców] | Завантажте [Pełnomocnictwo — зразок довіреності для водіїв] (польською мовою, `/pl/dokumenty/pelnomocnictwo-mobicars`) |
| b2b.success.next.swu | Przeczytaj [Standardowe Warunki Umowy] | Прочитайте [Стандартні умови договору] (англійською мовою, `/en/documents/standard-terms-and-conditions`) |
| b2b.success.next.book | Potrzebujesz auta od razu? [Zarezerwuj online] | Авто потрібне одразу? [Забронювати онлайн] |

**S12. Końcowe CTA**

| Klucz | PL | UK |
|---|---|---|
| b2b.cta.title | Policzmy, ile aut naprawdę potrzebujesz | Порахуймо, скільки авто вам справді потрібно |
| b2b.cta.lead | Opisz zadanie – zaproponujemy klasy aut, okres i limit kilometrów. | Опишіть завдання — ми запропонуємо класи авто, термін і ліміт пробігу. |
| b2b.cta.primary | Zapytaj o ofertę | Запитати пропозицію |
| b2b.cta.secondary | Zadzwoń: +48 881 328 328 | Зателефонувати: +48 881 328 328 |

---

## Otwarte kwestie specyficzne dla UK

1. **Kaucja dla cudzoziemców** — decyzja klienta: „без застави” bez warunku. Sygnał ryzyka do odnotowania: REG 6.3a przewiduje kaucję przy braku polskiego obywatelstwa lub stałego pobytu, co dotyczy dużej części odbiorców wersji UK (copy-2.md 1.1).
2. **Zakaz wjazdu do Ukrainy** (SWU 20) — warto pokazać go też w kroku „Wyjazd za granicę” w rezerwacji; dla tej grupy klientów to istotne pytanie przed rezerwacją.
3. **Dokumenty prawne** — Regulamin rezerwacji, SWU, Polityka prywatności i cookies linkowane do `/en/documents/...` „(англійською мовою)”; po polsku tylko Pełnomocnictwo. Gdy powstaną wersje UK, zmienić linki i usunąć dopiski.
4. **Slug strony** „Dla firm” w UK — propozycja `dlya-biznesu`.
