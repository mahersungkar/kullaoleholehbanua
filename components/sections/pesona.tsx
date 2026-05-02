import Image from 'next/image'

const COMMUNITY_IMAGES = [
  { src: '/hero_image.png', alt: 'Budaya Kalimantan 1' },
  { src: '/product_bag.png', alt: 'Kerajinan Lokal' },
  { src: '/product_doll.png', alt: 'Pengrajin Dayak' },
  { src: '/product_ring.png', alt: 'Berlian Kalimantan' },
]

export function PesonaSection() {
  return (
    <section id="pesona" className="bg-kulla-warm py-14 sm:py-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Images Grid */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {COMMUNITY_IMAGES.map((img, i) => (
              <div
                key={img.alt}
                className={`relative overflow-hidden rounded-xl shadow-md ${
                  i === 0 ? 'row-span-2 aspect-[3/4]' : 'aspect-square'
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 45vw, 25vw"
                />
                {/* Gold border overlay */}
                <div className="absolute inset-0 border border-kulla-gold-500/20 rounded-xl pointer-events-none" />
              </div>
            ))}
          </div>

          {/* Text Content */}
          <div>
            {/* Hashtag */}
            <div className="inline-flex items-center gap-2 bg-kulla-emerald-900/5 border border-kulla-emerald-800/20 rounded-full px-5 py-2 mb-6">
              <span className="text-kulla-gold-600 font-black text-xl">#</span>
              <span className="font-display font-bold text-lg sm:text-2xl text-kulla-emerald-900 tracking-wide">
                PESONA KALIMANTAN
              </span>
            </div>

            <h2 className="font-display font-bold text-3xl sm:text-4xl text-kulla-emerald-900 leading-snug mb-5">
              Warisan Budaya dalam<br/>
              <span className="text-kulla-gold-600">Setiap Produk</span>
            </h2>

            <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-6">
              Kalimantan souvenir merupakan perpaduan harmonis antara tradisi dan modernitas, menghadirkan keunikan budaya dan kekayaan alam Banua dalam setiap mahakarya.
            </p>

            <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-8">
              Setiap produk yang Anda beli langsung mendukung pengrajin lokal dan melestarikan tradisi budaya Kalimantan untuk generasi berikutnya.
            </p>

            {/* Features */}
            <ul className="space-y-3">
              {[
                '100% Produk Lokal Autentik',
                'Pemberdayaan Pengrajin Daerah',
                'Pelestarian Budaya Banua',
                'Kualitas Premium Terjamin',
              ].map((feat) => (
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
