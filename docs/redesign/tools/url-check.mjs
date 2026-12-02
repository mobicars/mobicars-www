#!/usr/bin/env node
// Checks every old mobicars.pl URL from redirects-map.md against the new front.
//
//   node redesign/tools/url-check.mjs [--base http://localhost:3001] [--sample 20] [--out redesign/url-check.md] [--strict-blog]
//
// For each URL: status, the Location of one redirect, the target's status, and
// whether the target is the one the map expects. Rules:
// - "= ten sam URL": 200 (a single 308 to a page that answers 200 is accepted
//   and noted, e.g. car slugs with dots);
// - a redirect row: 308 to exactly the expected path, and that path answers 200
//   (no second hop);
// - blog posts are "waiting for the route": reported, never counted as errors
//   (with `--strict-blog` they count like every other URL).
// At most 4 requests run at once. Read-only GETs, no cookies.

import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const args = Object.fromEntries(
  process.argv.slice(2).reduce((pairs, arg, index, all) => {
    if (arg.startsWith("--")) pairs.push([arg.slice(2), all[index + 1]?.startsWith("--") ? true : all[index + 1] ?? true]);
    return pairs;
  }, []),
);
const BASE = String(args.base ?? "http://localhost:3001").replace(/\/$/, "");
const MAP = resolve(here, "../redirects-map.md");
const OUT = resolve(process.cwd(), String(args.out ?? resolve(here, "../url-check.md")));
const SAMPLE = args.sample ? Number(args.sample) : null;
/** `--strict-blog`: the blog route exists, so blog URLs count like any other. */
const STRICT_BLOG = Boolean(args["strict-blog"]);
const CONCURRENCY = 4;
const TIMEOUT_MS = 30_000;

/** Who fixes a problem in each group (the redesign's sessions). */
const OWNERS = {
  "Strony CMS": "Strapi (treść/slug) · koordynator (proxy)",
  Flota: "Worker A (strony aut)",
  "Auta na miesiące": "Worker A (strony aut) · SEO (moduł przekierowań)",
  "Dodatki i akcesoria": "koordynator (decyzja 308/410) · SEO (moduł)",
  Blog: "Strapi / Worker B (trasa bloga)",
  "Miasta i lotniska": "Worker A (trasy miejsc) · Strapi (treść)",
  "Lokalne punkty": "Worker A (trasy miejsc) · Strapi (treść)",
  "Przekierowania dokładne": "SEO (moduł przekierowań) · koordynator (proxy)",
};

function parseMap(markdown) {
  const rows = [];
  let group = null;
  for (const line of markdown.split("\n")) {
    const heading = /^#{2,3} (.+?)(?: \(|$)/.exec(line);
    if (heading) {
      const name = heading[1].trim();
      group = Object.keys(OWNERS).find((key) => name.startsWith(key)) ?? null;
      continue;
    }
    const row = /^\| `([^`]+)` \| (.+?) \| (.+?) \|/.exec(line);
    if (!row || !group) continue;
    const [, source, target, type] = row;
    const same = target.startsWith("=");
    const expected = same ? null : /`([^`]+)`/.exec(target)?.[1] ?? null;
    rows.push({ group, source, expected, same, pendingRoute: type.includes("wymaga trasy") });
  }
  // The exact-redirect table repeats some sources from the full map; keep the first.
  const seen = new Set();
  return rows.filter((row) => (seen.has(row.source) ? false : seen.add(row.source)));
}

function toUrl(path) {
  return new URL(encodeURI(decodeURI(path)), BASE);
}

/** A path for comparing: decoded, without the origin, `?query` kept. */
function normalize(location) {
  const url = new URL(location, BASE);
  return decodeURIComponent(url.pathname) + url.search;
}

async function get(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(url, { redirect: "manual", signal: controller.signal, headers: { "user-agent": "mobicars-url-check" } });
    await response.body?.cancel();
    return { status: response.status, location: response.headers.get("location") };
  } catch (error) {
    return { status: 0, location: null, error: error.name };
  } finally {
    clearTimeout(timer);
  }
}

async function check(row) {
  const first = await get(toUrl(row.source));
  const result = { ...row, status: first.status, location: first.location ? normalize(first.location) : null, targetStatus: null, problem: null, note: null };
  const redirected = first.status >= 300 && first.status < 400;
  if (redirected && first.location) {
    result.targetStatus = (await get(new URL(first.location, BASE))).status;
  }

  if (first.status === 0) result.problem = `brak odpowiedzi (${first.error})`;
  else if (row.same) {
    if (first.status === 200) {
      // fine
    } else if (first.status === 308 && result.targetStatus === 200) {
      result.note = `308 → ${result.location}`;
    } else if (redirected) {
      result.problem = `${first.status} → ${result.location} → ${result.targetStatus}` + (first.status !== 308 ? " (nie 308)" : " (cel nie 200)");
    } else {
      result.problem = `${first.status}`;
    }
  } else {
    if (first.status !== 308) result.problem = redirected ? `${first.status} zamiast 308` : `${first.status}, oczekiwane 308 → ${row.expected}`;
    else if (result.location !== decodeURIComponent(row.expected)) result.problem = `308 → ${result.location}, oczekiwane ${row.expected}`;
    else if (result.targetStatus !== 200) result.problem = `cel ${result.targetStatus}` + (result.targetStatus >= 300 && result.targetStatus < 400 ? " (drugi skok)" : "");
  }
  // A blog post, or a correct redirect whose blog target is still 404: waits for the blog route, not an error yet.
  const blogTarget = /^\/(pl|en)\/blog\/[^/]+$/.test(row.expected ?? "") && result.problem?.startsWith("cel 404");
  const blog = !STRICT_BLOG && ((row.group === "Blog" && row.pendingRoute) || blogTarget);
  result.outcome = blog ? (result.problem ? "blog" : "blog-ok") : result.problem ? "problem" : "ok";
  return result;
}

