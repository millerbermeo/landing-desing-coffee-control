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
    'Digitaliza los procesos operativos y administrativos de tu cooperativa o compraventa de café, y automatiza sus cálculos. Coffee Control genera una trazabilidad completa desde que el café ingresa hasta que se vende y se despacha. Olvida los registros manuales o en Excel, con nuestro sistema tendrás información precisa y organizada en tiempo real.',
  // Cifra grande del diseño 5. Resume la trazabilidad completa que cuenta el texto.
  stat: { value: 100, suffix: '%', label: 'trazable, del ingreso al despacho' },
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
        'Calcula de forma automática los precios por línea y las bonificaciones o descuentos por calidad en las compras, teniendo en cuenta el factor.',
    },
    {
      key: 'cafeteros',
      title: 'Caficultores',
      body:
        'Registro de perfil, múltiples reportes en tiempo real e historial de caficultores y fincas. Sellos de calidad y cupo en kilos para cada uno.',
    },
    {
      key: 'transformacion',
      title: 'Silo y trilla',
      body:
        'Proceso completamente digital para pasar el café de verde a seco en el silo, y de seco a excelso en la trilla. Mermas, inventarios y gastos de patios.',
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
// Sigue la tabla de planes que el sistema muestra en Soporte: si cambia allá,
// cámbiala aquí. «Facturación electrónica» es la única fila que allá no aparece.
// Cada fila: [característica, Básico, Avanzado, Premium]
//   true  → incluido   ·   false → no incluido   ·   texto → valor específico
const MATRIX = [
  ['Ingreso a bodega', true, true, true],
  ['Análisis / Factor', true, true, true],
  ['Laboratorio', false, true, true],
  ['Proceso de trilla', false, false, true],
  ['Conversión café verde', false, false, true],
  ['Anuncios a clientes', false, true, true],
  ['Anuncios de caficultores', false, true, true],
  ['Liquidación de compra', true, true, true],
  ['Café en depósito', false, false, true],
  ['Precio base por línea', true, true, true],
  ['Inventarios', '1', '2', '3'],
  ['Bodegas', '1', '2', '3'],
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
  ['Reportes control de calidad', true, true, true],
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

  // Para tarjetas: cada plan con su lista completa de características.
  //   plan.features = [{ label, included }]
  //   plan.includedCount = cuántas incluye
  plans: PLAN_BASE.map((plan, i) => {
    const features = MATRIX.map(([label, ...cols]) => ({
      label: rowLabel(label, cols[i]),
      included: cols[i] !== false,
    }))
    return { ...plan, features, includedCount: features.filter((f) => f.included).length }
  }),

  // Para tabla comparativa: una fila por característica.
  //   row = { label, values: [básico, avanzado, premium] }  (true | false | '1' | '2' | '3')
  comparison: MATRIX.map(([label, ...values]) => ({ label, values })),
  totalFeatures: MATRIX.length,
}

export const future = {
  title: 'Prepara tu empresa para el futuro',
  body:
    'Con nuestra herramienta la empresa será más productiva, ya que los cálculos se automatizan y la información se centraliza de forma organizada en un solo lugar. Con más de 20 reportes, generar un informe te tomará nada más segundos, y podrás tomar decisiones acertadas en poco tiempo y desde cualquier sitio. Nuestro sistema es compatible con todo tipo de dispositivos.',
  // Cifra grande de los diseños 5 y 6. Son los reportes que hoy trae el sistema.
  stat: { prefix: '+', value: 20, label: 'reportes para filtrar y descargar' },
  cta: { label: 'Contactar', href: links.whatsapp },
}

export const automate = {
  title: 'Automatiza procesos con Coffee Control',
  body:
    'La digitalización y automatización de procesos u operaciones lleva a que se ahorre mucho tiempo y recursos. Ahora podrás registrar ingresos de lotes con el destare de tulas y costales calculado al instante. Genera análisis de factor de forma digital y registra las pruebas de laboratorio o taza: el catador pone las notas y el puntaje sale automático. Crea liquidaciones teniendo en cuenta factor y variables de precios.',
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
// Rótulos y datos de muestra que solo usa ese diseño. Los rótulos resumen los
// textos de arriba: si cambias uno de aquellos, revisa también este bloque.
// Las cifras de las pantallas son inventadas y van marcadas con `example`.

export const vitrina = {
  example: 'Datos de ejemplo',
  hero: {
    // Responden al titular, una por módulo. La portada se queda en la última.
    answers: [
      'Para saber cuánto café tienes.',
      'Para seguir cada lote.',
      'Para liquidar cada compra.',
      'Para conocer a tus caficultores.',
      'Para vender y despachar.',
      'Para controlar todo tu café.',
    ],
    checks: ['Licencia de 1 año', 'Soporte incluido', 'Actualizaciones incluidas', 'En todos tus dispositivos'],
  },

  // Pantalla de la portada. La suma de `stock`, una fila por línea de café, es el
  // café en bodega.
  console: {
    title: 'Ingresos de la semana',
    purchases: 'Compras',
    factor: 'Factor promedio',
    // Cada grano de la gráfica vale `beanKg`: usar kilos múltiplos de ese número.
    beanKg: 200,
    beanNote: 'Cada grano son 200 kg',
    week: [
      { day: 'Lun', name: 'Lunes', kg: 5200, purchases: 7, factor: 92.8 },
      { day: 'Mar', name: 'Martes', kg: 7800, purchases: 10, factor: 92.1 },
      { day: 'Mié', name: 'Miércoles', kg: 6400, purchases: 8, factor: 93.0 },
      { day: 'Jue', name: 'Jueves', kg: 9200, purchases: 12, factor: 92.4 },
      { day: 'Vie', name: 'Viernes', kg: 8400, purchases: 11, factor: 91.9 },
      { day: 'Sáb', name: 'Sábado', kg: 4600, purchases: 6, factor: 92.6 },
    ],
    stockTitle: 'Café en bodega',
    stock: [
      { label: 'Verde', kg: 9850 },
      { label: 'Corriente', kg: 24700 },
      { label: 'Excelso', kg: 7500 },
      { label: 'Pasilla', kg: 6200 },
    ],
    paid: { label: 'Liquidación de compra', total: 20400000, lot: 'Ingreso N.º 248', done: 'Liquidado' },
    feedTitle: 'Movimientos',
    feed: [
      { label: 'Ingreso a bodega', value: '1.250 kg' },
      { label: 'Análisis de factor', value: '92,0' },
      { label: 'Liquidación de compra', value: '$ 20.400.000' },
      { label: 'Despacho a cliente', value: '5.000 kg' },
      { label: 'Anticipo registrado', value: '$ 800.000' },
      { label: 'Prueba de taza', value: '84,5' },
    ],
  },

  // Ficha que acompaña a cada módulo. `bar` (de 0 a 1) dibuja una barra.
  modules: {
    ask: 'Consultar este módulo',
    pause: 'Pausar el recorrido',
    play: 'Reanudar el recorrido',
    message: (name) => `Hola, quiero más información sobre el módulo de ${name} de Coffee Control.`,
    cards: {
      inventarios: [
        { label: 'Corriente', value: '24.700 kg', bar: 1 },
        { label: 'Verde', value: '9.850 kg', bar: 0.4 },
        { label: 'Excelso', value: '7.500 kg', bar: 0.3 },
      ],
      trazabilidad: [
        { label: 'Compra', value: 'Ingreso N.º 248' },
        { label: 'Calidad', value: 'Factor 92,0' },
        { label: 'Venta', value: 'Despachado' },
      ],
      liquidacion: [
        { label: 'Peso neto', value: '1.250 kg' },
        { label: 'Precio por kilo', value: '$ 16.320' },
        { label: 'Total', value: '$ 20.400.000' },
      ],
      cafeteros: [
        { label: 'Fincas', value: '2' },
        { label: 'Entregas del año', value: '14' },
        { label: 'Cupo usado', value: '60 %', bar: 0.6 },
      ],
      transformacion: [
        { label: 'Entra en verde', value: '1.000 kg', bar: 1 },
        { label: 'Sale en seco', value: '530 kg', bar: 0.53 },
        { label: 'Gastos de patios', value: '$ 180.000' },
      ],
      ventas: [
        { label: 'Despacho', value: '5.000 kg' },
        { label: 'Compra ponderada', value: '$ 16.256' },
        { label: 'Factor promedio', value: '92,4' },
      ],
    },
  },

  // Paneles de "Tu comercializadora inteligente". `rows` son nombres exactos de
  // filas de MATRIX: el plan desde el que se incluye cada una se calcula solo.
  panels: {
    inventarios: {
      body: 'Consulta el estado de tu inventario desde cualquier lugar y en tiempo real.',
      rows: ['Ingreso a bodega', 'Bodegas', 'Inventario de tulas y costales', 'Café en depósito'],
    },
    analitica: {
      body: 'Generar un informe te toma segundos, y decides con datos desde cualquier sitio.',
      rows: ['Análisis / Factor', 'Reportes en tiempo real', 'Reportes control de calidad', 'Costo y utilidad'],
    },
    organizacion: {
      body: 'Toda la información de la empresa, centralizada en un solo lugar.',
      rows: ['Caja', 'Gestión de asociados', 'Facturación electrónica', 'Créditos para asociados'],
    },
    trazabilidad: {
      body: 'Sigue cada lote desde la compra hasta la venta.',
      rows: ['Liquidación de compra', 'Ventas / Despachos', 'Proceso de trilla', 'Conversión café verde'],
    },
  },

  // Un lote de punta a punta. Las cuentas cuadran entre pantallas y siguen las
  // reglas del sistema:
  //   Destare: 20 tulas × 600 g = 12 kg · 1.262 − 12 = 1.250 kg
  //   Factor: muestra × 70 ÷ almendra sana = 300 × 70 ÷ 228,3 = 92,0
  //     (la muestra es de 300 g porque el lote pasa de 999 kg; si no, es de 250 g)
  //   Puntaje: promedio de las diez notas × 10 = 84,5
  //   Precio: 1 % de la base por cada punto de factor. 94 − 92 = 2 %, o sea $ 320
  //   Total: 1.250 × 16.320 = 20.400.000
  lot: {
    title: 'Un lote, de la báscula al pago',
    intro: 'La digitalización y automatización de procesos ahorra mucho tiempo y recursos. Así pasa un lote por el sistema.',
    name: 'Ingreso N.º 248',
    steps: [
      { key: 'ingreso', title: 'Ingreso', body: 'Con el peso bruto y las tulas, el destare sale solo.' },
      { key: 'factor', title: 'Análisis de factor', body: 'Se genera de forma digital a partir de la muestra.' },
      { key: 'taza', title: 'Laboratorio y taza', body: 'El catador pone las notas y el sistema da el puntaje.' },
      { key: 'liquidacion', title: 'Liquidación', body: 'Toma el factor y las variables de precios, y calcula el pago.' },
    ],
    ingreso: { bags: 20, gross: 1262, tare: 12, net: 1250 },
    factor: { sample: '300 g', good: '228,3 g', value: 92, base: 94, max: 110, min: 80 },
    taza: {
      score: 84.5,
      notes: [
        { label: 'Fragancia/Aroma', value: 7.75 },
        { label: 'Sabor', value: 8 },
        { label: 'Sabor residual', value: 7.75 },
        { label: 'Acidez', value: 7.5 },
        { label: 'Cuerpo', value: 7.75 },
        { label: 'Balance', value: 7.5 },
        { label: 'Uniformidad', value: 10 },
        { label: 'Taza limpia', value: 10 },
        { label: 'Dulzor', value: 10 },
        { label: 'General', value: 8.25 },
      ],
    },
    liquidacion: { net: '1.250 kg', price: '$ 16.000', bonus: '+ $ 320', final: '$ 16.320', total: 20400000 },
  },

  // El mismo lote después del pago: se mezcla con otros en una venta, sale en
  // camión y queda en el historial. Son dibujos, no pantallas del sistema.
  // Con los lotes marcados `on`, las cuentas dan lo mismo que la ficha de Ventas:
  //   5.000 kg · factor 92,4 · $ 16.256 por kilo
  // Los precios salen de la misma regla del lote: base de $ 16.000 con factor 94,
  // y 1 % por cada punto de diferencia.
  sale: {
    title: 'Del pago al despacho',
    intro: 'El lote 248 ya está pagado. Ahora entra a una venta, sale en camión y deja su historia completa.',
    blend: {
      title: 'La mezcla',
      body: 'Agrega o quita lotes. El factor y el precio de compra se ponderan por kilos.',
      factor: 'Factor promedio',
      price: 'Compra ponderada',
      perKg: 'por kilo',
      total: 'En la venta',
      // Extremos de la regla. Los kilos deben ser múltiplos de `load.bagKg`.
      from: 90,
      to: 97,
      lots: [
        { id: '251', kg: 1500, factor: 90.6, price: 16544, on: true },
        { id: '248', kg: 1250, factor: 92, price: 16320, on: true, own: true }, // el del recorrido: siempre va
        { id: '239', kg: 1250, factor: 93.2, price: 16128, on: true },
        { id: '244', kg: 1000, factor: 94.6, price: 15904, on: true },
        { id: '255', kg: 750, factor: 96.2, price: 15648, on: false },
      ],
    },
    load: {
      title: 'El despacho',
      body: 'Sale completo o por partes, y siempre ves cuánto falta.',
      bagKg: 250,
      bagNote: 'Cada costal son 250 kg',
      start: 3750, // kilos ya cargados al abrir
      slider: 'Kilos despachados',
      done: 'Despachado',
      left: 'Falta',
      order: 'Pedido',
      pending: 'Pendiente',
      complete: 'Completo',
    },
    log: {
      title: 'La historia del lote',
      body: 'Cada movimiento guarda la hora, el responsable y el inventario antes y después.',
      stock: 'Línea Corriente en bodega',
      before: 'Antes',
      after: 'Después',
      same: 'Igual',
      records: [
        { name: 'Ingreso', when: 'Lunes, 8:05 a. m.', by: 'Bodega', before: 23450, after: 24700 },
        { name: 'Análisis de factor', when: 'Lunes, 8:40 a. m.', by: 'Calidad', before: 24700, after: 24700 },
        { name: 'Laboratorio y taza', when: 'Lunes, 10:15 a. m.', by: 'Catación', before: 24700, after: 24700 },
        { name: 'Liquidación', when: 'Lunes, 11:00 a. m.', by: 'Caja', before: 24700, after: 24700 },
        { name: 'Venta', when: 'Miércoles, 3:30 p. m.', by: 'Ventas', before: 24700, after: 24700 },
        { name: 'Despacho', when: 'Jueves, 7:15 a. m.', by: 'Despachos', before: 24700, after: 23450 },
      ],
    },
  },

  pricing: {
    best: 'El más completo',
    fit: 'Te sirve este',
    ask: '¿Qué necesitas en tu empresa?',
    help: 'Marca lo que uses y te mostramos el plan que lo cubre.',
    clear: 'Limpiar',
    // Nombres exactos de filas de MATRIX
    needs: ['Facturación electrónica', 'Laboratorio', 'Costo y utilidad', 'Proceso de trilla', 'Café en depósito', 'Créditos para asociados', 'Gastos'],
    compare: 'Comparar todas las funciones',
    hide: 'Ocultar la comparación',
    proposal: 'Descargar propuesta comercial',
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
  fab: { open: 'En horario de oficina', closed: 'Déjanos tu mensaje', cta: 'Contactar con ventas' },
}
