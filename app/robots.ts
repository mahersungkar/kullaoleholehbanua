import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/api/', '/cart', '/order-success', '/login'],
    },
    sitemap: 'https://kullaoleholehbanua.com/sitemap.xml',
  }
}
