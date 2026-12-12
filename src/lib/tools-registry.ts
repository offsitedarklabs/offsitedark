import { getKaliTools } from "@/lib/kali-tools";
import { getToolEnrichment } from "@/lib/tools-content";
import type { ToolEnrichment } from "@/lib/tools-content";
import {
  EXTERNAL_LINKS,
  METASPLOIT_SECTION,
  POPULAR_TOOLS,
} from "@/lib/tools-data";

interface RegistryEntryBase {
  slug: string;
  name: string;
  description: string;
  externalHref?: string;
  tags?: string[];
}

type RegistryEntry =
  | (RegistryEntryBase & { category: "popular" | "link" })
  | (RegistryEntryBase & { category: "kali"; kaliLetter: string })
  | (RegistryEntryBase & {
      category: "metasploit";
      metasploit: typeof METASPLOIT_SECTION;
    });

export type RegistryTool = RegistryEntry & ToolEnrichment;

export type ToolCategory = RegistryTool["category"];

const CATEGORY_LABELS: Record<ToolCategory, string> = {
  popular: "Market",
  link: "Archives",
  kali: "Kali Linux",
  metasploit: "Framework",
};

export function getCategoryLabel(category: ToolCategory): string {
  return CATEGORY_LABELS[category];
}

export function slugifyToolName(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function buildRegistry(): Map<string, RegistryEntry> {
  const registry = new Map<string, RegistryEntry>();

  for (const tool of POPULAR_TOOLS) {
    const slug = slugifyToolName(tool.name);
    registry.set(slug, {
      slug,
      name: tool.name,
      description: tool.description,
      externalHref: tool.href,
      category: "popular",
      tags: tool.tags,
    });
  }

  for (const tool of EXTERNAL_LINKS) {
    const slug = slugifyToolName(tool.name);
    registry.set(slug, {
      slug,
      name: tool.name,
      description: tool.description,
      externalHref: tool.href,
      category: "link",
      tags: tool.tags,
    });
  }

  registry.set("metasploit", {
    slug: "metasploit",
    name: "Metasploit Framework",
    description: METASPLOIT_SECTION.overview,
    externalHref: METASPLOIT_SECTION.href,
    category: "metasploit",
    metasploit: METASPLOIT_SECTION,
  });

  const kali = getKaliTools();
  for (const cat of kali.categories) {
    for (const tool of cat.tools) {
      if (registry.has(tool.slug)) continue;
      registry.set(tool.slug, {
        slug: tool.slug,
        name: tool.name,
        description: tool.description,
        externalHref: tool.url,
        category: "kali",
        kaliLetter: cat.letter,
      });
    }
  }

  return registry;
}

let cachedRegistry: Map<string, RegistryEntry> | null = null;

function getRegistry(): Map<string, RegistryEntry> {
  cachedRegistry ??= buildRegistry();
  return cachedRegistry;
}

export function getAllToolSlugs(): string[] {
  return Array.from(getRegistry().keys());
}

export function getToolBySlug(slug: string): RegistryTool | undefined {
  const base = getRegistry().get(slug);
  if (!base) return undefined;
  const enrichment = getToolEnrichment(slug);
  return {
    ...base,
    ...enrichment,
  };
}

/** Lightweight listing shape for client-side index views (no enrichment payload). */
export type ToolListItem = Pick<
  RegistryTool,
  "slug" | "name" | "description" | "tags"
>;

export function getPopularToolListItems(): ToolListItem[] {
  return POPULAR_TOOLS.map((tool) => ({
    slug: slugifyToolName(tool.name),
    name: tool.name,
    description: tool.description,
    tags: tool.tags,
  }));
}

export function getExternalToolListItems(): ToolListItem[] {
  return EXTERNAL_LINKS.map((tool) => ({
    slug: slugifyToolName(tool.name),
    name: tool.name,
    description: tool.description,
    tags: tool.tags,
  }));
}

export function getAllToolSearchItems(): ToolListItem[] {
  return Array.from(getRegistry().values()).map((tool) => ({
    slug: tool.slug,
    name: tool.name,
    description: tool.description,
    tags: tool.tags,
  }));
}
