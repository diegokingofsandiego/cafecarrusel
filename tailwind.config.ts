import type { Config } from 'tailwindcss'

export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'Cambria', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        hotpink: {
          DEFAULT: '#FF1493',
          light: '#FF69B4',
          dark: '#C71585',
          deep: '#8B0057',
        },
        cream: {
          DEFAULT: '#FEF3C7',
          dark: '#FDE68A',
        },
        blush: {
          DEFAULT: '#FDE8E8',
          deep: '#F9BCBC',
        },
        gold: {
          DEFAULT: '#EAB308',
          light: '#FDE68A',
          dark: '#D97706',
        },
      },
      keyframes: {
        'pulse-ring': {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.7' },
          '50%': { transform: 'scale(1.08)', opacity: '0' },
        },
        'gold-shimmer': {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        'petal-drift': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-6px) rotate(3deg)' },
        },
      },
      animation: {
        'pulse-ring': 'pulse-ring 2.5s ease-in-out infinite',
        'gold-shimmer': 'gold-shimmer 3s linear infinite',
        'petal-drift': 'petal-drift 4s ease-in-out infinite',
      },
      boxShadow: {
        'gold-luxury': '0 0 35px rgba(234,179,8,0.5)',
        'gold-glow': '0 0 60px rgba(234,179,8,0.3)',
        'pink-glow': '0 0 40px rgba(255,20,147,0.4)',
      },
    },
  },
  plugins: [],
} satisfies Config
