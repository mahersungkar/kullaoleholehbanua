'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'

const WA_SVG = (
  <svg viewBox="0 0 24 24" className="fill-white" style={{ width: '1em', height: '1em' }}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

export function Footer() {
  const [socialLinks, setSocialLinks] = useState({
    instagram: 'https://instagram.com/kulla.banua',
    facebook: 'https://facebook.com/kulla.banua',
    tiktok: 'https://tiktok.com/@kulla.banua'
  })
  const [waNumber, setWaNumber] = useState('62818123116')
  const [footerInfo, setFooterInfo] = useState({
    description: 'Menghadirkan esensi terbaik Kalimantan melalui mahakarya berlian, kerajinan tangan, dan cita rasa tradisional yang autentik.',
    address_bandara: 'Area Ruang Check In Bandara, Syamsudin Noor, Kec. Landasan Ulin, Kota Banjar Baru, Kalimantan Selatan 70724',
    address_pusat: 'Jl. Sultan Adam Jl. Tj. Rema No.49, RT.02/RW.01, Cindai Alus, Kec. Martapura, Kabupaten Banjar, Kalimantan Selatan 70613'
  })

  useEffect(() => {
    async function fetchSettings() {
      try {
        const res = await fetch('/api/site-content')
        if (!res.ok) return
        const data = await res.json()
        if (data.social_links) setSocialLinks(data.social_links)
        if (data['whatsapp-number']) setWaNumber(data['whatsapp-number'])
        if (data.footer_info) setFooterInfo(data.footer_info)
      } catch (error) {
        console.error('Failed to fetch footer settings:', error)
      }
    }
    fetchSettings()
  }, [])

  const formattedWa = waNumber.startsWith('62') 
    ? '0' + waNumber.slice(2).replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3')
    : waNumber

  return (
    <footer className="bg-kulla-emerald-900 text-white">
      {/* Top gold line */}
      <div className="h-1 bg-gradient-to-r from-kulla-gold-700 via-kulla-gold-500 to-kulla-gold-700" />

      <div className="max-w-7xl mx-auto px-6 sm:px-6 lg:px-8 pt-16 pb-32 lg:pb-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 sm:gap-10 lg:gap-8 text-left">

          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-1 flex flex-col items-start">
            <div className="flex items-center mb-8">
              <div className="bg-white rounded-2xl p-3 shadow-lg flex items-center justify-center w-[140px] h-[60px] relative">
                <Image
                  src="/kulla_logo.png"
                  alt="KULLA"
                  fill
                  className="object-contain p-2"
                  priority
                />
              </div>
            </div>
            <p className="text-white/55 text-sm leading-relaxed mb-8 max-w-full sm:max-w-[280px]">
              {footerInfo.description}
            </p>
            {/* Social Icons */}
            <div className="flex gap-4">
              {[
                { 
                  label: 'Instagram', 
                  href: socialLinks.instagram,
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
                  href: socialLinks.facebook,
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                    </svg>
                  )
                },
                { 
                  label: 'TikTok', 
                  href: socialLinks.tiktok,
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
                    </svg>
                  )
                },
              ].map((s) => s.href && (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-kulla-gold-500 flex items-center justify-center text-white/70 hover:text-kulla-emerald-900 transition-all duration-300 hover:-translate-y-1 shadow-lg shadow-black/20"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Katalog Section - Half Width on Mobile */}
          <div className="col-span-1">
            <h4 className="text-kulla-gold-400 font-bold text-xs uppercase tracking-[0.2em] mb-6">KATALOG</h4>
            <ul className="space-y-4">
              {[
                { label: 'SNACK', href: '/catalog?category=snack' },
                { label: 'FASHION', href: '/catalog?category=fashion' },
                { label: 'JEWELLERY', href: '/catalog?category=jewellery' },
                { label: 'SOUVENIR', href: '/catalog?category=souvenir' },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-white/55 hover:text-white text-xs font-bold tracking-[0.2em] transition-all duration-200 hover:pl-2 block uppercase">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Alamat Section - Half Width on Mobile */}
          <div className="col-span-1">
            <h4 className="text-kulla-gold-400 font-bold text-xs uppercase tracking-[0.2em] mb-6">ALAMAT</h4>
            <ul className="space-y-6">
              <li>
                <p className="text-white font-bold text-[10px] uppercase tracking-widest mb-2 text-kulla-gold-500/80">Bandara</p>
                <p className="text-white/55 text-[10px] leading-relaxed">
                  {footerInfo.address_bandara}
                </p>
              </li>
              <li>
                <p className="text-white font-bold text-[10px] uppercase tracking-widest mb-2 text-kulla-gold-500/80">Pusat</p>
                <p className="text-white/55 text-[10px] leading-relaxed">
                  {footerInfo.address_pusat}
                </p>
              </li>
            </ul>
          </div>

          {/* PENGIRIMAN & PEMBAYARAN - Full Width on Mobile */}
          <div className="col-span-2 lg:col-span-1 flex flex-col items-start mt-4 sm:mt-0">
            <h4 className="font-display font-bold text-xl text-white leading-tight mb-6">
              PENGIRIMAN<br />
              <span className="text-kulla-gold-400">&amp; PEMBAYARAN</span>
            </h4>

            {/* WhatsApp Card */}
            <a
              href={`https://wa.me/${waNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full group flex items-center gap-3.5 bg-gradient-to-br from-[#25d366]/20 to-[#128c7e]/10 border border-[#25d366]/30 rounded-2xl p-4 hover:border-[#25d366]/60 transition-all duration-300 hover:shadow-[0_4px_20px_rgba(37,211,102,0.2)]"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#25d366] flex items-center justify-center text-2xl shadow-lg group-hover:scale-105 transition-transform duration-300">
                {WA_SVG}
              </div>
              <div>
                <p className="text-white/60 text-[9px] mb-0.5 uppercase font-bold tracking-wider">WhatsApp Order:</p>
                <p className="font-display font-black text-kulla-gold-400 text-base leading-none">
                  {formattedWa}
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <p className="text-white/35 text-[10px] uppercase tracking-widest">&copy; 2026 KULLA oleh-oleh banua. All rights reserved.</p>
          <p className="text-white/35 text-[10px] uppercase tracking-widest font-bold">Banjarmasin, Kalimantan Selatan</p>
        </div>
      </div>
    </footer>
  )
}
