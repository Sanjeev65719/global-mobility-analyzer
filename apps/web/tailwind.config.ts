import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: 'var(--paper)',
        surface: 'var(--surface)',
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        line: 'var(--rule)',
        action: 'var(--terracotta)',
        success: 'var(--moss)',
        warning: 'var(--terracotta)',
        danger: 'var(--signal)',
      },
      fontFamily: {
        sans: ['Segoe UI', 'Helvetica Neue', 'Arial', 'sans-serif'],
        display: ['Georgia', 'Times New Roman', 'serif'],
      },
      borderRadius: { none: '0px', sm: '2px', md: '3px', lg: '4px' },
    },
  },
  plugins: [],
} satisfies Config
