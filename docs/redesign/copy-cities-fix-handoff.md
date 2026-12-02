# Poprawki treści miast i punktów – przekazanie (Worker A → Worker C)

2026-11-13. Kodu nie było, to są ustalenia do skryptu. Zadanie od koordynatora: poprawić treść 55 wpisów `city` i `local-page` według `copy-cities-audit.md` i `PLAN.md` („Treść stron miast i punktów lokalnych”). Kolejność: 1) kaucja K1–K13 i EN „deposit” → „advance payment”; 2) błędy faktów i sprzeczności z regulaminem; 3) niepotwierdzone obietnice (24/7, carsharing, pełne ubezpieczenie…); 4) kwoty; 5) szablony H1/title/description. Tytuły „od 79 zł” zostają. Dry-run pokazać koordynatorowi jako diff w `redesign/` przed `--apply`.

## Ustalenia z sesją Strapi

- Sesja Strapi nie edytuje wpisów `city` i `local-page`, dopóki ten skrypt trwa. Powiedz jej, że teraz to Ty je przejmujesz.
- Zmieniamy WYŁĄCZNIE nowe `blocks` i `seo` tych typów. Stare `components` (czyta je mobicars-pl) zostają nietknięte.
- Publikacja tylko tam, gdzie wersja robocza = opublikowana (porównanie jak w `mobicars-cms/scripts/migrate-places-to-blocks.js`, funkcja `strip` + `JSON.stringify`). W przeciwnym razie tylko draft i wpis na liście „nieopublikowane”.
- Dostęp: pełna instancja, Document Service. `const { createStrapi, compileStrapi } = require("@strapi/strapi"); const app = await createStrapi(await compileStrapi()).load();`, potem `app.documents("api::city.city" | "api::local-page.local-page").findMany/update/publish`, na końcu `app.destroy()`. Uruchamiać z `mobicars-cms` przy działającym `strapi develop` (`.tmp/data.db`). Przed `--apply` zrobić kopię `.tmp/data.db`.
- Format pól: po zmianie na CKEditor `content.body`, `media-text.body`, `faq-item.answer` (i `lead-form.consent`) to HTML (string). Dozwolone znaczniki (preset `mobicarsContent`): `<p>`, `<h2>`–`<h4>`, `<strong>`, `<i>`, `<u>`, `<s>`, `<ul>/<ol>/<li>`, `<a href>`, `<blockquote><p>`. Konwerter: `mobicars-cms/scripts/lib/blocks-to-html.js`.
- Tytuł: w `city` pole `title`, w `local-page` pole `Title` (wielka litera). H1 strony to `blocks.hero.title`.
- Już zrobione przez sesję Strapi: w 8 wpisach city EN „€19” w `seo` → „From PLN 79/day” (warsaw, wroclaw, warsaw-chopin-airport, krakow, warsaw-modlin-airport, wroclaw-copernicus-airport tylko description, krakow-balice-airport, legionowo). Kwoty w treści (C2–C13) nadal do poprawy.

## Spostrzeżenia

- **W14 (ucięte leady z „…”) najpewniej pochodzi z migracji, nie ze starej treści:** `migrate-places-to-blocks.js` ma `clip(text, max)`, które tnie tekst do limitu pola nagłówka sekcji i dodaje „…”. Pełny tekst jest w starych `components` – lepiej przenieść go do `body`, zamiast dopisywać zdania.
- Cytaty w audycie są skrócone („…”), więc reguły „znajdź → zamień” trzeba pisać na prawdziwym tekście z bazy. Proponowany przebieg: tryb `--dump` (wszystkie teksty `blocks` + `seo` per locale/slug do pliku), na tej podstawie reguły `{ id: "K1", where: { uid, locale, slug }, find, replace }`. Dry-run raportuje dla każdej reguły „trafiła / nie trafiła” i diff per wpis.
- Teksty są w zagnieżdżonych polach różnych bloków (hero: title, subtitle, badge, highlights; content/media-text: header.*, body; faq: header.*, items[].question/answer; features: title, items[].title/text). Najprościej przechodzić rekurencyjnie po stringach, pomijając klucze techniczne (`id`, `__component`, `documentId`, url, enumy).
