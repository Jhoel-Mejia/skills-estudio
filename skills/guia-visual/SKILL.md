---
name: guia-visual
description: "Decide cómo se ve un producto y lo mantiene igual en todas sus pantallas: de referencias reales a una guía escrita (docs/diseno.md), una página para verla, componentes base y una propuesta visible antes de programar. Úsala ante «que se vea bien», «que se parezca a…», «guía de estilos», «sistema de diseño» o «componentes», y antes de la primera pantalla de una app, panel o tienda. Para una landing con carácter propio, `mi-estudio`."
license: "CC BY-NC 4.0, con permiso para trabajos cobrados y sin reventa (PERMISO.md). © Jhoel-Mejia, github.com/Jhoel-Mejia/skills-estudio"
---

# Guía visual

Un producto se ve bien cuando todas sus pantallas usan las mismas pocas piezas, bien resueltas. El orden es: **referencias → guía → componentes → propuesta → pantalla real**. Cada paso se ve y se aprueba antes del siguiente.

`<skill>` es esta carpeta. Lee antes `docs/producto.md` si existe: ahí está qué es y quién lo usa.

## 1. Junta referencias

Pide de tres a diez capturas de productos que le gusten, **de pantallas parecidas a las que va a construir**: para una tienda, fichas y listados; para un panel, tablas y formularios. Con cada una, el enlace y qué le gusta: el espacio, los bordes, la letra, lo lleno o vacío.

Si no tiene, dónde buscar: [Mobbin](https://mobbin.com) (recorridos de apps reales), [Pinterest](https://pinterest.com), [Behance](https://behance.net), [Dribbble](https://dribbble.com). Los dos últimos traen mucho concepto que nunca se construyó: sirven para el estilo, no para el recorrido.

Abre los enlaces y mira. De una referencia se toma el **criterio** (cuánto aire, cuántos colores, qué separa las cosas); la marca, los textos y los dibujos son de su dueño.

Listo cuando puedas decir en tres frases qué tienen en común, y la persona lo reconozca.

## 2. Afina lo que falta

Pregunta en una o dos rondas numeradas, con tu recomendación en cada una. Cuando dude, enséñale dos versiones puestas:

- **Densidad:** ¿con aire o con mucha información a la vista? Suele ser distinta para el público y para el panel de quien administra.
- **Color:** ¿qué papel tiene? ¿Marca, o solo para avisar estados?
- **Bordes, esquinas y sombras:** ¿qué separa una cosa de otra?
- **Letra:** una o dos, y por qué.
- **Estados:** cómo se ve cada uno de los de `docs/producto.md`.
- **Movimiento:** dónde ayuda y dónde estorba.
- **Teléfono o computadora:** dónde se usa más.

Listo cuando cada punto tenga una decisión, y no un «lo que quede bien».

## 3. Escribe la guía y hazla visible

1. **`docs/diseno.md`**, con [la plantilla](assets/diseno.md). Valores exactos y su papel. Calcula el contraste de cada par de texto y fondo: 4,5:1 para leer, 3:1 para bordes de controles e iconos.
2. **`docs/guia-visual/index.html`**, una página que se abre con doble clic y muestra todo puesto: colores, letra, botones, campos, avisos, tablas y tarjetas, con los estados de cada uno y con palabras del proyecto.
3. Si la elección es difícil de cambiar (una librería, un modo oscuro), un ADR.

Mírala tú en 390 y 1280 px antes de enseñarla. Listo cuando la persona la vea y diga que sí. Los componentes empiezan después.

## 4. Construye los componentes base

Las piezas sin negocio: botón, campo, selector, casilla, etiqueta, tarjeta, tabla, menú, ventana, aviso, y el estado vacío y de carga. Solo se ven y responden; no guardan ni consultan nada.

- **Con React:** [shadcn/ui](https://ui.shadcn.com). El código queda en el proyecto y trae resuelto lo que más cuesta: teclado, foco y lectores de pantalla.
- **Con otra tecnología:** su equivalente accesible, o los elementos propios de HTML (`button`, `dialog`, `details`, `select`), que ya lo traen.
- Colores, espacios y radios salen de la guía, como variables. Un valor escrito a mano en un componente es un error.

Repasa cada pieza con «Antes de dar por terminado» de `docs/diseno.md`. Listo cuando todas pasen y la guía visible use los componentes reales.

## 5. Propón la pantalla antes de programarla

Un cambio en una propuesta cuesta un minuto; en una pantalla conectada a datos, una tarde.

1. Pregunta qué secciones lleva y qué quiere que haga quien llega. Lo que ya dice `docs/producto.md` no se pregunta.
2. Haz **un HTML suelto** con los componentes y contenido real, con la palabra «Propuesta» a la vista. Fotos de verdad con su crédito y licencia; lo inventado, marcado como ejemplo.
3. Mírala en teléfono y computadora, y enséñala junto con lo que decidiste y por qué.
4. **Corrige de a un detalle.** Nada bueno sale a la primera. Lo más claro es una captura de esa parte y una frase: «aquí, el logo de WhatsApp», «una imagen en cada paso».

Listo cuando la persona diga que la construyas.

## 6. Pásala a la real y mantenla

Impleméntala con los componentes y compárala lado a lado con la propuesta, en los dos anchos. Después recórrela con el teclado.

Desde ahí, la guía manda: un color, un tamaño o una pieza que no está se añade **primero** a `docs/diseno.md` y luego se usa. Si la persona pide algo que la contradice, dilo: o es una excepción, o cambió la guía.

¿Sigue pareciendo genérica? Mira [Señales y arreglos](references/senales.md).
