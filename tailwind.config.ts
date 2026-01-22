import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // ================================
      // DESERT ROSE THEME - Bellissima
      // Soft, sophisticated, luxury beauty
      // ================================
      colors: {
        // Primary: Dusty Rose - Elegante y femenino
        primary: {
          50: '#fdf8f8',
          100: '#faeeed',
          200: '#f5dada',
          300: '#edbfbf',
          400: '#e09999',
          500: '#d4a5a5', // Dusty Rose principal
          600: '#c48888',
          700: '#a66b6b',
          800: '#8a5858',
          900: '#734a4a',
          950: '#3d2626',
        },
        // Accent: Clay - Terroso y sofisticado
        clay: {
          50: '#fdf7f5',
          100: '#faede8',
          200: '#f5d8cf',
          300: '#ecbba8',
          400: '#d69a7f',
          500: '#b87d6d', // Clay principal
          600: '#a66b5a',
          700: '#8a574a',
          800: '#724941',
          900: '#5f3f39',
          950: '#321f1b',
        },
        // Sand: Fondos calidos
        sand: {
          50: '#fefcfa',
          100: '#fdf8f3',
          200: '#f9efe4',
          300: '#e8d5c4', // Sand principal
          400: '#d9c0a8',
          500: '#c9a88a',
          600: '#b8926e',
          700: '#9a7858',
          800: '#7d614a',
          900: '#66503e',
        },
        // Deep Burgundy: Contraste dramatico
        burgundy: {
          50: '#faf5f7',
          100: '#f5eaef',
          200: '#edd7e0',
          300: '#dfb8c6',
          400: '#c98da1',
          500: '#b16a83',
          600: '#965266',
          700: '#7d4152',
          800: '#693946',
          900: '#5d2e46', // Burgundy principal
          950: '#361826',
        },
      },
      fontFamily: {
        // Cormorant Garamond para headings - Elegante y refinada
        display: ['var(--font-display)', 'Georgia', 'serif'],
        // DM Sans para body
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-2xl': ['5rem', { lineHeight: '1', letterSpacing: '-0.02em' }],
        'display-xl': ['4rem', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display-lg': ['3rem', { lineHeight: '1.1', letterSpacing: '-0.01em' }],
        'display-md': ['2.25rem', { lineHeight: '1.2' }],
        'display-sm': ['1.875rem', { lineHeight: '1.3' }],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(93, 46, 70, 0.05), 0 10px 20px -2px rgba(93, 46, 70, 0.03)',
        'soft-lg': '0 4px 30px rgba(93, 46, 70, 0.06)',
        'glow': '0 0 25px rgba(212, 165, 165, 0.3)',
        'glow-lg': '0 0 50px rgba(212, 165, 165, 0.25)',
        'card': '0 25px 50px -12px rgba(93, 46, 70, 0.12)',
        'card-hover': '0 35px 70px -15px rgba(93, 46, 70, 0.18)',
        'dramatic': '0 50px 100px -20px rgba(93, 46, 70, 0.2)',
        'elevation-1': '0 1px 3px rgba(93, 46, 70, 0.08)',
        'elevation-2': '0 4px 6px rgba(93, 46, 70, 0.06)',
        'elevation-3': '0 10px 20px rgba(93, 46, 70, 0.08)',
        'elevation-4': '0 20px 40px rgba(93, 46, 70, 0.12)',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
        'fade-in': 'fadeIn 0.6s ease-out',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'gradient': 'gradient 12s ease infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'scale-in': 'scaleIn 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        'reveal-up': 'revealUp 0.9s cubic-bezier(0.16, 1, 0.3, 1)',
        'blur-in': 'blurIn 0.7s ease-out',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        revealUp: {
          '0%': { opacity: '0', transform: 'translateY(100%)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        blurIn: {
          '0%': { opacity: '0', filter: 'blur(12px)' },
          '100%': { opacity: '1', filter: 'blur(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        // Desert Rose gradientes
        'rose-gradient': 'linear-gradient(135deg, #d4a5a5 0%, #edbfbf 100%)',
        'rose-radial': 'radial-gradient(ellipse at center, #faeeed 0%, #e8d5c4 100%)',
        'burgundy-gradient': 'linear-gradient(135deg, #5d2e46 0%, #7d4152 50%, #965266 100%)',
        'warm-gradient': 'linear-gradient(135deg, #e8d5c4 0%, #f5dada 100%)',
        // Texturas
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        'mesh': 'linear-gradient(to right, rgba(212, 165, 165, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(212, 165, 165, 0.03) 1px, transparent 1px)',
      },
      backgroundSize: {
        'mesh': '50px 50px',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'expo-out': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'luxury': 'cubic-bezier(0.25, 0.1, 0.25, 1)',
      },
    },
  },
  plugins: [],
}

export default config
