import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { getArticles } from '@/lib/articles'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronRight, Calendar, User } from 'lucide-react'
import { Metadata } from 'next'

// Selalu ambil data terbaru agar artikel baru dari admin langsung tampil
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Blog & Artikel | Kulla Oleh-Oleh Banua',
  description: 'Temukan cerita, inspirasi, dan informasi seputar warisan budaya Kalimantan dan produk oleh-oleh khas Banua.',
}

export default async function ArticlesListPage() {
  const articles = await getArticles();

  return (
    <main className="min-h-screen bg-kulla-cream pt-[72px]">
      <Header />
      
      {/* Hero Section for Blog */}
      <div className="bg-kulla-emerald-900 text-white relative overflow-hidden py-24 sm:py-32">
        <div className="absolute inset-0 opacity-10 bg-kulla-emerald-800 bg-cover bg-center"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-kulla-gold-500/20 border border-kulla-gold-500/40 text-kulla-gold-400 text-xs font-bold uppercase tracking-[0.2em] px-5 py-2 rounded-full mb-6">
            <span>📝</span> Kulla Blog
          </div>
          <h1 className="font-display font-black text-4xl sm:text-6xl md:text-7xl mb-6">
            Cerita & <span className="text-kulla-gold-500">Inspirasi Banua</span>
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg sm:text-xl font-light">
            Temukan ragam informasi seputar budaya, tradisi, dan kekayaan alam Kalimantan Selatan langsung dari sumber aslinya.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        {articles.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="text-2xl font-bold text-gray-400 mb-4">Belum ada artikel saat ini.</h2>
            <p className="text-gray-500">Nantikan update terbaru dari kami segera!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
            {articles.map((article) => (
              <article key={article.id} className="group bg-white rounded-[2rem] overflow-hidden shadow-sm border border-gray-100 flex flex-col hover:shadow-xl hover:-translate-y-2 transition-all duration-500">
                <Link href={`/articles/${article.id}`} className="block relative aspect-[4/3] overflow-hidden bg-gray-100">
                  <Image 
                    src={article.image} 
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Link>
                
                <div className="p-8 flex flex-col flex-1">
                  <div className="flex items-center gap-4 text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar size={14} className="text-kulla-gold-500" />
                      <span>{article.date}</span>
                    </div>
                  </div>
                  
                  <Link href={`/articles/${article.id}`}>
                    <h2 className="font-display font-black text-2xl text-kulla-emerald-900 leading-tight mb-4 group-hover:text-kulla-gold-600 transition-colors line-clamp-2">
                      {article.title}
                    </h2>
                  </Link>
                  
                  <p className="text-gray-600 text-sm leading-relaxed mb-8 line-clamp-3 flex-1">
                    {article.excerpt}
                  </p>
                  
                  <div className="mt-auto flex items-center justify-between pt-6 border-t border-gray-100">
                    <div className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-widest">
                      <User size={14} className="text-kulla-emerald-800" />
                      <span>{article.author || 'Kulla Admin'}</span>
                    </div>
                    <Link href={`/articles/${article.id}`} className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-kulla-emerald-800 group-hover:bg-kulla-gold-500 group-hover:text-white transition-colors">
                      <ChevronRight size={18} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </main>
  )
}
