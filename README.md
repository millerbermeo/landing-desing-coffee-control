# Coffee Control · Landing (Inicio + Contacto)

Rediseño de las dos vistas públicas de [coffeecontrol.com.co](https://coffeecontrol.com.co/) — **Inicio** y **Contacto** — con **5 propuestas de diseño en un mismo proyecto**. Un interruptor flotante permite pasar de una a otra al instante.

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

Abajo a la izquierda hay una píldora con los números **1 – 5**:

| # | Nombre | Idea | Tipografías |
|---|--------|------|-------------|
| 1 | **Cosecha** | Editorial, claro y cálido. El más cercano al sitio actual, "crecido". | Fraunces + Nunito |
| 2 | **Tueste oscuro** | Oscuro y futurista: paneles de cristal y brillo dorado. | Unbounded + Manrope |
| 3 | **Bento** | Todo el sitio como un mosaico de tarjetas redondeadas. | Gabarito + Figtree |
| 4 | **Fique** | El lenguaje de los costales: esténcil, bloques y bordes gruesos. | Big Shoulders Stencil + Archivo |
| 5 | **Ruta** | El recorrido del grano: una línea punteada baja por la página y el grano avanza con el scroll. | Bricolage Grotesque + Instrument Sans |

- También funciona con las teclas **1 – 5**.
- El diseño elegido se recuerda en el navegador.
- Para abrir directamente un diseño: `http://localhost:5173/?d=3`
- La flecha de la píldora la minimiza.

Cada diseño se carga bajo demanda: su código, sus estilos y sus fuentes solo se descargan al elegirlo.

## Estructura

```
src/
├── data/
│   ├── content.js      ← TODOS los textos, precios, planes y enlaces
│   └── assets.js       ← TODAS las imágenes (rutas, tamaño, texto alternativo)
├── app/
│   ├── AppContext.jsx  ← diseño activo + vista activa (#/ y #/contacto)
│   └── DesignSwitcher.jsx ← el interruptor
├── shared/             ← piezas comunes (imagen, video, animaciones, íconos)
├── designs/
│   ├── registry.js     ← lista de los 5 diseños
│   ├── d1/  Cosecha
│   ├── d2/  Tueste oscuro
│   ├── d3/  Bento
│   ├── d4/  Fique
│   └── d5/  Ruta
├── App.jsx
└── index.css
```

Cada carpeta `dN/` es independiente: `index.jsx` (entrada), `Home.jsx` (Inicio), `Contact.jsx` (Contacto), sus piezas y su `styles.css`.

## Cambiar textos, precios o enlaces

Todo está en **`src/data/content.js`**. Al cambiar algo ahí, cambia en los 5 diseños a la vez:

- Teléfono, correo, horario, redes y enlaces de WhatsApp
- Textos de cada sección
- Planes: la tabla `MATRIX` tiene una fila por característica y una columna por plan (`true` incluido, `false` no incluido, o un valor como `'3'`)
- **Precios de referencia:** en el sitio actual la cinta aparece sin valores. Agrega elementos en `referencePrices.items` (`{ label, value }`) y la cinta aparece sola en todos los diseños.

## Imágenes

Las imágenes son las del sitio actual. **Por defecto se cargan directamente desde `coffeecontrol.com.co`** (mismas rutas), así el proyecto funciona apenas se instala.

Para dejarlas **dentro del proyecto** (recomendado antes de publicar, sobre todo si esta landing va a reemplazar al sitio actual):

```bash
pnpm assets:download
```

Ese comando descarga las 30 imágenes a `public/` y crea `.env.local` con `VITE_ASSET_BASE=.` para que se usen las copias locales. Después reinicia `pnpm dev` o vuelve a ejecutar `pnpm build`.

Para reemplazar una imagen, cambia su ruta en `src/data/assets.js`.

## Navegación

- **Inicio** y **Contacto** son las dos vistas de este proyecto (`#/` y `#/contacto`). Se usan rutas con `#` para que funcione en cualquier hosting estático sin configurar redirecciones.
- **Escuela**, **Soporte** e **Iniciar sesión** enlazan a la plataforma actual (`/escuela`, WhatsApp y `/login-inicial`), igual que hoy.

## Qué se conservó y qué cambió frente al sitio actual

Se conservó todo el contenido: textos, las 6 características, los 3 planes con sus 28 filas, precios, video, enlaces de WhatsApp de cada plan, propuesta comercial, teléfono, correo, horario, redes y todas las imágenes.

Cambios deliberados, iguales en los 5 diseños:

- **Los títulos y el menú ahora son texto real**, no imágenes (antes "Algunas características", "Tabla de precios", los nombres de los planes y los botones del menú eran PNG). Se ven nítidos en cualquier pantalla, los lee Google y los lectores de pantalla. Las imágenes originales siguen declaradas en `assets.js` (`img.legacy`) por si las quieres reutilizar.
- **Ortografía:** se corrigieron tildes y erratas ("Registró de perfil" → "Registro de perfil", "Conversion" → "Conversión", "Creditos" → "Créditos", "Cafe en deposito" → "Café en depósito", "Facturación electronica" → "electrónica", "Analitica" → "Analítica", "lineas" → "Líneas", "MAS INFORMACIÓN" → "Más información", "Soporte Tecnico" → "Soporte Técnico"). El resto del texto está tal cual.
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
