# Cómo se diseña aquí

El buen nivel no sale de un estilo, sino de un orden: decidir un mundo, construirlo con contenido concreto, mirarlo de verdad y corregirlo varias veces. Repite el orden, no el aspecto.

## 1. Decide el mundo antes de escribir código

Escribe cuatro líneas, para ti o para la persona si el encargo es grande:

1. **Quién** llega, desde dónde (casi siempre un celular) y qué quiere resolver.
2. **Protagonista:** la única cosa que recordará. Un objeto, una foto, un gesto, una frase.
3. **Mundo:** de qué materia está hecho, sacado del tema. Un faro pide noche, haz de luz y papel de carta náutica; una ferretería, chapa, etiquetas y letra de rótulo. De ahí salen color, letra, forma y movimiento.
4. **La apuesta:** qué tiene esta página que no tendría otra del mismo rubro.

**Prueba de intercambio:** cambia mentalmente el nombre del negocio por el de otro rubro. Si el diseño sigue sirviendo, aún no hay mundo; vuelve al 3.

**Prueba de repetición:** compara con lo que la persona ya hizo, como explica `mundos.md`, y cambia lo que coincida. Que algo gustara una vez no lo convierte en receta: de una tienda dibujada gustó que tuviera carácter y dejara entrar, no el toldo.

Si es para un cliente, propón en el chat dos mundos en cuatro líneas cada uno antes de construir, salvo que pida verla directamente. Ahí decir que no cuesta un minuto.

Listo cuando el color, la letra y el movimiento se expliquen por el tema y no por costumbre.

## 2. Mira ejemplos del nivel

Elige dos o tres webs publicadas que admires tú o la persona, según lo que vayas a hacer. Ábrelas en el navegador, muévelas en celular y en computadora, y anota de cada una **una** decisión que valga la pena: el objeto con peso, el producto que rueda, la luz que cambia. Enseñan oficio: cuánto detalle, cómo se mueve, cómo se remata. El tema, el dibujo y la composición los pone tu mundo.

## 3. Construye con cosas concretas

- **Contenido real desde el primer minuto.** Nombre del negocio, productos con su nombre, precios en su moneda, zona. Lo inventado se nota inventado: sin testimonios ni cifras que parezcan verdaderos.
- **Imagen que carga peso.** Foto con licencia anotada en `CREDITOS.md`, ilustración SVG propia o producto en Blender. Es lo que más separa una página buena de una genérica. Una caja gris no pasa.
- **Una composición por sección**, elegida por lo que cuenta. Alterna escala, lado y densidad; que al alejar la vista cada sección tenga otra silueta.
- **Letra grande con carácter.** Titular grueso (740–850), interlineado 0,99–1,08 y espacio entre letras de −0,045 a −0,06 em; texto a 16–18 px con interlineado 1,4–1,5 y 65 letras de ancho como mucho. Son valores probados con una sans variable (Hanken): con otra letra, ajústalos mirando.
- **Color con papeles:** fondo, tinta, principal, apoyo. Contraste de 4,5:1 en texto, calculado también cuando el color lo elige alguien.
- **Palabras que hacen algo.** Los botones dicen qué pasa («Ver mi página»), los títulos dicen algo que solo dice este negocio. Una idea por frase.

### Movimiento

| Qué | Cómo |
|---|---|
| Botón al pulsar | `scale(.97)`, 160 ms |
| Algo entra | 200–300 ms, `cubic-bezier(.23,1,.32,1)`, desde opacidad 0 y un desplazamiento corto |
| Algo sale | Más rápido que al entrar |
| Algo viaja hasta su sitio | 420–720 ms, `cubic-bezier(.32,.72,0,1)`; lo de alrededor le hace hueco |
| Escena de entrada | Hasta 1,5 s, por piezas con retrasos desiguales de 30–120 ms; el botón sirve desde el principio |
| Ligado al scroll | Sigue al dedo exactamente, sin suavizado añadido |
| Historia por escenas | El scroll elige la escena; el cambio va a su paso, cerca de 1,5 s, y lo de adentro ocurre por tiempo. Una pasada, una escena |

Se anima `transform` y `opacity`. Un movimiento que cambia de rumbo frena, pasa por cero y arranca. `prefers-reduced-motion` recibe una versión quieta y completa. Nada se mueve en lo que se usa cien veces al día.

### Formularios y recorridos

- Cada paso es una entrada del historial: atrás retrocede una pantalla y conserva todo.
- El borrador se guarda en cada cambio. En la primera pantalla, salir pregunta.
- Siempre hay salida para quien no encaja: «Otro», «Me da igual», un comentario.
- Todo campo tiene límite, contador visible y el mismo límite en el servidor.
- Sin elección, el estado es neutro.

## 4. Mira y corrige

La primera versión es un borrador. Haz como mínimo dos vueltas completas de captura, crítica y arreglo:

1. **Captura** a 390, 1280 y 1536 px cada pantalla, y cuadros intermedios de cada animación (pausa con `document.getAnimations()` y mueve `currentTime`). Ábrelas como imagen. Que no haya errores en consola no dice nada de cómo se ve.
2. **Critica** contra estas preguntas y anota al menos tres defectos por vuelta:
   - ¿Qué se ve primero, y es el protagonista?
   - ¿Pasa la prueba de intercambio?
   - ¿Hay dos secciones con la misma silueta?
   - ¿Qué está alineado por accidente, cortado, hundido o apretado?
   - ¿Se lee el texto donde comparte sitio con una ilustración o foto?
   - ¿Qué texto podría estar en cualquier web?
   - ¿La animación explica algo o solo adorna?
3. **Usa** la pantalla de verdad: pulsa, arrastra, atrás, recarga, sin red, teclado, nombre larguísimo, vacío, movimiento reducido.

4. **Mide** en un teléfono modesto: que abra en menos de 2,5 segundos y que un deslizón fuerte no se salte ninguna escena. Cómo se mide y se arregla: `celular.md`.
5. **Comparte:** toda web que se publica lleva vista previa para WhatsApp.

Listo cuando una vuelta entera no saque ningún defecto que tú mismo le señalarías a otro.

## Señales de piloto automático

Si aparece una, cambia la decisión de fondo, no el detalle: degradado morado, texto con degradado, tres tarjetas iguales con icono, fondo crema con serif, negro con un neón, rótulo pequeño en mayúsculas sobre cada título, números 01/02/03 sin orden real, emojis, borde y sombra floja en todo, portada centrada con dos botones, frase hueca del tipo «Impulsa tu negocio».

Antes de la última vuelta, compara tu captura con `fallos.md`: lo que ya falló y cómo se arregló.
