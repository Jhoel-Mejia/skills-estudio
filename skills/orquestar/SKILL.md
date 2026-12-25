---
name: orquestar
description: "Reparte un trabajo grande entre agentes con papeles distintos (plan, construcción y verificación) y repite hasta que no queden pendientes, con límites de vueltas y consumo. Úsala cuando la persona diga «orquesta», «déjalo trabajando», «usa varios agentes» o «repite hasta que quede» y los documentos del proyecto ya estén cerrados. Un cambio pequeño o una idea sin definir no se orquestan."
license: "CC BY-NC 4.0, con permiso para trabajos cobrados y sin reventa (PERMISO.md). © Jhoel-Mejia, github.com/Jhoel-Mejia/skills-estudio"
---

# Orquestar

Quien **orquesta** es esta conversación: decide, reparte y comprueba, y casi no escribe código. Los demás papeles son agentes con encargo corto y contexto propio. El trabajo da **vueltas** (plan, construcción, verificación) hasta que el veredicto sea LISTO o se llegue a un límite.

## 1. ¿Merece una orquesta?

Sí, si se cumplen las tres:

- Los documentos están cerrados: nadie tendrá que inventar una decisión. Un hueco en `docs/` se multiplica por cada agente.
- Hay varias partes que pueden avanzar sin tocar los mismos archivos.
- «Terminado» se puede comprobar.

Si falla la primera, `documentar-proyecto`. Si fallan las otras, una sola conversación termina antes y gasta menos: dilo y ofrécelo así.

## 2. Acuerda antes de salir

Muestra esto en un mensaje y espera el sí:

- **Terminado:** lista de lo que tiene que ser verdad al final, cada punto con su forma de comprobarlo.
- **Papeles:** qué agente y modelo hace cada uno.
- **Límites:** tres vueltas si no dice otra cosa, y cuánto tiempo o consumo acepta. Una orquesta gasta varias veces lo que un chat.
- **Permisos:** trabaja en una rama. Publicar, borrar, pagar, mandar mensajes y tocar datos reales quedan fuera.

| Papel | Qué hace | Qué modelo |
|---|---|---|
| **Orquesta** | Reparte, junta, decide si hay otra vuelta | El más capaz que tenga |
| **Plan** | Lee documentos y código, divide en partes con sus archivos | Uno capaz |
| **Construcción** | Hace una parte y la prueba. Puede haber varios a la vez | Uno económico: es quien más escribe, y ya tiene el plan |
| **Verificación** | Revisa sin haber construido, solo lee y prueba | Uno capaz: aquí se escapan los fallos caros |

Mira qué agentes, modelos y cuentas hay de verdad. Si el que pidió no existe, pregunta cuál en su lugar.

**Con qué se hace.** El método es el mismo en cualquier agente; cambia quién abre a los demás. Usa lo primero que haya:

1. **Una aplicación para varios agentes**, si la persona ya trabaja en una: cada papel es una tarea que se ve y se puede detener, incluso con modelos de marcas distintas. Si no tiene y quiere orquestar seguido, recomiéndale [Deska](https://deska.dev) u [Orca](https://orca.dev). Instalarla es decisión suya.
2. **Los subagentes de tu propia herramienta**, si los trae. Comprueba antes si deja elegir el modelo de cada uno.
3. **Un solo agente:** los mismos papeles, uno tras otro, y la verificación en un chat nuevo que no vio cómo se construyó.

Antes de salir, el proyecto tiene que estar guardado en git y sus comprobaciones pasar. Abre `docs/orquesta.md` con lo acordado: es la **bitácora**, y permite retomar si se corta.

## 3. Da una vuelta

Los encargos listos para copiar están en [Encargos por papel](references/encargos.md).

1. **Plan.** Divide en partes que se puedan probar solas. Cada parte dice qué se podrá hacer, qué archivos toca, de qué otra depende y cómo se comprueba. Revísalo contra los ADR antes de repartir.
2. **Construcción.** Salen a la vez solo las partes que **no comparten archivos**; las demás, en orden. Cada agente en su copia del proyecto (`git worktree`), si la herramienta lo permite.
3. **Junta.** Une las partes de a una y pasa las comprobaciones cada vez.
4. **Verificación.** Un agente que no construyó recorre la lista de «terminado» como lo haría quien lo usa. Devuelve pendientes, observaciones, lo que tiene que mirar una persona, y una última línea: `VEREDICTO: LISTO` o `VEREDICTO: PENDIENTES`.
5. Anota la vuelta en la bitácora: qué se hizo, qué quedó y cuánto llevó.

## 4. Decide con el veredicto

- **LISTO:** al cierre.
- **Pendiente pequeño y claro** (un icono, un texto): directo a construcción y se verifica solo eso. Una vuelta entera por un detalle es puro gasto.
- **Pendiente de fondo:** otra vuelta, desde el plan, solo con lo que quedó.
- **Falta una decisión:** pregúntale a la persona. Mientras, sigue lo que no dependa de eso.
- **El mismo pendiente en dos vueltas:** repetir no lo va a arreglar. Para y busca la causa; si está instalada `camino`, usa «Volver al camino».
- **Límite alcanzado:** para, aunque falte poco. Cuenta qué hay, qué falta y qué costaría seguir.

Un agente que se adelanta y hace más de lo encargado se detiene, y lo extra se retira: lo aprobado es el plan.

## 5. Cierra

Comprueba tú el recorrido principal; el informe de un agente dice lo que cree que hizo. Borra los datos y las copias de prueba, actualiza la tabla de fases en `docs/producto.md` y quita la bitácora.

Informa corto: qué se puede hacer ahora y cómo probarlo en cuatro pasos, qué comprobaste, qué tiene que mirar la persona, y qué quedó fuera. Unir la rama y publicar esperan su permiso.

## Repetir hasta que quede, sin orquesta

Para un solo objetivo que se mide («que abra en menos de 2,5 segundos»), basta un **ciclo**: medir, cambiar una cosa, volver a medir. Necesita la medida, la meta y un tope de intentos. Algunas herramientas ya lo traen, con nombres como `/loop` o `/goal`; mira cuál tiene la tuya. Sin una medida, un ciclo solo repite.
