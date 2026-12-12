import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";

import {
  CATEGORIES,
  GREP_CATEGORIES,
  RESEARCH_CATEGORIES,
} from "./constants";
import type { GrepPost } from "./grep";
import type { NewsPost, ResearchPost } from "./post";

export type { ContentType, NewsPost, Post, ResearchPost } from "./post";
export type { GrepPost } from "./grep";
export { formatDate } from "./format";

const CONTENT_DIR = path.join(process.cwd(), "content");

type ContentDir = "blog" | "news" | "greps";

interface MarkdownFile {
  file: string;
  slug: string;
  data: Record<string, unknown>;
  content: string;
  readingMinutes: number;
}

function normalizeDate(raw: unknown): string {
  if (raw instanceof Date && !Number.isNaN(raw.getTime())) {
    return raw.toISOString().slice(0, 10);
  }
  return String(raw ?? "");
}

function normalizeTags(raw: unknown): string[] {
  return Array.isArray(raw) ? raw.map((tag) => String(tag)) : [];
}

function optionalString(raw: unknown): string | undefined {
  return typeof raw === "string" ? raw : undefined;
}

function optionalNumber(raw: unknown): number | undefined {
  return typeof raw === "number" ? raw : undefined;
}

function parseMember<T extends string>(
  allowed: readonly T[],
  raw: unknown,
  file: string,
): T {
  const match = allowed.find((value) => value === raw);
  if (match === undefined) {
    throw new Error(
      `${file}: category ${JSON.stringify(raw)} is not one of ${allowed.join(", ")}`,
    );
  }
  return match;
}

function byDateDesc(a: { date: string }, b: { date: string }) {
  return new Date(b.date).getTime() - new Date(a.date).getTime();
}

function loadMarkdownDir<T extends { date: string }>(
  dirName: ContentDir,
  mapFile: (file: MarkdownFile) => T,
): T[] {
  const dir = path.join(CONTENT_DIR, dirName);
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md") || f.endsWith(".mdx"))
    .flatMap((filename) => {
      const file = path.join(dirName, filename);
      const { data, content } = matter(
        fs.readFileSync(path.join(CONTENT_DIR, file), "utf8"),
      );
      if (data.draft === true) return [];
      return [
        mapFile({
          file,
          slug: optionalString(data.slug) ?? filename.replace(/\.mdx?$/, ""),
          data,
          content,
          readingMinutes: Math.ceil(readingTime(content).minutes),
        }),
      ];
    })
    .sort(byDateDesc);
}

function postFields({ slug, data, content, readingMinutes }: MarkdownFile) {
  return {
    title: String(data.title ?? ""),
    slug,
    date: normalizeDate(data.date),
    tags: normalizeTags(data.tags),
    excerpt: String(data.excerpt ?? ""),
    content,
    readingMinutes,
  };
}

function parseResearchFile(file: MarkdownFile): ResearchPost {
  return {
    ...postFields(file),
    type: "research",
    category: parseMember(RESEARCH_CATEGORIES, file.data.category, file.file),
    wip: file.data.wip === true,
  };
}

function parseNewsFile(file: MarkdownFile): NewsPost {
  return {
    ...postFields(file),
    type: "news",
    category: parseMember(CATEGORIES, file.data.category, file.file),
    source: optionalString(file.data.source),
    sourceUrl: optionalString(file.data.sourceUrl),
  };
}

function parseGrepFile(file: MarkdownFile): GrepPost {
  const { data } = file;
  const hfModelId = String(data.hfModelId ?? "");
  const hfPage = `https://huggingface.co/${hfModelId}`;
  return {
    ...postFields(file),
    type: "grep",
    category: parseMember(GREP_CATEGORIES, data.category, file.file),
    author: String(data.author ?? ""),
    hfModelId,
    hfUrl: optionalString(data.hfUrl) ?? hfPage,
    source: optionalString(data.source) ?? "Hugging Face",
    sourceUrl: optionalString(data.sourceUrl) ?? hfPage,
    downloads: optionalNumber(data.downloads),
    likes: optionalNumber(data.likes),
    pipelineTag: optionalString(data.pipelineTag),
    baseModel: optionalString(data.baseModel),
  };
}

export function getResearchPosts() {
  return loadMarkdownDir("blog", parseResearchFile);
}

export function getNewsPosts() {
  return loadMarkdownDir("news", parseNewsFile);
}

export function getAllPosts() {
  return [...getResearchPosts(), ...getNewsPosts()].sort(byDateDesc);
}

export function getResearchPostBySlug(slug: string) {
  return getResearchPosts().find((p) => p.slug === slug);
}

export function getNewsPostBySlug(slug: string) {
  return getNewsPosts().find((p) => p.slug === slug);
}

export function getLatestResearch(limit = 5) {
  return getResearchPosts().slice(0, limit);
}

export function getLatestNews(limit = 5) {
  return getNewsPosts().slice(0, limit);
}

export function getGrepPosts() {
  return loadMarkdownDir("greps", parseGrepFile);
}

export function getGrepPostBySlug(slug: string) {
  return getGrepPosts().find((p) => p.slug === slug);
}
