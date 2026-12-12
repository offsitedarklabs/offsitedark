#!/usr/bin/env bun
/**
 * Behavior pin for article (centered) and index (left/right) routes.
 * Usage: bun scripts/pin-routes.mjs [baseUrl] [--write]
 * Default baseUrl: http://127.0.0.1:3010
 */
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "fs";
import { join } from "path";

const args = process.argv.slice(2);
const write = args.includes("--write");
const base =
  args.find((a) => !a.startsWith("-")) ?? "http://127.0.0.1:3010";

const BASELINE = join(process.cwd(), ".audit", "route-pin.json");

const ROUTES = [
  {
    path: "/research",
    kind: "index",
    must: ["RESEARCH", "md:grid-cols-[220px_1fr]", "vertical-label"],
  },
  {
    path: "/research?category=ai",
    kind: "index",
    must: ["RESEARCH", "md:grid-cols-[220px_1fr]", "/ ai"],
  },
  {
    path: "/research?category=not-a-category",
    kind: "index",
    must: ["RESEARCH", "/ all"],
  },
  {
    path: "/signals",
    kind: "index",
    must: ["SIGNALS", "vertical-label"],
  },
  {
    path: "/greps",
    kind: "index",
    must: ["GREPS", "vertical-label"],
  },
  {
    path: "/tools",
    kind: "index",
    must: ["TOOLS"],
  },
  {
    path: "/research/cacti-4http2root-stored-sqli-limit-rce",
    kind: "article",
    must: ["article-page", "article-sheet", "article-topbar", "article-title"],
  },
  {
    path: "/signals/acronis-backup-cpanel-plesk-info-disclosure-kev-cve-2026-87887",
    kind: "article",
    must: ["article-page", "article-sheet", "article-topbar", "article-title"],
  },
  {
    path: "/greps/ai-security-demo-poisoned",
    kind: "article",
    must: ["article-page", "article-sheet", "article-topbar", "article-title"],
  },
  {
    path: "/tools/nmap",
    kind: "article",
    must: ["article-page", "article-sheet", "article-topbar", "article-title"],
  },
];

function fingerprint(html, route) {
  const hits = {};
  for (const marker of route.must) {
    hits[marker] = html.includes(marker);
  }
  const title = (html.match(/<title[^>]*>([^<]*)<\/title>/i) ?? [])[1] ?? "";
  return {
    path: route.path,
    kind: route.kind,
    status: null,
    title,
    hits,
    ok: Object.values(hits).every(Boolean),
  };
}

async function fetchRoute(route) {
  const url = `${base}${route.path}`;
  const res = await fetch(url);
  const html = await res.text();
  const fp = fingerprint(html, route);
  fp.status = res.status;
  fp.ok = res.status === 200 && fp.ok;
  return fp;
}

const results = [];
for (const route of ROUTES) {
  results.push(await fetchRoute(route));
}

const report = {
  base,
  capturedAt: new Date().toISOString(),
  results,
  allOk: results.every((r) => r.ok),
};

if (write) {
  mkdirSync(join(process.cwd(), ".audit"), { recursive: true });
  writeFileSync(BASELINE, JSON.stringify(report, null, 2));
  console.log(`wrote ${BASELINE}`);
} else if (existsSync(BASELINE)) {
  const baseline = JSON.parse(readFileSync(BASELINE, "utf8"));
  let drift = 0;
  for (const now of results) {
    const was = baseline.results.find((r) => r.path === now.path);
    if (!was) {
      console.log(`NEW ${now.path}`);
      drift++;
      continue;
    }
    for (const marker of Object.keys(now.hits)) {
      if (was.hits[marker] !== now.hits[marker]) {
        console.log(
          `DRIFT ${now.path} ${marker}: was ${was.hits[marker]} now ${now.hits[marker]}`,
        );
        drift++;
      }
    }
    if (was.status !== now.status) {
      console.log(
        `DRIFT ${now.path} status: was ${was.status} now ${now.status}`,
      );
      drift++;
    }
  }
  if (drift === 0) console.log("PIN OK — no marker drift vs baseline");
  else {
    console.log(`PIN FAIL — ${drift} drift(s)`);
    process.exitCode = 1;
  }
} else {
  console.log("No baseline at .audit/route-pin.json — pass --write first");
  process.exitCode = 1;
}

for (const r of results) {
  const flags = Object.entries(r.hits)
    .map(([k, v]) => `${v ? "✓" : "✗"}${k}`)
    .join(" ");
  console.log(`${r.ok ? "OK" : "FAIL"} ${r.status} ${r.path} ${flags}`);
}

if (!report.allOk) process.exitCode = 1;