async function pool(items, worker) {
  const results = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(CONCURRENCY, items.length) }, async () => {
      while (next < items.length) {
        const index = next++;
        results[index] = await worker(items[index]);
        if ((index + 1) % 50 === 0) process.stderr.write(`  ${index + 1}/${items.length}\n`);
      }
    }),
  );
  return results;
}

function report(results, startedAt) {
  const count = (outcome) => results.filter((r) => r.outcome === outcome).length;
  const problems = results.filter((r) => r.outcome === "problem");
  const blog = results.filter((r) => r.outcome === "blog" || r.outcome === "blog-ok");
  const byStatus = (list) =>
    Object.entries(list.reduce((acc, r) => ((acc[r.status] = (acc[r.status] ?? 0) + 1), acc), {}))
      .map(([status, n]) => `${status}: ${n}`)
      .join(", ");
  const groups = [...new Set(results.map((r) => r.group))];
  const lines = [
    "# Kontrola starych URL przed przełączeniem domeny",
    "",
    `Wygenerowane ${startedAt.toISOString().slice(0, 16).replace("T", " ")} UTC skryptem \`redesign/tools/url-check.mjs\` na \`${BASE}\`, ${results.length} URL z \`redirects-map.md\`${SAMPLE ? ` (próbka ${SAMPLE})` : ""}. Maks. ${CONCURRENCY} zapytania naraz, bez śledzenia przekierowań.`,
    "",
    `Reguły: URL „ten sam” → 200 (dopuszczalny jeden 308 na stronę 200, np. slug auta z kropką); przekierowanie → dokładnie 308 na oczekiwaną ścieżkę z mapy, a cel 200 (bez drugiego skoku). ${STRICT_BLOG ? "Blog liczony jak każdy inny URL (--strict-blog)." : "Wpisy bloga czekają na trasę – raportowane osobno, nie liczą się jako błąd."}`,
    "",
    "## Podsumowanie",
    "",
    `- **OK: ${count("ok")}**`,
    `- **Do poprawy: ${problems.length}**`,
    `- **Blog (oczekuje na trasę, sesja Strapi): ${blog.length}** – działa już ${count("blog-ok")}, statusy: ${byStatus(blog) || "—"}`,
    "",
    "| Grupa | URL | OK | Do poprawy | Blog (oczekuje) |",
    "|---|---|---|---|---|",
    ...groups.map((group) => {
      const list = results.filter((r) => r.group === group);
      const of = (o) => list.filter((r) => r.outcome === o).length;
      return `| ${group} | ${list.length} | ${of("ok") + of("blog-ok")} | ${of("problem")} | ${of("blog")} |`;
    }),
    "",
    "## Problemy",
    "",
  ];
  if (problems.length === 0) {
    lines.push("Brak.");
  } else {
    lines.push("| Stary URL | Wynik | Oczekiwane | Grupa | Właściciel |", "|---|---|---|---|---|");
    for (const r of problems) {
      lines.push(`| \`${r.source}\` | ${r.problem} | ${r.same ? "200 (ten sam URL)" : `308 → \`${r.expected}\``} | ${r.group} | ${OWNERS[r.group]} |`);
    }
  }
  const notes = results.filter((r) => r.note && r.outcome === "ok");
  if (notes.length > 0) {
    lines.push("", "## Uwagi (OK, jeden skok)", "", ...notes.map((r) => `- \`${r.source}\` – ${r.note}`));
  }
  return lines.join("\n") + "\n";
}

const startedAt = new Date();
let rows = parseMap(await readFile(MAP, "utf8"));
if (SAMPLE) {
  // A spread over every group rather than the first rows.
  const step = Math.max(1, Math.floor(rows.length / SAMPLE));
  rows = rows.filter((_, index) => index % step === 0).slice(0, SAMPLE);
}
process.stderr.write(`Checking ${rows.length} URLs on ${BASE}…\n`);
const results = await pool(rows, check);
await writeFile(OUT, report(results, startedAt));
const problems = results.filter((r) => r.outcome === "problem").length;
process.stderr.write(`Done: ${results.length} checked, ${problems} to fix. Report: ${OUT}\n`);
process.exitCode = problems > 0 ? 1 : 0;
