export function PromoSection() {
  return (
    <section id="promo" className="relative overflow-hidden py-16 sm:py-24">
      {/* Rich dark emerald base */}
      <div className="absolute inset-0 bg-kulla-emerald-900" />

      {/* Cultural Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cg fill='%23d4a017'%3E%3Ccircle cx='40' cy='40' r='3'/%3E%3Cpath d='M40 0 L45 20 L40 16 L35 20 Z'/%3E%3Cpath d='M40 80 L45 60 L40 64 L35 60 Z'/%3E%3Cpath d='M0 40 L20 45 L16 40 L20 35 Z'/%3E%3Cpath d='M80 40 L60 45 L64 40 L60 35 Z'/%3E%3Cpath d='M14 14 L26 22 L22 26 L14 14Z'/%3E%3Cpath d='M66 14 L54 22 L58 26 L66 14Z'/%3E%3Cpath d='M14 66 L26 58 L22 54 L14 66Z'/%3E%3Cpath d='M66 66 L54 58 L58 54 L66 66Z'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Side Gold Borders */}
      <div className="absolute top-0 bottom-0 left-0 w-2 bg-gradient-to-b from-kulla-gold-700 via-kulla-gold-500 to-kulla-gold-700" />
      <div className="absolute top-0 bottom-0 right-0 w-2 bg-gradient-to-b from-kulla-gold-700 via-kulla-gold-500 to-kulla-gold-700" />

      {/* Decorative Corner Elements */}
      <div className="absolute top-4 left-8 w-16 h-16 border-l-2 border-t-2 border-kulla-gold-500/50 rounded-tl-lg pointer-events-none" />
      <div className="absolute top-4 right-8 w-16 h-16 border-r-2 border-t-2 border-kulla-gold-500/50 rounded-tr-lg pointer-events-none" />
      <div className="absolute bottom-4 left-8 w-16 h-16 border-l-2 border-b-2 border-kulla-gold-500/50 rounded-bl-lg pointer-events-none" />
      <div className="absolute bottom-4 right-8 w-16 h-16 border-r-2 border-b-2 border-kulla-gold-500/50 rounded-br-lg pointer-events-none" />

      <div className="relative z-10 text-center px-8 sm:px-16 max-w-4xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-kulla-gold-500/20 border border-kulla-gold-500/40 text-kulla-gold-400 text-xs font-bold uppercase tracking-[0.2em] px-5 py-2 rounded-full mb-6">
          <span>🔥</span> Promo Spesial
        </div>

        {/* Main Text */}
        <h2 className="font-display font-black text-3xl sm:text-5xl md:text-6xl text-kulla-gold-400 leading-tight drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)] mb-4">
          FESTIVAL BELANJA KALIMANTAN!
        </h2>
        <p className="font-display font-black text-2xl sm:text-4xl md:text-5xl text-white leading-tight">
          DISKON AKHIR BULAN!
        </p>

        {/* Divider */}
        <div className="mx-auto my-6 w-32 h-0.5 bg-gradient-to-r from-transparent via-kulla-gold-500 to-transparent" />

        <p className="text-white/70 text-base sm:text-lg max-w-xl mx-auto mb-8">
          Dapatkan potongan harga eksklusif untuk setiap pembelian oleh-oleh khas Kalimantan. Penawaran terbatas!
        </p>

        <a
          href="https://wa.me/6281234567890?text=Halo%20KULLA,%20saya%20ingin%20info%20promo%20akhir%20bulan"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-kulla-gold-500 hover:bg-kulla-gold-400 text-kulla-emerald-900 font-black text-base sm:text-lg px-10 py-4 rounded-full transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(212,160,23,0.4)]"
        >
          Dapatkan Promo Sekarang
        </a>
      </div>
    </section>
  )
}
