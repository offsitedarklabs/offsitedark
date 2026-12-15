import { buildSearchIndex } from "@/lib/build-search-index";

export const dynamic = "force-static";

export function GET() {
  return Response.json(buildSearchIndex());
}
