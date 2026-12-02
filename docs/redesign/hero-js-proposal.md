# JS startowy strony głównej – propozycja odchudzenia (Worker A)

2026-11-13. Propozycja, nic nie jest wdrożone. Cel od koordynatora: −40 KB JS przy starcie (mobile), bez łamania zasady „React Aria first” i bez gorszego INP.

## Pomiar (fakty)

Metoda: build produkcyjny w izolowanej kopii z `productionBrowserSourceMaps`, skrypty startowe `/[lang]` (rootMainFiles + layout + page z manifestu klienta), bajty przypisane do pakietów z map źródeł. Skrypt: scratchpad Workera A (`attr.cjs`).

**Startowy JS strony głównej: ok. 255 KB gzip** (806 KB surowo, 17 plików).

| Część | gzip | Uwagi |
|---|---|---|
| Next.js + React (`next/compiled`, `next/client`, `next/shared`) | ~138 KB | framework, poza zasięgiem |
| React Aria (`react-aria` 46, `react-aria-components` 17, `react-stately` 7) | ~70 KB | szczegóły niżej |
| `@internationalized/date` | ~5 KB | daty wyszukiwarki |
| Kod aplikacji | ~35 KB | wyszukiwarka ~12 KB (picker, paski, sticky, schedule, search, storage), menu ~3, `fleet-browser` 3, `lead-form-fields` 3, `fleet-card` 2, inne |
| lucide-react | ~3 KB | |

React Aria na starcie: FocusScope, interakcje, overlays (`calculatePosition`, `useOverlayPosition`, `usePreventScroll`), kolekcje i selekcja (`Document`, `BaseCollection`, `CollectionBuilder`, `useSelectableCollection`, `ListKeyboardDelegate`, `SelectionManager`), `ListBox`, `Tabs`, `Modal`, `Popover`, `Checkbox`, autocomplete.

### Dwa ustalenia, które zmieniają rachunek

1. **Paczka trasy zawiera komponenty klienckie WSZYSTKICH bloków CMS**, także nieużytych na danej stronie: na stronie głównej ładują się `FleetBrowser` + `ChoiceChips` (katalog floty), `LeadFormFields` (Form, TextField, Checkbox/CheckboxGroup, TextArea), `ScenarioTabs` (Tabs), bo `components/blocks/blocks.tsx` importuje wszystkie bloki. **Sprawdzone prototypem:** `next/dynamic` bloków w komponencie serwerowym tego NIE zmienia (Next 16 / Turbopack – dokumentacja: „automatic code splitting is not supported” przy imporcie klienta z serwera; po buildzie te same moduły w HTML strony głównej). Dzielić trzeba po stronie klienta (`React.lazy` w małej klienckiej obudowie), tak jak już robimy z oknami wyszukiwarki.
2. **`dialog-parts.tsx` trzyma `OptionList` (ListBox) obok rzeczy potrzebnych od razu** (`WidgetModal`, `DialogActions`, `ConfirmQuestion`). ListBox jest potrzebny tylko w oknach (lazy), ale przez ten plik wchodzi do startu razem z kolekcjami i selekcją.

## Warianty

### (c) Higiena paczki – niskie ryzyko, moje pliki
- **c1.** `OptionList` z `dialog-parts.tsx` do osobnego modułu importowanego tylko przez ciała okien (już lazy). Szacunek: **−5 do −8 KB** gzip (ListBox + część kolekcji/selekcji, o ile nic innego na starcie ich nie trzyma – Tabs trzymają część selekcji).
- **c2.** Klienckie wyspy lazy dla bloków rzadkich: `LeadFormFields`, `FleetBrowser`(+`ChoiceChips`), `ScenarioTabs` – obudowa kliencka z `React.lazy` + `Suspense` (SSR renderuje pełny HTML, więc SEO i treść bez zmian; chunk ładuje się tylko na stronach z tym blokiem i hydratuje granicę po dociągnięciu). Szacunek: **−8 do −12 KB** gzip na każdej stronie bez tych bloków (w tym głównej).
- Razem **c ≈ −13 do −20 KB**.

