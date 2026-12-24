// ─────────────────────────────────────────────────────────────────────────────
// CONTENIDO DEL SITIO
// Todo el texto, los enlaces y los planes de las dos vistas (Inicio y Contacto)
// viven aquí. Los 6 diseños leen de este archivo: si cambias un texto o un precio
// aquí, cambia en todos los diseños a la vez.
// Fuente: https://coffeecontrol.com.co/ y /webpage/contacto
// ─────────────────────────────────────────────────────────────────────────────

const SITE = 'https://coffeecontrol.com.co'
const PHONE = '573123476030'
const WA_TEXT = 'Hola, escribe aquí tu caso con gusto te ayudaremos'

export const brand = {
  name: 'Coffee Control',
  description:
    'Software de gestión administrativa diseñado a la medida para comercializadoras, trilladoras y cooperativas de café.',
  copyright: `© Copyright ${new Date().getFullYear()} - Coffee Control todos los derechos reservados`,
}

export const contact = {
  phoneRaw: PHONE, // tal como aparece en el sitio actual
  phoneDisplay: '+57 312 347 6030',
  phoneHref: `tel:+${PHONE}`,
  email: 'contacto@coffeecontrol.com.co',
  emailHref: 'mailto:contacto@coffeecontrol.com.co',
  location: 'Pitalito, Huila - Colombia',
  hours: 'Lunes - Viernes: 8:00 am - 6:00 pm',
}

// El mismo horario en números (0 = domingo). El diseño 6 lo usa para decir si
// hay alguien atendiendo. Si cambias `contact.hours`, cámbialo también aquí.
export const officeHours = { days: [1, 2, 3, 4, 5], from: 8, to: 18, timeZone: 'America/Bogota' }

/** Enlace de WhatsApp con un mensaje ya escrito. */
export const whatsappWith = (text) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`

export const links = {
  whatsapp: `https://wa.me/${PHONE}?text=${encodeURIComponent(WA_TEXT)}`,
  whatsappVentas: 'https://wa.link/odo8sa',
  facebook: 'https://www.facebook.com/coffeecontroladministracion',
  instagram: 'https://www.instagram.com/coffeecontroloficial/',
  // Vistas que siguen viviendo en la plataforma actual (no forman parte de este proyecto)
  escuela: `${SITE}/escuela`,
  login: `${SITE}/login-inicial`,
  propuestaComercial: 'https://drive.google.com/file/d/1lNhRtMzF1gyEyJ-Xuaa1lZNd9oJ3s7hN/view',
  youtubeId: 'GjC2Jcb4dpc',
}

// Menú principal. `type` indica cómo se enlaza:
//  - 'page'     → vista interna de este proyecto (usa <PageLink page="…">)
//  - 'external' → sale a otra URL (usa <a href target="_blank" rel="noopener noreferrer">)
export const nav = [
  { label: 'Inicio', type: 'page', page: 'inicio' },
  { label: 'Escuela', type: 'external', href: links.escuela },
  { label: 'Contacto', type: 'page', page: 'contacto' },
  { label: 'Soporte', type: 'external', href: links.whatsapp },
]

export const loginLabel = 'Iniciar sesión'

// Barra superior
export const topbar = {
  supportLabel: 'Soporte Técnico', // enlaza a links.whatsapp
  email: contact.email,
  hours: contact.hours,
}

// Cinta "Precios de referencia" (en el sitio actual aparece el rótulo, sin valores).
// Agrega aquí los valores cuando los tengas, p. ej.:
//   { label: 'Precio interno', value: '$ 0.000.000' }
// Con la lista vacía, los diseños no muestran la cinta.
export const referencePrices = {
  label: 'Precios de referencia',
  items: [],
}

// ── INICIO ───────────────────────────────────────────────────────────────────

export const hero = {
  eyebrow: 'Transformamos tu empresa',
  title: '¿Para qué sirve Coffee Control?',
  body:
    'Digitaliza y automatiza 100% los procesos operativos y administrativos de tu cooperativa o compraventa de café. Coffee Control genera una trazabilidad completa desde que el café ingresa hasta que se vende o exporta. Olvida los registros manuales o en Excel, con nuestro sistema tendrás información precisa y organizada en tiempo real',
  ctaPrimary: { label: 'Precios', section: 'precios' }, // baja a la sección de precios
  ctaSecondary: { label: 'Contactar', href: links.whatsapp }, // WhatsApp
}

