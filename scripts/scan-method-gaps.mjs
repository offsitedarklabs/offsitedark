#!/usr/bin/env bun
/**
 * Fail if known poteto methodology gaps remain in source.
 * Rerun after each unit and at the end of the methodology pass.
 */
import { readdirSync, readFileSync, statSync } from "fs";
import { join, relative } from "path";

const ROOT = join(process.cwd(), "src");

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, out);
    else if (/\.(ts|tsx|css)$/.test(name)) out.push(p);
  }
  return out;
}

const files = walk(ROOT);
const texts = new Map(
  files.map((f) => [relative(process.cwd(), f).replaceAll("\\", "/"), readFileSync(f, "utf8")]),
);

const gaps = [];

function has(path, re) {
  const t = texts.get(path);
  return t ? re.test(t) : false;
}

function count(re) {
  let n = 0;
  for (const t of texts.values()) {
    const m = t.match(re);
    if (m) n += m.length;
  }
  return n;
}

function findPaths(re) {
  return [...texts.keys()].filter((p) => re.test(texts.get(p)));
}

// C: dead back-nav beside ArticleLayout
if (count(/\.back-nav-link\b/) > 0) {
  gaps.push({
    id: "C-back-nav-css",
    kind: "dead-path",
    detail: ".back-nav-link still in source (no TSX callers expected)",
    files: findPaths(/\.back-nav-link\b/),
  });
}

// A: ToolCommand declared more than once
{
  const decls = findPaths(/export interface ToolCommand\b/);
  if (decls.length > 1) {
    gaps.push({
      id: "A-tool-command-dup",
      kind: "repeated-rule",
      detail: `ToolCommand interface in ${decls.length} files`,
      files: decls,
    });
  }
}

// A: index hero banner duplicated
{
  const heroes = findPaths(/bg-red px-4 py-6 md:px-8/);
  if (heroes.length > 1) {
    gaps.push({
      id: "A-index-hero-dup",
      kind: "repeated-rule",
      detail: `index red hero pattern in ${heroes.length} files`,
      files: heroes,
    });
  }
}

// B: draft? on public content types
if (has("src/lib/post.ts", /draft\?:/) || has("src/lib/grep.ts", /draft\?:/)) {
  gaps.push({
    id: "B-draft-on-public-type",
    kind: "illegal-state",
    detail: "draft? still on public Post/GrepPost after filter",
    files: ["src/lib/post.ts", "src/lib/grep.ts"].filter((p) =>
      has(p, /draft\?:/),
    ),
  });
}

// B: research category cast at page boundary
if (has("src/app/research/page.tsx", /as Category/)) {
  gaps.push({
    id: "B-research-category-cast",
    kind: "illegal-state",
    detail: "research page casts searchParams category without parse",
    files: ["src/app/research/page.tsx"],
  });
}

// B: flat RegistryTool with optional cross-category fields
if (
  has("src/lib/tools-registry.ts", /export interface RegistryTool/) &&
  has("src/lib/tools-registry.ts", /metasploit\?:/) &&
  has("src/lib/tools-registry.ts", /kaliLetter\?:/)
) {
  gaps.push({
    id: "B-registry-tool-flat",
    kind: "illegal-state",
    detail: "RegistryTool is a flat interface allowing cross-category fields",
    files: ["src/lib/tools-registry.ts"],
  });
}

// B: Post not discriminated (look for single interface with both wip and source)
if (
  has("src/lib/post.ts", /export interface Post\b/) &&
  has("src/lib/post.ts", /\bwip\?:/) &&
  has("src/lib/post.ts", /\bsource\?:/)
) {
  gaps.push({
    id: "B-post-undiscriminated",
    kind: "illegal-state",
    detail: "single Post interface mixes research wip and news source fields",
    files: ["src/lib/post.ts"],
  });
}

// B: RecordFacets allows score without band
{
  const t = texts.get("src/lib/record-facets.ts") ?? "";
  const independentlyNullable =
    /score: number \| null/.test(t) && /band: SeverityBand \| null/.test(t);
  const tied =
    /score: null;\s*band: null/.test(t) ||
    /\{[^}]*score: number;\s*band: SeverityBand/.test(t) ||
    /band: SeverityBand;\s*score: number/.test(t);
  if (independentlyNullable && !tied) {
    gaps.push({
      id: "B-facets-score-band",
      kind: "illegal-state",
      detail: "RecordFacets allows score without band",
      files: ["src/lib/record-facets.ts"],
    });
  }
}

// A: duplicated frontmatter normalize in content.ts (two readingTime callsites + two matter callsites is expected once shared; flag duplicate normalizeDate copies)
{
  const t = texts.get("src/lib/content.ts") ?? "";
  const matterReads = (t.match(/matter\(/g) ?? []).length;
  const normalizeDateDefs = (t.match(/function normalizeDate/g) ?? []).length;
  const normalizeTagsDefs = (t.match(/function normalizeTags/g) ?? []).length;
  // Gap is parallel full parsers without a shared mapFile helper.
  const mapHelpers = (t.match(/function (?:map|parse)[A-Za-z]*File|function readMarkdownDir|function loadMarkdownPosts/g) ?? []).length;
  if (matterReads >= 2 && mapHelpers === 0) {
    gaps.push({
      id: "A-content-parse-dup",
      kind: "repeated-rule",
      detail: `${matterReads} matter() parsers without shared markdown-dir loader`,
      files: ["src/lib/content.ts"],
    });
  }
  if (normalizeDateDefs > 1 || normalizeTagsDefs > 1) {
    gaps.push({
      id: "A-normalize-dup",
      kind: "repeated-rule",
      detail: "normalize helpers defined more than once",
      files: ["src/lib/content.ts"],
    });
  }
}

// C: MarkKey stack variant left beside strip-only callers
if (
  has("src/components/mark-key.tsx", /variant\s*=\s*["']stack["']|variant\?:\s*["']stack["']/) ||
  has("src/components/mark-key.tsx", /["']stack["']\s*\|\s*["']strip["']/) ||
  has("src/app/globals.css", /\.mark-key-label\b|\.mark-key-scale\b/)
) {
  gaps.push({
    id: "C-mark-key-stack",
    kind: "dead-path",
    detail: "MarkKey stack variant or its CSS still present beside strip-only use",
    files: findPaths(/mark-key-label|mark-key-scale|variant.*stack/),
  });
}

// C: contentTier computed but never read by UI
if (
  has("src/lib/tools-registry.ts", /contentTier/) ||
  has("src/lib/tools-content/index.ts", /getContentTier/) ||
  has("src/lib/tools-content/types.ts", /ToolContentTier/)
) {
  gaps.push({
    id: "C-content-tier-unread",
    kind: "dead-path",
    detail: "contentTier / getContentTier still present with no consumers",
    files: findPaths(/contentTier|getContentTier|ToolContentTier/),
  });
}

if (gaps.length === 0) {
  console.log("GAP SCAN OK — no tracked methodology gaps");
  process.exit(0);
}

console.log(`GAP SCAN FAIL — ${gaps.length} gap(s)`);
for (const g of gaps) {
  console.log(`- [${g.kind}] ${g.id}: ${g.detail}`);
  for (const f of g.files) console.log(`    ${f}`);
}
process.exit(1);
