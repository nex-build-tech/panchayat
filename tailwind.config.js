/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // Primary green palette (government + nature)
        primary: {
          50:  '#e8f5ee',
          100: '#c6e8d2',
          200: '#9dd5b2',
          300: '#6dc28e',
          400: '#45b172',
          500: '#1a9f56',
          600: '#12914c',
          700: '#0F4C35',
          800: '#0a3526',
          900: '#051e15',
        },
        // Saffron accent
        saffron: {
          50:  '#fff8e6',
          100: '#ffedb8',
          200: '#ffe088',
          300: '#ffd055',
          400: '#ffc228',
          500: '#FFB300',
          600: '#e6a000',
          700: '#cc8e00',
          800: '#a67300',
          900: '#7a5500',
        },
        // Neutral/slate for backgrounds
        surface: {
          50:  '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
        },
        // Status colors
        success: '#22c55e',
        warning: '#f59e0b',
        error:   '#ef4444',
        info:    '#3b82f6',
        // Dark background
        dark: {
          bg:       '#0a0f1a',
          surface:  '#111827',
          card:     '#1a2236',
          border:   '#1f2d40',
          muted:    '#374151',
        },
        light: {
          bg:      '#f8fafc',
          surface: '#ffffff',
          card:    '#ffffff',
          border:  '#e2e8f0',
          muted:   '#f1f5f9',
        },
      },
      fontFamily: {
        sans:        ['Poppins_400Regular'],
        'sans-md':   ['Poppins_500Medium'],
        'sans-semi': ['Poppins_600SemiBold'],
        'sans-bold': ['Poppins_700Bold'],
        heading:     ['Poppins_700Bold'],
        mono:        ['SpaceMono_400Regular'],
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
        '4xl': '32px',
      },
      spacing: {
        '18': '72px',
        '22': '88px',
        '88': '352px',
        '128': '512px',
      },
      boxShadow: {
        soft:    '0 2px 8px rgba(0,0,0,0.08)',
        medium:  '0 4px 16px rgba(0,0,0,0.12)',
        strong:  '0 8px 32px rgba(0,0,0,0.16)',
        glow:    '0 0 20px rgba(15,76,53,0.3)',
        saffron: '0 0 20px rgba(255,179,0,0.3)',
      },
    },
  },
  plugins: [],
};
