# STREAMIA · Prácticas RA2, RA3 y RA4 (DIW · 2.º DAW)

Maquetación de **STREAMIA**, la plataforma de streaming diseñada en Figma en la práctica RA1, con **HTML5 semántico**, **Bootstrap 5.3 en local**, **Sass modular** y **JavaScript**. En la práctica RA3 se incorporan los recursos multimedia: carteles y vídeos de las películas y música de fondo. En la práctica RA4 se integran de forma adaptable y accesible: imágenes responsivas con `<picture>`, vídeo y audio con varios formatos, controles visibles y una carga mucho más ligera (ver [Integración audiovisual y rendimiento (RA4)](#integración-audiovisual-y-rendimiento-ra4)).

- Diseño de referencia: [Figma · DIW Práctica 1 · Streamia](https://www.figma.com/design/BMkYlQUDnbPzFvJu2SdLTs/DIW---Pr%C3%A1ctica-1---Streamia---Juli%C3%A1n-Garc%C3%ADa) (wireframes + pantallas finales + UI Kit).
- Autor: Julián García.

## Páginas

| Página | Contenido |
|---|---|
| `src/html/index.html` | Inicio: película destacada y filas desplazables (Tendencias ahora, Seguir viendo, Recomendaciones). |
| `src/html/buscar.html` | Búsqueda por título y filtros por tipo (Todos, Películas, Series) y género. También muestra "Mi lista" (`?lista=mi-lista`). |
| `src/html/detalle.html` | Ficha **dinámica** de cualquier título: `detalle.html?id=matrix`. Sin parámetro muestra *Senderos de gloria*. En las películas, el botón *Reproducir* abre su vídeo. |

**Cómo verla:** abre la carpeta del repositorio en VS Code y lanza *Live Server* sobre `src/html/index.html` (URL `http://127.0.0.1:5500/src/html/index.html`). No hace falta compilar nada para verla: el CSS compilado ya está en `src/css/style.css`.

Todas comparten la cabecera con **menú hamburguesa**, el botón de **música de fondo** (más un **reproductor de audio flotante** con controles visibles, abajo a la izquierda), el botón de **modo claro/oscuro** y el **formulario de acceso con validación** (botón *Perfil*, modal con *Iniciar sesión* y *Crear cuenta*).

## Estructura del proyecto

```text
streamia-ra2/
├── media-bruto/               ← recursos multimedia originales, sin optimizar (no se toca)
│   ├── img/
│   │   ├── Peliculas/         ← 27 carteles generados con IA
│   │   ├── Series/            ← 7 carteles de series
│   │   └── play-fill.svg
│   ├── audio/                 ← música de fondo
│   └── video/                 ← 27 vídeos de las películas
├── media-tratada/             ← recursos sometidos al tratamiento manual de optimización (RA3)
│   ├── img/                   ← 3 carteles optimizados (WebP) + copia de sus originales
│   ├── video/                 ← 3 vídeos optimizados (MP4) + copia de sus originales
│   └── audio/                 ← música de fondo optimizada (MP3) + copia del original (MP4)
├── src/                       ← aplicación web (carpeta raíz del proyecto)
│   ├── html/
│   │   └── index.html · buscar.html · detalle.html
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
│   │   ├── _banda-sonora.scss ← reproductor de audio flotante (RA4)
│   │   └── bootstrap/         ← código fuente Sass de Bootstrap 5.3.8
│   ├── js/
│   │   ├── bootstrap.bundle.min.js  ← incluye Popper (menú hamburguesa, modal…)
│   │   ├── catalogo.js              ← datos de las 27 películas y 7 series
│   │   └── script.js                ← lógica propia
│   ├── fonts/                 ← Inter 400 · 500 · 700 (woff2)
│   └── media/                 ← recursos multimedia que usa la web
│       ├── img/
│       │   ├── Peliculas/     ← carteles: JPEG de respaldo + WebP de 300 y 600 px (`*_optimizado-300.webp`, `*_optimizado-600.webp`) + fotograma del destacado (JPG y WebP de 480 y 807 px)
│       │   ├── Series/        ← 7 carteles (600 × 900, JPG) + sus WebP de 300 y 600 px
│       │   ├── posters/       ← 27 pósters de vídeo en WebP (`<id>_poster.webp`)
│       │   ├── favicon.svg    ← icono de la pestaña (diseño propio)
│       │   └── play-fill.svg  ← icono del botón Reproducir
│       ├── audio/             ← late-night-at-the-pier_optimizado.ogg y .mp3 (música de fondo)
│       └── video/             ← 27 películas en dos formatos: `.webm` (VP9 + Opus) y `.mp4` (H.264)
├── capturas/                  ← capturas de la validación W3C
│   └── ra4/                   ← mediciones de rendimiento de la RA4 (Network, Slow 4G)
├── .vscode/settings.json      ← configuración de Live Sass Compiler
├── LICENCIAS.md               ← procedencia y licencias de los recursos multimedia
└── README.md
```

> Las rutas que se citan en el resto de este documento (`js/`, `scss/`, `css/`…) son relativas a `src/`.

## Recursos multimedia y licencias

- `media-bruto/` guarda los recursos originales, sin modificar. `src/media/` guarda las copias que usa la web; la web solo carga recursos de `src/media/`.
- **RA3 (tratamiento manual):** 7 recursos se optimizaron con GIMP, HandBrake y Audacity (carteles y vídeos de Matrix, Senderos de Gloria y Troya y la música de fondo) y se reconocen por el sufijo `_optimizado`. Se documenta en [Tratamiento multimedia (RA3)](#tratamiento-multimedia-ra3).
- **RA4 (formatos derivados):** a partir de los originales y de esos 7 recursos se han generado, con Pillow y FFmpeg, **128 archivos nuevos**: carteles WebP en dos tamaños, el fotograma del destacado, 27 pósters de vídeo, 27 vídeos WebM y el audio OGG. Los originales y los MP4/MP3 siguen en `src/media/` como alternativa para los navegadores que no admitan los formatos nuevos. Se documenta en [Integración audiovisual y rendimiento (RA4)](#integración-audiovisual-y-rendimiento-ra4).
- Los carteles y vídeos de las películas y la música de fondo están generados con IA (Gemini). Los carteles de las series no.
- `media-tratada/` guarda los recursos a los que se aplicó el tratamiento manual de la RA3 (tres títulos y la música de fondo). Los archivos generados en la RA4 no se han copiado a `media-tratada/`: salen de un proceso automático con comandos documentados, no de un tratamiento manual.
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

> **Estado de la integración al terminar la RA3 (27/11/2026; la RA4 lo amplía, ver el apartado siguiente):** los siete archivos optimizados (3 carteles WebP, 3 vídeos MP4 y el MP3 de la música de fondo) están copiados en `src/media/` **conservando el nombre que tienen en `media-tratada/`** (con el sufijo `_optimizado`), para distinguirlos del resto de recursos. Sustituyen en la web a sus equivalentes sin optimizar (`matrix.jpeg`, `matrix.mp4`, `Late_Night_at_the_Pier.mp4`…), que ya no están en `src/media/` pero se conservan en `media-bruto/`. Las rutas de `catalogo.js`, `index.html`, `buscar.html` y `detalle.html` apuntan a los nuevos archivos. El resto de recursos no se ha tocado.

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

## Integración audiovisual y rendimiento (RA4)

Trabajo hecho el **14 de diciembre de 2026** en la rama `ra4`. **Objetivo:** que cada dispositivo descargue solo el recurso que necesita, en el formato más ligero que entienda, con controles visibles y sin que nada suene al cargar la página.

### Qué cambia

| Recurso | Antes (RA3) | Ahora (RA4) |
|---|---|---|
| Carteles | `<img>` con un JPEG (138–344 KB) o un WebP de 896 px | `<picture>` con WebP de **300 px y 600 px** (`srcset` + `sizes`) y JPEG de respaldo; `loading="lazy"` |
| Fotograma del destacado | un JPG de 84 KB | WebP de 480 y 807 px; en móvil, donde el destacado está oculto, no se descarga nada |
| Vídeo de la ficha | un `<video src>` con MP4 | `<video>` con `<source>` **WebM (VP9 + Opus)** y **MP4 (H.264)**, controles y póster |
| Música de fondo | `<audio>` oculto, solo botón | `<audio controls loop>` visible con `<source>` **OGG (Vorbis)** y **MP3** |
| Icono de la pestaña | ninguno (el navegador pedía `favicon.ico` y daba 404) | `favicon.svg` de diseño propio |
| Estructura | las 3 páginas en `src/` | las 3 páginas en `src/html/` |

### Carteles: `<picture>`, `srcset` y `sizes`

- Cada tarjeta lleva `<picture><source type="image/webp" srcset="…-300.webp 300w, …-600.webp 600w" sizes="…"><img src="respaldo.jpg" loading="lazy"></picture>`. Si el navegador no admite WebP usa el JPEG (probado con *Rendering → Disable WebP*: carga JPEG, sin 404).
- El atributo `sizes` no usa porcentajes aproximados, sino la anchura real de cada tarjeta en cada breakpoint, calculada con `calc()` (columna de Bootstrap − gutter − relleno de la tarjeta). Se comprobó en 107 anchos de ventana entre 320 y 1920 px: el navegador elige el tamaño correcto con una diferencia máxima de ±0,4 px. En una pantalla normal elige 300w y en una de doble densidad (DPR 2) elige 600w.
- Los datos viven en `catalogo.js` (`cartel` = respaldo, `cartelWebp` = ruta base) y la función `srcsetCartel(item)` de `script.js` construye el `srcset`, tanto en la ficha como en las recomendaciones.
- Pesos: los 34 carteles originales suman **6,86 MB**; todos en 300 px suman **0,98 MB** y todos en 600 px, **2,66 MB**. Ningún WebP supera los 150 KB (el mayor, `dark` en 600 px, pesa 142 KB).

### Vídeo

- `<video controls playsinline preload="none" width="1280" height="720">` **sin `src`** y con dos `<source>` (primero WebM, después MP4) y un párrafo alternativo con enlace de descarga. Sin `autoplay`.
- Los **27 vídeos** tienen versión WebM: **51,7 MB frente a 94,2 MB** de los MP4 (−45 %). Los tres MP4 optimizados en la RA3 ya venían muy comprimidos (~1,5 Mbps), así que en sus WebM se limitó el bitrate para que no pesaran más.
- El póster de cada vídeo (`img/posters/<id>_poster.webp`, fotograma del segundo 1) se asigna al pulsar *Reproducir*, no en el HTML: con el `poster` fijo en el HTML el navegador descargaba 77 KB en cada ficha aunque nadie reprodujera nada.
- Probados en Chrome las 27 películas con WebM y el respaldo MP4 con el WebM bloqueado. Cuatro vídeos no son 16:9 (Interstellar, La guerra de las galaxias, La tentación vive arriba y Psicosis) y se ven con bandas negras, sin deformarse.

### Audio

- `<audio id="musica-fondo" controls loop preload="none">` con `<source>` OGG y MP3, sin `src` ni `autoplay`. Con `preload="none"` no se descarga nada hasta que la persona pulsa *play*; el OGG pesa 1,62 MB frente a 1,90 MB del MP3.
- Va en una **píldora flotante** abajo a la izquierda (`_banda-sonora.scss`): se ve siempre, pasa a un segundo plano y no ocupa sitio en el diseño. En móvil, el copyright del pie sigue visible gracias a un `padding-bottom` en `.pie`.
- El color de los controles lo decide el navegador; en modo oscuro adoptan el esquema oscuro porque Bootstrap ya declara `color-scheme: dark` en `[data-bs-theme=dark]`.

### Cómo se generaron los archivos

Los formatos nuevos se generaron con un script temporal que no forma parte del repositorio; estos son los comandos (Pillow y FFmpeg):

```text
Carteles    Pillow: Image.resize((w, h), LANCZOS) y save("WEBP", quality=80, method=6)
            (300 y 600 px de ancho; no se amplía nunca; `dark` en 600 px con menos calidad)
Pósters     ffmpeg -ss 1 -i X.mp4 -map 0:v:0 -frames:v 1 -vf "scale='min(960,iw)':-2"
            -c:v libwebp -quality 75 -compression_level 6 X_poster.webp
WebM        ffmpeg -i X.mp4 -map 0:v:0 -map 0:a:0 -c:v libvpx-vp9 -crf 34 -b:v 0 -row-mt 1
            -deadline good -cpu-used 4 -vf "scale='min(1280,iw)':-2" -c:a libopus -b:a 96k X.webm
            (con -b:v 1500k en lugar de -b:v 0 en Matrix y Troya, y 1300k en Senderos de gloria)
OGG         ffmpeg -i X.mp3 -vn -c:a libvorbis -b:a 96k X.ogg
```

### Medición de rendimiento

Dos capturas de `src/html/index.html` con Edge en ventana InPrivate, DevTools → Network en *Slow 4G*, *Disable cache* marcado, *Preserve log* desmarcado, modo dispositivo Surface Pro 10 (960 × 1440, densidad de píxeles 2) y recarga con Ctrl+Shift+R. La de «antes» es del 14/12/2026 y la de «después», del 15/12/2026.

| Medición de `index.html` | Antes de la RA4 | Después de la RA4 | Cambio |
|---|---|---|---|
| Peticiones | 29 | 33 | +4 |
| Transferido | 4,5 MB | 2,1 MB | −53 % |
| DOMContentLoaded | 3,63 s | 3,38 s | −7 % |
| Load | 26,95 s | 13,41 s | −50 % |
| Finalizar | 26,94 s | 14,00 s | −48 % |
| Captura | `capturas/ra4/00-antes-index-slow4g.png` | `capturas/ra4/01-despues-index-slow4g.png` | |

Cómo leer la tabla:

- **Qué ha bajado.** El peso total y el tiempo hasta que termina la descarga se reducen a la mitad. Los carteles de las tarjetas pasan de JPEG de 138–344 KB a WebP de 600 px de unos 30–146 KB. Quitando lo que no son imágenes (unos 0,4 MB), las imágenes pasarían de unos 4,1 MB a unos 1,7 MB (cálculo por diferencia, aproximado).
- **Por qué no baja un 85 %.** La estimación de más abajo (−85 %) es para una pantalla de densidad 1. El Surface Pro 10 emulado tiene densidad 2, así que el navegador elige correctamente los WebP de **600 px** y no los de 300 px. Además, esta página descarga cosas que no son imágenes (`style.css`, 214 kB; `bootstrap.bundle.min.js`, 81 kB; las fuentes Inter; el propio HTML), que suman unos 0,4 MB y prácticamente no cambian con la RA4.
- **Peticiones.** Pasan de 29 a 33, pero cuatro de las 33 son entradas `data:image/svg+xml` de 0 B que sirve la propia memoria del navegador, no son descargas de red; además, la lista incluye el WebSocket de Live Server (`ws`), que no pesa. Lo que importa es el peso, no el número de peticiones.

Estimación hecha antes de la captura, solo con el tamaño de las imágenes de la página cargadas por completo (cabecera `Content-Length`, Chrome sin interfaz, 960 px de ancho y DPR 1): `index.html` baja de **4.542 KB a 676 KB (−85 %)** y `buscar.html` de 7.029 KB a 999 KB (−86 %). Con DPR 2 la reducción es de un 60 %. Es una estimación hecha con otro método, no la medición de DevTools de la tabla anterior.

### Limitaciones conocidas

- Los **JPEG de respaldo** pesan entre 134 y 335 KB, más de 150 KB: solo se descargan si el navegador no admite WebP. El límite de 150 KB se cumple en todos los WebP.
- El **OGG** sale de recomprimir el MP3 (ya comprimido); exportarlo desde el proyecto de Audacity daría mejor calidad.
- Los 24 vídeos MP4 que no se trataron en la RA3 no se han vuelto a codificar; solo se les ha añadido su versión WebM.
- Los vídeos no tienen **subtítulos** (`<track>` VTT) ni hay una transcripción de la música.
- El cartel de la ficha por defecto (Senderos de gloria) se descarga antes de que el script ponga el del título pedido: unos 70 KB que se podrían ahorrar.
- La píldora del reproductor tapa una esquina del contenido mientras se desplaza la página.
- Se ha probado en Chrome y Firefox (y en Edge para las mediciones de rendimiento); Safari no se ha podido probar desde Windows y sus respaldos MP4 y MP3 no están comprobados. En Firefox con vista adaptable de móvil se descarga también el destacado de 807 px (49 KB), que en Chrome no se pide; en Chrome la consola avisa de `aria-hidden` al cerrar el modal del vídeo. Los resultados están en `TESTING.md`.
- Se descartó una animación en `<canvas>` (por ejemplo, el progreso de la música) porque no aportaba nada a la página.


## Decisiones técnicas

- **Mobile-first**: los estilos base son para móvil y se amplían con el mixin `desde(md)`, `desde(lg)`… que usa los breakpoints de Bootstrap.
- **Grid de 12 columnas**: destacado (`col-12 col-md-6`), filas (`row flex-nowrap` con `col-9 col-sm-6 col-md-4 col-lg-3 col-xl-2`), resultados (`row-cols-1 … row-cols-xxl-6`) y ficha de detalle (`order-*` para reordenar en móvil).
- **Override de Bootstrap**: las variables de `_variables.scss` se importan **antes** que Bootstrap (`$primary`, tipografía, radios, botones…). Los botones se personalizan con las variables CSS de Bootstrap 5.3 (`--bs-btn-*`), **sin `!important`**.
- **Solo los módulos necesarios** de Bootstrap se importan en `style.scss`.
- **Microinteracciones**: `:hover`, `:focus-visible` y `:focus-within` siguiendo los estados del UI Kit (botones, input de búsqueda y tarjetas).
- **Tema claro por defecto** y **tema oscuro** (el de Figma). `script.js` alterna el atributo `data-bs-theme` de `<html>` y lo guarda en `localStorage`; `_temas.scss` genera las variables `--st-*` de cada tema a partir de dos mapas de Sass.
- **Catálogo** (`js/catalogo.js`): las 27 películas y 7 series del proyecto (año, duración o temporadas, dirección o creación, reparto, argumento, género, cartel de respaldo y ruta base de los WebP; las películas, además, su vídeo). Las series proceden de la hoja de cálculo del catálogo del RA2; las películas se sustituyeron en el RA3 por el nuevo catálogo, asociando cada una a su cartel y su vídeo por su `id`. Es un `.js` y no un `.json` para que la web funcione también abriéndola sin servidor.
- **Ficha dinámica**: `detalle.html` es una sola página. `script.js` lee el parámetro `id` de la URL, busca el título en `CATALOGO` y rellena título, datos, cartel, argumento y ficha técnica creando los `<dt>`/`<dd>` con el DOM. Las recomendaciones relacionadas (mismo género) se crean clonando un `<template>`. Si el `id` no existe se muestra un aviso.
- **JavaScript y DOM** (`js/script.js`): modo claro/oscuro, validación de formularios (`checkValidity`, `was-validated`, comprobación de contraseñas con `setCustomValidity`), botones *Mi lista*, búsqueda y filtros en vivo, botón *Reproducir* y música de fondo.
- **Reproducir**: en las películas abre un modal de Bootstrap con el `<video>` de la película. El vídeo no tiene `src`: lleva dos `<source>` (WebM y MP4) que el script rellena al pulsar el botón, junto con el póster, y llama a `video.load()`. Se carga con `preload="none"`, se para y vuelve al inicio al cerrar. En las series, que no tienen vídeo, se mantiene el aviso (toast) de "próximamente". El icono del botón es el archivo `media/img/play-fill.svg` (Bootstrap Icons).
- **Música de fondo**: un `<audio controls loop preload="none">` con dos `<source>` (OGG y MP3), sin `src` ni `autoplay`. Está dentro de una píldora flotante, abajo a la izquierda, siempre visible pero discreta, y el botón de la cabecera (`aria-pressed`) sigue funcionando: ambos se sincronizan con los eventos `play` y `pause`. Empieza apagada (nada suena al cargar); si se activa, se recuerda en `localStorage`, continúa por donde iba al cambiar de página y se pausa mientras se reproduce un vídeo.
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
| [HTML · validator.w3.org](https://validator.w3.org/) (`src/html/index.html`, `buscar.html`, `detalle.html`) | Sin errores |
| [CSS · jigsaw.w3.org](https://jigsaw.w3.org/css-validator/) (`src/css/style.css`) | Sin errores |

Las capturas son de la RA2/RA3. En la RA4 se ha vuelto a validar con el validador Nu (el mismo motor que validator.w3.org) los tres HTML y `style.css`: sin errores ni avisos. Solo apareció un error, en `detalle.html` (`aria-labelledby` en el modal del vídeo sin `role`), y se corrigió añadiendo `role="dialog"`.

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