export const features = {
  titleTop: 'Algunas características',
  titleBottom: 'Coffee Control',
  items: [
    {
      key: 'inventarios',
      title: 'Inventarios',
      body:
        'Ingresos de compras digitalizadas y dinámicas. Consulta el estado de tu inventario desde cualquier lugar y en tiempo real.',
    },
    {
      key: 'trazabilidad',
      title: 'Trazabilidad',
      body:
        'Trazabilidad completa desde la compra hasta la venta teniendo en cuenta costos, movimientos, transformación y pruebas de calidad.',
    },
    {
      key: 'liquidacion',
      title: 'Liquidación',
      body:
        'Calcula de forma automática los precios por línea y bonificaciones por calidad en las compras teniendo en cuenta el factor.',
    },
    {
      key: 'cafeteros',
      title: 'Cafeteros',
      body:
        'Registro de perfil, múltiples reportes en tiempo real e historial de cafeteros y fincas. Sellos de calidad y cupos por líneas.',
    },
    {
      key: 'transformacion',
      title: 'Transformación',
      body:
        'Proceso completamente digital para conversión de café verde a seco, cereza a seco o de seco a trilla. Inventarios y gastos de patios.',
    },
    {
      key: 'ventas',
      title: 'Ventas',
      body:
        'Interfaz inteligente de ventas con ponderados de precios de compra y calidad. Anuncios de ventas a clientes y manejo dinámico de líneas.',
    },
  ],
}

// Tabla de precios ------------------------------------------------------------
// Cada fila: [característica, Básico, Avanzado, Premium]
//   true  → incluido   ·   false → no incluido   ·   texto → valor específico
const MATRIX = [
  ['Ingreso a bodega', true, true, true],
  ['Análisis / Factor', true, true, true],
  ['Laboratorio', false, true, true],
  ['Proceso de trilla', false, false, true],
  ['Conversión café verde', false, false, true],
  ['Conversión café cereza', false, false, true],
  ['Anuncios a clientes', false, true, true],
  ['Anuncios de caficultores', false, true, true],
  ['Liquidación de compra', true, true, true],
  ['Café en depósito', false, false, true],
  ['Precio base por línea', true, true, true],
  ['Inventarios', '1', '1', '3'],
  ['Bodegas', '1', '1', '3'],
  ['Inventario de tulas y costales', true, true, true],
  ['Líneas / Cupos', true, true, true],
  ['Ventas / Despachos', true, true, true],
  ['Gestión de asociados', true, true, true],
  ['Costo y utilidad', false, true, true],
  ['Créditos para asociados', false, false, true],
  ['Gastos', false, false, true],
  ['Anticipos', false, false, true],
  ['Saldo a favor', false, false, true],
  ['Caja', true, true, true],
  ['Facturación electrónica', false, true, true],
  ['Reportes en tiempo real', true, true, true],
  ['Reportes control de calidad', false, true, true],
  ['Soporte', true, true, true],
  ['Actualizaciones', true, true, true],
]

const PLAN_BASE = [
  { key: 'basico', name: 'Básico', price: '950.000', href: 'https://wa.link/6rji0r' },
  { key: 'avanzado', name: 'Avanzado', price: '1.350.000', href: 'https://wa.link/8jgoma' },
  { key: 'premium', name: 'Premium', price: '1.750.000', href: 'https://wa.link/izk159' },
]

// Texto de la fila tal como se lee dentro de la tarjeta de un plan
// ("1 inventario", "3 bodegas"…).
const rowLabel = (label, value) => {
  if (typeof value !== 'string') return label
  if (label === 'Inventarios') return `${value} ${value === '1' ? 'inventario' : 'inventarios'}`
  if (label === 'Bodegas') return `${value} ${value === '1' ? 'bodega' : 'bodegas'}`
  return `${value} ${label}`
}

export const pricing = {
  titleTop: 'Tabla de precios',
  titleBottom: 'Selecciona tu plan',
  currency: '$',
  period: 'p/Año',
  license: 'Licencia 1 año',
  cta: 'Más información', // cada plan abre su enlace de WhatsApp (plan.href)

  // Para tarjetas: cada plan con su lista completa de 28 características.
  //   plan.features = [{ label, included }]
  //   plan.includedCount = cuántas de las 28 incluye
  plans: PLAN_BASE.map((plan, i) => {
    const features = MATRIX.map(([label, ...cols]) => ({
      label: rowLabel(label, cols[i]),
      included: cols[i] !== false,
    }))
    return { ...plan, features, includedCount: features.filter((f) => f.included).length }
  }),

  // Para tabla comparativa: una fila por característica.
  //   row = { label, values: [básico, avanzado, premium] }  (true | false | '1' | '3')
  comparison: MATRIX.map(([label, ...values]) => ({ label, values })),
  totalFeatures: MATRIX.length,
}

