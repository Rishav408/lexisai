import { type Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        border: '#E8E7E3',
        background: '#F5F4F0',
        foreground: '#1A1A18',
        muted: { DEFAULT: '#F0EFE9', foreground: '#6B6A67' },
        accent: { DEFAULT: '#1A1A18', foreground: '#FFFFFF' },
        destructive: { DEFAULT: '#D93025', foreground: '#FFFFFF' },
      },
      borderRadius: {
        lg: '0.75rem',
        md: '0.5rem',
        sm: '0.375rem',
      },
    },
  },
  plugins: [],
};

export default config;
