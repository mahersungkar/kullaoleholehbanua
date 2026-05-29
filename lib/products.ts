
export interface Product {
  id: string
  category_id?: string
  name: string
  category: string
  price: number
  promo_price?: number
  image: string
  description: string
  details: string
  badge?: string
  is_featured?: boolean
  is_promo?: boolean
  images?: string[]
  seo_title?: string
  seo_description?: string
  video_url?: string
}

export interface Category {
  id: string
  name: string
  slug: string
  parent_id?: string | null
  image_url?: string | null
}

/**
 * FETCH ALL PRODUCTS
 */
export async function getProducts(): Promise<Product[]> {
  try {
    const isClient = typeof window !== 'undefined';
    
    if (!isClient) {
      // SERVER SIDE: Direct database call
      const { supabaseAdmin } = await import('@/lib/supabase-admin');
      const { data, error } = await supabaseAdmin
        .from('products')
        .select('*, categories!category_id(name)')
        .order('created_at', { ascending: false });

      if (error) throw error;
      return (data || []).map(p => ({
        ...p,
        category: (p.categories as any)?.name || 'Uncategorized',
        image: p.image_url
      }));
    }

    // CLIENT SIDE: Fetch via API
    const res = await fetch('/api/products', { cache: 'no-store' });
    if (!res.ok) return [];
    return await res.json();
  } catch (error) {
    console.error('getProducts error:', error);
    return [];
  }
}

/**
 * FETCH PRODUCTS BY CATEGORY
 */
export async function getProductsByCategory(categoryName: string): Promise<Product[]> {
  const products = await getProducts();
  return products.filter(p => p.category.toLowerCase() === categoryName.toLowerCase());
}

export async function getProductById(id: string): Promise<Product | null> {
  const products = await getProducts();
  return products.find(p => p.id === id) || null;
}

/**
 * FETCH ALL CATEGORIES
 */
export async function getAllCategories(): Promise<Category[]> {
  try {
    const isClient = typeof window !== 'undefined';
    
    if (!isClient) {
      const { supabaseAdmin } = await import('@/lib/supabase-admin');
      const { data, error } = await supabaseAdmin
        .from('categories')
        .select('*')
        .order('name');
      if (error) throw error;
      return data || [];
    }

    const res = await fetch('/api/categories', { cache: 'no-store' });
    if (!res.ok) return [];
    return await res.json();
  } catch (error) {
    console.error('getAllCategories error:', error);
    return [];
  }
}

