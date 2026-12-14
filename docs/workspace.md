# Workspace

MobiCars is three repositories, cloned side by side in one folder (on the current computer `~/Repo/mobicars/`):

| Repository | What | Deploys |
| --- | --- | --- |
| `mobicars-www` | The new site (Next.js 16, React 19). | Vercel, on every push to `main`. |
| `mobicars-cms` | Strapi 5, shared by both sites. | GitHub Actions → `deploy.sh` on the hosting, on every push to `main`. See `mobicars-cms/docs/operations.md`. |
| `mobicars-pl` | The old site, live on mobicars.pl until the domain moves. Being retired. | Vercel. See `mobicars-pl/docs/SUNSET.md`. |

Nothing important lives outside the repositories except the `.env` files.

## A new computer

1. **SSH.** The remotes use the host alias `github-mobicars` (`git@github-mobicars:mobicars/<repo>.git`). Add it to `~/.ssh/config` with the key that has access to the `mobicars` organisation:

   ```
   Host github-mobicars
     HostName github.com
     IdentityFile ~/.ssh/<your key>
     IdentitiesOnly yes
   ```

2. **Clone** the three repositories into one folder: `mobicars-www`, `mobicars-cms`, and `mobicars` as `mobicars-pl`.
3. **Node 24** (`.nvmrc` and `engines` in all three repositories: 24.24.0). Use nvm, fnm or Volta.
4. **`.env` files.** Each repository has a `.env.example` with the variable names. The values are in the password manager and in the Vercel and hosting settings, never in git. Copy them over securely; do not send them by chat or e-mail.
5. **Install:** `npm install` in each repository.
6. **Local Strapi data.** Local Strapi uses SQLite in `mobicars-cms/.tmp/data.db`, which is not in git. Pull it from production with Strapi's transfer (content, media and settings; works from MySQL to SQLite):
   - In the production admin: Settings → Transfer tokens → create a "Pull" token (short lifetime).
   - In mobicars-cms, with local Strapi stopped: `npx strapi transfer --from https://strapi-cms.mobicars.pl/admin`. It asks for the token; type it in yourself, never into a chat. It replaces the whole local database: on a computer with local work, copy `.tmp/data.db` aside first.
   - Admin users and API tokens are not transferred: create a local admin on first start (`/admin`) and a local API token for `STRAPI_KEY` in mobicars-www's `.env`.
   - Delete the transfer token in the production admin afterwards.

## Local servers

| Command | Port | Notes |
| --- | --- | --- |
| `npm run develop` in mobicars-cms | 1337 | Admin at `/admin`. |
| `npm run dev` in mobicars-www | 3000 | `CACHE_ENABLED=false` shows unpublished CMS drafts too ("Tryb podglądu treści"). |
| `CACHE_ENABLED=true npm run build && npm start` in mobicars-www | 3000 | Production-like, for Lighthouse and CLS measurements. |
| `npx next dev -p 3100` in mobicars-pl | 3100 | The old site's dev server asks for basic auth. |

Port 1337 is also the default of other Strapi projects on the same computer (bioinmed). A `401` from Strapi ("Strapi rejected the API token") while building mobicars-www may mean another project's Strapi holds the port: stop it and start mobicars-cms before you make a new token.

For Claude Code's preview pane, put this in `.claude/launch.json` in the folder that holds the three repositories:

```json
{
  "version": "0.0.1",
  "configurations": [
    { "name": "www", "runtimeExecutable": "npm", "runtimeArgs": ["--prefix", "mobicars-www", "run", "dev"], "port": 3000 },
    { "name": "www-running", "url": "http://localhost:3000" },
    { "name": "cms", "runtimeExecutable": "npm", "runtimeArgs": ["--prefix", "mobicars-cms", "run", "develop"], "port": 1337 },
    { "name": "pl-dev", "runtimeExecutable": "npx", "runtimeArgs": ["--prefix", "mobicars-pl", "next", "dev", "mobicars-pl", "-p", "3100"], "port": 3100 }
  ]
}
```

## Checks before a commit

`npm test`, `npx tsc --noEmit`, `npm run lint` in mobicars-www. Layout changes: look at 375 px and 1280 px (ADR 0009).
