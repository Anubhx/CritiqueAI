import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg:      '#030406',
        surface: '#090B0F',
        'surface-raised': '#0F131B',
        border:  'rgba(255,255,255,0.08)',
        'text-primary':   '#F3F5F8',
        'text-secondary': '#9AA2B0',
        'text-tertiary':  '#7C8594',
        accent: {
          DEFAULT: '#5E8BFF',
          mid:     '#89A8E8',
          silver:  '#E6EDF7',
          dark:    '#3861D6',
          glow:    'rgba(94,139,255,0.28)',
          surface: 'rgba(94,139,255,0.10)',
        },
        severity: {
          critical: { text: '#FCA5A5', bg: 'rgba(239,68,68,0.12)', border: 'rgba(239,68,68,0.26)' },
          major:    { text: '#FCD34D', bg: 'rgba(245,158,11,0.12)', border: 'rgba(245,158,11,0.26)' },
          minor:    { text: '#6EE7B7', bg: 'rgba(16,185,129,0.10)', border: 'rgba(16,185,129,0.22)' },
          suggestion:{ text: '#BAE6FD', bg: 'rgba(94,139,255,0.12)', border: 'rgba(94,139,255,0.28)' },
        },
      },
      fontFamily: {
        display: ['var(--font-barlow)', 'Barlow Condensed', 'Oswald', 'sans-serif'],
        sans:    ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        mono:    ['var(--font-mono)', 'JetBrains Mono', 'Menlo', 'monospace'],
      },
      fontSize: {
        'display': ['clamp(48px,7.4vw,92px)', { lineHeight: '0.96', fontWeight: '700', letterSpacing: '-0.02em' }],
        'h1':  ['clamp(30px,4.2vw,52px)', { lineHeight: '1.02', fontWeight: '700', letterSpacing: '-0.02em' }],
        'h2':  ['clamp(22px,2.8vw,34px)', { lineHeight: '1.14', fontWeight: '600' }],
        'h3':  ['17px', { lineHeight: '1.4', fontWeight: '600' }],
        'body': ['15px', { lineHeight: '1.65' }],
        'small': ['13px', { lineHeight: '1.5' }],
        'label': ['11px', { lineHeight: '1.4', fontWeight: '500', letterSpacing: '0.14em' }],
        'mono-sm': ['12px', { lineHeight: '1.4', fontWeight: '500' }],
      },
      borderRadius: {
        '2xl': '16px',
        'xl':  '12px',
        'lg':  '10px',
        'md':  '8px',
        'sm':  '4px',
      },
      boxShadow: {
        'glow-sm': '0 0 14px rgba(94,139,255,0.24)',
        'glow-md': '0 0 28px rgba(94,139,255,0.32)',
        'glow-lg': '0 0 46px rgba(94,139,255,0.26), 0 0 90px rgba(137,168,232,0.12)',
        'card':    '0 4px 24px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)',
        'card-hover': '0 12px 40px rgba(0,0,0,0.75), 0 0 32px rgba(94,139,255,0.14)',
        'inner-highlight': 'inset 0 1px 0 rgba(230,237,247,0.07)',
      },
      keyframes: {
        'marquee-scroll': {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'marquee': 'marquee-scroll 28s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
