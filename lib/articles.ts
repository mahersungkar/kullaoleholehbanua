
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
    
    if (!isClient) {
      const { supabaseAdmin } = await import('@/lib/supabase-admin');
      const { data, error } = await supabaseAdmin
        .from('articles')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      
      // Petakan data agar sesuai dengan interface Article
      return (data || []).map(a => ({
        ...a,
        image: a.image_url,
        date: a.published_date
      }));
    }
    
    const res = await fetch('/api/articles', { cache: 'no-store' });
    if (!res.ok) return [];
    const dbArticles = await res.json();
    return dbArticles;
  } catch (error) {
    console.error('getArticles error:', error);
    return [];
  }
}

export async function getArticleById(id: string): Promise<Article | null> {
  const articles = await getArticles();
  return articles.find(a => a.id === id) || null;
}
