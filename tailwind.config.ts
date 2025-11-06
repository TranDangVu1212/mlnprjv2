import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0e0e0e',
        text: '#e7e7e7',
        'copper-gold': '#b87333',
        'silver-gray': '#bfc5cc',
        'fintech-blue': '#1f6feb',
        frame: '#2a2a2a',
        muted: '#8e939a',
      },
      borderRadius: {
        card: '1.25rem',
        panel: '1.5rem',
      },
      boxShadow: {
        frame: '0 10px 30px rgba(0,0,0,0.4)',
        copper: '0 0 20px rgba(184,115,51,0.3)',
        silver: '0 0 15px rgba(191,197,204,0.2)',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'noise': 'url("/noise.png")',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)',
        'slide-up': 'slideUp 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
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
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { filter: 'brightness(1)' },
          '100%': { filter: 'brightness(1.2)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
