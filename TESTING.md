# Reporte de pruebas · STREAMIA (RA4)

**Fecha de las pruebas:** 15/12/2026 · **Alumno:** Julián · **Módulo:** Desarrollo de Interfaces Web (2.º DAW)

## 1. Objetivo

Comprobar que la integración audiovisual de la RA4 funciona en distintos navegadores y tamaños de pantalla: imágenes responsivas (`<picture>`, `srcset`, `sizes`, WebP con respaldo JPEG), vídeo (`<video>` con WebM y MP4), audio (`<audio>` con OGG y MP3) y que no hay errores en la consola.

## 2. Entorno

| Elemento | Versión |
|---|---|
| Sistema operativo | Windows 11 Pro 26H2 (compilación 26300.10253) |
| Chrome | 159.0.8154.59 (64 bits) |
| Firefox | 162.0.1 (64 bits) |
| Edge | 159.0.4402.55 (64 bits); solo para las mediciones de rendimiento con Slow 4G (ver `README.md`) |
| Servidor | Extensión Live Server (Ritwick Dey) 5.7.10, abierta sobre la raíz del repositorio |
| URL de prueba | `http://127.0.0.1:5500/src/html/index.html` |

**Método.** Chrome en ventana de incógnito (sin extensiones) y Firefox en ventana privada, con DevTools → Network/Red, *Disable cache* marcado y sin limitación de red. Para móvil se usó el modo dispositivo de cada navegador, activado **antes** de recargar; después, una sola recarga con Ctrl+Mayús+R. Las capturas están en `capturas/ra4/`.

## 3. Resultados

| N.º | Navegador | Dispositivo | Prueba | Resultado | Captura |
|---|---|---|---|---|---|
| 1 | Chrome | iPhone 12 Pro (390×844, DPR 3) | Imágenes del inicio | 15 carteles `-600.webp` + favicon; el destacado **no** se descarga (oculto en móvil) y el resto de carteles quedan en carga diferida. 16 de 29 peticiones, 1.213 kB de 1.641 kB; todo 200. Cabecera en una sola fila | `02-chrome-iphone-inicio.png` |
| 2 | Chrome | Escritorio, página de ~1015 px (DPR 1) | Imágenes del inicio | 18 carteles `-300.webp` (15,6–53,5 kB) + destacado `-480` (29,6 kB). 20 peticiones; todo 200 | `03-chrome-escritorio-img.png` |
| 3 | Chrome | Escritorio, página de ~1420 px (DPR 1) | Imágenes del inicio | 22 carteles `-300.webp` + destacado `-807` (49,2 kB). 24 de 35 peticiones, 721 kB de 1.148 kB; todo 200 | `03b-chrome-escritorio-ancho-img.png` |
| 4 | Chrome | Pixel 7 (412×915) | Vídeo en el modal de `detalle.html?id=matrix` | Reproduce hasta el final (0:08 / 0:08) usando `matrix_optimizado.webm` (3 peticiones 206, 1.211 kB); ninguna al MP4 | `04-chrome-pixel-video.png` |
| 5 | Chrome | Escritorio | Vídeo y banda sonora | `.webm` (4 peticiones 206) y `.ogg` (3 peticiones 206); ningún `.mp4` ni `.mp3`. Botón de música y reproductor sincronizados | `05-chrome-escritorio-media.png` |
| 6 | Chrome | Escritorio, con WebP y AVIF desactivados (Rendering) | Respaldo de imágenes | Carga los `.jpeg`/`.jpg`; ningún `.webp`; la página se ve igual. Imágenes: 4.827 kB, frente a 721 kB con WebP (ventanas de distinto ancho: orden de magnitud) | `06-chrome-sin-webp.png` |
| 7 | Firefox | iPhone 12/13 Pro (390×844, DPR 3), vista adaptable | Imágenes del inicio | 10 carteles `-600.webp` + favicon, todo 200; cabecera en una fila. **Se descarga también el destacado `-807` (49 kB)**, ver incidencia 3 | `07-firefox-movil.png` |
| 8 | Firefox | Escritorio | Vídeo y banda sonora | `.webm` (1 petición 206, 1,41 MB) y `.ogg` (3 peticiones 206); ningún `.mp4` ni `.mp3` | `08-firefox-escritorio-media.png` |
| 9 | Firefox | Escritorio | Consola | Sin errores ni advertencias | `08b-firefox-consola.png` |
| 10 | Chrome y Firefox | Escritorio | `canPlayType` | WebM VP9 → `"probably"` y OGG Vorbis → `"probably"` en los dos | `09-chrome-canplaytype.png`, `09-firefox-canplaytype.png` |

