/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
      colors: {
        page: '#000000',
        surface: '#0a0a0c',
        'surface-elevated': '#111114',
        'surface-hover': '#16161a',
        'border-subtle': '#1c1c21',
        'border-light': '#27272f',
        'border-focus': '#3b82f6',
        primary: '#ededed',
        secondary: '#a1a1aa',
        muted: '#71717a',
        inverse: '#000000',
        blue: { DEFAULT: '#3b82f6', hover: '#2563eb' },
        cyan: '#06b6d4',
        emerald: '#10b981',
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
        page: '1140px',
      },
      spacing: {
        nav: '64px',
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '16px',
      },
      boxShadow: {
        card: '0 30px 60px -12px rgba(0, 0, 0, 0.8)',
      },
    },
  },
};
