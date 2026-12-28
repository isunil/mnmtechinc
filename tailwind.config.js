/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
      colors: {
        'page': '#000000',
        'surface': '#0a0a0c',
        'surface-elevated': '#111114',
        'surface-hover': '#16161a',
        'border-subtle': '#1c1c21',
        'border-light': '#27272f',
        'border-focus': '#3b82f6',
        'primary': '#ededed',
        'secondary': '#a1a1aa',
        'muted': '#71717a',
        'inverse': '#000000',
        'blue': { DEFAULT: '#3b82f6', hover: '#2563eb' },
        'cyan': '#06b6d4',
        'emerald': '#10b981',
      },
      fontFamily: {
        sans: [
          '"Inter"',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
        mono: [
          '"JetBrains Mono"',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          'monospace',
        ],
      },
      maxWidth: {
        'page': '1140px',
      },
      spacing: {
        'nav': '64px',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'full': '9999px',
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: 1.4 }],
        'sm': ['0.825rem', { lineHeight: 1.5 }],
        'base': ['0.9rem', { lineHeight: 1.6 }],
        'lg': ['0.975rem', { lineHeight: 1.6 }],
        'xl': ['1.05rem', { lineHeight: 1.6 }],
        '2xl': ['1.2rem', { lineHeight: 1.65 }],
        '3xl': ['1.4rem', { lineHeight: 1.7 }],
        '4xl': ['1.8rem', { lineHeight: 1.8 }],
      },
      boxShadow: {
        'card': '0 30px 60px -12px rgba(0, 0, 0, 0.8)',
        'card-hover': '0 40px 70px -10px rgba(0, 0, 0, 0.9)',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        'glow-pulse': 'glow-pulse 4s ease-in-out infinite',
      },
    },
  },
};
