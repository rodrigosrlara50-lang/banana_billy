/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#1E88E5', // Azul vibrante
          yellow: '#FDD835', // Amarelo tropical
          green: '#43A047', // Verde limão
          orange: '#FB8C00', // Laranja para CTAs
          dark: '#1F2937', // Texto escuro
          light: '#F9FAFB', // Fundo claro
        }
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'], // Poppins como default
        quicksand: ['Quicksand', 'sans-serif'], // Quicksand como alternativa amigável
      },
      animation: {
        'fly': 'fly 3s ease-in-out infinite',
        'float': 'float 4s ease-in-out infinite',
      },
      keyframes: {
        fly: {
          '0%, 100%': { transform: 'translateY(0) rotate(0)' },
          '50%': { transform: 'translateY(-10px) rotate(5deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}
