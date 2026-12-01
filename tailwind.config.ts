import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Scoreboard theme: dark green + white, orange accents.
        ink: '#ffffff',
        card: '#ffffff',
        card2: '#e8f5ee',
        brand: { DEFAULT: '#0b3d2e', light: '#178a5b', dark: '#062e22' },
        field: { DEFAULT: '#0b3d2e', light: '#178a5b', deep: '#062e22' },
        accent: { DEFAULT: '#ffa51f', light: '#ffc65c', dark: '#e08a00' },
        navy: { DEFAULT: '#0b3d2e', light: '#14532d', deep: '#062e22' },
        electric: { DEFAULT: '#178a5b', light: '#22b573', dark: '#0b3d2e' },
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'Archivo', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