export const future = {
  title: 'Prepara tu empresa para el futuro',
  body:
    'Con nuestra herramienta la productividad de la empresa aumentará en un 300%, ya que todos los procesos se automatizan y la información se centraliza de forma organizada en un solo lugar. Generar un informe te tomará nada más segundos, tomar decisiones acertadas en poco tiempo y desde cualquier sitio. Nuestro sistema es compatible con todo tipo de dispositivos.',
  cta: { label: 'Contactar', href: links.whatsapp },
}

export const automate = {
  title: 'Automatiza procesos con Coffee Control',
  body:
    'La digitalización y automatización de procesos u operaciones lleva a que se ahorre mucho tiempo y recursos ahora podrás realizar ingresos de lotes con destare de tulas y costales totalmente automáticos. Genera análisis de factor de forma digital y ejecuta pruebas de laboratorio o taza de forma automatizada. Crea liquidaciones teniendo en cuenta factor y variables de precios.',
  videoTitle: 'Coffee Control: comercializadoras, cooperativas y trilladoras',
  youtubeId: links.youtubeId,
}

export const smart = {
  title: 'Tu comercializadora inteligente',
  items: [
    { key: 'inventarios', title: 'Inventarios' },
    { key: 'analitica', title: 'Analítica & Datos' },
    { key: 'organizacion', title: 'Organización' },
    { key: 'trazabilidad', title: 'Trazabilidad' },
  ],
}

export const callUs = {
  // El titular original resalta en verde "Llámenos" y "cualquier momento".
  // `parts` permite pintar esos tramos: { text, highlight }
  parts: [
    { text: 'Llámenos', highlight: true },
    {
      text:
        ' para más información. El servicio de atención al cliente de Coffee Control está aquí para ayudarlo en ',
      highlight: false,
    },
    { text: 'cualquier momento', highlight: true },
    { text: '.', highlight: false },
  ],
  text:
    'Llámenos para más información. El servicio de atención al cliente de Coffee Control está aquí para ayudarlo en cualquier momento.',
  note: '¡Estamos disponibles en horario de oficina!',
  phoneLabel: 'Llámanos ahora',
  cta: { label: 'Contacta con nosotros', href: links.whatsapp },
}

export const whatsappFab = {
  label: 'Chatea con nosotros por WhatsApp',
  href: links.whatsapp,
}

// ── CONTACTO ─────────────────────────────────────────────────────────────────

export const contactPage = {
  title: 'Contáctenos',
  subtitle: 'Siempre disponibles para atender sus inquietudes',
  cards: [
    {
      key: 'ventas',
      title: 'Ventas',
      location: contact.location,
      phone: contact.phoneRaw,
      phoneDisplay: contact.phoneDisplay,
      phoneHref: contact.phoneHref,
      email: contact.email,
      emailHref: contact.emailHref,
      download: { label: 'Descargar propuesta comercial', href: links.propuestaComercial },
      cta: { label: 'Contactar Ventas', href: links.whatsappVentas },
    },
    {
      key: 'soporte',
      title: 'Soporte técnico',
      location: contact.location,
      phone: contact.phoneRaw,
      phoneDisplay: contact.phoneDisplay,
      phoneHref: contact.phoneHref,
      email: contact.email,
      emailHref: contact.emailHref,
      download: { label: 'Descargar propuesta comercial', href: links.propuestaComercial },
      cta: { label: 'Soporte Técnico', href: links.whatsapp },
    },
  ],
}

// ── DISEÑO 6 · VITRINA ───────────────────────────────────────────────────────
// Rótulos cortos que solo usa ese diseño. Resumen lo que ya dicen los textos de
// arriba: si cambias uno de aquellos, revisa también este bloque.

