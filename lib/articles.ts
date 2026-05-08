import { DUMMY_ARTICLES } from './dummy-data'

export interface Article {
  id: string
  title: string
  excerpt: string
  content: string
  image: string
  author: string
  date: string
}

export async function getArticles(): Promise<Article[]> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
    const res = await fetch(`${baseUrl}/api/articles`, { cache: 'no-store' });
    if (!res.ok) throw new Error();
    return await res.json();
  } catch (error) {
    return DUMMY_ARTICLES;
  }
}

export async function getArticleById(id: string): Promise<Article | null> {
  const articles = await getArticles();
  return articles.find(a => a.id === id) || null;
}
