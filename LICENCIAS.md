# LICENCIAS · Recursos multimedia de STREAMIA

Procedencia, autoría y licencia de los recursos multimedia del proyecto (Prácticas RA3 y RA4 · DIW · 2.º DAW).

- Autor del proyecto: Julián García Sogo
- Última actualización: 14/12/2026
- Los originales están en [`media-bruto/`](media-bruto/) y las copias que usa la web, en [`src/media/`](src/media/). Los recursos que se optimizaron a mano en la RA3 (carteles y vídeos de tres películas y la música de fondo) están en [`media-tratada/`](media-tratada/) y, copiados con el mismo nombre (sufijo `_optimizado`), en `src/media/`, donde sustituyen a sus equivalentes sin optimizar (apartados 2.5 y 2.6). En la RA4 se han generado, a partir de todos ellos, formatos adicionales (WebP, WebM, OGG, pósters) que solo viven en `src/media/` (apartado 2.7).

> **Estado (14/12/2026):** de los recursos originales, 7 se optimizaron a mano en la RA3 (carteles y vídeos de Matrix, Senderos de Gloria y Troya y la música de fondo; apartados 2.5 y 2.6). En la RA4 se han generado formatos derivados de **todo** el catálogo (carteles WebP en dos tamaños, pósters de vídeo, vídeos WebM y audio OGG; apartado 2.7). Los JPEG y MP4 originales de `src/media/` se mantienen como alternativa para los navegadores que no admitan los formatos nuevos.

## 1. Resumen

| Recurso | Cantidad | Origen | Licencia / derechos | Ubicación en la web |
|---|---|---|---|---|
| Carteles de películas | 27 | Generados con IA (Gemini) | Términos de uso de Gemini (apartado 2) | `src/media/img/Peliculas/` |
| Vídeos de películas | 27 | Generados con IA (Gemini) en un proyecto de un curso anterior | Términos de uso de Gemini (apartado 2) | `src/media/video/` |
| Música de fondo de la web | 1 | Generada con IA (Gemini) | Términos de uso de Gemini (apartado 2) | `src/media/audio/` |
| Versiones optimizadas de 3 carteles y 3 vídeos (Matrix, Senderos de Gloria, Troya) y de la música de fondo | 7 | Generados con IA (Gemini) y tratados después con GIMP, HandBrake y Audacity | Los mismos que el original (apartados 2.2 y 2.6) | `media-tratada/` y `src/media/` (mismo nombre, con sufijo `_optimizado`) |
| Carteles WebP de 300 y 600 px (RA4) | 68 | Derivados con Pillow de los carteles de las 27 películas (IA, Gemini) y de las 7 series (Google) | La misma que el cartel del que derivan (apartado 2.7) | `src/media/img/Peliculas/` y `src/media/img/Series/` |
| Fotograma del destacado en WebP de 480 y 807 px (RA4) | 2 | Derivados del fotograma de *Senderos de gloria* (Google; no IA) | La misma que el original (apartado 3.2) | `src/media/img/Peliculas/` |
| Pósters de vídeo en WebP (RA4) | 27 | Un fotograma de cada vídeo de las películas, extraído con FFmpeg | La misma que el vídeo (apartado 2.7) | `src/media/img/posters/` |
| Vídeos WebM de las películas (RA4) | 27 | Conversión con FFmpeg de los MP4 de las películas (Gemini) | La misma que el vídeo (apartado 2.7) | `src/media/video/` |
| Música de fondo en OGG (RA4) | 1 | Conversión con FFmpeg del MP3 optimizado (Gemini) | La misma que la música (apartado 2.7) | `src/media/audio/` |
| Favicon (RA4) | 1 | Diseño propio sencillo, escrito en SVG con ayuda de Claude (apartado 6) | Sin licencia de terceros (apartado 6) | `src/media/img/favicon.svg` |
| Carteles de series | 7 | Búsqueda de imágenes de Google (no generados con IA) | Obras con copyright de sus titulares (apartado 3.1) | `src/media/img/Series/` |
| Fotograma del destacado de Inicio | 1 | Búsqueda de imágenes de Google (fotograma de la película; no generado con IA) | Obra con copyright de sus titulares (apartado 3.2) | `src/media/img/Peliculas/` |
| Icono «play-fill» | 1 | Bootstrap Icons | MIT (apartado 4) | `src/media/img/` |
| Iconos SVG incrustados de perfil, tema y Mi lista | 4 | Bootstrap Icons | MIT (apartado 5) | HTML de las tres páginas |
| Tipografía Inter | 3 archivos | The Inter Project Authors | SIL Open Font License 1.1 (apartado 5) | `src/fonts/` |

