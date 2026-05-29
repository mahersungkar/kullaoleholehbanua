
export interface CuratedSectionContent {
  title1: string
  title2: string
  description: string
  img_left: string
  img_right: string
  img_center: string
  badge_text: string
  [key: string]: string
}

export interface PesonaSectionContent {
  hashtag: string
  title_main: string
  title_gold: string
  description1: string
  description2: string
  features: string[]
  images: string[]
}

export async function getSiteContent(key: string) {
  try {
    const isClient = typeof window !== 'undefined';
    
    if (!isClient) {
      const { supabaseAdmin } = await import('@/lib/supabase-admin');
      const { data, error } = await supabaseAdmin
        .from('site_content')
        .select('*');
      if (error) throw error;
      
      const contentMap = (data || []).reduce((acc: any, item: any) => {
        acc[item.key] = item.content;
        return acc;
      }, {});
      
      return contentMap[key] || null;
    }

    const res = await fetch('/api/site-content', { cache: 'no-store' });
    if (!res.ok) return null;
    const data = await res.json();
    return data[key] || null;
  } catch (error) {
    console.error('getSiteContent error:', error);
    return null;
  }
}

export async function updateSiteContent(key: string, content: unknown) {
  try {
    const res = await fetch('/api/site-content', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key, content })
    });
    if (!res.ok) throw new Error('Failed to update');
    return await res.json();
  } catch (err) {
    console.error(err);
    throw err;
  }
}
