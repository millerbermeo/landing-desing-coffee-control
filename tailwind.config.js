/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Paleta de marca tomada del sitio actual (coffeecontrol.com.co).
      // Los valores marcados con "marca" son los colores exactos del sitio original.
      colors: {
        cafe: {
          50: '#FBF6F0',
          100: '#F3E8DB',
          200: '#E5CFB6',
          300: '#D2B08A',
          400: '#B98D63',
          500: '#9A6F48',
          600: '#79583A', // marca: títulos
          700: '#674834', // marca: café principal (barra superior, botones)
          800: '#4E3628',
          900: '#413332', // marca: espresso (botones oscuros)
          950: '#241815',
        },
        pergamino: {
          50: '#FFFCEB',
          100: '#FEF7CC',
          200: '#FAE999', // marca: amarillo crema de las tarjetas de precio
          300: '#F5D766',
          400: '#EEC23A',
          500: '#D9A51E',
        },
        hoja: {
          100: '#D5F5E3',
          200: '#ABEBC6',
          300: '#7EE2A8',
          400: '#4FD98C',
          500: '#2ECC71', // marca: verde (WhatsApp, acentos)
          600: '#25A85C',
          700: '#1E8449',
          800: '#186A3B',
          900: '#0F4426',
        },
        cereza: {
          300: '#EE8A7E',
          400: '#D9483B',
          500: '#C0392B',
          600: '#A3161A',
          700: '#7F1416',
          800: '#5E0F12',
        },
        fique: {
          100: '#F4E9D2',
          200: '#E9D5AE',
          300: '#DBBB85',
          400: '#D2AF77', // tono del costal de fique
          500: '#B8935A',
          600: '#9A7745',
        },
      },
      fontFamily: {
        // Diseño 1 · Cosecha
        fraunces: ['"Fraunces Variable"', 'Georgia', 'serif'],
        nunito: ['"Nunito Variable"', 'system-ui', 'sans-serif'],
        // Diseño 2 · Tueste oscuro
        unbounded: ['"Unbounded Variable"', 'system-ui', 'sans-serif'],
        manrope: ['"Manrope Variable"', 'system-ui', 'sans-serif'],
        // Diseño 3 · Bento
        gabarito: ['"Gabarito Variable"', 'system-ui', 'sans-serif'],
        figtree: ['"Figtree Variable"', 'system-ui', 'sans-serif'],
        // Diseño 4 · Fique
        stencil: ['"Big Shoulders Stencil Variable"', 'Impact', 'sans-serif'],
        archivo: ['"Archivo Variable"', 'system-ui', 'sans-serif'],
        // Diseño 5 · Ruta
        bricolage: ['"Bricolage Grotesque Variable"', 'system-ui', 'sans-serif'],
        instrument: ['"Instrument Sans Variable"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
