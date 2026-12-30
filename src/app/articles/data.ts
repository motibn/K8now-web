import data from './articles.json';

export type Block =
  | { type: 'p' | 'h2'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'form' | 'calc' };

export type Article = {
  slug: string; topic: string; image: string; og: string; alt: string; title: string; lead: string;
  blocks: Block[];
  form: { headline: string; text: string };
};

/** false = טיוטה: noindex ומחוץ ל-sitemap. לשנות ב-articles.json אחרי אישור הלקוח */
export const INDEXABLE: boolean = data.indexable;
export const ARTICLES = data.articles as Article[];
export const articlePath = (slug: string) => `/articles/${slug}`;
