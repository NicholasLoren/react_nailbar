/** @type {import('tailwindcss').Config} */
// `content` is supplied by scripts/build.mjs: it scans the finished HTML pages,
// so the stylesheet holds exactly the classes the site uses.
export default {
  content: [],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      // The var() colours switch with dark mode (see src/css/site.css)
      colors: {
        page: 'var(--bg)',
        elevated: 'var(--bg-elevated)',
        muted: 'var(--bg-muted)',
        ink: 'var(--text-1)',
        body: 'var(--text-2)',
        soft: 'var(--text-3)',
        line: 'var(--border)',
        accent: { DEFAULT: '#C49A8A', muted: 'var(--accent-muted)' },
        gold: '#C8A96E',
      },
      boxShadow: {
        'cta-sm': '0 4px 20px rgba(196,154,138,0.3)',
        cta: '0 8px 30px rgba(196,154,138,0.35)',
        'cta-lg': '0 10px 40px rgba(196,154,138,0.4)',
      },
      transitionTimingFunction: {
        spring: 'cubic-bezier(.22,1,.36,1)',
      },
    },
  },
  plugins: [],
}
