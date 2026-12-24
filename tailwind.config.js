const shades = (name, steps) =>
  Object.fromEntries(steps.map((s) => [s, `rgb(var(--${name}-${s}) / <alpha-value>)`]))

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Los valores viven en src/colors.css como variables CSS.
      colors: {
        cafe: shades('cafe', [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]),
        pergamino: shades('pergamino', [50, 100, 200, 300, 400, 500]),
        hoja: shades('hoja', [100, 200, 300, 400, 500, 600, 700, 800, 900]),
        cereza: shades('cereza', [300, 400, 500, 600, 700, 800]),
        fique: shades('fique', [100, 200, 300, 400, 500, 600]),
        superficie: {
          clara: 'rgb(var(--superficie-clara) / <alpha-value>)',
          oscura: 'rgb(var(--superficie-oscura) / <alpha-value>)',
        },
        claro: {
          DEFAULT: 'rgb(var(--texto-claro) / <alpha-value>)',
          2: 'rgb(var(--texto-claro-2) / <alpha-value>)',
        },
        // Botón de contacto: cambia solo dentro de .cc-oscuro
        wa: {
          DEFAULT: 'rgb(var(--wa-fondo) / <alpha-value>)',
          texto: 'rgb(var(--wa-texto) / <alpha-value>)',
          hover: 'rgb(var(--wa-hover) / <alpha-value>)',
        },
        fondo: Object.fromEntries(
          ['cosecha', 'tueste', 'bento', 'fique', 'ruta', 'vitrina'].map((n) => [n, `rgb(var(--fondo-${n}) / <alpha-value>)`]),
        ),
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
        // Diseño 6 · Vitrina
        rubik: ['"Rubik Variable"', 'system-ui', 'sans-serif'],
        merienda: ['"Merienda Variable"', 'cursive'],
      },
    },
  },
  plugins: [],
}
