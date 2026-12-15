import { notFound } from "next/navigation";

import { ArticleLayout } from "@/components/article-layout";
import { Markdown } from "@/components/markdown";
import {
  formatDate,
  getResearchPostBySlug,
  getResearchPosts,
} from "@/lib/content";
import { buildPageMetadata } from "@/lib/metadata";

export async function generateStaticParams() {
  return getResearchPosts().map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getResearchPostBySlug(slug);
  if (!post) notFound();

  return (
    <ArticleLayout
      backHref="/research"
      backLabel="Research"
      category={post.category}
      meta={[
        formatDate(post.date),
        `${post.readingMinutes} min read`,
        post.wip && "WIP",
      ]}
    >
      {post.wip && (
        <div className="article-notice" role="status">
          <p className="article-notice-title">Work in progress</p>
          <p className="article-notice-body">
            This article is unfinished — content may change or be incomplete.
          </p>
        </div>
      )}
      <h1 className="article-title">{post.title}</h1>
      <p className="article-excerpt">{post.excerpt}</p>
      <Markdown content={post.content} />
    </ArticleLayout>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const post = getResearchPostBySlug((await params).slug);
  return post
    ? buildPageMetadata({
        title: post.title,
        description: post.excerpt,
        path: `/research/${post.slug}`,
        type: "article",
        publishedTime: post.date,
      })
    : {};
}
