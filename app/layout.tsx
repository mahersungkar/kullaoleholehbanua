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
  title: 'KULLA oleh-oleh banua | Premium Marketplace',
  description: 'Premium marketplace untuk oleh-oleh khas Kalimantan. Temukan berlian, amplang, kopi, dan kerajinan autentik.',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className="scroll-smooth" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className={`${montserrat.variable} ${cormorant.variable} font-sans antialiased bg-[var(--background)] text-[var(--foreground)] min-h-screen selection:bg-[var(--primary)] selection:text-white`}>
        <CartProvider>
          {children}
          <FloatingWhatsApp />
        </CartProvider>
      </body>
    </html>
  )
}
