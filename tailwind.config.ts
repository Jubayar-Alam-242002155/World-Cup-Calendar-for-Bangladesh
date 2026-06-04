import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: ['./app/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        glow: '0 20px 50px rgba(38, 75, 186, 0.15)'
      },
      backgroundImage: {
        hero: 'linear-gradient(180deg, rgba(13, 27, 68, 0.96), rgba(10, 17, 34, 0.96))'
      }
    }
  },
  plugins: []
};

export default config;
