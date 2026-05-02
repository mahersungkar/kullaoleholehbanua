import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Kulla Brand Colors - Green & Brown
        'kulla-dark-green': '#2D5016',
        'kulla-green': '#4A7C2C',
        'kulla-light-green': '#6BA63B',
        'kulla-brown': '#8B6F47',
        'kulla-light-brown': '#B8956A',
        'kulla-cream': '#F5F1E8',
        'kulla-off-white': '#FFFAF0',
      },
      fontFamily: {
        sans: ['Geist', 'system-ui', 'sans-serif'],
        display: ['Geist', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
