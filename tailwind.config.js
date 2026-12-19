/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        olive: '#61892F',
        lime: '#86C232',
        charcoal: { DEFAULT: '#222629', 800: '#474B4F', 900: '#1a1d1f', 950: '#101416' },
        slate2: '#474B4F',
        neutral2: '#6B6E70',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: { DEFAULT: '0.25rem', lg: '0.5rem' },
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        accordion: { from: { opacity: '0', transform: 'translateY(-4px)' }, to: { opacity: '1', transform: 'none' } },
        float: { '0%, 100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-10px)' } },
      },
      animation: { fadeIn: 'fadeIn .8s ease both', accordion: 'accordion .3s ease both', float: 'float 6s ease-in-out infinite' },
    },
  },
  plugins: [],
}
