# How to start

The short path from a new computer to working on MobiCars. Details and the reasons behind each step: `workspace.md`. Nothing here holds a secret; the values are in the password manager.

## 1. SSH

A key with access to the `mobicars` GitHub organisation, and in `~/.ssh/config`:

```
Host github-mobicars
  HostName github.com
  IdentityFile ~/.ssh/<your key>
  IdentitiesOnly yes
```

## 2. Repositories

```bash
mkdir -p ~/Repo/mobicars && cd ~/Repo/mobicars
git clone git@github-mobicars:mobicars/mobicars-www.git
git clone git@github-mobicars:mobicars/mobicars-cms.git
git clone git@github-mobicars:mobicars/mobicars.git mobicars-pl
```

## 3. Node and packages

```bash
nvm install 24.21.0
cd ~/Repo/mobicars/mobicars-www && npm install
cd ~/Repo/mobicars/mobicars-cms && npm install
cd ~/Repo/mobicars/mobicars-pl && npm install
```

## 4. `.env` files

Each repository has `.env.example` with the variable names. Copy the values from the password manager (or Vercel and the hosting settings); never through a chat or e-mail.

## 5. Local CMS data

1. Production admin (https://strapi-cms.mobicars.pl/admin): Settings → Transfer tokens → a new "Pull" token, short lifetime.
2. With local Strapi stopped:

   ```bash
   cd ~/Repo/mobicars/mobicars-cms && npx strapi transfer --from https://strapi-cms.mobicars.pl/admin
   ```

   Type the token in yourself when asked.
3. Start the CMS (`npm run develop`), create a local admin at http://localhost:1337/admin, then Settings → API Tokens → a Read-only token. Put it in `mobicars-www/.env` as `STRAPI_KEY`.
4. Delete the transfer token in the production admin.

If a build later says "Strapi rejected the API token", check that port 1337 is mobicars-cms and not another project's Strapi.

## 6. Check that it works

```bash
cd ~/Repo/mobicars/mobicars-www
npm test && npx tsc --noEmit && npm run lint
CACHE_ENABLED=true npm run build
npm run dev
```

http://localhost:3000/pl shows the site with content from the local CMS.

## 7. First prompt for Claude Code

Open a session in `~/Repo/mobicars` and start with, for example:

> Przeczytaj AGENTS.md i docs/backlog.md w mobicars-www oraz AGENTS.md w mobicars-cms. Zacznij od „Real 404 on Vercel” (ADR 0014).

The working rules (Polish in conversation, commit and push only on request, no `curl`, React Aria first, measure at 375 and 1280 px) are in each repository's `AGENTS.md`, so the `~/.claude` folder does not need to move.

## State on 8 December 2026

- Next.js 16.5.1, Strapi 5.65.0: both the latest releases.
- Open work, first item: a real 404 for unknown CMS and blog paths on Vercel (`docs/adr/0014-real-404-from-proxy.md`, `docs/backlog.md`).
- Not in git, on the old computer only: three data scripts in `mobicars-cms/scripts` (`create-home-redesign-page.js` and changes to `README.md` and `migrate-pages-to-sections.js`) and the local draft page `homepage-redesign`.
