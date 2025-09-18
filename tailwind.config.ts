import type { Config } from 'tailwindcss';
import typography from '@tailwindcss/typography';

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './content/**/*.{ts,tsx}'
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '2rem',
        lg: '3rem',
        xl: '4rem',
      },
      screens: {
        '2xl': '1280px'
      }
    },
    extend: {
      colors: {
        jade: {
          50: '#e6f5f2',
          100: '#ccebe5',
          200: '#99d7cb',
          300: '#66c3b2',
          400: '#33af98',
          500: '#0f8f78',
          600: '#0c6f5d',
          700: '#0a574a',
          800: '#083e36',
          900: '#062a26'
        },
        gold: {
          50: '#fff8e7',
          100: '#ffefc2',
          200: '#fde08a',
          300: '#f7cc5e',
          400: '#eab643',
          500: '#d4a037',
          600: '#b58329',
          700: '#8f621b',
          800: '#6b4713',
          900: '#4a310c'
        }
      },
      backgroundImage: {
        'radial-lux': 'radial-gradient(1200px 600px at 10% 10%, rgba(212,160,55,0.12), transparent), radial-gradient(800px 400px at 80% 30%, rgba(15,143,120,0.12), transparent)',
        'noise': "url('data:image/svg+xml;utf8,<svg xmlns=\\'http://www.w3.org/2000/svg\\' width=\\'100\\' height=\\'100\\' viewBox=\\'0 0 100 100\\'><filter id=\\'n\\'><feTurbulence type=\\'fractalNoise\\' baseFrequency=\\'0.8\\' numOctaves=\\'2\\'/><feColorMatrix type=\\'saturate\\' values=\\'0\\'/><feComponentTransfer><feFuncA type=\\'table\\' tableValues=\\'0 0.25\\'/></feComponentTransfer></filter><rect width=\\'100%\\' height=\\'100%\\' filter=\\'url(%23n)\\'/></svg>')"
      },
      boxShadow: {
        'elevated': '0 10px 30px -10px rgba(0,0,0,0.4)',
        'gold': '0 10px 30px -10px rgba(212,160,55,0.45)'
      }
    }
  },
  plugins: [typography]
};

export default config;
