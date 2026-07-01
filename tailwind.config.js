/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        base: '#070810',
        surface: '#0d0f1a',
        elevated: '#12141f',
        line: 'rgba(255,255,255,0.08)',
        line2: 'rgba(255,255,255,0.14)',
        ink: '#f0f2fa',
        muted: '#a5adc6',
        faint: '#6b7391',
        indigo: {
          DEFAULT: '#6366f1',
          soft: '#818cf8',
        },
        cyan: {
          DEFAULT: '#22d3ee',
          soft: '#67e8f9',
        },
      },
      fontFamily: {
        sans: ['Outfit', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      boxShadow: {
        soft: '0 8px 30px rgba(0,0,0,0.25)',
        glow: '0 12px 40px rgba(99,102,241,0.35)',
        card: '0 20px 50px rgba(0,0,0,0.4)',
      },
      keyframes: {
        shine: { to: { backgroundPosition: '200% center' } },
        floaty: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-9px)' } },
        blink: { '50%': { opacity: '0' } },
        drift1: { '0%,100%': { transform: 'translate(0,0)' }, '50%': { transform: 'translate(70px,50px)' } },
        drift2: { '0%,100%': { transform: 'translate(0,0)' }, '50%': { transform: 'translate(-60px,70px)' } },
        drift3: { '0%,100%': { transform: 'translate(0,0)' }, '50%': { transform: 'translate(50px,-60px)' } },
      },
      animation: {
        shine: 'shine 6s linear infinite',
        floaty: 'floaty 5s ease-in-out infinite',
        blink: 'blink 1s steps(1) infinite',
        drift1: 'drift1 20s ease-in-out infinite',
        drift2: 'drift2 24s ease-in-out infinite',
        drift3: 'drift3 22s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
