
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
}

export interface Category {
  id: string
  name: string
  slug?: string
}

/**
 * FETCH ALL PRODUCTS
 */
export async function getProducts(): Promise<Product[]> {
  try {
    const isClient = typeof window !== 'undefined';
    const baseUrl = isClient ? '' : (
      process.env.NEXT_PUBLIC_SITE_URL || 
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000')
    );
    const res = await fetch(`${baseUrl}/api/products`, { cache: 'no-store' });
    if (!res.ok) return [];
    return await res.json();
  } catch (error) {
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
    const baseUrl = isClient ? '' : (
      process.env.NEXT_PUBLIC_SITE_URL || 
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000')
    );
    const res = await fetch(`${baseUrl}/api/categories`, { cache: 'no-store' });
    if (!res.ok) return [];
    return await res.json();
  } catch (error) {
    return [];
  }
}

