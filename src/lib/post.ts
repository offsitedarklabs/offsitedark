import type { Category, ResearchCategory } from "./constants";
import type { RecordFacets } from "./record-facets";

interface PostFields {
  title: string;
  slug: string;
  date: string;
  tags: string[];
  excerpt: string;
  content: string;
  readingMinutes: number;
}

export interface ResearchPost extends PostFields {
  type: "research";
  category: ResearchCategory;
  wip: boolean;
}

export interface NewsPost extends PostFields {
  type: "news";
  category: Category;
  source?: string;
  sourceUrl?: string;
}

export type Post = ResearchPost | NewsPost;

export type ContentType = Post["type"];

type RowFields = "date" | "title" | "category" | "slug" | "type";

export type EntryRowData =
  | Pick<ResearchPost, RowFields | "wip">
  | Pick<NewsPost, RowFields>;

export type SignalPreview = Pick<
  NewsPost,
  "slug" | "title" | "date" | "excerpt" | "source" | "category" | "tags"
> & {
  facets: RecordFacets;
};
