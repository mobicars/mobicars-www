# mobicars-www

The new MobiCars site: car rental by the day and by the month, fleet, locations, blog, client panel. Next.js 16 (App Router, React Server Components), Tailwind CSS 4, react-aria-components. Content from Strapi (`../mobicars-cms`), cars, prices and bookings from the RentCarSoft API (`lib/rentcarsoft`). Languages: pl, en, de, uk.

```bash
npm install
cp .env.example .env   # fill in the values
npm run dev            # http://localhost:3000
```

- Rules for working here: `AGENTS.md`.
- New computer, step by step: `docs/how-to-start.md`. Setting up a computer and the local servers in detail: `docs/workspace.md`.
- Decisions: `docs/adr/`. Agreed work not done yet: `docs/backlog.md`.
- RentCarSoft bridge and API notes: `lib/rentcarsoft/README.md`, `lib/rentcarsoft/docs/`.
- Strapi bridge: `lib/strapi/README.md`.
- Every push to `main` deploys to production on Vercel.
