import { notFound } from "next/navigation";

import { ArticleLayout, ArticleTags } from "@/components/article-layout";
import { Markdown } from "@/components/markdown";
import { MarkKey } from "@/components/mark-key";
import { SeverityMark } from "@/components/severity-mark";
import {
  formatDate,
  getNewsPostBySlug,
  getNewsPosts,
} from "@/lib/content";
import { buildPageMetadata } from "@/lib/metadata";
import { recordFacets } from "@/lib/record-facets";

export async function generateStaticParams() {
  return getNewsPosts().map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export default async function SignalsPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getNewsPostBySlug(slug);
  if (!post) notFound();
  const facets = recordFacets(post);

  return (
    <ArticleLayout
      backHref="/signals"
      backLabel="Signals"
      category={post.category}
      meta={[
        formatDate(post.date),
        `${post.readingMinutes} min read`,
        post.source,
      ]}
      footer={
        <>
          <ArticleTags tags={post.tags} />
          {post.sourceUrl && (
            <a
              href={post.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="article-source"
            >
              → Source
            </a>
          )}
        </>
      }
    >
      <h1 className="article-title">{post.title}</h1>
      <p className="article-excerpt">{post.excerpt}</p>
      {(facets.cve || facets.score != null || facets.status || facets.org) && (
        <dl className="record-facts">
          {facets.cve && (
            <div>
              <dt>Record</dt>
              <dd className="record-facts-id">{facets.cve}</dd>
            </div>
          )}
          {facets.score != null && (
            <div>
              <dt>Score</dt>
              <dd className="record-facts-value">
                <SeverityMark facets={facets} part="score" />
              </dd>
            </div>
          )}
          {facets.status && (
            <div>
              <dt>Status</dt>
              <dd className="record-facts-value">
                <SeverityMark facets={facets} part="status" />
                <span>
                  {facets.status === "kev"
                    ? "On the CISA catalog"
                    : facets.status === "not-kev"
                      ? "Checked, not listed"
                      : "Not stated in this record"}
                </span>
              </dd>
            </div>
          )}
          {facets.org && (
            <div>
              <dt>Organization</dt>
              <dd>{facets.org}</dd>
            </div>
          )}
        </dl>
      )}
      <MarkKey />
      <Markdown content={post.content} />
    </ArticleLayout>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const post = getNewsPostBySlug((await params).slug);
  return post
    ? buildPageMetadata({
        title: post.title,
        description: post.excerpt,
        path: `/signals/${post.slug}`,
        type: "article",
        publishedTime: post.date,
      })
    : {};
}
