import { notFound } from "next/navigation";

import { ArticleLayout, ArticleTags } from "@/components/article-layout";
import { ToolDetailSections } from "@/components/tool-detail-sections";
import { buildPageMetadata } from "@/lib/metadata";
import {
  getAllToolSlugs,
  getCategoryLabel,
  getToolBySlug,
} from "@/lib/tools-registry";

export async function generateStaticParams() {
  return getAllToolSlugs().map((slug) => ({ slug }));
}

export const dynamicParams = false;

export default async function ToolDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  const categoryLabel = getCategoryLabel(tool.category);

  return (
    <ArticleLayout
      backHref="/tools"
      backLabel="Tools"
      category={categoryLabel}
      meta={[tool.category === "kali" && `Index · ${tool.kaliLetter}`]}
      footer={
        <>
          <ArticleTags tags={tool.tags ?? []} />
          {tool.externalHref && (
            <a
              href={tool.externalHref}
              target="_blank"
              rel="noopener noreferrer"
              className="article-source"
            >
              → official site
            </a>
          )}
        </>
      }
    >
      <h1 className="article-title article-title--accent">{tool.name}</h1>
      <div className="prose-lab min-w-0 max-w-full">
        <ToolDetailSections tool={tool} />
      </div>
    </ArticleLayout>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const tool = getToolBySlug((await params).slug);
  if (!tool) return {};
  const summary = tool.overview?.[0] ?? tool.description;
  return buildPageMetadata({
    title: tool.name,
    description: summary,
    path: `/tools/${tool.slug}`,
  });
}
