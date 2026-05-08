import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'kulla-emerald-900': '#003358', // Deep Navy from Logo
        'kulla-emerald-800': '#112D4E',
        'kulla-emerald-700': '#1E3E62',
        'kulla-emerald-600': '#3E5C76',
        'kulla-emerald-500': '#748DA6',
        'kulla-gold-700': '#A17936',
        'kulla-gold-600': '#BC8F46', // Primary Gold from Logo
        'kulla-gold-500': '#D4AF37',
        'kulla-gold-400': '#E5C76B',
        'kulla-gold-300': '#F1D996',
        'kulla-cream': '#FAFAF9',
        'kulla-warm': '#F5F5F4',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'serif'],
      },
      boxShadow: {
        'glow-gold': '0 0 20px rgba(212, 160, 23, 0.25)',
        'card': '0 4px 20px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 12px 40px rgba(0, 0, 0, 0.12)',
      },
    },
  },
  plugins: [],
}
export default config
