// ─────────────────────────────────────────────────────────────────────────────
// IMÁGENES DEL SITIO
// Por defecto las imágenes se cargan directo desde coffeecontrol.com.co
// (mismas rutas del sitio actual). Para dejarlas dentro del proyecto:
//
//     npm run assets:download
//
// Ese comando las copia a /public y crea .env.local con VITE_ASSET_BASE=.
// para que todo se sirva en local. (Ver README.)
// ─────────────────────────────────────────────────────────────────────────────

const RAW_BASE = import.meta.env.VITE_ASSET_BASE
export const ASSET_BASE = (RAW_BASE === undefined ? 'https://coffeecontrol.com.co' : RAW_BASE).replace(/\/$/, '')

// a(ruta, ancho, alto, alt) → { src, w, h, alt }
const a = (path, w, h, alt = '') => ({ src: `${ASSET_BASE}${path}`, w, h, alt })

export const img = {
  // ── Marca ────────────────────────────────────────────────────────────────
  // PNG transparente. Letras crema/doradas con contorno café y borde blanco:
  // se lee bien sobre fondos claros, oscuros y sobre el fique.
  logo: a('/web_page/images/logo-2.png', 1022, 364, 'Coffee Control'),
  // PNG transparente. Carita del cafetero (sombrero amarillo, bigote).
  mascotFace: a('/web_page/images/perfil.png', 100, 84, ''),

  // ── Ilustraciones grandes (PNG transparentes) ───────────────────────────
  // Monitor + celular + tablet mostrando el sistema, costales de café, una
  // tractomula y granos, sobre una mancha café. Funciona en claro y en oscuro.
  heroDevices: a(
    '/web_page/images/misc/3.png',
    1001,
    730,
    'Coffee Control en computador, tableta y celular, rodeado de costales de café',
  ),
  // El cafetero (mascota) con el pulgar arriba frente a un monitor con gráficas
  // de barras ("Ingresos", "Tulas", "Costales") y el logo. Claro y oscuro.
  mascotDashboard: a(
    '/web_page/images/img-section/3mg.png',
    2100,
    1920,
    'El cafetero de Coffee Control frente a un tablero con gráficas',
  ),
  // La mascota hablando por un teléfono rojo de disco. Pequeña (234×259).
  mascotPhone: a('/web_page/images/iconos/llamada.png', 234, 259, 'El cafetero de Coffee Control al teléfono'),
  // Tira horizontal: 5 círculos con el café en cada etapa (cereza roja, verde,
  // tostado claro, medio, oscuro), con puntitos rojos a los lados.
  coffeeStages: a(
    '/web_page/images/iconos/cafe.png',
    934,
    187,
    'El café en cada etapa: cereza, verde y tres niveles de tueste',
  ),
  // Tira horizontal MUY ancha (1140×149): la mascota en 5 momentos del proceso
  // (recolecta, costales, compra, laboratorio, despacho en camión), unidos por
  // una línea punteada. Es la "línea de tiempo" del pie de página original.
  mascotTimeline: a(
    '/web_page/images/iconos/tiempo.png',
    1140,
    149,
    'El recorrido del café: recolección, acopio, compra, laboratorio y despacho',
  ),

  // ── Características (PNG transparentes, 313×276 aprox.) ─────────────────
  // Foto recortada que "sale" de un aro café grueso. Fondo transparente.
  features: {
    inventarios: a('/web_page/images/iconos/inventario.png', 313, 276, 'Costales de café apilados'),
    trazabilidad: a('/web_page/images/iconos/tranzabilidad.png', 313, 299, 'Caficultor revisando su celular'),
    liquidacion: a('/web_page/images/iconos/liquidacion.png', 314, 276, 'Mujer revisando granos de café'),
    cafeteros: a('/web_page/images/iconos/cafeteros.png', 314, 299, 'Caficultor con sombrero sosteniendo una planta'),
    transformacion: a('/web_page/images/iconos/tranformacion.png', 314, 276, 'Trabajador secando café en un patio'),
    ventas: a('/web_page/images/iconos/ventas.png', 314, 276, 'Campero cargado con costales de café'),
  },

  // ── "Tu comercializadora inteligente" (fotos rectangulares 474×273) ─────
  smart: {
    inventarios: a('/web_page/images/inteligente/inventario.png', 474, 273, 'Bodega con costales de café'),
    analitica: a('/web_page/images/inteligente/analisis.png', 474, 273, 'Operario revisando café en una trilladora'),
    organizacion: a('/web_page/images/inteligente/organizacion.png', 474, 273, 'Costales de café en una banda transportadora'),
    trazabilidad: a('/web_page/images/inteligente/trazabilidad.png', 474, 273, 'Barista con una tableta en una tienda de café'),
  },

  // ── Fondos y texturas ───────────────────────────────────────────────────
  // JPG 1921×474. Textura de costal de fique (tela de yute beige/dorada).
  // Llena todo el encuadre: sirve con background-size: cover o repetida.
  burlap: a('/web_page/images/banner.jpg', 1921, 474, ''),
  // JPG 1920×909, FONDO BLANCO. El 22% superior es una guirnalda densa de
  // ramas de cafeto: hojas verde oscuro y racimos de cerezas rojas, de lado a
  // lado, con borde inferior irregular (las hojas "cuelgan" sobre el blanco).
  // El resto es blanco con adornos pequeños (rayas diagonales café a la
  // izquierda, una línea punteada con un grano abajo). Es LA imagen de marca.
  // Para usar solo la guirnalda: contenedor con aspect-ratio ≈ 1920/210 y
  // background-size: 100% auto; background-position: top.
  // Sobre fondos crema: mix-blend-mode: multiply funde el blanco.
  // Sobre fondos oscuros NO se funde: recórtala a la franja densa
  // (aspect ≈ 1920/110, queda una banda rectangular de follaje) o enmárcala.
  foliage: a('/web_page/images/fondo/bac-1.jpg', 1920, 909, ''),
  // JPG 1920×900, FONDO BLANCO con adornos solo en los bordes: hojas verdes
  // arriba-izquierda y a la derecha, granos pergamino sueltos, ramita con
  // cerezas abajo-derecha. Centro vacío. Solo sirve en secciones claras.
  leavesA: a('/web_page/images/fondo/bac-2.jpg', 1920, 900, ''),
  // JPG 1920×900, FONDO BLANCO: ramita con cerezas a la izquierda, círculos
  // punteados con un grano, cerezas a la derecha. Centro vacío. Solo en claro.
  leavesB: a('/web_page/images/fondo/bac-4.jpg', 1920, 900, ''),
  // JPG 1920×900, FONDO BLANCO. Arriba a la derecha (x 84–97%, y 3–45%): el
  // MAPA DE COLOMBIA hecho con cerezas rojas, granos tostados y café verde
  // (colores de la bandera). A la izquierda-centro, en marca de agua muy tenue:
  // una finca cafetera y otro mapa de granos. Solo en claro (o recortada dentro
  // de un panel claro: object-fit: cover; object-position: 92% 18%).
  colombiaMap: a('/web_page/images/fondo/bac-5.jpg', 1920, 900, ''),
  // JPG 1920×900, FONDO BLANCO: hojas y círculos punteados en los bordes
  // izquierdo y derecho. Fondo de la vista Contacto original. Solo en claro.
  leavesContact: a('/web_page/images/fondo/bac-con.jpg', 1920, 900, ''),
  // PNG transparente 400×405. Un cuadrado de costal de fique con esquinas
  // redondeadas, con un racimo de cerezas arriba-izquierda y otro
  // abajo-izquierda que sobresalen. Era el "marco" de las tarjetas de contacto.
  burlapBox: a('/web_page/images/iconos/caja1.png', 400, 405, ''),

  // ── Rótulos del sitio original (texto dentro de la imagen) ──────────────
  // Se conservan por si quieres reutilizarlos; los 6 diseños usan texto real
  // (mejor para SEO, accesibilidad y nitidez) en lugar de estos rótulos.
  legacy: {
    featuresTitle: a('/web_page/images/iconos/caracterisiticas.png', 667, 139, 'Algunas características Coffee Control'),
    pricingTitle: a('/web_page/images/iconos/tabla.png', 747, 155, 'Tabla de precios. Selecciona tu plan'),
    planBasico: a('/web_page/images/precios/basico1.png', 442, 152, 'Básico. Licencia 1 año'),
    planAvanzado: a('/web_page/images/precios/avanzado2.png', 442, 152, 'Avanzado. Licencia 1 año'),
    planPremium: a('/web_page/images/precios/premium3.png', 442, 152, 'Premium. Licencia 1 año'),
    whatsappButton: a('/images/footer/botom_whatsapp.png', 431, 102, 'Chatea con nosotros por WhatsApp'),
  },
}

// Miniatura del video de YouTube (se carga desde YouTube). La grande mide
// 1280×720 y no trae franjas negras; no todos los videos la tienen.
export const youtubeThumb = (id, size = 'maxresdefault') => `https://i.ytimg.com/vi/${id}/${size}.jpg`

// Para usar una imagen como fondo en línea:
//   <div style={{ backgroundImage: bg(img.burlap) }} />
// La ruta va absoluta: guardada en una variable CSS, una relativa se resolvería
// contra la hoja de estilos (dist/assets/) y no contra la página.
export const bg = (asset) => `url("${new URL(asset.src, document.baseURI).href}")`
