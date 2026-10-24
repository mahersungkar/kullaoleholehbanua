import type { Metadata } from 'next'
import { Barlow, Montserrat } from 'next/font/google'
import './globals.css'
import { CartProvider } from '@/context/cart-context'
import { FloatingWhatsApp } from '@/components/floating-whatsapp'
import { Toaster } from 'sonner'

const barlow = Barlow({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-display',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'KULLA Oleh Oleh Banua | Pusat Oleh-oleh Kalimantan & Berlian Martapura Terlengkap',
    template: '%s | KULLA Oleh Oleh Banua'
  },
  description: 'KULLA Oleh Oleh Banua adalah pusat belanja oleh-oleh khas Kalimantan terlengkap. Kami menyediakan Berlian Martapura asli, Kain Sasirangan premium, Amplang, Kerajinan Tangan Banua, dan Souvenir khas Kalimantan dengan kualitas terbaik dan harga bersaing.',
  keywords: [
    'oleh oleh banua', 'oleh oleh kalimantan', 'oleholehbanua', 'oleholehkalimantan',
    'berlian martapura', 'pusat oleh oleh banjarmasin', 'kain sasirangan',
    'kerajinan tangan kalimantan', 'amplang kalimantan', 'kulla', 'kulla oleh oleh banua',
    'permata martapura', 'souvenir khas banua', 'toko kerajinan banjarmasin',
    'intan martapura', 'batu mulia kalimantan', 'kado khas banua',
    'kullaoleholehbanua.com', 'belanja oleh oleh kalimantan', 'kulla banua',
    'oleh oleh banjarmasin', 'pusat oleh oleh kalimantan selatan'
  ],
  category: 'ecommerce',
  classification: 'Marketplace Oleh-oleh Premium',
  authors: [{ name: 'Kulla Team' }],
  creator: 'Kulla Team',
  publisher: 'Kulla',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: 'https://kullaoleholehbanua.com',
    siteName: 'KULLA oleh-oleh banua',
    title: 'KULLA | Pusat Oleh-oleh Kalimantan & Berlian Martapura',
    description: 'Bawa pulang keajaiban Kalimantan dalam setiap mahakarya. Belanja berlian & kerajinan premium khas Banua.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'KULLA - Oleh-oleh Kalimantan Premium',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KULLA | Pusat Oleh-oleh Kalimantan & Berlian Martapura',
    description: 'Belanja berlian Martapura & oleh-oleh khas Kalimantan premium.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: [
      { url: '/icon-48.png?v=2', sizes: '48x48', type: 'image/png' },
      { url: '/icon-96.png?v=2', sizes: '96x96', type: 'image/png' },
      { url: '/icon-192.png?v=2', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon.ico?v=2',
    apple: [
      { url: '/apple-icon.png?v=2', sizes: '180x180', type: 'image/png' },
    ],
  },
  metadataBase: new URL('https://kullaoleholehbanua.com'),
  alternates: {
    canonical: '/',
  },
  verification: {
    google: 'TOFG_9E8MNWBlil5ic1BmeqFRIXFROTgxHe6wbTCMWs',
  },
}

const fontSans = barlow?.className ?? ''
const fontDisplay = montserrat?.variable ?? ''

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${fontSans} ${fontDisplay} font-sans antialiased bg-white text-gray-900 min-h-screen selection:bg-kulla-emerald-600 selection:text-white`}>
        <CartProvider>
          {children}
          <FloatingWhatsApp />
        </CartProvider>
        <Toaster position="top-center" richColors closeButton />
      </body>
    </html>
  )
}
