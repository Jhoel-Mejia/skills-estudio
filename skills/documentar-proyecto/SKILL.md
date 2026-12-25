---
name: documentar-proyecto
description: "Convierte una idea en los documentos que guían a la IA: entrevista a la persona y escribe docs/producto.md, un ADR por cada decisión importante y un AGENTS.md corto. Úsala antes de empezar una app, web o sistema, antes de una función grande, ante «documenta el proyecto», «entrevístame» o «arma el plan», y cuando una decisión cambia. Solo escribe documentos; no construye."
license: "CC BY-NC 4.0, con permiso para trabajos cobrados y sin reventa (PERMISO.md). © Jhoel-Mejia, github.com/Jhoel-Mejia/skills-estudio"
---

# Documentar el proyecto

La IA rellena sola lo que nadie le dijo, y casi siempre con lo más común. Aquí se cierran esos huecos **antes** de construir: `docs/producto.md` dice **qué** se hace, los ADR dicen **por qué** se decidió así y `AGENTS.md` dice **dónde está** cada cosa.

El resultado son documentos y nada más. Aunque ya se vea cómo construirlo, el código empieza con otro encargo.

`<skill>` es esta carpeta.

## 1. Recoge lo que ya existe

Pide todo lo que tenga, en el formato que tenga: la idea contada en voz alta y dictada, capturas, fotos de un cuaderno, audios, enlaces a algo parecido. No necesita un pedido perfecto; necesita contar qué quiere y para quién.

Si ya hay código o documentos, léelos primero: lo que puedas averiguar no se pregunta. Separa lo que **hay hoy** de lo que **quiere**.

Listo cuando puedas decir en una frase para quién es, qué le resuelve y qué no hará, y la persona conteste «sí, eso».

## 2. Entrevista

Si está instalada `grill-me`, `grilling` o `grill-with-docs`, úsala con los temas de abajo. Si no:

- Pregunta por **rondas**: juntas, las que no dependen entre sí; las demás esperan a la siguiente. Numeradas y pocas, para contestar «1 sí, 2 la segunda».
- Cada pregunta lleva tu **respuesta recomendada** y qué cambia si elige otra.
- Lo que se elige viéndolo (una pantalla, un color) se enseña en opciones, no se describe.
- «No sé» es una respuesta: explica con un ejemplo de su negocio, propone una y márcala como supuesto.
- Si lo que pide va contra algo ya decidido, dilo en la misma ronda.

Recorre estos temas; salta los que no aplican:

1. **Quién lo usa** y qué puede hacer cada uno.
2. **El recorrido principal**, de principio a fin, contado como un día normal.
3. **Qué queda fuera** de la primera versión.
4. **Las reglas con números:** precios, plazos, límites, horarios, cancelaciones.
5. **Los estados** por los que pasa lo importante (pendiente, confirmado, cancelado) y quién los cambia.
6. **Los datos** que guarda, cuáles son personales y qué pasa si se pierden.
7. **Lo que sale mal:** dos personas a la vez, un pago que falla, sin internet.
8. **Dinero y trámites:** qué paga al mes, qué cuentas, permisos o papeles tiene que conseguir la persona.

Termina cuando ya no quede ninguna pregunta que cambie la primera fase. Léele el resumen y espera su sí.

## 3. Escribe `docs/producto.md`

Usa [la plantilla](assets/producto.md). Quita lo que no aplica; una página útil vale más que diez. Con las palabras de la persona, valores concretos y las fases en orden: la primera es el recorrido más corto que ya sirve a alguien.

Lo que falte se marca «Por decidir: …» en su sitio. No lo rellenes.

## 4. Escribe los ADR

Un **ADR** es la nota de una decisión: qué se eligió, qué se descartó y por qué. Evita que otro chat proponga dentro de un mes lo que ya se descartó hoy.

Escribe uno solo si se cumplen las tres:

- Cambiarla después cuesta (base de datos, forma de cobrar, plataforma).
- Alguien nuevo preguntaría «¿por qué así?».
- Había alternativas reales.

Van en `docs/adr/0001-nombre-corto.md`, con [esta plantilla](assets/adr.md), y su [índice](assets/adr-indice.md) en `docs/adr/README.md`. Si una elección depende de precios, límites o versiones, compruébalo en la página oficial y anota la fecha.

**Cuando una decisión cambia**, se escribe un ADR nuevo y el anterior queda como «Reemplazada por 0007». Uno aceptado no se reescribe: su valor es la historia.

## 5. Escribe `AGENTS.md`, al final

Con lo demás ya escrito, usa [la plantilla](assets/AGENTS.md). Es un **índice**, no un manual: menos de 200 líneas, y cuantas menos mejor, porque se lee entero en cada chat. El detalle vive en `docs/`. Si ya había uno, añade sin borrar lo que sirve.

`CLAUDE.md` lleva una sola línea, `@AGENTS.md`, para que Claude Code, Codex y los demás lean lo mismo. Si el proyecto tiene varias partes (web, app, servidor), el índice dice qué carpeta es cada una y qué leer en ella.

## 6. Prueba los documentos

Léelos como un agente que llega hoy: **¿podría construir la primera fase sin preguntar ni inventar nada?** Haz la lista de lo que tendría que adivinar. Si algo cambia el resultado, es otra ronda del paso 2. Comprueba también que ningún documento contradiga a otro.

Listo cuando esa lista esté vacía. Entrega un resumen corto: qué se decidió, qué quedó como supuesto, qué tiene que tramitar la persona y qué sigue. Lo siguiente suele ser `guia-visual` si tiene pantallas, o construir la primera parte. Ahí te detienes.
