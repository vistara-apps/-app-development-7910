/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210, 40%, 96%)',
        muted: 'hsl(210, 30%, 60%)',
        accent: 'hsl(189, 100%, 50%)',
        primary: 'hsl(222, 87%, 55%)',
        surface: 'hsl(0, 0%, 100%)',
      },
      borderRadius: {
        'lg': '24px',
        'md': '16px',
        'sm': '12px',
        'xs': '8px',
        '2xs': '4px',
      },
      spacing: {
        'xs': '8px',
        'sm': '12px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xs': '4px',
      },
      boxShadow: {
        'card': '0 5px 15px hsla(0, 0%, 0%, 0.08)',
        'modal': '0 20px 40px hsla(0, 0%, 0%, 0.1)',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
        'slide-up': 'slideUp 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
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
}