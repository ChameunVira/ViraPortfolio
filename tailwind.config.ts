import type { Config } from 'tailwindcss';

//  resusable style config for papper note book & backgroun grid theme:
// - theme
// - thypography
// - box decoration

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './data/**/*.ts'],
  theme: {
    extend: {
      colors: {
        paper: 'rgb(var(--paper) / <alpha-value>)',
        card: 'rgb(var(--card) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        'ink-soft': 'rgb(var(--ink-soft) / <alpha-value>)',
        pen: 'rgb(var(--pen) / <alpha-value>)',
        tape: '#e6d9a8',
      },
      fontFamily: {
        hand: ['var(--font-caveat)', 'Segoe Print', 'cursive'],
        sans: ['var(--font-inter)', 'sys  tem-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'hand-note': ['1.375rem', { lineHeight: '1.15', fontWeight: '600' }],
        'hand-heading': ['clamp(1.5rem, 5vw, 2.25rem)', { lineHeight: '1', fontWeight: '700' }],
        'hand-hero': ['clamp(3rem, 9vw, 4.8rem)', { lineHeight: '0.95', fontWeight: '700' }],
        'mono-tag': ['1rem', { lineHeight: '1.25', letterSpacing: '0.06em', fontWeight: '500' }], // 14px
        title: ['clamp(1.5rem, 4vw, 2.5rem)', { lineHeight: '1.1', fontWeight: '700', letterSpacing: '-0.02em' }],
        subtitle: ['1.125rem', { lineHeight: '1.4', fontWeight: '600' }],
        body: ['1.2rem', { lineHeight: '1.75', fontWeight: '400' }], // 18px
        'body-sm': ['1.15rem', { lineHeight: '1.6', fontWeight: '400' }], // 16px
      },
      boxShadow: {
        crisp: '5px 5px 0 0 rgb(var(--ink))',
        'crisp-sm': '3px 3px 0 0 rgb(var(--ink))',
      },
    },
  },
};

export default config;
