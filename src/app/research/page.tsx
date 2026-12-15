import { Suspense } from "react";

import { IndexHero } from "@/components/index-hero";
import {
  ResearchDirectory,
  ResearchDirectoryFromUrl,
} from "@/components/research-directory";
import { getResearchPosts } from "@/lib/content";
import { buildPageMetadata } from "@/lib/metadata";

export default function ResearchPage() {
  const posts = getResearchPosts().map((post) => ({
    type: post.type,
    slug: post.slug,
    title: post.title,
    date: post.date,
    category: post.category,
    wip: post.wip,
  }));

  return (
    <div>
      <IndexHero eyebrow="Archive" title="RESEARCH" />

      <Suspense fallback={<ResearchDirectory posts={posts} />}>
        <ResearchDirectoryFromUrl posts={posts} />
      </Suspense>
    </div>
  );
}

export const metadata = buildPageMetadata({
  title: "Research",
  description:
    "Original security research, malware analysis, reverse engineering, infrastructure, and AI security articles.",
  path: "/research",
});
