# <Nombre del proyecto…>

<Una frase: qué es y para quién…>

## Dónde está cada cosa

| Buscas | Abre |
|---|---|
| Qué se construye, reglas y fases | `docs/producto.md` |
| Por qué se decidió algo | `docs/adr/README.md` |
| Cómo se ve | `docs/diseno.md` |
| <Parte del código…> | `<carpeta…>` |

## Comandos

| Para | Comando |
|---|---|
| Verlo en marcha | `<…>` |
| Comprobar que no se rompió nada | `<…>` |

## Cómo trabajamos

- Antes de construir, lee `docs/producto.md` (qué se hace) y los ADR de `docs/adr/` que toquen la tarea (por qué se decidió así).
- Si un pedido contradice un ADR o se adelanta de fase, para y dilo antes de escribir código.
- Lo que no esté escrito se pregunta, con una respuesta recomendada. Lo decidido se escribe en `docs/`.
- Pantallas: `docs/diseno.md` y sus componentes. Una pantalla nueva empieza por una propuesta para ver.
- Una parte a la vez: se construye, se comprueba usándola, la prueba la persona y se guarda en git.
- Si el mismo arreglo falla dos veces, para y usa la skill `camino`.
- Borrar, pagar, publicar o tocar datos reales: solo con permiso.

## Lo que no se rompe aquí

<De tres a cinco reglas propias de este proyecto, cada una con su ADR. Por ejemplo: «Dos personas nunca pueden reservar la misma fecha (0006)»…>
