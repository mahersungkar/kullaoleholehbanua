import Image from 'next/image'

interface WhatsAppGroupSectionProps {
  groupLink?: string
  content?: any
}

export function WhatsAppGroupSection({ groupLink = '#', content }: WhatsAppGroupSectionProps) {
  const data = content || {
    title_line1_black: "Dapatkan ",
    title_line1_gold: "Penawaran",
    title_line2_gold: "Eksklusif",
    title_line3_black: "Langsung ke HP Anda",
    description: "Gabung grup WhatsApp kami sekarang dan dapatkan notifikasi promo, koleksi terbaru, dan tips memilih oleh-oleh Kalimantan terbaik.",
    img_left: "",
    img_right: ""
  }

  return (
    <section className="relative py-16 sm:py-24 overflow-hidden bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-12 lg:gap-20">
          
          {/* Image Content - Left Side (Dual Image Masonry) */}
          <div className="w-full lg:w-1/2 flex gap-4 sm:gap-6 items-center">
            {/* Taller image on left */}
            <div className="w-1/2 relative aspect-[3/4] sm:aspect-[4/5] rounded-3xl overflow-hidden shadow-lg bg-gray-100">
              {data.img_left ? (
                <Image 
                  src={data.img_left} 
                  alt="Promo Kiri" 
                  fill 
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-200"><span className="text-gray-400 text-xs uppercase font-bold">Kosong</span></div>
              )}
            </div>
            {/* Shorter/square image on right, pushed down */}
            <div className="w-1/2 relative aspect-square rounded-3xl overflow-hidden shadow-lg mt-12 sm:mt-24 bg-gray-100">
              {data.img_right ? (
                <Image 
                  src={data.img_right} 
                  alt="Promo Kanan" 
                  fill 
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-200"><span className="text-gray-400 text-xs uppercase font-bold">Kosong</span></div>
              )}
            </div>
          </div>

          {/* Text Content - Right Side */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center lg:pt-10">
            <h2 className="font-display font-medium text-3xl sm:text-5xl lg:text-[54px] leading-[1.2] sm:leading-[1.25] mb-6 tracking-tight">
              <span className="text-kulla-emerald-900">{data.title_line1_black}</span>
              <span className="text-kulla-gold-500">{data.title_line1_gold}</span><br />
              <span className="text-kulla-gold-500">{data.title_line2_gold}</span><br />
              <span className="text-kulla-emerald-900">{data.title_line3_black}</span>
            </h2>
            
            <p className="text-gray-600 text-[15px] sm:text-base mb-8 leading-relaxed max-w-md">
              {data.description}
            </p>

            <div className="w-full max-w-md">
              <div className="relative flex items-center w-full mt-4">
                <a
                  href={groupLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center bg-[#1B2A47] hover:bg-black text-white px-8 py-4 rounded-2xl font-bold text-[15px] uppercase tracking-widest transition-all duration-300 shadow-md pr-12"
                >
                  GABUNG GRUP
                </a>

                {/* Overlapping Green WhatsApp Button */}
                <a
                  href={groupLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Gabung WhatsApp"
                  className="absolute -right-2 w-[60px] h-[60px] bg-[#25D366] hover:bg-[#128C7E] rounded-full flex items-center justify-center shadow-lg transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-8 h-8 fill-white">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </a>
              </div>

              <p className="text-gray-400 text-xs mt-4">
                Tidak ada spam. Bisa keluar grup kapan saja.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

