
export interface Banner {
  id: string | number
  title1?: string
  title2?: string
  description?: string
  image: string
  link?: string
  buttonText?: string
}
 
export async function getBanners() {
  try {
    const isClient = typeof window !== 'undefined';
    
    let validData = [];
    
    if (!isClient) {
      const { supabaseAdmin } = await import('@/lib/supabase-admin');
      const { data, error } = await supabaseAdmin
        .from('banners')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      validData = (data || []).filter((b: any) => !(b.image_url || b.image)?.includes('test.com'));
    } else {
      const res = await fetch('/api/banners', { cache: 'no-store' });
      if (!res.ok) return [];
      const data = await res.json();
      validData = data.filter((b: any) => !(b.image_url || b.image)?.includes('test.com'));
    }

    // Map database fields to frontend fields
    return validData.map((b: any) => ({ 
      ...b,
      image: b.image_url || b.image,
      link: b.link_url || b.link,
      buttonText: b.button_text || b.buttonText
    }));
  } catch (error) {
    console.error('getBanners error:', error);
    return [];
  }
}
