# Tropiezos de cualquier página

Busca aquí por palabra (`grep -n`) cuando algo falle o vayas a usar una de estas técnicas.

## 3D, movimiento y CSS
- **3D que parpadea en el celular.** Cuatro causas, por orden: (1) `setSize` vacía el lienzo y el `ResizeObserver` corre después de dibujar → volver a dibujar ahí mismo; (2) texturas de rayas o puntos en espacio de pantalla que cambian a saltos → moverlas de forma continua; (3) `near` .1 y `far` 60 en teléfonos con poca precisión de profundidad → ceñirlos al objeto; (4) bajar la nitidez a los 30 cuadros por segundo del ahorro de batería. Una captura no lo enseña: se comparan cuadros seguidos.
- GSAP: dos animaciones de entrada y salida sobre la misma propiedad necesitan `overwrite: 'auto'`; si no, con un cruce rápido gana la que termina después. Y `killTweensOf` dentro del `onStart` de una línea de tiempo mata también sus propias animaciones.
- Una etiqueta oculta con `visibility` también ensancha la página en celular y descoloca los toques.
- `@container` con condición de alto no respondía dentro de un flex en Chrome: mide con JS y pon una clase.
- Escalar un objeto 3D en cada cuadro sin volver antes a 1 lo encoge hasta desaparecer.
- Sin WebGL todo lo 3D tiene respaldo dibujado; se prueba con `--disable-3d-apis --disable-gpu`.
- Un objeto 3D fijo que recorre la página: cada sección tiene un `.hueco` en el HTML y el 3D lee ahí sitio y tamaño. Es lo más cómodo para que un objeto 3D fijo acompañe a una página que cambia de forma.
- `transition-duration:.01ms` en movimiento reducido hace que medir justo después de cambiar un estilo devuelva el valor viejo. Usa `transition:none`.
- `margin-bottom` negativo en un `position:sticky` lo deja pegado más allá de su sección. Para superponer dos capas fijas, ponlas en la misma celda de un grid.
- Línea que cambia de forma: todas las escenas con el mismo número de puntos y dibujadas de izquierda a derecha. Los tramos que llegan a los bordes llevan sus propios puntos; así el dibujo no arrastra la línea entera.
- **Animación que va cada vez más rápido.** `visibilitychange` o un `IntersectionObserver` piden otro `requestAnimationFrame` cuando ya había uno pendiente, y quedan dos bucles, luego tres. Una sola puerta: `pedido ||= requestAnimationFrame(cuadro)`, con `pedido = 0` al empezar el cuadro. Se comprueba contando los `clearRect` por segundo antes y después de ocultar la página varias veces.
- Una pasada, una escena: `scroll-snap-type: y mandatory` con `scroll-snap-stop: always` y los textos en `position: fixed`. En el teléfono basta; la rueda y el panel táctil necesitan un control propio que distinga un impulso nuevo de la inercia. Una sección más alta que la pantalla se baja normal.
- Paradas y ritmo del scroll en teléfono, fotos y letras que pesan, 3D que traba al abrir: `celular.md`.
- WebGL no abre texturas de un archivo suelto con doble clic (`file://`): si la página está publicada pide el WebP; si no, carga un `.js` con la imagen en base64.
- `preload` de una letra con `crossorigin` falla en la consola al abrir con doble clic; la letra carga igual por el CSS.
- Un canvas fijo detrás de secciones `sticky`: mídelo con `100lvh`, o el dibujo salta cuando el teléfono esconde su barra.
- Un personaje que se agarra con el dedo va con su propio `<button>` encima y `touch-action: none`; el resto de la página sigue bajando.
- Corben (Google Fonts) dibuja el «¿» como «?». Antes de elegir una letra, prueba ¿ ¡ ñ á.
- Three.js: en un shader propio, los `#include` van al comienzo de su línea. `NeutralToneMapping` respeta los colores de marca, pero destiñe lo incandescente: ahí, `toneMapped: false`.
- Three.js 0.188 no trae archivo minificado en npm: jsdelivr lo genera y no admite `integrity`. El módulo pide además `three.core.js`; se cambia por el `.min` en el `importmap`.

## Fotos libres
- StockSnap rechaza a los agentes y Openverse da 10 búsquedas al día. Unsplash volvió a responder el 24 dic 2026 (`unsplash.com/napi/search/photos`, sin las `plus` ni `premium`): se busca, se mira una hoja de miniaturas y se elige. Si falla: Wikimedia Commons, categoría «Images from Unsplash» (30.000 fotos profesionales CC0), con la API `categorymembers` y pausas de 2 a 3 segundos. Se filtra por título, se mira una hoja de miniaturas y se baja con `iiurlwidth=1920`.
