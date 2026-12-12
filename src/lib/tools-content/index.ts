import { ENHANCED_CONTENT } from "./enhanced";
import { ENHANCED_KALI_CONTENT } from "./enhanced-kali";
import { RICH_CONTENT } from "./rich";
import type { ToolEnrichment } from "./types";

export type { ToolCommand, ToolEnrichment } from "./types";

const ENHANCED_MERGED: Record<string, ToolEnrichment> = {
  ...ENHANCED_CONTENT,
  ...ENHANCED_KALI_CONTENT,
};

export function getToolEnrichment(slug: string): ToolEnrichment | undefined {
  return RICH_CONTENT[slug] ?? ENHANCED_MERGED[slug];
}
