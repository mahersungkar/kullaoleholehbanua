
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

export function productSlugFromName(name: string): string {
  return (name || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80) || 'product'
}

export function productUrl(product: Pick<Product, 'id' | 'name'>): string {
  return `/product/${productSlugFromName(product.name) || product.id}`
}

export interface Category {
  id: string
  name: string
  slug: string
  position?: number
  parent_id?: string | null
  image_url?: string | null
  is_fixed?: boolean
}

// Kategori utama yang tampil langsung di menu header; sisanya masuk "Lainnya"
export const FEATURED_CATEGORY_SLUGS = ['snack', 'fashion', 'jewellery', 'souvenir']

/** Kategori utama dengan urutan yang sama untuk header, katalog, dan menu mobile */
export function sortMainCategories(categories: Category[]): Category[] {
  const rank = (cat: Category) => {
    const idx = FEATURED_CATEGORY_SLUGS.indexOf(cat.slug.toLowerCase())
    return idx === -1 ? FEATURED_CATEGORY_SLUGS.length : idx
  }
  return categories
    .filter(cat => !cat.parent_id)
    .sort((a, b) =>
      rank(a) - rank(b) ||
      (a.position ?? 0) - (b.position ?? 0) ||
      a.name.localeCompare(b.name, 'id')
    )
}

/** ID kategori beserta semua turunannya */
export function categoryWithChildrenIds(categories: Category[], categoryId: string): string[] {
  const ids = [categoryId]
  for (let i = 0; i < ids.length; i++) {
    categories.filter(c => c.parent_id === ids[i]).forEach(c => ids.push(c.id))
  }
  return ids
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
      return (data || []).map(p => {
        let imagesArray: string[] = []
        if (p.images) {
          if (Array.isArray(p.images)) {
            imagesArray = p.images
          } else if (typeof p.images === 'string') {
            try {
              imagesArray = JSON.parse(p.images)
            } catch (e) {
              imagesArray = []
            }
          }
        }
        return {
          ...p,
          category: (p.categories as any)?.name || 'Uncategorized',
          image: p.image_url,
          images: imagesArray
        }
      });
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

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const normalized = slug.trim();
  if (!normalized) return null;

  const products = await getProducts();
  return findProductBySlug(products, normalized);
}

export function findProductBySlug(products: Product[], slug: string): Product | null {
  const normalized = slug.trim();
  if (!normalized) return null;

  const target = normalized.toLowerCase();

  return (
    products.find((product) => productSlugFromName(product.name).toLowerCase() === target) ||
    products.find((product) => product.id === normalized) ||
    null
  );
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
        .order('position', { ascending: true })
        .order('name', { ascending: true });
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
