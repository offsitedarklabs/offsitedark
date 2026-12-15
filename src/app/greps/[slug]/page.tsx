import { notFound } from "next/navigation";

import { ArticleLayout, ArticleTags } from "@/components/article-layout";
import { Markdown } from "@/components/markdown";
import {
  formatDate,
  getGrepPostBySlug,
  getGrepPosts,
} from "@/lib/content";
import { buildPageMetadata } from "@/lib/metadata";

export async function generateStaticParams() {
  return getGrepPosts().map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export default async function GrepPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getGrepPostBySlug(slug);
  if (!post) notFound();

  return (
    <ArticleLayout
      backHref="/greps"
      backLabel="Greps"
      category={post.category}
      meta={[
        formatDate(post.date),
        `${post.readingMinutes} min read`,
        `Uploaded by ${post.author}`,
      ]}
      footer={
        <>
          <ArticleTags tags={post.tags} />
          <div className="article-links">
            <a
              href={post.hfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="article-source"
            >
              → Hugging Face
            </a>
            {post.sourceUrl && post.sourceUrl !== post.hfUrl && (
              <a
                href={post.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="article-source"
              >
                → Source
              </a>
            )}
          </div>
        </>
      }
    >
      <p className="article-disclaimer">
        Community upload on Hugging Face — indexed for inquiry, not
        endorsement.
      </p>
      <h1 className="article-title">{post.title}</h1>
      <p className="article-excerpt">{post.excerpt}</p>
      <dl className="article-specs">
        <div>
          <dt>HF Model</dt>
          <dd>{post.hfModelId}</dd>
        </div>
        {post.baseModel && (
          <div>
            <dt>Base Model</dt>
            <dd>{post.baseModel}</dd>
          </div>
        )}
        {post.pipelineTag && (
          <div>
            <dt>Pipeline</dt>
            <dd>{post.pipelineTag}</dd>
          </div>
        )}
        {post.downloads !== undefined && (
          <div>
            <dt>Downloads</dt>
            <dd>{post.downloads.toLocaleString()}</dd>
          </div>
        )}
        {post.likes !== undefined && (
          <div>
            <dt>Likes</dt>
            <dd>{post.likes}</dd>
          </div>
        )}
      </dl>
      <Markdown content={post.content} />
    </ArticleLayout>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const post = getGrepPostBySlug((await params).slug);
  return post
    ? buildPageMetadata({
        title: post.title,
        description: post.excerpt,
        path: `/greps/${post.slug}`,
        type: "article",
        publishedTime: post.date,
      })
    : {};
}