El estado 206 en vídeo y audio es normal: Live Server responde por rangos.

## 4. Incidencias y cosas aprendidas

1. **Cabecera en móviles estrechos (arreglada).** A 390 px el botón de menú bajaba a una segunda fila (cabecera de 109 px; faltaban 6 px). Venía de antes de la RA4. Se redujo el logo (1,75 → 1,5 rem), el hueco entre botones y el relleno del botón de menú, solo por debajo de 576 px (commit «RA4: cabecera en una sola fila en móviles estrechos»). Medido antes y después: una fila desde 360 px en las tres páginas, sin desbordamiento. **A 320 px sigue bajando a dos filas**: se acepta como limitación.
2. **Aviso de Chrome sobre `aria-hidden` (no corregido).** Al cerrar el modal del vídeo, la consola de Chrome avisa de que `#modal-video` recibe `aria-hidden="true"` mientras conserva el foco (aviso de accesibilidad, no un error; el modal viene del RA3). Firefox no lo muestra. Una posible mejora: quitar el foco del modal en `hide.bs.modal`. No se aplicó; queda como mejora pendiente.
3. **Destacado en Firefox móvil.** Con la vista adaptable de Firefox a 390 px se descarga `senderos-de-gloria_horizontal_optimizado-807.webp` (49 kB) aunque el destacado esté oculto; en Chrome no se pide. El HTML tiene una `<source media="(max-width: 767.98px)">` con un GIF de 1 px precisamente para evitarlo. Se repitió la recarga y ocurre igual; la causa no está confirmada y no se probó en un Firefox móvil real. Pérdida pequeña, sin efecto visual.
4. **El tamaño elegido depende de la densidad de píxeles.** El plan inicial suponía `-300.webp` en el iPhone, pero con DPR 3 Chrome y Firefox eligen `-600.webp` (es lo correcto para pantallas densas). Los `-300.webp` se ven con DPR 1 (escritorio). Del mismo modo, el destacado pasa de `-480` a `-807` al superar ~1033 px de página.
5. **Capturas descartadas.** Las primeras capturas «después» de Slow 4G eran inválidas: una tenía una extensión que añadía peticiones y otra mezclaba dos cargas porque se activó el modo dispositivo **después** de cargar (el navegador vuelve a elegir fuente del `srcset` y descarga otra vez). Por eso las pruebas se hicieron en incógnito y con el dispositivo activado antes de recargar.

## 5. No probado

- **Safari** (macOS/iOS): no se puede probar desde Windows. según la versión, Safari puede no admitir OGG o WebM; los respaldos MP3 (audio) y MP4 (vídeo) están pensados para esos casos, pero no se han comprobado de forma directa.
- Dispositivos móviles reales y Firefox móvil real: solo emulación en el navegador.
- Edge: solo para las mediciones de Slow 4G.

## 6. Conclusión

Las imágenes responsivas, el vídeo y el audio funcionan en Chrome y en Firefox con los formatos de primera opción (WebP, WebM y OGG), y el respaldo de imágenes se comprobó desactivando WebP. Ambos navegadores admiten WebM VP9 y OGG Vorbis. Se corrigió un fallo de la cabecera en móviles. Quedan tres puntos documentados: el aviso de `aria-hidden` en Chrome, la descarga del destacado en Firefox móvil y la cabecera a 320 px.
