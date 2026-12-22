<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Interactive UI: React Aria first

Build buttons, choices, cards to pick, lists, fields, dialogs, tooltips and disclosures with `react-aria-components` first. Write a control by hand only when React Aria has nothing for it, and say why in a comment. Which component fits which case, and the rules learned in this project, are in `.agents/skills/mobicars-react-aria/SKILL.md`.

## Working on MobiCars

The rules below apply to every session in this repository; the decisions behind them are in `docs/adr/`.

- **Language.** Talk to the user in Polish. Code, comments, commit messages and docs in this repository are in English, except customer-facing copy.
- **Priorities, in order:** PageSpeed, SEO, mobile first (80–90% of traffic is phones), consistent design (ADR 0009). Judge each change at 375 px first; measure layout shift at 375 and 1280 px.
- **Content comes from Strapi or RentCarSoft**, nothing hard-coded (ADR 0002). Brand promises stay in the client's words (ADR 0001).
- **Booking and price logic** (`lib/reservation`, `lib/fleet`, `lib/rentcarsoft`) changes only with the user's approval.
- **Formatting.** There is no Prettier config; code is formatted by hand at about 140–160 columns. Never run Prettier over a whole file.
- **Next.js upgrades.** `next` and `eslint-config-next` are pinned to the same exact version (no `^`) and move together in one commit: `npm install --save-exact next@X` and `npm install --save-exact --save-dev eslint-config-next@X`. Before it, read the release and `node_modules/next/dist/docs/01-app/02-guides/upgrading/`; after it, `npm test`, `npx tsc --noEmit`, `npm run lint` and `npm run build`.
- **Every push to `main` deploys to production** (Vercel). Commit and push only when the user asks; one commit per change, never amend and force-push on `main`.
- **Commit messages** describe the change only: no `Co-Authored-By` lines and no mention of AI tools. The same goes for pull request descriptions.
- **Secrets.** Never print or commit values from `.env`; `.env.example` lists the names. Do not type passwords or paste tokens.
- **HTTP calls** from the shell: use `node -e "fetch(...)"` or the browser, not `curl`.
- **The CMS** is `../mobicars-cms` (Strapi 5) and has its own rules; the old site `../mobicars-pl` is being retired (`../mobicars-pl/docs/SUNSET.md`).

Where things are:

- `docs/how-to-start.md`: a new computer, step by step. `docs/workspace.md`: the details, the three repositories, local servers.
- `docs/adr/`: decisions. `docs/backlog.md`: agreed work not done yet.
- `docs/redesign/`: archive of the November 2026 redesign (copy, audits, translations).
- `lib/rentcarsoft/docs/`: the RentCarSoft bridge, API quirks, and the vendor spec in `spec/`.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