### (a) Zakładki „Na dni / Na miesiące” jako natywne radio
- `<fieldset>` z dwoma `<input type="radio">` (wygląd zakładek CSS-em, `:has(:checked)`), stan w pickerze z `onChange`; panele bez RAC `TabPanel` (warunkowe renderowanie jak dziś).
- Zasada React Aria first: przełącznik terminu to w praktyce grupa radiowa; natywne radio jest dostępne bez JS i nie wymaga hooków – uzasadnienie w komentarzu (AGENTS.md wymaga). Alternatywa w zgodzie z regułą: RAC `RadioGroup` – ale ciągnie podobne zależności jak Tabs, więc zysk mniejszy.
- Szacunek sam: **−3 do −5 KB**; po c1/c2 (gdy Tabs zostaje ostatnim użytkownikiem kolekcji na starcie): **−8 do −10 KB**.
- Ryzyka: semantyka zmienia się z `tablist` na `radiogroup` (czytniki ogłoszą „przycisk radiowy 1 z 2” – poprawne dla przełącznika terminu); strzałki zmieniają wybór (natywne zachowanie radio); trzeba zachować `SelectionIndicator`-owy suwak jako CSS.

### (b) Cała wyszukiwarka hero jako wyspa hydratowana przy interakcji
- HTML formularza z serwera (już jest – fallback), JS pickera (+ `@internationalized/date`, Tabs/Modal) ładowany przy pierwszej interakcji ze stroną (jak okna dziś).
- Szacunek: **−25 do −30 KB** startu (kod pickera ~12, daty ~5, część RAC nieużywana przez nagłówek ~8–12).
- Ryzyka (wysokie):
  - INP pierwszego tapnięcia: jeśli pierwszą interakcją jest tapnięcie w pole, trzeba dociągnąć ~30 KB na wolnym 4G (~0,3–0,6 s) – łamie warunek „reakcja < 100 ms”, chyba że tapnięcie wyświetla od razu stan ładowania (HTML) i odtwarza akcję po hydracji – złożone.
  - Zapamiętane wyszukiwanie (localStorage), sticky search i domyślny punkt strony pokazują się dopiero po hydracji – na telefonie przeskok treści pola po pierwszym dotknięciu.
  - „Pokaż auta” przed hydracją: formularz musi działać jako zwykły GET na stronę rezerwacji (progressive enhancement) – do dopisania i przetestowania.
- Rekomendacja: dopiero po (c)+(a), jeśli wynik nadal poza celem.

## Rekomendacja

1. Najpierw **c1 + c2 + a**: łącznie **ok. −20 do −30 KB** gzip startu, niskie/średnie ryzyko, wszystko w moich plikach (plus `blocks/lead-form*`, `scenario-tabs` – sprawdzić właściciela). Wygląd bez zmian.
2. Pomiar; jeśli LCP/perf nadal poza celem – **(b)** jako osobne zadanie z prototypem i twardym testem INP.

Cel −40 KB osiągalny tylko z (b) albo z dodatkowym cięciem w nagłówku (menu: Sheet + Disclosure – RAC, ~site-wide).

## Plan testów

- Bundle: ten sam skrypt atrybucji przed/po (build w kopii), lista modułów RAC na starcie strony głównej, strony B2B (lead form), floty (katalog), strony z scenariuszami.
- Lighthouse mobile 3 przebiegi (mediana) na :3001: `/pl`, `/pl/flota`, strona B2B.
- INP (Puppeteer, CPU 4×, wolne 4G): pierwsze tapnięcie w pole miejsca, datę, przełącznik terminu, „Pokaż auta”; cel < 200 ms, reakcja wizualna < 100 ms.
- Dostępność: klawiatura (Tab/strzałki/Enter w przełączniku terminu i w polach), VoiceOver iOS + TalkBack (ogłoszenie grupy radiowej, fokus w oknach), `aria-*` bez zmian w oknach.
- Funkcje: zapamiętane wyszukiwanie, domyślny punkt strony (city/local-page), sticky search, błędy walidacji inline, lead form (wysłanie testowe na lokalnym), filtry floty (URL), zakładki scenariuszy.
- SEO: HTML z serwera bez zmian (te same treści i linki w katalogu floty i formularzach), JSON-LD bez zmian.
- Wizualnie: zrzuty 375 px i 1280 px przed/po (hero, katalog, B2B).
