import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#F9F8F6',
        secondary: '#F2F0EC',
        tertiary: '#EAE6DF',
        'dark-bg': '#141920',
        'dark-card': '#1C232D',
        'dark-border': 'rgba(255,255,255,0.08)',
        'light-border': 'rgba(0,0,0,0.06)',
        accent: '#4F46E5',
        'text-primary': '#111827',
        'text-secondary': '#6B7280',
        'text-muted': '#9CA3AF',
      },
      fontFamily: {
        display: ['Geist', 'Inter', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
      },
      borderRadius: {
        '2xl': '16px',
      },
    },
  },
  plugins: [],
}
export default config
