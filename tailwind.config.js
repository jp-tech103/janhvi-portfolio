/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: '#0a0a12',
        surface: '#12121d',
        card: '#171725',
        accent: '#8b5cf6',
        accent2: '#06b6d4',
        accent3: '#ec4899'
      },
      fontFamily: {
        sans: ['Sora', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      },
      animation: {
        blob: 'blob 12s infinite',
        'spin-slow': 'spin 8s linear infinite',
        marquee: 'marquee 30s linear infinite'
      },
      keyframes: {
        blob: {
          '0%, 100%': { transform: 'translate(0,0) scale(1)' },
          '33%': { transform: 'translate(40px,-60px) scale(1.15)' },
          '66%': { transform: 'translate(-30px,30px) scale(0.9)' }
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }
        }
      }
    }
  },
  plugins: []
};
