import Link from "next/link";
import type { ReactNode } from "react";

type ArticleLayoutProps = {
  backHref: string;
  backLabel: string;
  /** Short mono labels shown above the title (date, reading time, source…). */
  meta?: Array<string | null | undefined | false>;
  /** Section label shown opposite the back link. */
  category?: string;
  /** Tags, source links, and other end-of-article material. */
  footer?: ReactNode;
  children: ReactNode;
};

export function ArticleLayout({
  backHref,
  backLabel,
  meta = [],
  category,
  footer,
  children,
}: ArticleLayoutProps) {
  const metaItems = meta.filter((item): item is string => Boolean(item));

  return (
    <article className="article-page">
      <div className="article-sheet">
        <Link href={backHref} className="article-topbar">
          <span className="article-back">← {backLabel}</span>
          {category && <span className="article-category">{category}</span>}
        </Link>

        {metaItems.length > 0 && (
          <p className="article-meta">
            {metaItems.map((item, index) => (
              <span key={`${index}-${item}`}>{item}</span>
            ))}
          </p>
        )}

        {children}

        {footer && <footer className="article-footer">{footer}</footer>}
      </div>
    </article>
  );
}

export function ArticleTags({ tags }: { tags: string[] }) {
  if (tags.length === 0) return null;
  return (
    <ul className="article-tags" aria-label="Tags">
      {tags.map((tag) => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  );
}
