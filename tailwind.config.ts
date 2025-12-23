import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Couleurs principales Renoveu
        sage: {
          DEFAULT: '#7B9382',
          50: '#F5F7F6',
          100: '#E8EDE9',
          200: '#D1DBD4',
          300: '#BAC9BF',
          400: '#A3B7AA',
          500: '#7B9382',
          600: '#5F7568',
          700: '#47574E',
          800: '#2F3934',
          900: '#171C1A',
        },
        orange: {
          DEFAULT: '#E89944',
          50: '#FDF7F0',
          100: '#FAEEE0',
          200: '#F5DDC1',
          300: '#F0CBA2',
          400: '#EBB283',
          500: '#E89944',
          600: '#D67E1E',
          700: '#A66017',
          800: '#764310',
          900: '#462709',
        },
        anthracite: {
          DEFAULT: '#2D3436',
          50: '#F6F7F7',
          100: '#ECEEED',
          200: '#D9DCDB',
          300: '#C6CAC9',
          400: '#B3B8B7',
          500: '#6C7072',
          600: '#545859',
          700: '#3D4041',
          800: '#2D3436',
          900: '#1A1C1D',
        },
        'off-white': '#FAF9F6',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-in-out',
        'slide-up': 'slideUp 0.8s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
