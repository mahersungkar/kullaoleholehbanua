import type { Metadata } from 'next'
import { Cormorant, Montserrat } from 'next/font/google'
import './globals.css'
import { CartProvider } from '@/context/cart-context'
import { FloatingWhatsApp } from '@/components/floating-whatsapp'

const cormorant = Cormorant({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'KULLA oleh-oleh banua | Premium Marketplace Kalimantan',
    template: '%s | KULLA oleh-oleh banua'
  },
  description: 'Premium marketplace untuk oleh-oleh khas Kalimantan. Temukan berlian Martapura, amplang, kain sasirangan, dan kerajinan autentik Banua.',
  keywords: ['oleh-oleh kalimantan', 'berlian martapura', 'amplang kalimantan', 'kain sasirangan', 'kerajinan kalimantan', 'kulla', 'banua'],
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
    url: 'https://kulla.vercel.app',
    siteName: 'KULLA',
    title: 'KULLA oleh-oleh banua | Premium Marketplace',
    description: 'Bawa pulang keajaiban Kalimantan dalam setiap mahakarya. Belanja oleh-oleh premium & autentik.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'KULLA Premium Marketplace',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KULLA oleh-oleh banua | Premium Marketplace',
    description: 'Bawa pulang keajaiban Kalimantan dalam setiap mahakarya. Belanja oleh-oleh premium & autentik.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: [
      {
        url: '/kulla_logo.png',
        href: '/kulla_logo.png',
      },
    ],
    apple: '/kulla_logo.png',
  },
  metadataBase: new URL('https://kulla.vercel.app'),
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${montserrat.className} ${cormorant.variable} font-sans antialiased bg-white text-gray-900 min-h-screen selection:bg-kulla-emerald-600 selection:text-white`}>
        <CartProvider>
          {children}
          <FloatingWhatsApp />
        </CartProvider>
      </body>
    </html>
  )
}
