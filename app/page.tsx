import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { HeroSection } from '@/components/sections/hero'
import { CatalogSection } from '@/components/sections/catalog'
import { PromoSection } from '@/components/sections/promo'
import { PesonaSection } from '@/components/sections/pesona'
import { CuratedSection } from '@/components/sections/curated'
import { NewsletterSection } from '@/components/sections/newsletter'

export default function Home() {
  return (
    <main className="min-h-screen bg-kulla-cream">
      <Header />
      <HeroSection />
      <CatalogSection />
      <PromoSection />
      <PesonaSection />
      <CuratedSection />
      <NewsletterSection />
      <Footer />
    </main>
  )
}
