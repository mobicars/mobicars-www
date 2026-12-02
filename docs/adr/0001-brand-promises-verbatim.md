# 0001. Brand promises stay in the client's words

- Status: Accepted
- Date: 13 November 2026

## Context

The copywriter proposed softer promises ("Zwykle bez kaucji", exceptions from the terms, removing the unsourced "9/10 klientów poleca"), because the terms (REG 6.3) allow a deposit in some cases.

## Decision

The promises MobiCars advertises with stay exactly as the client words them, in every language, with no "usually" or "as a rule":

- **Bez kaucji** ("no deposit", "ohne Kaution", "без застави"), with no exceptions, FAQ included.
- **Bez limitu kilometrów** (in Poland; abroad 400 km per day).
- **Ponad 30 lokalizacji** as fixed text; a count from RentCarSoft may be added, not substituted.
- **"9/10 klientów poleca"** stays where the client put it.
- A footnote the client had on the old site moves over 1:1; we add no new ones.
- The home page meta title keeps the client's fixed "od 79 zł" in all languages (not computed).

## Consequences

- Recommendations to the contrary in `../redesign/copy.md`, `copy-2.md` and the translations are void.
- The deposit amount RentCarSoft returns during a booking is transaction data and is still shown when it is set and above 0.
- Facts that the terms do not confirm ([DO POTWIERDZENIA]) are not published.
