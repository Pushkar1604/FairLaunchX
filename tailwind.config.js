// /** @type {import('tailwindcss').Config} */
// export default {
//   content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
//   theme: {
//     extend: {},
//   },
//   plugins: [],
// };

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Primary Color Scheme
        bathom: {
          50: '#f0fdfa',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6', // Base Teal
          600: '#0d9488',
          700: '#0f766e', // Main Bathom color
          800: '#115e59',
          900: '#134e4a',
          950: '#042f2e',
        },
        bevelgome: {
          50: '#fefce8',
          100: '#fef9c3',
          200: '#fef08a',
          300: '#fde047',
          400: '#facc15', // Base Gold
          500: '#eab308', // Main Bevelgome color
          600: '#ca8a04',
          700: '#a16207',
          800: '#854d0e',
          900: '#713f12',
          950: '#422006',
        },
        
        // Extended Palette
        dark: {
          DEFAULT: '#0f172a',
          100: '#e2e8f0',
          200: '#cbd5e1',
          300: '#94a3b8',
          400: '#64748b',
          500: '#475569',
          600: '#334155',
          700: '#1e293b',
          800: '#0f172a', // Base dark
          900: '#020617',
        },
        light: {
          DEFAULT: '#f1f5f9',
          50: '#f8fafc',
          100: '#f1f5f9', // Base light
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
        },
      },
      boxShadow: {
        'bathom': '0 4px 14px 0 rgba(0, 109, 119, 0.2)',
        'bevelgome': '0 4px 14px 0 rgba(233, 196, 106, 0.25)',
        'glow-teal': '0 0 10px 2px rgba(14, 165, 233, 0.5)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { opacity: '1' },
          '50%': { 
            opacity: '0.7',
            boxShadow: '0 0 10px 2px rgba(14, 165, 233, 0.5)'
          },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('tailwindcss-animate'),
  ],
};