import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FAFAF7',
        ink: '#1A1918',
        muted: '#6B6560',
        accent: '#8B6310',
        'accent-light': '#F5EDD8',
        border: '#E8E3DC',
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      typography: {
        DEFAULT: {
          css: {
            color: '#1A1918',
            fontFamily: 'var(--font-inter)',
          },
        },
      },
    },
  },
  plugins: [],
}

export default config
