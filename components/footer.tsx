import Image from 'next/image'
import Link from 'next/link'

const WA_SVG = (
  <svg viewBox="0 0 24 24" className="fill-white" style={{ width: '1em', height: '1em' }}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

export function Footer() {
  return (
    <footer className="bg-kulla-emerald-900 text-white">
      {/* Top gold line */}
      <div className="h-1 bg-gradient-to-r from-kulla-gold-700 via-kulla-gold-500 to-kulla-gold-700" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center mb-6">
              <div className="relative w-40 h-14">
                <Image
                  src="/kulla_logo.png"
                  alt="KULLA"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>
            <p className="text-white/55 text-sm leading-relaxed mb-6 max-w-[260px]">
              Menghadirkan esensi terbaik Kalimantan mahakarya berlian, kerajinan rotan, dan cita rasa tradisional.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3">
              {[
                { 
                  label: 'Instagram', 
                  href: 'https://instagram.com/kulla.banua',
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                    </svg>
                  )
                },
                { 
                  label: 'Facebook', 
                  href: 'https://facebook.com/kulla.banua',
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                    </svg>
                  )
                },
                { 
                  label: 'TikTok', 
                  href: 'https://tiktok.com/@kulla.banua',
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
                    </svg>
                  )
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-kulla-gold-500 flex items-center justify-center text-white/70 hover:text-kulla-emerald-900 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg shadow-black/20"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-kulla-gold-400 font-bold text-xs uppercase tracking-[0.2em] mb-5">KATALOG</h4>
            <ul className="space-y-3">
              {[
                { label: 'SNACK', href: '/catalog?category=snack' },
                { label: 'FASHION', href: '/catalog?category=fashion' },
                { label: 'JEWELLERY', href: '/catalog?category=jewellery' },
                { label: 'SOUVENIR', href: '/catalog?category=souvenir' },
                { label: 'TENTANG KAMI', href: '/#pesona' },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-white/55 hover:text-white text-xs font-bold tracking-widest transition-colors duration-200 hover:pl-1 block">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-kulla-gold-400 font-bold text-xs uppercase tracking-[0.2em] mb-5">ALAMAT KAMI</h4>
            <ul className="space-y-6">
              <li>
                <p className="text-white font-bold text-[10px] uppercase tracking-widest mb-1 text-kulla-gold-500/80">Area Bandara</p>
                <p className="text-white/55 text-xs leading-relaxed">
                  Ruang Check In Bandara, Syamsudin Noor, Kec. Landasan Ulin, Kota Banjar Baru, Kalimantan Selatan 70724
                </p>
              </li>
              <li>
                <p className="text-white font-bold text-[10px] uppercase tracking-widest mb-1 text-kulla-gold-500/80">Pusat Kota</p>
                <p className="text-white/55 text-xs leading-relaxed">
                  Jl. Sultan Adam Jl. Tj. Rema No.49, RT.02/RW.01, Cindai Alus, Kec. Martapura, Kabupaten Banjar, Kalimantan Selatan 70613
                </p>
              </li>
            </ul>
          </div>

          {/* PENGIRIMAN & PEMBAYARAN */}
          <div>
            <h4 className="font-display font-bold text-xl sm:text-2xl text-white leading-tight mb-5">
              PENGIRIMAN<br />
              <span className="text-kulla-gold-400">&amp; PEMBAYARAN</span>
            </h4>

            {/* WhatsApp Card */}
            <a
              href="https://wa.me/62818123116"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 bg-gradient-to-br from-[#25d366]/20 to-[#128c7e]/10 border border-[#25d366]/30 rounded-2xl p-4 hover:border-[#25d366]/60 transition-all duration-300 hover:shadow-[0_4px_20px_rgba(37,211,102,0.2)]"
            >
              {/* Big WA Icon */}
              <div className="flex-shrink-0 w-14 h-14 rounded-full bg-[#25d366] flex items-center justify-center text-4xl shadow-lg group-hover:scale-105 transition-transform duration-300">
                {WA_SVG}
              </div>
              <div>
                <p className="text-white/60 text-[11px] mb-0.5">Pemesanan via WhatsApp:</p>
                <p className="font-display font-black text-kulla-gold-400 text-lg leading-none">
                  0818 123 116
                </p>
                <p className="text-white/50 text-[10px] mt-1 leading-tight max-w-[140px]">
                  Selesaikan pesanan Anda lebih cepat &amp; personal!
                </p>
              </div>
            </a>

            {/* Secondary WA / CS Link removed as it was redundant with the first one */}
            <div className="mt-4 flex flex-col gap-2">
              <p className="text-white/40 text-[10px] uppercase tracking-[0.2em] font-bold">Layanan Pelanggan</p>
              <p className="text-white/60 text-xs">Senin - Minggu: 08:00 - 22:00 WITA</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-white/35 text-xs">&copy; 2026 KULLA oleh-oleh banua. All rights reserved.</p>
          <p className="text-white/35 text-xs">Banjarmasin, Kalimantan Selatan</p>
        </div>
      </div>
    </footer>
  )
}
