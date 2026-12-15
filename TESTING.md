# Reporte de pruebas · STREAMIA (RA4)

Pruebas del 15/12/2026 · Julián · Desarrollo de Interfaces Web (2.º DAW) · Todas las capturas están en la carpeta `capturas/ra4/`.

## 1. Objetivo y método

Comprobar en distintos navegadores y tamaños de pantalla las imágenes responsivas (`<picture>`, `srcset`, `sizes`, WebP con respaldo JPEG), el vídeo (`<video>` con WebM y MP4), el audio (`<audio>` con OGG y MP3) y que no haya errores en consola. Chrome en incógnito y Firefox en ventana privada, DevTools → Network/Red con *Disable cache* y sin limitación de red; en móvil, el modo dispositivo activado **antes** de recargar y una sola recarga con Ctrl+Mayús+R. Servidor: Live Server 5.7.10 sobre la raíz del repositorio (`http://127.0.0.1:5500/src/html/index.html`).

| Elemento | Detalle |
|---|---|
| Sistema | Windows 11 Pro 26H2 (compilación 26300.10253) |
| Navegadores | Chrome 159.0.8154.59 · Firefox 162.0.1 · Edge 159.0.4402.55 (solo para las mediciones con Slow 4G del `README.md`) |

## 2. Resultados

| N.º | Navegador | Dispositivo | Prueba | Resultado | Captura |
|---|---|---|---|---|---|
| 1 | Chrome | iPhone 12 Pro 390×844, DPR 3 | Imágenes del inicio | 15 carteles `-600.webp` + favicon; el destacado **no** se descarga (oculto en móvil). 16/29 peticiones, 1.213 kB de 1.641 kB, todo 200. Cabecera en una fila | `02-chrome-iphone-inicio.png` |
| 2 | Chrome | Escritorio, página ~1015 px | Imágenes del inicio | 18 carteles `-300.webp` (15,6–53,5 kB) + destacado `-480` (29,6 kB). 20 peticiones, todo 200 | `03-chrome-escritorio-img.png` |
| 3 | Chrome | Escritorio, página ~1420 px | Imágenes del inicio | 22 carteles `-300.webp` + destacado `-807` (49,2 kB). 24/35 peticiones, 721 kB de 1.148 kB, todo 200 | `03b-chrome-escritorio-ancho-img.png` |
| 4 | Chrome | Pixel 7 412×915 | Vídeo en el modal de `detalle.html?id=matrix` | Reproduce hasta el final (0:08/0:08) con `matrix_optimizado.webm` (3 peticiones 206, 1.211 kB); ninguna al MP4 | `04-chrome-pixel-video.png` |
| 5 | Chrome | Escritorio | Vídeo y banda sonora | `.webm` (4 peticiones 206) y `.ogg` (3 peticiones 206); ningún `.mp4` ni `.mp3`. Botón de música y reproductor sincronizados | `05-chrome-escritorio-media.png` |
| 6 | Chrome | Escritorio, WebP y AVIF desactivados | Respaldo de imágenes | Carga los `.jpeg`/`.jpg`, ningún `.webp`; la página se ve igual. Imágenes: 4.827 kB frente a 721 kB con WebP (ventanas de distinto ancho: solo orden de magnitud) | `06-chrome-sin-webp.png` |
| 7 | Firefox | iPhone 12/13 Pro 390×844, DPR 3 (vista adaptable) | Imágenes del inicio | 10 carteles `-600.webp` + favicon, todo 200; cabecera en una fila. **Se descarga también el destacado `-807` (49 kB)**: incidencia 3 | `07-firefox-movil.png` |
| 8 | Firefox | Escritorio | Vídeo y banda sonora | `.webm` (1 petición 206, 1,41 MB) y `.ogg` (3 peticiones 206); ningún `.mp4` ni `.mp3` | `08-firefox-escritorio-media.png` |
| 9 | Firefox | Escritorio | Consola | Sin errores ni advertencias | `08b-firefox-consola.png` |
| 10 | Chrome y Firefox | Escritorio | `canPlayType` | WebM VP9 y OGG Vorbis → `"probably"` en los dos | `09-chrome-canplaytype.png`, `09-firefox-canplaytype.png` |

