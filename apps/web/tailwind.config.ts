import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: 'var(--canvas)',
        surface: 'var(--surface)',
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        line: 'var(--line)',
        action: 'var(--action)',
        success: 'var(--success)',
        warning: 'var(--warning)',
        danger: 'var(--danger)',
      },
      fontFamily: {
        sans: ['Atkinson Hyperlegible Next', 'Atkinson Hyperlegible', 'sans-serif'],
        display: ['Aptos Display', 'Atkinson Hyperlegible Next', 'sans-serif'],
      },
      borderRadius: { sm: '4px', md: '6px', lg: '8px' },
    },
  },
  plugins: [],
} satisfies Config
