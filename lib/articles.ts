
export interface Article {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  image: string
  author: string
  date: string
}

export async function getArticles(): Promise<Article[]> {
  try {
    const isClient = typeof window !== 'undefined';
    const baseUrl = isClient ? '' : (
      process.env.NEXT_PUBLIC_SITE_URL || 
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000')
    );
    
    const res = await fetch(`${baseUrl}/api/articles`, { cache: 'no-store' });
    if (!res.ok) return [];
    const dbArticles = await res.json();
    return dbArticles;
  } catch (error) {
    return [];
  }
}

export async function getArticleById(id: string): Promise<Article | null> {
  const articles = await getArticles();
  return articles.find(a => a.id === id) || null;
}
