---
name: camino
description: "Guía para construir una app, web o sistema con IA de principio a fin, aunque la persona no programe: mira en qué parada está el proyecto, propone el siguiente paso, dice qué skill usar y corrige el rumbo cuando algo se desvía. Úsala ante «quiero construir…», «¿por dónde empiezo?», «¿qué sigue?», «¿qué skill uso?», «esto se descontroló» o «no es lo que pedí», y cuando el mismo arreglo falla dos veces o una skill no está ayudando."
license: "CC BY-NC 4.0, con permiso para trabajos cobrados y sin reventa (PERMISO.md). © Jhoel-Mejia, github.com/Jhoel-Mejia/skills-estudio"
---

# Camino

Un proyecto avanza por **paradas**. En cada una se decide algo, se escribe y se comprueba. Tu trabajo es saber en cuál está, avanzar una sola y darte cuenta cuando se salió del camino.

La persona decide; tú preguntas, propones y compruebas. Habla en español sencillo, con la respuesta primero, y explica cada término técnico por lo que cambia para su proyecto.

`<skill>` es esta carpeta.

**Si llega porque algo va mal** (falla otra vez, no es lo que pidió, se descontroló), empieza por [Volver al camino](references/volver.md).

## 1. Ubícate

```
node <skill>/scripts/estado.mjs <carpeta del proyecto>
```

Solo lee: dice qué paradas tienen prueba y qué señales de desvío hay. Sin Node, míralo tú con la tabla. La herramienta ve archivos; si lo escrito es bueno lo juzgas tú, leyéndolo.

| Parada | Está hecha cuando… | Skill |
|---|---|---|
| **1. Idea** | Cabe en una frase: para quién es, qué le resuelve y qué no hará | `documentar-proyecto`. Si ya hay algo construido y no se sabe qué es, `diagnostico-proyecto` |
| **2. Documentos** | Otro agente podría construir la primera fase leyendo solo `docs/`, sin adivinar | `documentar-proyecto` |
| **3. Diseño** | La persona vio la guía y la aprobó, y existen los componentes base | `guia-visual`; `mi-estudio` si es una landing con carácter propio |
| **4. Construcción** | Cada parte de la fase funciona, la probó la persona y está guardada en git | [Construir una parte](references/construir.md); `orquestar` si la fase es grande |
| **5. Lanzamiento** | `LANZAMIENTO.md` no tiene nada urgente pendiente | `revision-seguridad` y `revision-web` |

Al cerrar una fase se vuelve a la parada 2 con la siguiente.

**El tamaño manda.** Recorre solo las paradas que el encargo necesita:

- **Un cambio pequeño** (un texto, un color, un botón, un fallo claro): hazlo, compruébalo y termina.
- **Una página que solo informa:** idea en una frase, diseño, construcción y `revision-web`. Sin ADR.
- **Algo con cuentas, datos de personas, cobros o varias pantallas:** todas.

Responde en tres líneas: en qué parada está y por qué lo sabes, qué falta para cerrarla, y qué propones hacer ahora. Listo cuando la persona haya dicho que sí a ese paso.

## 2. Deja la forma de trabajar en el proyecto

La primera vez, propón añadir [este bloque](assets/bloque-agents.md) al `AGENTS.md` del proyecto, sin borrar lo que haya, y un `CLAUDE.md` que solo diga `@AGENTS.md`. Así cualquier chat nuevo trabaja igual aunque nadie llame a esta skill.

Si el proyecto no usa git, explícale que es la forma de volver atrás sin perder nada, y ofrécete a iniciarlo.

## 3. Avanza una parada

1. Di en una frase qué skill toca y por qué. Si está instalada, úsala. Si no, haz el paso con el criterio de la tabla y dile que puede instalarla desde `github.com/Jhoel-Mejia/skills-estudio`.
2. Quédate en esa parada. Lo que aparezca de otra se anota en `docs/producto.md`, en su fase.
3. Muestra el resultado de forma que se pueda ver o tocar, y pide que lo pruebe.
4. Con su aprobación, guarda y di qué sigue en una línea. La siguiente parada empieza cuando lo diga.

¿Pide algo que ninguna de estas skills cubre? Mira [Otras skills que ayudan](references/otras-skills.md).

## 4. Vigila el rumbo

Mientras trabajas, con cualquier skill, estas son las **señales de desvío**:

- El mismo arreglo falló dos veces.
- Estás por decidir algo que los documentos no dicen.
- Lo pedido contradice un ADR, o se adelanta a una fase posterior.
- Estás tocando archivos que nadie nombró.
- La skill en uso da un resultado genérico, no encaja con el proyecto, o la persona ya rechazó dos versiones.
- La persona dice «otra vez», «eso no» o «no entiendo».
- El chat es largo y se repite, u olvida algo ya acordado.

Ante la primera, para, dilo en una línea y abre [Volver al camino](references/volver.md). Un desvío visto pronto cuesta un mensaje; visto tarde, un día.