El 206 en vídeo y audio es normal: Live Server responde por rangos.

## 3. Incidencias

1. **Cabecera en móviles estrechos (arreglada).** A 390 px el botón de menú bajaba a una segunda fila (le faltaban 6 px). Se redujo el logo (1,75 → 1,5 rem), el hueco entre botones y el relleno del botón de menú por debajo de 576 px. Una fila desde 360 px en las tres páginas, sin desbordamiento. **A 320 px sigue en dos filas**: limitación aceptada.
2. **Aviso de Chrome por `aria-hidden` (no corregido).** Al cerrar el modal del vídeo, Chrome avisa de que `#modal-video` recibe `aria-hidden="true"` mientras conserva el foco (aviso de accesibilidad, no un error; el modal viene del RA3). Firefox no lo muestra. Mejora posible: quitar el foco en `hide.bs.modal`.
3. **Destacado en Firefox móvil.** Con la vista adaptable a 390 px se descarga `-807` (49 kB) aunque esté oculto; en Chrome no. Se repitió la recarga y ocurre igual; causa no confirmada y sin probar en un Firefox móvil real. Pérdida pequeña, sin efecto visual.
4. **El tamaño depende de la densidad de píxeles.** Con DPR 3 los dos navegadores eligen `-600.webp` (correcto); los `-300.webp` se ven con DPR 1. El destacado pasa de `-480` a `-807` por encima de ~1033 px de página.
5. **Capturas descartadas.** Las primeras de Slow 4G eran inválidas (una extensión añadía peticiones; en otra se activó el modo dispositivo **después** de cargar y el navegador volvió a descargar). Por eso se usó incógnito y el dispositivo activado antes de recargar.

## 4. No probado y conclusión

**No probado:** Safari (no se puede desde Windows; los respaldos MP4 y MP3 están pensados para ese caso, pero no se han comprobado), dispositivos móviles reales y Firefox móvil real (solo emulación).

**Conclusión:** las imágenes responsivas, el vídeo y el audio funcionan en Chrome y Firefox con los formatos de primera opción (WebP, WebM y OGG), el respaldo de imágenes se comprobó desactivando WebP y ambos navegadores admiten WebM VP9 y OGG Vorbis. Se corrigió la cabecera en móviles; quedan documentados el aviso de `aria-hidden`, el destacado en Firefox móvil y la cabecera a 320 px.

## 5. Capturas de DevTools

| &nbsp; | &nbsp; |
|---|---|
| ![Fig. 02](capturas/ra4/02-chrome-iphone-inicio.png) | ![Fig. 07](capturas/ra4/07-firefox-movil.png) |
| Fig. 02 · Chrome, iPhone 12 Pro: carteles `-600.webp` | Fig. 07 · Firefox, iPhone 12/13 Pro: `-600.webp` (y el destacado `-807`) |
| ![Fig. 04](capturas/ra4/04-chrome-pixel-video.png) | ![Fig. 05](capturas/ra4/05-chrome-escritorio-media.png) |
| Fig. 04 · Chrome, Pixel 7: vídeo `.webm` del modal reproducido entero | Fig. 05 · Chrome, escritorio: filtro Media con `.webm` y `.ogg` |
| ![Fig. 08](capturas/ra4/08-firefox-escritorio-media.png) | ![Fig. 06](capturas/ra4/06-chrome-sin-webp-recorte.png) |
| Fig. 08 · Firefox, escritorio: Medios con `.webm` y `.ogg` | Fig. 06 · Chrome sin WebP/AVIF (recorte de `06-chrome-sin-webp.png`): se piden los `.jpeg`/`.jpg` |
| ![Fig. 09](capturas/ra4/09-chrome-canplaytype.png) | ![Fig. 09](capturas/ra4/09-firefox-canplaytype.png) |
| Fig. 09 · Chrome: `canPlayType` → `'probably'` | Fig. 09 · Firefox: `canPlayType` → `"probably"` |
