import Image from 'next/image'

export interface PesonaContent {
  hashtag: string;
  title_main: string;
  title_gold: string;
  description1: string;
  description2: string;
  features: string[];
  images: string[];
}

export function PesonaSection({ content }: { content?: PesonaContent }) {
  const data: PesonaContent = content || {
    hashtag: "BEST PRODUK",
    title_main: "Warisan Budaya dalam",
    title_gold: "Setiap Produk",
    description1: "Kalimantan souvenir merupakan perpaduan harmonis antara tradisi dan modernitas, menghadirkan keunikan budaya dan kekayaan alam Banua dalam setiap mahakarya.",
    description2: "Setiap produk yang Anda beli langsung mendukung pengrajin lokal dan melestarikan tradisi budaya Kalimantan untuk generasi berikutnya.",
    features: [
      '100% Produk Lokal Autentik',
      'Pemberdayaan Pengrajin Daerah',
      'Pelestarian Budaya Banua',
      'Kualitas Premium Terjamin',
    ],
    images: [
      "https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?auto=format&fit=crop&q=80&w=800", // Kain Sasirangan / Artisan
      "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&q=80&w=800", // Kerajinan Anyaman / Craft
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&q=80&w=800", // Camilan / Snack Khas
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800"  // Perhiasan / Permata Martapura
    ]
  }

  return (
    <section id="pesona" className="bg-kulla-warm py-14 sm:py-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Images Grid */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {data.images.map((img: string, i: number) => {
              return (
                <div
                  key={i}
                  className={`relative overflow-hidden rounded-xl shadow-md ${
                    i === 0 ? 'row-span-2 aspect-[3/4]' : 'aspect-square'
                  } bg-kulla-emerald-900/5`}
                >
                  {img ? (
                    <Image
                      src={img}
                      alt={`Pesona Image ${i + 1}`}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 45vw, 25vw"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-kulla-emerald-900/20 text-xs font-bold uppercase tracking-widest">Gambar Kosong</span>
                    </div>
                  )}
                  {/* Gold border overlay */}
                  <div className="absolute inset-0 border border-kulla-gold-500/20 rounded-xl pointer-events-none" />
                </div>
              )
            })}
          </div>

          {/* Text Content */}
          <div>
            {/* Hashtag */}
            <div className="inline-flex items-center gap-2 bg-kulla-emerald-900/5 border border-kulla-emerald-800/20 rounded-full px-5 py-2 mb-6">
              <span className="text-kulla-gold-600 font-black text-xl">#</span>
              <span className="font-display font-bold text-lg sm:text-2xl text-kulla-emerald-900 tracking-wide">
                {data.hashtag}
              </span>
            </div>

            <h2 className="font-display font-bold text-3xl sm:text-4xl text-kulla-emerald-900 leading-snug mb-5">
              {data.title_main}<br/>
              <span className="text-kulla-gold-600">{data.title_gold}</span>
            </h2>

            <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-6">
              {data.description1}
            </p>

            <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-8">
              {data.description2}
            </p>

            {/* Features */}
            <ul className="space-y-3">
              {data.features.map((feat: string) => (
                <li key={feat} className="flex items-center gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-kulla-gold-500 flex items-center justify-center">
                    <svg className="w-3 h-3 text-kulla-emerald-900" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="text-gray-700 font-medium text-sm sm:text-base">{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

