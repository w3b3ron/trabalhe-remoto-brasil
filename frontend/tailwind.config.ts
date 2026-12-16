import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Identidade workulheta (newsletter + Instagram @workulheta), 2026-12-16
        surface: {
          light: '#FFFFFF',
          dark: '#10201C',
        },
        accent: {
          DEFAULT: '#238A73', // verde workulheta
          hover: '#1B6E5B',
        },
        'text-primary': {
          light: '#203331',
          dark: '#EAF4EF',
        },
        brand: {
          deep: '#103E3D',
          card: '#10201C',
          border: '#29453C',
          mint: '#43C9A0',
          green: '#238A73',
          soft: '#EAF4EF',
          gold: '#F2C46D',
          ice: '#F5F7F6',
          graphite: '#203331',
        },
      },
      fontFamily: {
        sans: [
          'Inter Variable',
          '-apple-system',
          'BlinkMacSystemFont',
          'SF Pro Display',
          'Inter',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
      // Escala tipográfica ampliada (UX mobile, 2026-12-16): corpo legível,
      // títulos proporcionais sem estourar em telas pequenas.
      fontSize: {
        xs: ['0.8125rem', { lineHeight: '1.125rem' }],
        sm: ['0.9375rem', { lineHeight: '1.375rem' }],
        base: ['1.0625rem', { lineHeight: '1.625rem' }],
        lg: ['1.1875rem', { lineHeight: '1.75rem' }],
        xl: ['1.3125rem', { lineHeight: '1.875rem' }],
        '2xl': ['1.5625rem', { lineHeight: '2rem' }],
        '3xl': ['1.9375rem', { lineHeight: '2.375rem' }],
        '4xl': ['2.3125rem', { lineHeight: '2.625rem' }],
        '5xl': ['2.875rem', { lineHeight: '3.125rem' }],
      },
      borderRadius: {
        'app-card': '1.25rem', // 20px radius estilo iOS
      },
      boxShadow: {
        'app-card': '0 4px 24px rgba(0, 0, 0, 0.06)',
        'app-card-hover': '0 8px 32px rgba(0, 0, 0, 0.12)',
      },
    },
  },
  plugins: [],
};

export default config;
