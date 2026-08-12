/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bio: {
          dark: '#050811',
          card: '#0a101f',
          surface: '#111a2e',
          border: 'rgba(16, 185, 129, 0.15)',
          emerald: '#10b981',
          cyan: '#06b6d4',
          teal: '#14b8a6',
          indigo: '#6366f1',
          purple: '#a855f7',
          glow: 'rgba(6, 182, 212, 0.4)',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(circle at 50% 20%, rgba(6, 182, 212, 0.15) 0%, rgba(16, 185, 129, 0.08) 35%, rgba(5, 8, 17, 0.95) 100%)',
        'grid-pattern': 'radial-gradient(circle, rgba(6, 182, 212, 0.1) 1px, transparent 1px)',
        'glow-card': 'linear-gradient(135deg, rgba(17, 26, 46, 0.8) 0%, rgba(10, 16, 31, 0.9) 100%)',
      },
      animation: {
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'shimmer': 'shimmer 2.5s infinite linear',
        'dna-twist': 'dnaTwist 12s ease-in-out infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', filter: 'drop-shadow(0 0 15px rgba(6, 182, 212, 0.5))' },
          '50%': { opacity: '0.8', filter: 'drop-shadow(0 0 25px rgba(16, 185, 129, 0.7))' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        dnaTwist: {
          '0%, 100%': { transform: 'rotate(0deg) scale(1)' },
          '50%': { transform: 'rotate(180deg) scale(1.05)' },
        }
      }
    },
  },
  plugins: [],
}
