import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { getArticleById, getArticles } from '@/lib/articles'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronLeft, Calendar, User, Clock } from 'lucide-react'
import { Metadata } from 'next'

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params
  const article = await getArticleById(id)
  
  if (!article) {
    return { title: 'Artikel Tidak Ditemukan | Kulla Oleh-Oleh Banua' }
  }

  return {
    title: `${article.title} | Kulla Blog`,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: [{ url: article.image }],
    },
  }
}

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function ArticleDetailPage({ params }: PageProps) {
  const { id } = await params
  
  // Fetch article data on the server
  const article = await getArticleById(id)

  if (!article) {
    return (
      <main className="min-h-screen bg-kulla-cream pt-[72px]">
        <Header />
        <div className="max-w-7xl mx-auto px-4 py-32 text-center">
          <h1 className="font-display font-black text-4xl text-kulla-emerald-900 mb-6 uppercase tracking-tight">Artikel Tidak Ditemukan</h1>
          <p className="text-gray-500 mb-8 max-w-md mx-auto">Maaf, artikel yang Anda cari mungkin telah dihapus atau URL yang Anda masukkan salah.</p>
          <Link
            href="/articles"
            className="inline-flex items-center gap-2 bg-kulla-gold-500 text-kulla-emerald-900 px-8 py-4 rounded-full font-black text-sm uppercase tracking-widest hover:bg-kulla-gold-400 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
          >
            <ChevronLeft size={18} />
            Kembali ke Blog
          </Link>
        </div>
        <Footer />
      </main>
    )
  }

  // Related articles
  const allArticles = await getArticles();
  const relatedArticles = allArticles.filter(a => a.id !== article.id).slice(0, 3);

  // Calculate reading time (rough estimate)
  const wordCount = article.content.split(/\s+/).length;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200)); // 200 words per minute

  return (
    <main className="min-h-screen bg-kulla-cream pt-[72px]">
      <Header />
      
      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": article.title,
            "image": article.image,
            "datePublished": article.date,
            "author": {
              "@type": "Person",
              "name": article.author || 'Kulla Admin'
            },
            "description": article.excerpt
          })
        }}
      />
      
      {/* Article Header */}
      <div className="bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
          <Link href="/articles" className="inline-flex items-center gap-2 text-kulla-emerald-800 font-bold hover:text-kulla-gold-600 transition-colors uppercase tracking-widest text-xs mb-8">
            <ChevronLeft size={16} /> Kembali ke Artikel
          </Link>
          
          <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-kulla-emerald-900 leading-[1.1] mb-8">
            {article.title}
          </h1>
          
          <div className="flex flex-wrap items-center gap-6 text-sm font-bold text-gray-500 uppercase tracking-widest border-t border-b border-gray-100 py-6">
            <div className="flex items-center gap-2">
              <Calendar size={16} className="text-kulla-gold-500" />
              <span>{article.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <User size={16} className="text-kulla-gold-500" />
              <span>{article.author || 'Kulla Admin'}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-kulla-gold-500" />
              <span>{readingTime} Menit Baca</span>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Image */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 -mt-8 relative z-10">
        <div className="relative w-full aspect-[21/9] rounded-3xl overflow-hidden shadow-2xl bg-gray-100 border-4 border-white">
          <Image 
            src={article.image} 
            alt={article.title} 
            fill 
            className="object-cover"
            priority
          />
        </div>
      </div>

      {/* Article Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        {/* We use a prose-like custom styling for the content */}
        <div className="prose prose-lg prose-emerald max-w-none 
          prose-headings:font-display prose-headings:font-black prose-headings:text-kulla-emerald-900 
          prose-p:text-gray-600 prose-p:leading-relaxed 
          prose-a:text-kulla-gold-600 prose-a:no-underline hover:prose-a:text-kulla-gold-500 hover:prose-a:underline
          prose-strong:text-kulla-emerald-900 prose-strong:font-black">
          
          {/* Splitting content by double newline for simple paragraph formatting since we don't have markdown parser currently */}
          {article.content.split('\n\n').map((paragraph, index) => (
            <p key={index} className="mb-6">{paragraph}</p>
          ))}
          
        </div>
        
        {/* Share Section */}
        <div className="mt-16 pt-8 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-6">
          <span className="font-bold text-gray-900 uppercase tracking-widest text-sm">Bagikan Artikel Ini:</span>
          <div className="flex gap-4">
            <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-kulla-emerald-800 hover:text-white transition-colors">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd"></path></svg>
            </button>
            <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#1DA1F2] hover:text-white transition-colors">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path></svg>
            </button>
            <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#25D366] hover:text-white transition-colors">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"></path></svg>
            </button>
          </div>
        </div>
      </div>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <div className="bg-white py-16 sm:py-24 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="font-display font-black text-3xl sm:text-4xl text-kulla-emerald-900 mb-10 text-center uppercase tracking-tight">Baca <span className="text-kulla-gold-600">Artikel Lainnya</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedArticles.map((relArticle) => (
                <Link key={relArticle.id} href={`/articles/${relArticle.id}`} className="group block">
                  <div className="relative aspect-[4/3] rounded-3xl overflow-hidden mb-6 shadow-sm border border-gray-100 group-hover:shadow-xl transition-all duration-500">
                    <Image src={relArticle.image} alt={relArticle.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-kulla-emerald-900 group-hover:text-kulla-gold-600 transition-colors line-clamp-2 mb-2">{relArticle.title}</h3>
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">{relArticle.date}</div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
      
      <Footer />
    </main>
  )
}
