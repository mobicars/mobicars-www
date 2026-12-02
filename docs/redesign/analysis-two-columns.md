# Two columns (`sections.split`) — analiza (bez implementacji)

Stan: Strapi 5.62.0, strefa `sections` na Page (hero, features, text, variant-label).

## Rekomendacja
Jeden płaski komponent `sections.split` („Two columns”): zdjęcie, nagłówek (badge, title, text), ctas na jednym poziomie; enum `content` (text | features | faq) pokazuje przez `conditions.visible` pole `body`, `features` albo `faqs`. Bez nowych komponentów treści (reużycie `parts.feature-item`, `elements.faq-item`). Na froncie reużycie `SectionShell`, `SectionHeading`, `InlineItem`/`palette` z features.tsx, `Body` z text.tsx, `FaqList` + JSON-LD z blocks/faq.tsx.

## 1. Ograniczenia Strapi 5 (sprawdzone w node_modules/@strapi)
- Komponent nie może mieć dynamic zone (`content-type-builder/.../validation/component.js`: VALID_TYPES = DEFAULT_TYPES + component + customField; `dynamiczone` tylko w content-type).
- Pole `component` = jeden UID; repeatable = lista jednego typu, nie unia. Polimorfizm tylko w dynamic zone → „dwa sloty z różnymi `columns.*`” odpada.
- `MAX_COMPONENT_DEPTH = 6` (admin/constants.js).
- `conditions.visible` działa też na polach typu component; liczone względem bezpośredniego rodzica (InputRenderer.js `getDirectParent`) → enum i pola zależne na tym samym poziomie. Ukrycie nie kasuje danych. Niezweryfikowane, czy `required` pomija ukryte pola → bez `required` na polach warunkowych, minimum pilnuje parser.
- GraphQL: depthLimit 10, ścieżka page → sections → split → faqs → category = 5. Aliasy tylko dla pól na `ComponentSectionsSplit` kolidujących w unii (title, width, spacing).
- Każdy poziom zagnieżdżenia = kolejne pudełko w content managerze i join w bazie (koszt CMS, nie przeglądarki).

## 2. Warianty
| | (a) jeden split + enum | (b) split-text / split-faq / split-features | (c) columns.* + 2 sloty | (d) osobna DZ |
|---|---|---|---|---|
| Redaktor | jedna pozycja, enum przełącza pola | 3+ pozycje na liście | niewykonalne jako unia | nie da się złączyć dwóch pozycji w rząd |
| Ryzyko błędów | średnie (dane ukrytej gałęzi, brak required) | niskie | wysokie | wysokie |
| Front | jeden Split.tsx | 3 komponenty na wspólnym shellu | jak (a) | – |
| Migracja | nowa kombinacja = wartość enumu + pole; zmiana typu = przełączenie | nowy komponent; zmiana typu = przepisanie sekcji | – | – |

Wniosek: (a), płasko.

## 3. Sekcja czy kolumna
- Sekcja: background, width, spacing, mediaSide, ratio, verticalAlign, badge/title/text, ctas.
- Wypadają: display carousel, variant (w pionie zawsze inline), headerAlign (zawsze start), textWidth, ustawienia per kolumna. Zostaje collapsible przy tekście.

## 4. Mobile, obraz, a11y, SEO
- < lg jedna kolumna, zdjęcie nad treścią (`order-first`, treść może być pierwsza w DOM). Zdjęcie `aspect-[4/3]` na telefonie, `4/5` lub `1/1` na desktopie, object-cover → CLS 0 (mierzyć 375 i 1280).
- next/image: sizes `(min-width:1024px) 50vw, 100vw` (≈42vw przy proporcjach 5/7), lazy, bez priority (LCP = hero), quality 60–75.
- Plakietka: prawdziwy tekst w HTML, absolutnie, białe tło (kontrast). Alt z Media Library; drugie zdjęcie kolażu `alt=""`.
- Nagłówki: title `<h2>`, elementy/pytania `<h3>` (bez tytułu `<h2>`); CKEditor jak w text.tsx.
- FAQ: reużyć `blocks/faq-list.tsx` (React Aria Disclosure, `hidden="until-found"`). JSON-LD FAQPage z flagą `structuredData`, jeden blok FAQPage na stronę. Rich results FAQ Google pokazuje dziś głównie serwisom rządowym/medycznym — higiena danych, nie zysk.

## 5. Proponowany schemat
```
image          media images, required
imageSecond    media images             visible: imageStyle == collage
imageStyle     enum rounded|collage     default rounded
statValue      string max 12  ("1000+")
statLabel      string max 40            visible: statValue != ""
badge          string max 40
title          string max 100
text           text max 300
content        enum text|features|faq   default text, required
body           CKEditor mobicarsContent visible: content == text
collapsible    boolean                  visible: content == text
features       repeatable parts.feature-item max 6  visible: content == features
faqs           repeatable elements.faq-item max 10     visible: content == faq
structuredData boolean default true     visible: content == faq
ctas           repeatable elements.cta max 2
mediaSide      enum start|end           default start
ratio          enum even|media-narrow|media-wide  default even
verticalAlign  enum center|start        default center
background     parts.background
width          enum full|boxed|contained
spacing        enum small|medium|large
```
Parser `parseSplitSection` czyta tylko gałąź z `content`. Aliasy GraphQL: splitTitle, splitWidth, splitSpacing; nazwy `features`/`faqs` zamiast `items`.

## Pytania do właściciela
1. Na start text, features, faq — czy też stats albo checklista bez ikon?
2. Zdjęcie na telefonie zawsze nad treścią?
3. Kolaż na telefonie: oba zdjęcia czy tylko pierwsze?
4. Plakietka: liczba + podpis, czy też ikona / gwiazdki?
5. Proporcje kolumn: wybór redaktora czy stałe 50/50?
6. JSON-LD z kolumny FAQ, gdy na stronie jest też osobna sekcja FAQ?
7. Wideo zamiast zdjęcia? (propozycja: nie)
