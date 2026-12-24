// Registro de los 6 diseños. Cada uno se carga bajo demanda (su código, sus
// estilos y sus fuentes solo se descargan cuando se elige).
//
// Cada módulo exporta por defecto un componente:
//     export default function Design({ page })   // page: 'inicio' | 'contacto'
// que pinta la vista completa: navegación, contenido, pie y botón de WhatsApp.
//
// `bg` es el color de fondo base del diseño (se aplica al <body> y al theme-color
// del navegador para que no haya destellos al cambiar de diseño).
// `curtain` es el color de la cortina que da paso al diseño.

export const DESIGNS = [
  {
    id: 1,
    name: 'Cosecha',
    tagline: 'Una historia que avanza con el scroll',
    bg: 'rgb(var(--fondo-cosecha))',
    curtain: 'rgb(var(--cafe-700))',
    load: () => import('./d1/index.jsx'),
  },
  {
    id: 2,
    name: 'Tueste oscuro',
    tagline: 'Editorial nocturno con tipografía cinética',
    bg: 'rgb(var(--fondo-tueste))',
    curtain: 'rgb(var(--pergamino-200))',
    load: () => import('./d2/index.jsx'),
  },
  {
    id: 3,
    name: 'Bento',
    tagline: 'Mosaico de piezas con inclinación 3D',
    bg: 'rgb(var(--fondo-bento))',
    curtain: 'rgb(var(--hoja-700))',
    load: () => import('./d3/index.jsx'),
  },
  {
    id: 4,
    name: 'Fique',
    tagline: 'Escenas inmersivas con profundidad',
    bg: 'rgb(var(--fondo-fique))',
    curtain: 'rgb(var(--cafe-950))',
    load: () => import('./d4/index.jsx'),
  },
  {
    id: 5,
    name: 'Ruta',
    tagline: 'Minimalismo: una idea por pantalla',
    bg: 'rgb(var(--fondo-ruta))',
    curtain: 'rgb(var(--cereza-600))',
    load: () => import('./d5/index.jsx'),
  },
  {
    id: 6,
    name: 'Vitrina',
    tagline: 'Comercial y directo: módulos, pestañas y planes a la mano',
    bg: 'rgb(var(--fondo-vitrina))',
    curtain: 'rgb(var(--pergamino-400))',
    load: () => import('./d6/index.jsx'),
  },
]