## 2. Contenido generado con IA (Gemini)

### 2.1 Autorización del profesor

El profesor de la asignatura, Víctor, autorizó **de palabra, en clase**, el 24/11/2026, el uso de contenido multimedia generado con IA en esta práctica. Con esa autorización, todo el contenido generado con IA del proyecto (carteles y vídeos de las películas y música de fondo) se ha creado con Gemini (Google).

No hay constancia escrita (correo o mensaje) de esta autorización.

### 2.2 Términos de uso de Gemini

- **Servicio:** Gemini (Google).
- **Términos aplicables:** Condiciones de Servicio de Google (https://policies.google.com/terms) y Política de Usos Prohibidos de la IA Generativa (https://policies.google.com/terms/generative-ai/use-policy).
- **Titularidad:** Google no reclama la titularidad de las imágenes ni de los vídeos que el usuario genera con Gemini, por lo que pueden integrarse en la web siempre que se respete la Política de Usos Prohibidos (sin contenido ilegal, difamatorio ni que suplante la identidad de nadie).
- **Permisos:** no hace falta ninguna licencia comercial ni empresarial adicional para usar los recursos generados en esta práctica.
- **Derechos de terceros:** los carteles y vídeos son imágenes nuevas generadas con IA e inspiradas en las películas; no son los carteles originales ni incluyen logotipos de los estudios. Algunos evocan escenas o personajes conocidos de esas películas, por lo que se usan exclusivamente con fines académicos y sin ánimo de lucro.
- **Transparencia (Reglamento de IA de la UE):** los archivos generados con Gemini llevan una marca de agua digital (SynthID). Este documento declara de forma expresa qué recursos son generados con IA.
- **Aviso:** la protección por derechos de autor de los contenidos generados por IA no está resuelta de forma clara en la ley. Este documento registra el origen de cada recurso y las condiciones del servicio con el que se generó.

### 2.3 Carteles de las películas (27)

| Película | Original | Archivo de la web | Herramienta | Fecha de generación |
|---|---|---|---|---|
| Senderos de gloria | `media-bruto/img/Peliculas/Senderos_de_Gloria.jpeg` | `src/media/img/Peliculas/senderos-de-gloria_optimizado.webp` (optimizado, apartado 2.6) | Gemini (Google) | 24/11/2026 |
| Interstellar | `media-bruto/img/Peliculas/Interstellar.jpeg` | `src/media/img/Peliculas/interstellar.jpeg` | Gemini (Google) | 24/11/2026 |
| Joker | `media-bruto/img/Peliculas/Joker.jpeg` | `src/media/img/Peliculas/joker.jpeg` | Gemini (Google) | 24/11/2026 |
| La batalla de Argel | `media-bruto/img/Peliculas/La batalla de Argel (The Battle of Algiers).jpeg` | `src/media/img/Peliculas/la-batalla-de-argel.jpeg` | Gemini (Google) | 24/11/2026 |
| La guerra de las galaxias | `media-bruto/img/Peliculas/LA Guerra de las Galaxias.jpeg` | `src/media/img/Peliculas/la-guerra-de-las-galaxias.jpeg` | Gemini (Google) | 24/11/2026 |
| La hija de Ryan | `media-bruto/img/Peliculas/La hija de Ryan (Ryan's Daughter).jpeg` | `src/media/img/Peliculas/la-hija-de-ryan.jpeg` | Gemini (Google) | 24/11/2026 |
| La misión | `media-bruto/img/Peliculas/La misión (The Mission).jpeg` | `src/media/img/Peliculas/la-mision.jpeg` | Gemini (Google) | 24/11/2026 |
| La noche del cazador | `media-bruto/img/Peliculas/La noche del cazador.jpeg` | `src/media/img/Peliculas/la-noche-del-cazador.jpeg` | Gemini (Google) | 24/11/2026 |
| La parada de los monstruos | `media-bruto/img/Peliculas/La parada de los monstruos (Freaks).jpeg` | `src/media/img/Peliculas/la-parada-de-los-monstruos.jpeg` | Gemini (Google) | 24/11/2026 |
| La tentación vive arriba | `media-bruto/img/Peliculas/La tentación vive arriba.jpeg` | `src/media/img/Peliculas/la-tentacion-vive-arriba.jpeg` | Gemini (Google) | 24/11/2026 |
| La vida de Brian | `media-bruto/img/Peliculas/La vida de Brian.jpeg` | `src/media/img/Peliculas/la-vida-de-brian.jpeg` | Gemini (Google) | 24/11/2026 |
| Ladrón de bicicletas | `media-bruto/img/Peliculas/Ladrón de bicicletas.jpeg` | `src/media/img/Peliculas/ladron-de-bicicletas.jpeg` | Gemini (Google) | 24/11/2026 |
| Lo que el viento se llevó | `media-bruto/img/Peliculas/Lo que el viento se llevó.jpeg` | `src/media/img/Peliculas/lo-que-el-viento-se-llevo.jpeg` | Gemini (Google) | 24/11/2026 |
| Más dura será la caída | `media-bruto/img/Peliculas/Más dura será la caída (The Harder They Fall).jpeg` | `src/media/img/Peliculas/mas-dura-sera-la-caida.jpeg` | Gemini (Google) | 24/11/2026 |
| Matrix | `media-bruto/img/Peliculas/Matrix.jpeg` | `src/media/img/Peliculas/matrix_optimizado.webp` (optimizado, apartado 2.6) | Gemini (Google) | 24/11/2026 |
| Nosferatu | `media-bruto/img/Peliculas/Nosferatu.jpeg` | `src/media/img/Peliculas/nosferatu.jpeg` | Gemini (Google) | 24/11/2026 |
| Origen | `media-bruto/img/Peliculas/Origen (Inception).jpeg` | `src/media/img/Peliculas/origen.jpeg` | Gemini (Google) | 24/11/2026 |
| Pretty Woman | `media-bruto/img/Peliculas/Pretty Woman.jpeg` | `src/media/img/Peliculas/pretty-woman.jpeg` | Gemini (Google) | 24/11/2026 |
| Psicosis | `media-bruto/img/Peliculas/Psicosis.jpeg` | `src/media/img/Peliculas/psicosis.jpeg` | Gemini (Google) | 24/11/2026 |
| Pulp Fiction | `media-bruto/img/Peliculas/Pulp Fiction.jpeg` | `src/media/img/Peliculas/pulp-fiction.jpeg` | Gemini (Google) | 24/11/2026 |
| Sin salida | `media-bruto/img/Peliculas/Sin salida (Get Out).jpeg` | `src/media/img/Peliculas/sin-salida.jpeg` | Gemini (Google) | 24/11/2026 |
| Solo ante el peligro | `media-bruto/img/Peliculas/Solo ante el peligro (High Noon).jpeg` | `src/media/img/Peliculas/solo-ante-el-peligro.jpeg` | Gemini (Google) | 24/11/2026 |
| Surcos | `media-bruto/img/Peliculas/Surcos.jpeg` | `src/media/img/Peliculas/surcos.jpeg` | Gemini (Google) | 24/11/2026 |
| Titanic | `media-bruto/img/Peliculas/Titanic.jpeg` | `src/media/img/Peliculas/titanic.jpeg` | Gemini (Google) | 24/11/2026 |
| Troya | `media-bruto/img/Peliculas/Troya (Troy).jpeg` | `src/media/img/Peliculas/troya_optimizado.webp` (optimizado, apartado 2.6) | Gemini (Google) | 24/11/2026 |
| Un tranvía llamado deseo | `media-bruto/img/Peliculas/Un tranvía llamado deseo (A Streetcar Named Desire).jpeg` | `src/media/img/Peliculas/un-tranvia-llamado-deseo.jpeg` | Gemini (Google) | 24/11/2026 |
| Uno de los nuestros | `media-bruto/img/Peliculas/Uno de los nuestros (Goodfellas).jpeg` | `src/media/img/Peliculas/uno-de-los-nuestros.jpeg` | Gemini (Google) | 24/11/2026 |

### 2.4 Vídeos de las películas (27)

Cada vídeo se reproduce con el botón «Reproducir» de la ficha de su película (`detalle.html?id=...`). Desde la RA4 la web carga primero la versión `.webm` de cada vídeo y, si el navegador no la admite, el `.mp4` que figura en la tabla (apartado 2.7).

| Película | Original | Archivo de la web | Herramienta | Fecha de generación |
|---|---|---|---|---|
| Senderos de gloria | `media-bruto/video/Senderos_de_gloria.mp4` | `src/media/video/senderos-de-gloria_optimizado.mp4` (optimizado, apartado 2.6) | Gemini (Google) | Marzo de 2026 |
| Interstellar | `media-bruto/video/Interstellar.mp4` | `src/media/video/interstellar.mp4` | Gemini (Google) | Marzo de 2026 |
| Joker | `media-bruto/video/Joker.mp4` | `src/media/video/joker.mp4` | Gemini (Google) | Marzo de 2026 |
| La batalla de Argel | `media-bruto/video/La_batalla_de_argel.mp4` | `src/media/video/la-batalla-de-argel.mp4` | Gemini (Google) | Marzo de 2026 |
| La guerra de las galaxias | `media-bruto/video/La_gerra_de_las_Galaxias.mp4` | `src/media/video/la-guerra-de-las-galaxias.mp4` | Gemini (Google) | Marzo de 2026 |
| La hija de Ryan | `media-bruto/video/La_hija_de_Ryan.mp4` | `src/media/video/la-hija-de-ryan.mp4` | Gemini (Google) | Marzo de 2026 |
| La misión | `media-bruto/video/La_mision.mp4` | `src/media/video/la-mision.mp4` | Gemini (Google) | Marzo de 2026 |
| La noche del cazador | `media-bruto/video/La_Noche_del_Cazador.mp4` | `src/media/video/la-noche-del-cazador.mp4` | Gemini (Google) | Marzo de 2026 |
| La parada de los monstruos | `media-bruto/video/La_parada_de_los_Monstruos.mp4` | `src/media/video/la-parada-de-los-monstruos.mp4` | Gemini (Google) | Marzo de 2026 |
| La tentación vive arriba | `media-bruto/video/La_tentacion_vive_arriva.mp4` | `src/media/video/la-tentacion-vive-arriba.mp4` | Gemini (Google) | Marzo de 2026 |
| La vida de Brian | `media-bruto/video/La_vida_de_Brian.mp4` | `src/media/video/la-vida-de-brian.mp4` | Gemini (Google) | Marzo de 2026 |
| Ladrón de bicicletas | `media-bruto/video/Ladrón_de_bicicletas.mp4` | `src/media/video/ladron-de-bicicletas.mp4` | Gemini (Google) | Marzo de 2026 |
| Lo que el viento se llevó | `media-bruto/video/Lo_que_el_viento_se_llevo.mp4` | `src/media/video/lo-que-el-viento-se-llevo.mp4` | Gemini (Google) | Marzo de 2026 |
| Más dura será la caída | `media-bruto/video/Mas_dura_será_la_caida.mp4` | `src/media/video/mas-dura-sera-la-caida.mp4` | Gemini (Google) | Marzo de 2026 |
| Matrix | `media-bruto/video/Matrix.mp4` | `src/media/video/matrix_optimizado.mp4` (optimizado, apartado 2.6) | Gemini (Google) | Marzo de 2026 |
| Nosferatu | `media-bruto/video/Nosferatu.mp4` | `src/media/video/nosferatu.mp4` | Gemini (Google) | Marzo de 2026 |
| Origen | `media-bruto/video/Origen.mp4` | `src/media/video/origen.mp4` | Gemini (Google) | Marzo de 2026 |
| Pretty Woman | `media-bruto/video/Pretty_Woman.mp4` | `src/media/video/pretty-woman.mp4` | Gemini (Google) | Marzo de 2026 |
| Psicosis | `media-bruto/video/Psicosis.mp4` | `src/media/video/psicosis.mp4` | Gemini (Google) | Marzo de 2026 |
| Pulp Fiction | `media-bruto/video/Pulp_Fiction.mp4` | `src/media/video/pulp-fiction.mp4` | Gemini (Google) | Marzo de 2026 |
| Sin salida | `media-bruto/video/Sin_salida.mp4` | `src/media/video/sin-salida.mp4` | Gemini (Google) | Marzo de 2026 |
| Solo ante el peligro | `media-bruto/video/Solo_ante_el_peligro.mp4` | `src/media/video/solo-ante-el-peligro.mp4` | Gemini (Google) | Marzo de 2026 |
| Surcos | `media-bruto/video/Surcos.mp4` | `src/media/video/surcos.mp4` | Gemini (Google) | Marzo de 2026 |
| Titanic | `media-bruto/video/Titanic.mp4` | `src/media/video/titanic.mp4` | Gemini (Google) | Marzo de 2026 |
| Troya | `media-bruto/video/Troya.mp4` | `src/media/video/troya_optimizado.mp4` (optimizado, apartado 2.6) | Gemini (Google) | Marzo de 2026 |
| Un tranvía llamado deseo | `media-bruto/video/Un_tranvía_llamado_Deseo.mp4` | `src/media/video/un-tranvia-llamado-deseo.mp4` | Gemini (Google) | Marzo de 2026 |
| Uno de los nuestros | `media-bruto/video/Uno_de_los_nuestros.mp4` | `src/media/video/uno-de-los-nuestros.mp4` | Gemini (Google) | Marzo de 2026 |

### 2.5 Música de fondo

Suena en las tres páginas y se activa o desactiva con el botón de la cabecera o con el reproductor flotante de audio (desde la RA4, con `<source>` OGG y MP3; apartado 2.7).

| Descripción | Original | Archivo de la web | Herramienta | Fecha de generación |
|---|---|---|---|---|
| Música de fondo de la web (*Late Night at the Pier*) | `media-bruto/audio/Late_Night_at_the_Pier.mp4` | `src/media/audio/late-night-at-the-pier_optimizado.mp3` (optimizado, apartado 2.6) | Gemini (Google) | 24/11/2026 |

**Versión optimizada (27/11/2026).** La web usa la versión tratada de esta música, `late-night-at-the-pier_optimizado.mp3` (original en `media-tratada/audio/`, copia en `src/media/audio/`). El MP4 original ya no está en `src/media/`; se conserva en `media-bruto/audio/`. La procedencia, la autoría y las condiciones de uso son las de la fila anterior y no cambian con el tratamiento. Los datos del tratamiento están en el apartado 2.6.

### 2.6 Tratamiento posterior: tres películas (Matrix, Senderos de Gloria y Troya) y música de fondo

Fechas del tratamiento: **26/11/2026** (carteles y vídeos) y **26 y 27/11/2026** (audio). Responsable del tratamiento: Julián García (Julián García Sogo).

**Distinción entre generación y tratamiento.** La *generación* de estos carteles, vídeos y de la música la hizo Gemini (Google), como se indica en los apartados 2.3, 2.4 y 2.5. El *tratamiento* posterior (conversión de formato, compresión y, en el audio, extracción de la pista y fundidos) lo ha hecho Julián García con GIMP y HandBrake (imágenes y vídeos) y con Audacity 4.0 y FFmpeg (audio). Ese tratamiento no cambia por sí mismo la procedencia ni las condiciones de uso de los recursos: siguen siendo contenido generado con IA, sujeto a los términos de Gemini del apartado 2.2 y a la autorización académica del apartado 2.1. No se atribuye a ninguno licencia Creative Commons ni se declara de dominio público.

Los recursos originales siguen en `media-bruto/` y en las tablas 2.3 y 2.4, sin cambios. Los siete archivos tratados están en `media-tratada/` y se han copiado a `src/media/` con el mismo nombre (con el sufijo `_optimizado`): **son los que usa la web desde el 27/11/2026**. Sustituyen a sus equivalentes sin optimizar, que ya no están en `src/media/` y se conservan en `media-bruto/`.

| Película | Tipo | Original | Archivo tratado | Herramienta | Transformación |
|---|---|---|---|---|---|
| Matrix | Cartel | `media-bruto/img/Peliculas/Matrix.jpeg` | `media-tratada/img/matrix_optimizado.webp` | GIMP | JPEG → WebP con pérdida, sin redimensionar (896 × 1200 px) |
| Senderos de Gloria | Cartel | `media-bruto/img/Peliculas/Senderos_de_Gloria.jpeg` | `media-tratada/img/senderos-de-gloria_optimizado.webp` | GIMP | JPEG → WebP con pérdida, sin redimensionar (896 × 1200 px) |
| Troya | Cartel | `media-bruto/img/Peliculas/Troya (Troy).jpeg` | `media-tratada/img/troya_optimizado.webp` | GIMP | JPEG → WebP con pérdida, sin redimensionar (896 × 1200 px) |
| Matrix | Vídeo | `media-bruto/video/Matrix.mp4` | `media-tratada/video/matrix_optimizado.mp4` | HandBrake | MP4, H.264 (Main), 1280 × 720, 24 FPS, bitrate promedio 1.500 kbps, audio AAC estéreo 128 kbps, 8 s |
| Senderos de Gloria | Vídeo | `media-bruto/video/Senderos_de_gloria.mp4` | `media-tratada/video/senderos-de-gloria_optimizado.mp4` | HandBrake | Igual que el anterior, con «Optimizar para Web» |
| Troya | Vídeo | `media-bruto/video/Troya.mp4` | `media-tratada/video/troya_optimizado.mp4` | HandBrake | Igual que el anterior, con «Optimizar para Web» |
| Música de fondo (*Late Night at the Pier*) | Audio | `media-bruto/audio/Late_Night_at_the_Pier.mp4` | `media-tratada/audio/late-night-at-the-pier_optimizado.mp3` | Audacity 4.0 y FFmpeg | Extracción de la pista de audio (se elimina la pista de vídeo de 360 × 360 px), fundido de entrada y de salida de unos 2 s, exportación a MP3 estéreo, 44.100 Hz, CBR 96 kbps |

- Las copias de los originales que hay dentro de `media-tratada/` (para poder compararlos) tienen el mismo contenido que los de `media-bruto/`.
- El porcentaje exacto de calidad usado en GIMP no está registrado.
- Audio: se instaló el complemento FFmpeg para Audacity para poder importar el MP4. Los fundidos se aplicaron con *Efectos → Aplicando Atenuación → Aparecer progresivamente / Desvanecer progresivamente*, con una duración objetivo de unos 2 s cada uno.
- En el vídeo de Matrix falta aplicar «Optimizar para Web» al archivo definitivo.
- Tamaños y porcentajes de reducción (audio: 3.634.237 → 1.989.903 bytes, −45,25 %): véase el apartado «Tratamiento multimedia (RA3)» de [`README.md`](README.md).

### 2.7 Formatos derivados generados en la RA4 (14/12/2026)

Para adaptar la web a distintos dispositivos y navegadores se han generado, a partir de los recursos anteriores, formatos adicionales que **no cambian la procedencia ni las condiciones de uso del recurso original**: los derivados de contenido generado con IA siguen siendo contenido generado con IA (Gemini, apartados 2.1 y 2.2) y los de recursos de terceros siguen siendo obras con copyright de sus titulares (apartado 3). No se atribuye a ninguno licencia Creative Commons ni se declara de dominio público.

Responsable del proceso: Julián García (Julián García Sogo), con las herramientas **Pillow** (Python) y **FFmpeg**, ejecutadas con ayuda de Claude (Anthropic) y con los comandos documentados en [`README.md`](README.md). Los originales y los archivos de las tablas anteriores no se han modificado.

| Derivado | Cantidad | Procede de | Herramienta | Ubicación y nombre |
|---|---|---|---|---|
| Carteles WebP de 300 y 600 px de ancho | 68 (34 títulos × 2 tamaños) | Los 27 carteles de películas (2.3) y los 7 de series (3.1) | Pillow, WebP con pérdida (calidad 80) | `src/media/img/Peliculas/` y `src/media/img/Series/`: `<nombre>_optimizado-300.webp` y `-600.webp` |
| Carteles JPEG de respaldo de tres películas | 3 | Los carteles originales de Matrix, Senderos de gloria y Troya (copia de `media-tratada/img/`) | Ninguna (copia) | `src/media/img/Peliculas/matrix.jpeg`, `senderos-de-gloria.jpeg` y `troya.jpeg` |
| Fotograma del destacado en WebP (480 × 212 y 807 × 356 px) | 2 | `senderos-de-gloria_horizontal.jpg` (apartado 3.2) | Pillow | `src/media/img/Peliculas/senderos-de-gloria_horizontal_optimizado-480.webp` y `-807.webp` |
| Pósters de vídeo en WebP (ancho máx. 960 px) | 27 | Un fotograma (segundo 1) de cada vídeo de película (2.4) | FFmpeg | `src/media/img/posters/<id>_poster.webp` |
| Vídeos WebM (VP9 + Opus, hasta 1280 px de ancho) | 27 | Los MP4 de las películas, incluidos los tres optimizados (2.4 y 2.6) | FFmpeg | `src/media/video/<mismo nombre que el MP4>.webm` |
| Audio OGG (Vorbis, 96 kbps) | 1 | `late-night-at-the-pier_optimizado.mp3` (2.5 y 2.6) | FFmpeg | `src/media/audio/late-night-at-the-pier_optimizado.ogg` |

## 3. Recursos que no son contenido generado con IA

### 3.1 Carteles de las series (7)

Los carteles de las series no están generados con IA. Se obtuvieron mediante la búsqueda de imágenes de Google; no se registró la página concreta de la que se descargó cada uno. Son obras con copyright de sus titulares: **no** están bajo licencia Creative Commons ni son de dominio público. Se incluyen solo con fines educativos dentro de esta práctica académica. Sus versiones WebP de 300 y 600 px (apartado 2.7) tienen los mismos derechos. La columna «Titular / distribuidor oficial» indica la cadena o productora de cada serie, no la página de descarga.

| Serie | Archivo | Fuente | Titular / distribuidor oficial | Derechos |
|---|---|---|---|---|
| The Bear | `src/media/img/Series/the-bear.jpg` (copia en `media-bruto/img/Series/`) | Búsqueda de imágenes de Google | FX (en España, Disney+) | © de sus titulares |
| Shōgun | `src/media/img/Series/shogun.jpg` (copia en `media-bruto/img/Series/`) | Búsqueda de imágenes de Google | FX (en España, Disney+) | © de sus titulares |
| Separación (Severance) | `src/media/img/Series/separacion-severance.jpg` (copia en `media-bruto/img/Series/`) | Búsqueda de imágenes de Google | Apple TV+ | © de sus titulares |
| Breaking Bad | `src/media/img/Series/breaking-bad.jpg` (copia en `media-bruto/img/Series/`) | Búsqueda de imágenes de Google | AMC / Sony Pictures Television | © de sus titulares |
| Dark | `src/media/img/Series/dark.jpg` (copia en `media-bruto/img/Series/`) | Búsqueda de imágenes de Google | Netflix | © de sus titulares |
| The Office | `src/media/img/Series/the-office.jpg` (copia en `media-bruto/img/Series/`) | Búsqueda de imágenes de Google | NBC / Universal Television | © de sus titulares |
| Hermanos de sangre | `src/media/img/Series/hermanos-de-sangre.jpg` (copia en `media-bruto/img/Series/`) | Búsqueda de imágenes de Google | HBO | © de sus titulares |

### 3.2 Fotograma del destacado de Inicio

| Archivo | Descripción | Origen | Derechos |
|---|---|---|---|
| `src/media/img/Peliculas/senderos-de-gloria_horizontal.jpg` | Fotograma de la película *Senderos de gloria* (Stanley Kubrick, 1957) usado en el destacado de Inicio | Búsqueda de imágenes de Google; página de origen no registrada. **No** está generado con IA. | © de sus titulares (película distribuida por United Artists). No es CC ni dominio público; uso solo educativo. |

## 4. Bancos de recursos libres

| Archivo | Tipo | Banco | Autor | Enlace | Licencia exacta | Atribución necesaria |
|---|---|---|---|---|---|---|
| `src/media/img/play-fill.svg` (original en `media-bruto/img/play-fill.svg`) | Icono SVG del botón «Reproducir» | Bootstrap Icons | The Bootstrap Authors | https://icons.getbootstrap.com/icons/play-fill/ | MIT | Conservar el aviso de copyright de la licencia MIT |

## 5. Otros componentes (no multimedia)

| Componente | Autoría | Licencia | Ubicación |
|---|---|---|---|
| Tipografía Inter (400, 500 y 700) | © 2016 The Inter Project Authors · https://github.com/rsms/inter | SIL Open Font License 1.1 | `src/fonts/` (texto completo en `src/fonts/LICENSE-Inter.txt`) |
| Bootstrap 5.3.8 (Sass y JS) | © 2011-2025 The Bootstrap Authors | MIT | `src/scss/bootstrap/` (texto completo en `src/scss/bootstrap/LICENSE`) y `src/js/bootstrap.bundle.min.js` |
| Iconos del botón de música (altavoz tachado y altavoz con ondas), incrustados en el HTML | Trazados a partir de los iconos `volume-x` y `volume-2` de Feather Icons (https://feathericons.com) | MIT | `src/html/index.html`, `src/html/buscar.html`, `src/html/detalle.html` |
| Iconos de perfil, tema claro/oscuro y Mi lista, incrustados en el HTML (`person-circle`, `moon`, `sun` y `plus-lg`) | Bootstrap Icons 1.13 (The Bootstrap Authors) · https://icons.getbootstrap.com | MIT | `src/html/index.html`, `src/html/buscar.html`, `src/html/detalle.html` (`plus-lg` solo en `detalle.html`) |

## 6. Recursos de creación propia

| Archivo | Descripción | Autoría | Licencia |
|---|---|---|---|
| `src/media/img/favicon.svg` | Icono de la pestaña del navegador: un cuadrado de esquinas redondeadas en rojo (`#E11D48`) con un triángulo de reproducción blanco. Es una forma geométrica sencilla y no copia ningún logotipo existente. | Diseño encargado por Julián García (Julián García Sogo) y escrito como SVG con ayuda de Claude (Anthropic), 14/12/2026 | Sin licencia de terceros: no usa recursos de ningún banco ni de ninguna otra obra. Es parte de esta práctica académica. |
