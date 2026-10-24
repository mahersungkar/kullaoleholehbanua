import { MetadataRoute } from 'next'
import { getProducts, productUrl } from '@/lib/products'
import { getArticles } from '@/lib/articles'

// Perbarui sitemap tiap 1 jam agar produk/artikel baru ikut terindeks
export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://kullaoleholehbanua.com'

  // Fetch data for dynamic routes
  const products = await getProducts()
  const articles = await getArticles()

  const productUrls = products.map((product) => ({
    url: `${baseUrl}${productUrl(product)}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  const articleUrls = articles.map((article) => ({
    url: `${baseUrl}/articles/${article.id}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  const staticUrls = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/catalog`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/articles`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    },
  ]

  return [...staticUrls, ...productUrls, ...articleUrls]
}
