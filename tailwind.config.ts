import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'kulla-emerald-900': '#1C1917', // New Primary
        'kulla-emerald-800': '#292524',
        'kulla-emerald-700': '#44403C', // New Secondary
        'kulla-emerald-600': '#57534E',
        'kulla-emerald-500': '#78716C',
        'kulla-gold-700': '#A16207',
        'kulla-gold-600': '#CA8A04', // New Accent
        'kulla-gold-500': '#EAB308',
        'kulla-gold-400': '#FACC15',
        'kulla-gold-300': '#FEF08A',
        'kulla-cream': '#FAFAF9',    // New Background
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
