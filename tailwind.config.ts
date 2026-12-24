import type { Config } from 'tailwindcss';
import animate from 'tailwindcss-animate';

const config: Config = {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1.5rem',
        lg: '2rem',
      },
      screens: {
        '2xl': '1380px',
      },
    },
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        // AIRFAN Premium Industrial Brand Palette
        navy: {
          950: '#040914',
          900: '#060D1A',
          850: '#0A1426',
          800: '#0E1B33',
          700: '#162747',
          600: '#1E355F',
        },
        graphite: {
          950: '#11161F',
          900: '#181F2C',
          800: '#222B3B',
          700: '#313D52',
          600: '#475569',
          500: '#64748B',
          400: '#94A3B8',
          300: '#CBD5E1',
          200: '#E2E8F0',
          100: '#EEF2F6',
          50: '#F6F8FB',
        },
        electric: {
          DEFAULT: '#00AEEF',
          50: '#E6F7FE',
          100: '#CCF0FD',
          200: '#99E0FB',
          300: '#59CDF8',
          400: '#1FB8F5',
          500: '#00AEEF',
          600: '#008BC4',
          700: '#006E9D',
          800: '#005175',
          900: '#003852',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      boxShadow: {
        industrial: '0 10px 30px -12px rgba(6, 13, 26, 0.14)',
        'industrial-lg': '0 24px 60px -20px rgba(6, 13, 26, 0.28)',
        electric: '0 0 0 1px rgba(0, 174, 239, 0.35), 0 10px 30px -10px rgba(0, 174, 239, 0.45)',
      },
      backgroundImage: {
        'tech-grid':
          'linear-gradient(to right, rgba(148, 163, 184, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.08) 1px, transparent 1px)',
        'tech-grid-light':
          'linear-gradient(to right, rgba(14, 27, 51, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(14, 27, 51, 0.05) 1px, transparent 1px)',
        'navy-radial':
          'radial-gradient(circle at 75% 25%, rgba(0, 174, 239, 0.22), transparent 45%), radial-gradient(circle at 20% 80%, rgba(14, 165, 233, 0.12), transparent 40%)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'turbine-spin': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        'pulse-line': {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'turbine-spin': 'turbine-spin 18s linear infinite',
        'pulse-line': 'pulse-line 3s ease-in-out infinite',
      },
    },
  },
  plugins: [animate],
};

export default config;

