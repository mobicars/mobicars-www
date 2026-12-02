# Redesign – archiwum prac zespołu (13–16 listopada 2026)

Dokumenty zespołu agentów, który projektował nowy front (dyrektor kreatywny, tech lead, copywriter, QA, tłumacze, workerzy A–D). Przeniesione 2 grudnia 2026 z folderu `redesign/` obok repozytoriów, bez zmian w treści (z jednym wyjątkiem: prywatny e-mail w `qa-round1.md` zamaskowany).

**To materiał historyczny.** W tamtym czasie strefa stron w Strapi nazywała się `blocks`; 24 listopada 2026 treści przeniesiono do `sections` (`mobicars-cms/scripts/migrate-pages-to-sections.js`). Ścieżki plików, nazwy komponentów i część zaleceń są nieaktualne. Wiążące decyzje są spisane w `../adr/`; gdy archiwum się z nimi nie zgadza, wygrywa ADR.

## Co gdzie

| Plik | Zawartość |
| --- | --- |
| `PLAN.md` | Dziennik koordynatora: decyzje użytkownika, przydziały, status rund. Najpierw sekcje „DECYZJA UŻYTKOWNIKA” i „PRIORYTETY UŻYTKOWNIKA”. |
| `BRIEF.md`, `business-analysis.md`, `tech-lead.md`, `ux-direction.md` | Brief, analiza biznesowa, architektura, kierunek UX. |
| `copy.md`, `copy-2.md` | Copy homepage, headera, stopki, mikrocopy, FAQ; obietnice, kontakt, „Dla firm”. Dopisek na górze: obietnice zostają w brzmieniu klienta (ADR 0001). |
| `b2b.md` | Strona „Dla firm”: narracja i sekcje. |
| `copy-cities-audit.md`, `cities-copy-*.md` | Audyt i poprawki treści stron miast i punktów lokalnych. |
| `blog-copy-*.md` | Skan i poprawki 209 wpisów bloga. |
| `copy-menu-pages-audit.md`, `menu-pages-fixes-*.txt` | Audyt i poprawki 8 stron z menu. |
| `translations/` | Treści DE i UK do CMS, klucze do tłumaczenia, przeglądy tłumacza. |
| `rcs-analysis.md`, `reservation-client-feedback.md` | Analiza danych RentCarSoft i uwagi klienta do rezerwacji. |
| `seo-audit.md`, `redirects-map.md`, `url-check.md`, `tools/url-check.mjs` | SEO, mapa przekierowań starych adresów, kontrola URL. |
| `perf-baseline.md`, `hero-js-*.md` | Pomiary Lighthouse i ograniczanie JS na starcie. |
| `qa-round1.md`, `qa-round2.md` | Wyniki QA. |
| `component-catalog.md`, `analysis-*.md`, `page-pickup-point.md` | Katalog komponentów i analizy szczegółowe. |
| `archive/` | Projekt synchronizacji opinii z Google/Facebookiem – porzucony (ADR 0006). |
| `mail-preview-*.html` | Podglądy maili. |
