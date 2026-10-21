import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { HeroSection } from '@/components/sections/hero'
import { CatalogSection } from '@/components/sections/catalog'
import { PromoSection } from '@/components/sections/promo'
import { PesonaSection } from '@/components/sections/pesona'
import { CuratedSection } from '@/components/sections/curated'
import { WhatsAppGroupSection } from '@/components/sections/whatsapp-group'

import { ArticlesSection } from '@/components/sections/articles'
import { getProducts, getAllCategories } from '@/lib/products'
import { getBanners } from '@/lib/banners'
import { getArticles } from '@/lib/articles'

import { getSiteContent } from '@/lib/site-content'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const [products, categories, banners, curatedContent, pesonaContent, articles, waGroupLink, waGroupContent] = await Promise.all([
    getProducts(),
    getAllCategories(),
    getBanners(),
    getSiteContent('curated_section'),
    getSiteContent('pesona_section'),
    getArticles(),
    getSiteContent('whatsapp_group_link'),
    getSiteContent('whatsapp_group_section')
  ])


  return (
    <main className="min-h-screen bg-kulla-cream">
      <Header initialProducts={products} initialCategories={categories} />
      <HeroSection initialBanners={banners} />
      <CatalogSection initialProducts={products} />

      <PromoSection initialProducts={products} />
      <ArticlesSection initialArticles={articles} />
      <PesonaSection content={pesonaContent && Object.keys(pesonaContent).length > 0 ? pesonaContent : undefined} />
      <CuratedSection content={curatedContent && Object.keys(curatedContent).length > 0 ? curatedContent : undefined} />
      
      <WhatsAppGroupSection groupLink={waGroupLink} content={waGroupContent} />

      <Footer />
    </main>
  )
}