export const vitrina = {
  hero: {
    highlight: 'Coffee Control?', // tramo del titular que va subrayado
    bubble: { title: '¡Hola!', text: 'Te ayudo a dejar atrás los registros en Excel' },
    points: [
      { key: 'digital', label: 'Procesos 100% digitales' },
      { key: 'tiempo', label: 'Datos en tiempo real' },
      { key: 'dispositivos', label: 'En todos tus dispositivos' },
      { key: 'trazabilidad', label: 'Trazabilidad completa' },
    ],
    checks: ['Licencia de 1 año', 'Soporte incluido', 'Actualizaciones incluidas'],
  },
  callMe: {
    title: '¿Te llamamos?',
    body: 'Déjanos tu número y un asesor te da toda la información.',
    field: 'Tu número de teléfono',
    slotsLabel: '¿Cuándo te llamamos?',
    slots: ['Ahora', 'En 1 hora', 'En 2 horas', 'En 3 horas'],
    cta: 'Solicitar llamada',
    hint: 'Se abre WhatsApp con la solicitud escrita. Solo tienes que enviarla.',
    error: 'Escribe un número de 10 dígitos, por ejemplo 312 347 6030.',
    message: (phone, slot) => `Hola, quiero que me llamen al ${phone} (${slot.toLowerCase()}) para conocer Coffee Control.`,
  },
  stats: [
    { value: 100, suffix: '%', label: 'procesos digitales' },
    { value: 300, suffix: '%', label: 'más productividad' },
    { value: MATRIX.length, suffix: '', label: 'funciones en un solo lugar' },
  ],
  modules: {
    eyebrow: 'Módulos del sistema',
    video: 'Video',
    ask: 'Consultar',
    message: (name) => `Hola, quiero más información sobre el módulo de ${name} de Coffee Control.`,
  },
  proposal: {
    title: '¿Quieres verlo con tu equipo?',
    body: 'Descarga la propuesta comercial y compártela.',
    note: 'Tu café, bajo control',
  },
  // Pestañas de "Tu comercializadora inteligente". `rows` son nombres exactos de
  // filas de MATRIX: el plan desde el que se incluye cada una se calcula solo.
  tabs: {
    inventarios: {
      body: 'Consulta el estado de tu inventario desde cualquier lugar y en tiempo real.',
      cards: ['Bodegas al día', 'Destare automático'],
      rows: ['Ingreso a bodega', 'Inventarios', 'Bodegas', 'Inventario de tulas y costales', 'Café en depósito'],
    },
    analitica: {
      body: 'Generar un informe te toma segundos, y decides con datos desde cualquier sitio.',
      cards: ['Informes en segundos', 'Costos claros'],
      rows: ['Análisis / Factor', 'Laboratorio', 'Reportes en tiempo real', 'Reportes control de calidad', 'Costo y utilidad'],
    },
    organizacion: {
      body: 'Toda la información de la empresa, centralizada y organizada en un solo lugar.',
      cards: ['Todo en un lugar', 'Sin papeles'],
      rows: ['Caja', 'Gestión de asociados', 'Facturación electrónica', 'Gastos', 'Créditos para asociados'],
    },
    trazabilidad: {
      body: 'Sigue cada lote desde la compra hasta la venta: costos, movimientos, transformación y calidad.',
      cards: ['De la compra a la venta', 'Cada lote, su historia'],
      rows: ['Liquidación de compra', 'Ventas / Despachos', 'Proceso de trilla', 'Conversión café verde', 'Conversión café cereza'],
    },
  },
  future: {
    highlight: 'futuro',
    note: 'Del grano a la venta',
    points: ['Informes en segundos', 'Decisiones desde cualquier sitio', 'Todo tipo de dispositivos'],
  },
  automate: {
    eyebrow: 'Así trabaja el sistema',
    highlight: 'Coffee Control',
    intro: 'La digitalización y automatización de procesos u operaciones ahorra mucho tiempo y recursos. Míralo en el video y sigue un lote paso a paso.',
    steps: [
      { key: 'ingreso', title: 'Ingreso del lote', body: 'Con destare de tulas y costales totalmente automático.' },
      { key: 'factor', title: 'Análisis de factor', body: 'Se genera de forma digital, sin cálculos a mano.' },
      { key: 'laboratorio', title: 'Laboratorio y taza', body: 'Las pruebas se ejecutan de forma automatizada.' },
      { key: 'liquidacion', title: 'Liquidación', body: 'Tiene en cuenta el factor y las variables de precios.' },
    ],
  },
  pricing: { best: 'El más completo', compare: 'Comparar las funciones de cada plan', hide: 'Ocultar la comparación' },
  fab: { open: 'En horario de oficina', closed: 'Déjanos tu mensaje', cta: 'Contactar con ventas' },
}
