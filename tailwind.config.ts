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
        cyber: {
          bg: '#0a0a0f',
          surface: '#12121a',
          card: '#1a1a28',
          cyan: '#00d4ff',
          gold: '#ffd700',
          green: '#00ff88',
          red: '#ff4466',
          muted: '#6b7280',
          text: '#e2e8f0',
        },
      },
      fontFamily: {
        chinese: ['"Noto Sans SC"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
