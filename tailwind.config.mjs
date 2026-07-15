/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Geist Variable"', 'Geist', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"Geist Mono Variable"', '"Geist Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        // Solid tokens only — the gradient tokens (--surface, --bg-grad, --text-grad)
        // are applied through the .glass / .text-gradient classes in global.css.
        base: 'var(--bg-base)',
        surface2: 'var(--surface-2)',
        hair: 'var(--border)',
        hair2: 'var(--border-2)',
        content: {
          DEFAULT: 'var(--text)',
          body: 'var(--text-body)',
          muted: 'var(--text-muted)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          2: 'var(--accent-2)',
          link: 'var(--accent-link)',
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.9s cubic-bezier(0.16, 1, 0.3, 1) both',
        'float-a': 'floatA 22s ease-in-out infinite',
        'float-b': 'floatB 26s ease-in-out infinite',
        'float-c': 'floatC 30s ease-in-out infinite',
        'spin-slow': 'spinSlow 14s linear infinite',
        'pulse-dot': 'pulseDot 2.4s ease-in-out infinite',
        'text-sheen': 'textSheen 7s ease-in-out 1.2s infinite',
        'drift-glow': 'driftGlow 11s ease-in-out infinite',
        'scroll-hint': 'scrollHint 1.8s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'none' },
        },
        floatA: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '50%': { transform: 'translate(70px, -55px)' },
        },
        floatB: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '50%': { transform: 'translate(-55px, 45px)' },
        },
        floatC: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '50%': { transform: 'translate(35px, 65px)' },
        },
        spinSlow: {
          to: { transform: 'rotate(360deg)' },
        },
        // Keeps the hint dot travelling inside its capsule.
        scrollHint: {
          '0%, 100%': { transform: 'translateY(0)', opacity: '1' },
          '50%': { transform: 'translateY(14px)', opacity: '0.4' },
        },
        pulseDot: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(74, 222, 138, 0.55)' },
          '50%': { boxShadow: '0 0 0 7px rgba(74, 222, 138, 0)' },
        },
        textSheen: {
          '0%, 100%': { backgroundPosition: '50% 0%' },
          '50%': { backgroundPosition: '50% 100%' },
        },
        driftGlow: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)', opacity: '0.9' },
          '50%': { transform: 'translate(-9%, 7%) scale(1.14)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
