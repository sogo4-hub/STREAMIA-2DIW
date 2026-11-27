# STREAMIA · Prácticas RA2 y RA3 (DIW · 2.º DAW)

Maquetación de **STREAMIA**, la plataforma de streaming diseñada en Figma en la práctica RA1, con **HTML5 semántico**, **Bootstrap 5.3 en local**, **Sass modular** y **JavaScript**. En la práctica RA3 se incorporan los recursos multimedia: carteles y vídeos de las películas y música de fondo.

- Diseño de referencia: [Figma · DIW Práctica 1 · Streamia](https://www.figma.com/design/BMkYlQUDnbPzFvJu2SdLTs/DIW---Pr%C3%A1ctica-1---Streamia---Juli%C3%A1n-Garc%C3%ADa) (wireframes + pantallas finales + UI Kit).
- Autor: Julián García.

## Páginas

| Página | Contenido |
|---|---|
| `index.html` | Inicio: película destacada y filas desplazables (Tendencias ahora, Seguir viendo, Recomendaciones). |
| `buscar.html` | Búsqueda por título y filtros por tipo (Todos, Películas, Series) y género. También muestra "Mi lista" (`?lista=mi-lista`). |
| `detalle.html` | Ficha **dinámica** de cualquier título: `detalle.html?id=matrix`. Sin parámetro muestra *Senderos de gloria*. En las películas, el botón *Reproducir* abre su vídeo. |

Todas comparten la cabecera con **menú hamburguesa**, el botón de **música de fondo**, el botón de **modo claro/oscuro** y el **formulario de acceso con validación** (botón *Perfil*, modal con *Iniciar sesión* y *Crear cuenta*).

## Estructura del proyecto

```text
streamia-ra2/
├── media-bruto/               ← recursos multimedia originales, sin optimizar
│   ├── img/
│   │   ├── Peliculas/         ← 27 carteles generados con IA
│   │   ├── Series/            ← 7 carteles de series
│   │   └── play-fill.svg
│   ├── audio/                 ← música de fondo
│   └── video/                 ← 27 vídeos de las películas
├── media-tratada/             ← recursos sometidos al tratamiento de optimización (RA3)
│   ├── img/                   ← 3 carteles optimizados (WebP) + copia de sus originales
│   ├── video/                 ← 3 vídeos optimizados (MP4) + copia de sus originales
│   └── audio/                 ← música de fondo optimizada (MP3) + copia del original (MP4)
├── src/                       ← aplicación web (carpeta raíz del proyecto)
│   ├── index.html · buscar.html · detalle.html
│   ├── css/
│   │   └── style.css          ← CSS compilado (no se edita a mano)
│   ├── scss/
│   │   ├── style.scss         ← punto de entrada
│   │   ├── _variables.scss    ← tokens del UI Kit + override de Bootstrap
│   │   ├── _mixins.scss       ← desde(), foco-visible(), transicion()…
│   │   ├── _temas.scss        ← hoja alternativa: modo claro / oscuro
│   │   ├── _fuentes.scss      ← Inter en local
│   │   ├── _base.scss
│   │   ├── _header.scss
│   │   ├── _botones.scss
│   │   ├── _hero.scss
│   │   ├── _cards.scss
│   │   ├── _filas.scss
│   │   ├── _formularios.scss
│   │   ├── _buscar.scss
│   │   ├── _detalle.scss
│   │   ├── _footer.scss
│   │   └── bootstrap/         ← código fuente Sass de Bootstrap 5.3.8
│   ├── js/
│   │   ├── bootstrap.bundle.min.js  ← incluye Popper (menú hamburguesa, modal…)
│   │   ├── catalogo.js              ← datos de las 27 películas y 7 series
│   │   └── script.js                ← lógica propia
│   ├── fonts/                 ← Inter 400 · 500 · 700 (woff2)
│   └── media/                 ← recursos multimedia que usa la web
│       ├── img/
│       │   ├── Peliculas/     ← 27 carteles (896 × 1200; 3 en WebP optimizado) + fotograma del destacado
│       │   ├── Series/        ← 7 carteles (600 × 900)
│       │   └── play-fill.svg  ← icono del botón Reproducir
│       ├── audio/             ← late-night-at-the-pier_optimizado.mp3 (música de fondo, optimizada)
│       └── video/             ← 27 vídeos (uno por película; 3 optimizados, `*_optimizado.mp4`)
├── capturas/                  ← capturas de la validación W3C
├── .vscode/settings.json      ← configuración de Live Sass Compiler
├── LICENCIAS.md               ← procedencia y licencias de los recursos multimedia
└── README.md
```

> Las rutas que se citan en el resto de este documento (`js/`, `scss/`, `css/`…) son relativas a `src/`.

## Recursos multimedia y licencias

- `media-bruto/` guarda los recursos originales, sin modificar. `src/media/` guarda las copias que usa la web; la web solo carga recursos de `src/media/`.
- De los recursos de `src/media/`, **7 están optimizados** (los carteles y vídeos de Matrix, Senderos de Gloria y Troya y la música de fondo) y se reconocen por el sufijo `_optimizado` en el nombre. El resto (24 carteles y 24 vídeos de películas, carteles de series, fotograma del destacado e icono) sigue en el formato y tamaño originales: su optimización está pendiente.
- Los carteles y vídeos de las películas y la música de fondo están generados con IA (Gemini). Los carteles de las series no.
- `media-tratada/` guarda los recursos a los que ya se ha aplicado la optimización: los carteles y vídeos de tres títulos (Matrix, Senderos de Gloria y Troya) y la música de fondo. Esos siete archivos optimizados se han copiado también a `src/media/`, con el mismo nombre, y son los que usa la web. Se describe en el apartado siguiente.
- La procedencia, el autor y la licencia de cada recurso (incluido el contenido generado con IA) están documentados en [`LICENCIAS.md`](LICENCIAS.md).

## Tratamiento multimedia (RA3)

Fechas del tratamiento: **26 de noviembre de 2026** (carteles y vídeos) y **26 y 27 de noviembre de 2026** (audio). Se ha optimizado una muestra de **tres películas: Matrix, Senderos de Gloria y Troya** (3 carteles y 3 vídeos) y la **música de fondo** (1 audio). **No se ha tratado la totalidad del catálogo**: los otros 24 títulos siguen en su formato original.

**Objetivo:** reducir el tamaño de los recursos y mejorar los tiempos de carga de STREAMIA manteniendo una calidad visual adecuada para su reproducción en la web.

### Directorios implicados

| Directorio | Finalidad |
|---|---|
| `media-bruto/` | Recursos originales sin modificar. |
| `media-tratada/img/` | Imágenes sometidas al tratamiento. |
| `media-tratada/video/` | Vídeos sometidos al tratamiento. |
| `media-tratada/audio/` | Música de fondo sometida al tratamiento. |
| `src/media/` | Recursos que usa la aplicación web. |

Los originales se conservan para documentar y comparar los resultados de la optimización. Cada carpeta de `media-tratada/` incluye además una copia de los originales que se han tratado.

> **Estado de la integración (27/11/2026):** los siete archivos optimizados (3 carteles WebP, 3 vídeos MP4 y el MP3 de la música de fondo) están copiados en `src/media/` **conservando el nombre que tienen en `media-tratada/`** (con el sufijo `_optimizado`), para distinguirlos del resto de recursos. Sustituyen en la web a sus equivalentes sin optimizar (`matrix.jpeg`, `matrix.mp4`, `Late_Night_at_the_Pier.mp4`…), que ya no están en `src/media/` pero se conservan en `media-bruto/`. Las rutas de `catalogo.js`, `index.html`, `buscar.html` y `detalle.html` apuntan a los nuevos archivos. El resto de recursos no se ha tocado.

### Carteles · GIMP

Herramienta: **GIMP**, editor de imágenes gratuito y de código abierto.

Procedimiento: abrir el cartel original en JPEG → *Archivo → Exportar como* → formato **WebP** con compresión **con pérdida** → comparar el tamaño del original con el del optimizado. Se conservan las dimensiones originales (no se ha redimensionado): la reducción de peso viene del cambio de formato y de la compresión. El porcentaje exacto de calidad elegido en GIMP no está registrado, por lo que no se indica.

| Parámetro | Original | Optimizado |
|---|---|---|
| Formato | JPEG | WebP |
| Resolución | 896 × 1200 px | 896 × 1200 px |
| Compresión | Con pérdida | Con pérdida |
| Redimensionamiento | No | No |

Archivos (todos en `media-tratada/img/`):

| Película | Original | Original (bytes) | Optimizado | Optimizado (bytes) | Reducción |
|---|---|---|---|---|---|
| Matrix | `Matrix.jpeg` | 306.481 | `matrix_optimizado.webp` | 139.262 | 54,56 % |
| Senderos de Gloria | `Senderos_de_Gloria.jpeg` | 255.525 | `senderos-de-gloria_optimizado.webp` | 113.370 | 55,63 % |
| Troya | `Troya (Troy).jpeg` | 308.829 | `troya_optimizado.webp` | 144.262 | 53,29 % |
| **Total** | | **870.835** | | **396.894** | **54,42 %** |

### Vídeos · HandBrake

Herramienta: **HandBrake**, transcodificador de vídeo gratuito y de código abierto.

Antes de elegir la configuración definitiva se hicieron tres pruebas de compresión con Matrix:

| Prueba | Configuración de vídeo | Tamaño | Reducción |
|---|---|---|---|
| Original | Sin tratamiento | 7.718 KB | — |
| V1 | Calidad constante RF 23, 30 FPS, Fast | 5.406 KB | 30,0 % |
| V2 | Calidad constante RF 26, 24 FPS, Medium | 3.857 KB | 50,0 % |
| V3 | Bitrate promedio 1.500 kbps | 1.665 KB | 78,4 % |

Tras comprobar visualmente que la versión V3 tenía una calidad adecuada para STREAMIA, su configuración se usó como referencia para los otros dos vídeos.

| Parámetro | Configuración |
|---|---|
| Formato contenedor | MP4 |
| Resolución | 1280 × 720 px (16:9) |
| Codificador de vídeo | H.264 (x264) |
| Modo de compresión | Bitrate promedio, 1.500 kbps objetivo |
| Codificación multipase / pasada de análisis turbo | Activadas |
| Preajuste y perfil del codificador | Fast · Main |
| Fotogramas máximos por segundo | 30 FPS (el resultado real es de 24 FPS) |
| Códec de audio | AAC, 128 kbps objetivo, estéreo |
| Duración | 8 segundos |

Se ha comprobado que los tres vídeos optimizados mantienen la resolución, los 24 FPS y la duración de los originales.

**Optimizar para Web.** Esta opción de HandBrake coloca los metadatos del contenedor MP4 al principio del archivo, de modo que la reproducción puede empezar sin descargar el vídeo entero. Está aplicada en los vídeos de Senderos de Gloria y Troya. **Pendiente en Matrix**: su compresión ya es correcta, pero falta volver a exportar el archivo definitivo con esta opción.

Archivos (todos en `media-tratada/video/`):

| Película | Original | Original (bytes) | Optimizado | Optimizado (bytes) | Reducción |
|---|---|---|---|---|---|
| Matrix | `Matrix.mp4` | 7.902.732 | `matrix_optimizado.mp4` | 1.704.784 | 78,43 % |
| Senderos de Gloria | `Senderos_de_gloria.mp4` | 8.164.710 | `senderos-de-gloria_optimizado.mp4` | 1.646.434 | 79,83 % |
| Troya | `Troya.mp4` | 9.025.979 | `troya_optimizado.mp4` | 1.687.539 | 81,30 % |
| **Total** | | **25.093.421** | | **5.038.757** | **79,92 %** |

### Audio · Audacity y FFmpeg

Recurso tratado: la música ambiental de fondo de la web, *Late Night at the Pier*.

| Herramienta | Finalidad |
|---|---|
| **Audacity 4.0** | Edición, aplicación de efectos y exportación del audio. |
| **FFmpeg para Audacity** | Importación y extracción de la pista de audio del MP4. |

Fue necesario instalar el complemento FFmpeg para Audacity: sin él, el programa no importaba correctamente el archivo MP4.

El original es un MP4 con **dos pistas**: una de audio estéreo y otra de **vídeo de 360 × 360 px a 30 FPS** que no hace falta para una música de fondo.

Procedimiento:

1. Importar `Late_Night_at_the_Pier.mp4` en Audacity con el complemento FFmpeg.
2. **Fundido de entrada** en los primeros segundos (duración objetivo: 2 s): *Efectos → Aplicando Atenuación → Aparecer progresivamente*. La música empieza suave y sube de volumen.
3. **Fundido de salida** en los segundos finales (duración objetivo: 2 s): *Efectos → Aplicando Atenuación → Desvanecer progresivamente*. El volumen baja hasta terminar en silencio.
4. Exportar con *Archivo → Exportar audio* a **MP3**, por su amplia compatibilidad con los navegadores y su buena relación entre calidad y tamaño.

| Parámetro de exportación | Valor |
|---|---|
| Formato | MP3 (MPEG Audio Layer III) |
| Canales | Estéreo |
| Frecuencia de muestreo | 44.100 Hz |
| Modo de velocidad de bits | Constante (CBR) |
| Bitrate | 96 kbps |
| Intervalo exportado | Todo el audio del proyecto |
| Pista de vídeo | Eliminada |
| Compresión | Con pérdida |
| Fundidos de entrada y de salida | Aproximadamente 2 s cada uno |

Archivos:

| Tipo | Ruta |
|---|---|
| Original | `media-bruto/audio/Late_Night_at_the_Pier.mp4` |
| Copia de trabajo | `media-tratada/audio/Late_Night_at_the_Pier.mp4` |
| Audio optimizado | `media-tratada/audio/late-night-at-the-pier_optimizado.mp3` |
| Archivo que usa la web | `src/media/audio/late-night-at-the-pier_optimizado.mp3` (copia del MP3 optimizado) |

| Característica | Original | Optimizado |
|---|---|---|
| Formato | MP4 | MP3 |
| Tamaño exacto | 3.634.237 bytes | 1.989.903 bytes |
| Tamaño mostrado en Windows | 3.550 KB | 1.944 KB |
| Duración | ≈ 165,8 s | ≈ 165,8 s |
| Bitrate de audio | ≈ 96 kbps | 96 kbps |
| Frecuencia de muestreo | 44.100 Hz | 44.100 Hz |
| Canales | 2 | 2 |
| Vídeo | 360 × 360 px, 30 FPS | Sin vídeo |

Reducción de tamaño: **45,25 %** (ahorro de **1.644.334 bytes**). Se debe sobre todo a la eliminación de la pista de vídeo; la duración y las características principales del sonido se mantienen.

### Balance global

| Tipo de recurso | Cantidad | Peso original | Peso optimizado | Reducción |
|---|---|---|---|---|
| Imágenes (GIMP) | 3 | 870.835 bytes | 396.894 bytes | 54,42 % |
| Vídeos (HandBrake) | 3 | 25.093.421 bytes | 5.038.757 bytes | 79,92 % |
| Audio (Audacity) | 1 | 3.634.237 bytes | 1.989.903 bytes | 45,25 % |
| **Total** | **7** | **29.598.493 bytes** | **7.425.554 bytes** | **74,91 %** |

El ahorro acumulado es de **22.172.939 bytes**: los siete recursos optimizados pesan aproximadamente un 75 % menos. Las resoluciones originales de las imágenes y los vídeos se mantienen.

### Por qué mejora el rendimiento

- Menos bytes que descargar: las páginas y los vídeos empiezan a mostrarse antes, sobre todo con conexiones móviles o lentas.
- WebP con pérdida da una imagen de calidad visual similar con menos de la mitad de peso que el JPEG original.
- Un bitrate de 1.500 kbps a 720p es suficiente para ver con claridad clips de 8 segundos en el reproductor modal de la ficha.
- Con los metadatos al principio del MP4, el navegador puede empezar a reproducir antes de terminar la descarga.
- La música de fondo, sin la pista de vídeo que no se usaba, pasa de 3,6 MB a 2,0 MB, y el MP3 lo reproducen todos los navegadores. Los fundidos evitan que la música empiece o acabe de golpe.

### Procedencia y licencias

Los carteles, los vídeos y la música de fondo tratados proceden de recursos generados con IA (Gemini, de Google). El tratamiento posterior lo ha hecho Julián García con GIMP y HandBrake (imágenes y vídeos) y con Audacity 4.0 y FFmpeg (audio). Convertir y comprimir un recurso no cambia su procedencia ni sus condiciones de uso: se mantiene lo documentado en [`LICENCIAS.md`](LICENCIAS.md).

## Decisiones técnicas

- **Mobile-first**: los estilos base son para móvil y se amplían con el mixin `desde(md)`, `desde(lg)`… que usa los breakpoints de Bootstrap.
- **Grid de 12 columnas**: destacado (`col-12 col-md-6`), filas (`row flex-nowrap` con `col-9 col-sm-6 col-md-4 col-lg-3 col-xl-2`), resultados (`row-cols-1 … row-cols-xxl-6`) y ficha de detalle (`order-*` para reordenar en móvil).
- **Override de Bootstrap**: las variables de `_variables.scss` se importan **antes** que Bootstrap (`$primary`, tipografía, radios, botones…). Los botones se personalizan con las variables CSS de Bootstrap 5.3 (`--bs-btn-*`), **sin `!important`**.
- **Solo los módulos necesarios** de Bootstrap se importan en `style.scss`.
- **Microinteracciones**: `:hover`, `:focus-visible` y `:focus-within` siguiendo los estados del UI Kit (botones, input de búsqueda y tarjetas).
- **Tema claro por defecto** y **tema oscuro** (el de Figma). `script.js` alterna el atributo `data-bs-theme` de `<html>` y lo guarda en `localStorage`; `_temas.scss` genera las variables `--st-*` de cada tema a partir de dos mapas de Sass.
- **Catálogo** (`js/catalogo.js`): las 27 películas y 7 series del proyecto (año, duración o temporadas, dirección o creación, reparto, argumento, género y cartel; las películas, además, su vídeo). Las series proceden de la hoja de cálculo del catálogo del RA2; las películas se sustituyeron en el RA3 por el nuevo catálogo, asociando cada una a su cartel y su vídeo por su `id`. Es un `.js` y no un `.json` para que la web funcione también abriéndola sin servidor.
- **Ficha dinámica**: `detalle.html` es una sola página. `script.js` lee el parámetro `id` de la URL, busca el título en `CATALOGO` y rellena título, datos, cartel, argumento y ficha técnica creando los `<dt>`/`<dd>` con el DOM. Las recomendaciones relacionadas (mismo género) se crean clonando un `<template>`. Si el `id` no existe se muestra un aviso.
- **JavaScript y DOM** (`js/script.js`): modo claro/oscuro, validación de formularios (`checkValidity`, `was-validated`, comprobación de contraseñas con `setCustomValidity`), botones *Mi lista*, búsqueda y filtros en vivo, botón *Reproducir* y música de fondo.
- **Reproducir**: en las películas abre un modal de Bootstrap con el `<video>` de la película (se carga al pulsar, con `preload="none"`, y se para al cerrar). En las series, que no tienen vídeo, se mantiene el aviso (toast) de "próximamente". El icono del botón es el archivo `media/img/play-fill.svg` (Bootstrap Icons).
- **Música de fondo**: `<audio loop>` controlado por el botón de la cabecera (`aria-pressed`). Empieza apagada; si se activa, se recuerda en `localStorage`, continúa por donde iba al cambiar de página y se pausa mientras se reproduce un vídeo.
- **Accesibilidad**: enlace "Saltar al contenido", `aria-current`, `aria-pressed`, `aria-live` en el contador de resultados, textos alternativos y foco visible con teclado.

## Cómo compilar el Sass

### Opción A · Live Sass Compiler (VS Code)

1. Instala la extensión **Live Sass Compiler** (Glenn Marks).
2. Abre la carpeta del proyecto en VS Code. La configuración ya está en `.vscode/settings.json`:
   - compila **solo** `src/scss/style.scss`,
   - guarda el resultado en `src/css/style.css`,
   - ignora la carpeta `src/scss/bootstrap/`.
3. Pulsa **Watch Sass** en la barra inferior.

> Al compilar aparecen avisos *deprecation warning* que proceden del código de Bootstrap 5.3 (uso de `@import` y funciones antiguas de Sass). Son avisos, no errores: el CSS se genera correctamente.

### Opción B · Terminal

```bash
npx sass --no-source-map --quiet-deps src/scss/style.scss src/css/style.css
```

## Validación W3C

| Validador | Resultado |
|---|---|
| [HTML · validator.w3.org](https://validator.w3.org/) (`index.html`, `buscar.html`, `detalle.html`) | Sin errores |
| [CSS · jigsaw.w3.org](https://jigsaw.w3.org/css-validator/) (`src/css/style.css`) | Sin errores |

![Validación HTML de index.html](capturas/validacion-html-index.png)
![Validación HTML de buscar.html](capturas/validacion-html-buscar.png)
![Validación HTML de detalle.html](capturas/validacion-html-detalle.png)
![Validación CSS de style.css](capturas/validacion-css.png)

## Correcciones respecto al diseño de Figma

- Erratas corregidas: *Ver ahoras* → **Ver ahora**, *Un cruda historia de las consecuencias de la gerra* → **Una cruda historia sobre las consecuencias de la guerra a nivel personal**.
- Se ha eliminado el texto de trabajo "Wireframe de la pantalla Inicio de Streamia" que aparecía en las pantallas finales.
- Los emojis ☰ 👤 del móvil se sustituyen por el botón hamburguesa de Bootstrap y un icono SVG de perfil, con el contraste adecuado en ambos temas.
- Los marcadores "IMAGEN/POSTER" del UI Kit se sustituyen por los carteles (generados con IA en las películas), manteniendo la tarjeta morada y la línea discontinua.
- Las filas de Inicio son desplazables (síntesis de los wireframes y de las pantallas finales).
- El texto del input de búsqueda usa `#3F3F46` en lugar de blanco para que se lea sobre el fondo `#D9D9D9`.
