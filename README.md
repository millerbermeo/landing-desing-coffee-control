# Coffee Control · Landing (Inicio + Contacto)

Rediseño de las dos vistas públicas de [coffeecontrol.com.co](https://coffeecontrol.com.co/) — **Inicio** y **Contacto** — con **6 propuestas de diseño en un mismo proyecto**. Un interruptor flotante permite pasar de una a otra al instante.

- React 19 + Vite + Tailwind CSS 3
- 100 % estático (sin backend): se puede publicar en cualquier hosting
- Responsive (móvil, tableta, escritorio)
- Mismo contenido, mismos colores y mismas imágenes del sitio actual

## Cómo ejecutarlo

Requiere **Node.js 20.19 o superior** (recomendado 22).

```bash
pnpm install
pnpm dev        # abre http://localhost:5173
```

```bash
pnpm build      # genera la carpeta dist/ lista para publicar
pnpm preview    # sirve dist/ en local para revisarla
```

## El interruptor de diseños

Abajo a la izquierda hay una píldora compacta con el diseño activo (por ejemplo **2/6**). Al pulsarla se abre y muestra los números **1 – 6**:

| # | Nombre | Idea | Tipografías |
|---|--------|------|-------------|
| 1 | **Cosecha** | Una historia que avanza con el scroll: rueda de características, planes que se apilan y un grano que madura. | Fraunces + Nunito |
| 2 | **Tueste oscuro** | Editorial cinético: titulares enormes, menú a pantalla completa, cintas en movimiento y tabla de revista. | Unbounded + Manrope |
| 3 | **Bento** | Mosaico modular con navegación lateral, piezas que se inclinan en 3D y tablero de planes. | Gabarito + Figtree |
| 4 | **Fique** | Inmersivo: escenas a pantalla completa con capas que siguen al cursor, recorrido horizontal y telón. | Big Shoulders Stencil + Archivo |
| 5 | **Ruta** | Minimalista: blanco, una idea por pantalla, cursor de grano y selector de plan. | Bricolage Grotesque + Instrument Sans |
| 6 | **Vitrina** | El producto en vivo: la semana contada en granos que caen, un lote que lo recorre con el scroll, módulos que avanzan solos, capturas reales del sistema y buscador de plan. Parte de ideas de [mascontrol.com.co](https://mascontrol.com.co/). | Host Grotesk |

- También funciona con las teclas **1 – 6**.
- El diseño elegido se recuerda en el navegador.
- Para abrir directamente un diseño: `http://localhost:5173/?d=3`
- En móvil y tableta, cerrada, es una pestaña fina pegada al borde izquierdo.
- Se cierra con la flecha, con Escape o pulsando fuera.

Al cambiar de diseño pasa una cortina, se eliminan las animaciones del anterior y la página vuelve arriba.

Cada diseño se carga bajo demanda: su código, sus estilos y sus fuentes solo se descargan al elegirlo.

## Estructura

```
src/
├── data/
│   ├── content.js      ← TODOS los textos, precios, planes y enlaces
│   └── assets.js       ← TODAS las imágenes (rutas, tamaño, texto alternativo)
├── app/
│   ├── AppContext.jsx  ← diseño activo + vista activa (#/ y #/contacto)
│   ├── Curtain.jsx     ← transición entre diseños y vistas
│   └── DesignSwitcher.jsx ← el interruptor
├── motion/
│   └── engine.js       ← GSAP, ScrollTrigger y scroll suave (Lenis)
├── shared/             ← piezas comunes (imagen, video, cinta, íconos)
├── designs/
│   ├── registry.js     ← lista de los 6 diseños
│   ├── d1/  Cosecha
│   ├── d2/  Tueste oscuro
│   ├── d3/  Bento
│   ├── d4/  Fique
│   ├── d5/  Ruta
│   └── d6/  Vitrina
├── App.jsx
├── colors.css          ← TODOS los colores, en variables CSS
└── index.css
```

Cada carpeta `dN/` es independiente: `index.jsx` (entrada), `Home.jsx` (Inicio), `Contact.jsx` (Contacto), `motion.js` (sus animaciones), `styles.css` y sus piezas en `parts/`.

## Colores

La paleta está en **`src/colors.css`**. En CSS se usa `rgb(var(--cafe-700) / 0.4)` y en Tailwind `bg-cafe-700/40`.

- Verde solo para WhatsApp, contacto y estados positivos. Los botones usan `--wa-fondo`, `--wa-texto` y `--wa-hover`, que cambian solos dentro de `.cc-oscuro` y `.cc-claro`.
- Al añadir o renombrar un color en `tailwind.config.js` hay que reiniciar `pnpm dev`.

## Animaciones

Cada diseño llama a `useDesignMotion(setup)`, que crea sus animaciones al montarlo y las elimina al salir. Hay tres modos, visibles en el atributo `data-motion` del diseño:

| Modo | Cuándo | Qué hace |
|------|--------|----------|
| `full` | Pantallas desde 1024 × 640 px | Todo, incluidas las escenas fijas |
| `lite` | Móvil y tableta | Entradas y revelados sencillos |
| `off` | La persona pidió menos movimiento en su sistema | Contenido completo, sin animación |

El HTML siempre es la composición final: si una animación no corre, la página se ve completa.

## Cambiar textos, precios o enlaces

Todo está en **`src/data/content.js`**. Al cambiar algo ahí, cambia en los 6 diseños a la vez:

- Teléfono, correo, horario, redes y enlaces de WhatsApp
- Textos de cada sección
- Planes: la tabla `MATRIX` tiene una fila por característica y una columna por plan (`true` incluido, `false` no incluido, o un valor como `'3'`)
- **Precios de referencia:** en el sitio actual la cinta aparece sin valores. Agrega elementos en `referencePrices.items` (`{ label, value }`) y la cinta aparece sola en todos los diseños.
- **Rótulos y datos de ejemplo del diseño 6:** están en el bloque `vitrina`, al final del archivo. Las cifras de sus pantallas son inventadas y en la página dicen «Datos de ejemplo». Resumen los textos generales; si cambias uno de esos, revisa también este bloque. En «Del pago al despacho» (`vitrina.sale`) los promedios y los totales se calculan solos a partir de los lotes.
- **Cifras grandes:** `hero.stat` (diseño 5) y `future.stat` (diseños 5 y 6). Si cambias una, revisa que el párrafo de al lado diga lo mismo.
- **Horario:** además de `contact.hours` (el texto) está `officeHours` (los números), que el diseño 6 usa para saber si hay alguien atendiendo. Cámbialos juntos.
- **«¿Te llamamos?»** (diseño 6): no hay servidor, así que abre WhatsApp con la solicitud ya escrita.

## Imágenes

Las imágenes son las del sitio actual. **Por defecto se cargan directamente desde `coffeecontrol.com.co`** (mismas rutas), así el proyecto funciona apenas se instala.

Para dejarlas **dentro del proyecto** (recomendado antes de publicar, sobre todo si esta landing va a reemplazar al sitio actual):

```bash
pnpm assets:download
```

Ese comando descarga las 30 imágenes a `public/` y crea `.env.local` con `VITE_ASSET_BASE=.` para que se usen las copias locales. Después reinicia `pnpm dev` o vuelve a ejecutar `pnpm build`.

Para reemplazar una imagen, cambia su ruta en `src/data/assets.js`.

Las texturas sin unión del diseño 4 (`fique.jpg` y `follaje.jpg`) están en `src/designs/d4/` y no dependen de esa ruta.

## Navegación

- **Inicio** y **Contacto** son las dos vistas de este proyecto (`#/` y `#/contacto`). Se usan rutas con `#` para que funcione en cualquier hosting estático sin configurar redirecciones.
- **Escuela**, **Soporte** e **Iniciar sesión** enlazan a la plataforma actual (`/escuela`, WhatsApp y `/login-inicial`), igual que hoy.

## Qué se conservó y qué cambió frente al sitio actual

Se conservó el contenido: las 6 características, los 3 planes con sus precios, el video, los enlaces de WhatsApp de cada plan, la propuesta comercial, el teléfono, el correo, el horario, las redes y todas las imágenes. Los textos solo cambiaron donde no coincidían con el sistema.

Cambios deliberados, iguales en los 6 diseños:

- **Los títulos y el menú ahora son texto real**, no imágenes (antes "Algunas características", "Tabla de precios", los nombres de los planes y los botones del menú eran PNG). Se ven nítidos en cualquier pantalla, los lee Google y los lectores de pantalla. Las imágenes originales siguen declaradas en `assets.js` (`img.legacy`) por si las quieres reutilizar.
- **Ortografía:** se corrigieron tildes y erratas ("Registró de perfil" → "Registro de perfil", "Conversion" → "Conversión", "Creditos" → "Créditos", "Cafe en deposito" → "Café en depósito", "Facturación electronica" → "electrónica", "Analitica" → "Analítica", "lineas" → "Líneas", "MAS INFORMACIÓN" → "Más información", "Soporte Tecnico" → "Soporte Técnico").
- **Textos ajustados al sistema:** la landing ya no promete lo que el sistema no hace.
  - Salieron «100 % automatizado», «300 % más productividad», la exportación y la conversión de café cereza.
  - «Cafeteros» ahora es «Caficultores», y «Transformación» es «Silo y trilla», como en el sistema.
  - La tabla de planes sigue la que el sistema muestra en Soporte: son 27 filas, Avanzado trae 2 inventarios y 2 bodegas, y Básico incluye los reportes de control de calidad.
  - Las cifras de ejemplo del diseño 6 usan las reglas reales de destare, factor, puntaje y precio.
  - La lista completa, con lo que falta por decidir, está en `.claude/SISTEMA.md`, sección 6.
- **Teléfono:** se muestra como `+57 312 347 6030` y al tocarlo llama (`tel:`). El número es el mismo.
- **Precios de referencia:** hoy la cinta del sitio no tiene valores, así que queda oculta hasta que agregues datos (ver arriba).
- **Video:** muestra la miniatura y carga el reproductor de YouTube solo al pulsar reproducir (la página abre más rápido).

## Quedarse con un solo diseño

Cuando elijas el definitivo (por ejemplo el 2):

1. En `src/designs/registry.js` deja solo ese diseño en la lista `DESIGNS` (y ponle `id: 1`).
2. En `src/App.jsx` quita `<DesignSwitcher />`.
3. Borra las carpetas `src/designs/dN/` que no uses y, en `package.json`, las fuentes `@fontsource-variable/*` de los otros diseños.

## Publicar

`pnpm build` genera `dist/`. Sube esa carpeta a cualquier hosting estático (Nginx/Apache, Netlify, Vercel, S3, GitHub Pages…). Funciona en la raíz del dominio o en una subcarpeta.
