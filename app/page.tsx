import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { HeroSection } from '@/components/sections/hero'
import { CatalogSection } from '@/components/sections/catalog'
import { PromoSection } from '@/components/sections/promo'
import { PesonaSection } from '@/components/sections/pesona'
import { CuratedSection } from '@/components/sections/curated'
import { NewsletterSection } from '@/components/sections/newsletter'
import { ArticlesSection } from '@/components/sections/articles'
import { getProducts } from '@/lib/products'
import { getBanners } from '@/lib/banners'
import { getArticles } from '@/lib/articles'

import { getSiteContent } from '@/lib/site-content'

export default async function Home() {
  const [products, banners, curatedContent, pesonaContent, articles] = await Promise.all([
    getProducts(),
    getBanners(),
    getSiteContent('curated_section'),
    getSiteContent('pesona_section'),
    getArticles()
  ])


  return (
    <main className="min-h-screen bg-kulla-cream">
      <Header />
      <HeroSection initialBanners={banners} />
      <CatalogSection initialProducts={products} />

      <PromoSection initialProducts={products} />
      <ArticlesSection initialArticles={articles} />
      <PesonaSection content={pesonaContent} />
      <CuratedSection content={curatedContent} />

      <NewsletterSection />
      <Footer />
    </main>
  )
}

