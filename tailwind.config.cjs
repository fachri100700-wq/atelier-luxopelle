/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.html', './assets/js/**/*.js'],
  theme: {
    extend: {
      colors: {
        espresso: '#211913',
        'espresso-soft': '#38291f',
        leather: '#8a5232',
        cognac: '#b8794f',
        brass: '#c49b66',
        cream: '#f5f0e8',
        paper: '#fbf8f2',
        sand: '#e8ded0',
        muted: '#81766a',
        line: 'rgba(45, 34, 25, .13)',
        ink: '#211913',
        forest: '#38291f',
        moss: '#81766a',
        sage: '#eee5d9',
      },
      fontFamily: {
        sans: ['DM Sans', 'Arial', 'sans-serif'],
        editorial: ['Playfair Display', 'Georgia', 'serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      boxShadow: {
        editorial: '0 24px 70px rgba(33, 25, 19, .12)',
      },
      keyframes: {
        'hero-settle': {
          from: { transform: 'scale(1.08)', filter: 'brightness(.8)' },
          to: { transform: 'scale(1.025)', filter: 'brightness(1)' },
        },
        'banner-copy-enter': {
          '0%': { opacity: '0', transform: 'translate3d(0, 24px, 0)' },
          '100%': { opacity: '1', transform: 'translate3d(0, 0, 0)' },
        },
        'hero-kicker-enter': {
          '0%': { opacity: '0', transform: 'translate3d(0, 14px, 0)' },
          '100%': { opacity: '1', transform: 'translate3d(0, 0, 0)' },
        },
        'hero-title-enter': {
          '0%': { opacity: '0', transform: 'translate3d(0, 32px, 0)', filter: 'blur(5px)' },
          '100%': { opacity: '1', transform: 'translate3d(0, 0, 0)', filter: 'blur(0)' },
        },
        'hero-copy-enter': {
          '0%': { opacity: '0', transform: 'translate3d(0, 20px, 0)' },
          '100%': { opacity: '1', transform: 'translate3d(0, 0, 0)' },
        },
        'hero-actions-enter': {
          '0%': { opacity: '0', transform: 'translate3d(0, 18px, 0)' },
          '100%': { opacity: '1', transform: 'translate3d(0, 0, 0)' },
        },
        'hero-footer-enter': {
          '0%': { opacity: '0', transform: 'translate3d(0, 8px, 0)' },
          '100%': { opacity: '1', transform: 'translate3d(0, 0, 0)' },
        },
        'scroll-line': {
          '0%': { top: '-100%' },
          '55%, 100%': { top: '100%' },
        },
      },
      animation: {
        'hero-settle': 'hero-settle 1.2s cubic-bezier(.2,.7,.2,1) both',
        'banner-copy-enter': 'banner-copy-enter .85s cubic-bezier(.2,.7,.2,1) .12s both',
        'hero-kicker-enter': 'hero-kicker-enter .65s cubic-bezier(.2,.7,.2,1) .18s both',
        'hero-title-enter': 'hero-title-enter .95s cubic-bezier(.2,.7,.2,1) .28s both',
        'hero-copy-enter': 'hero-copy-enter .75s cubic-bezier(.2,.7,.2,1) .48s both',
        'hero-actions-enter': 'hero-actions-enter .75s cubic-bezier(.2,.7,.2,1) .62s both',
        'hero-footer-enter': 'hero-footer-enter .65s cubic-bezier(.2,.7,.2,1) .78s both',
        'scroll-line': 'scroll-line 1.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
