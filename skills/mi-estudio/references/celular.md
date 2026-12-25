# Revisión de celular

Se pide así: «haz la revisión de celular de [web o efecto]». También toca al terminar una web o un efecto con scroll, y cuando diga que algo «va lento», «tarda en cargar» o «se pasa muy rápido».

Mide primero, arregla la causa que salga y vuelve a medir:

```
npx lighthouse <dirección> --only-categories=performance --view
```

También sirve pagespeed.web.dev con la página publicada. Para el scroll, desliza fuerte tres veces en un teléfono o en el modo de teléfono del navegador, y graba la pantalla: se ve qué escenas se saltan.

**Listo cuando:** lo principal sale antes de 2,5 s, traba menos de 200 ms (con 3D, menos de 600), saltos por debajo de 0,1, cada escena se alcanza a ver, y se llega al final y se vuelve. Google usa esos límites para ordenar resultados; se le cuenta a la persona en palabras: «abre en 1,7 segundos; antes, en 6».

Si el equipo está ocupado, «trabado» sale inflado. Compara la versión anterior y la nueva en el mismo rato.

## Se pasa muy rápido

Un deslizón recorre de tres a cuatro pantallas. Elige según lo que haga la escena:

| La escena | Arreglo |
|---|---|
| Se cuenta sola de principio a fin (se dibuja, se abre, gira) | `ritmo(seccion, { segundos, pinta })`: el scroll dice hasta dónde y la escena va a su paso |
| Tiene pasos (platos, sabores, fases) | `parar(seccion, [.33, .66, 1])`: una pasada, un paso |
| Sigue al dedo y se entiende a cualquier velocidad (capas, tarjetas que se apilan) | Nada |

Las dos funciones están en `assets/ritmo.js`, en la carpeta de esta skill: copia el archivo a la web y enlázalo. Los segundos se eligen mirando: entre 2 y 4 para una escena entera.

- La escena queda fija con `position: sticky`. Con el `pin` de GSAP las paradas no funcionan, porque mueve la sección a otro contenedor.
- `scroll-snap-type: y proximity` no detiene un deslizón fuerte; `mandatory`, sí. A cambio, todo lo que rodea a la sección tiene que ser parada también, y la sección necesita una marca al final. `parar` ya hace las dos cosas.
- Las paradas pueden dejar a alguien atrapado: entre dos marcas lejanas, un arrastre lento vuelve siempre al mismo punto. `parar` pone descansos en medio. Baja siempre hasta el pie y vuelve, y prueba las anclas del menú y el formulario.
- Algo que se arrastra de lado lleva `touch-action: pan-y` y responde a `pointercancel`. Con `none` y media pantalla de alto, la página no baja al apoyar el dedo ahí.
- `scroll-snap-type` se pone lo último, con todo ya medido y colocado. Antes de eso, cualquier medida hace que la página salte sola al abrir.
- En `pointercancel` solo se suelta el objeto. Si ahí se llama a `scrollTo`, se le quita el impulso a quien estaba bajando.

## Tarda en aparecer

1. **Fotos.** Pásalas a WebP y haz otra más chica para teléfono, `<nombre>-m.webp`. Se usan con `srcset` y `sizes`, o con `<picture>`. La de portada lleva `fetchpriority="high"` y su `preload`; las que no se ven al abrir, `loading="lazy"`. Con muchas a pantalla completa, se bajan de a una después de `load`.
2. **Letras.** Una TTF dentro del HTML en base64 frena todo. Pásala a WOFF2 en un archivo aparte. En una letra variable, fijar los ejes que no se usan la baja a la tercera parte (un caso real: de 146 a 39 KB). `font-display: swap` y `preload` solo para la del titular.
3. **Texto y dibujo primero.** Lo principal no espera a un script ni a un video.

## Se traba al abrir

- **3D.** La página abre con una foto del objeto; la librería se pide después de `load`, cuando el teléfono queda libre. `await renderer.compileAsync(escena, camara)` antes del primer cuadro y `renderer.debug.checkShaderErrors = false`.
- **Dibujar con canvas al abrir.** Si siempre sale igual, guárdalo como foto. Si cambia, de a un dibujo por vez con `await new Promise(r => setTimeout(r))` entre uno y otro, y `toBlob` en lugar de `toDataURL`.
- **SVG.** `getPointAtLength` en miles de puntos tarda segundos. Convierte la curva en rectas una sola vez y guarda los puntos.
- Para saber qué función pesa: pestaña Performance de Chrome con el procesador a 4×.

## Se acelera con el rato

Dos animaciones corriendo a la vez. Una sola puerta: `pedido ||= requestAnimationFrame(cuadro)`, con `pedido = 0` al entrar en `cuadro`.

## Al entregar

Capturas a 390 y 1280 px para ver que las fotos aligeradas siguen bien, doble clic en el archivo, y movimiento reducido. Una web ya publicada también se mira en pagespeed.web.dev, que usa los datos que ve Google. Falta siempre un teléfono real: dilo.

La velocidad es una parte de salir en Google. Lo demás (que pueda entrar, que se entienda, qué falta hacer) está en la skill `revision-web`.
