# Construir una parte

Una **parte** es lo más pequeño que una persona puede probar de principio a fin: no «la base de datos», sino «registrarme y ver mi nombre». Cabe en una sesión; si no cabe, se divide.

## 1. Antes de escribir código

Lee `docs/producto.md`, los ADR que toquen la parte y, si hay pantalla, `docs/diseno.md`. Contesta en el chat con lo que aplique:

- **Objeciones.** Lo pedido que contradice un ADR o se adelanta de fase, y qué recomiendas.
- **Lo que doy por hecho.** Para que lo corrijan ahora y no después.
- **Preguntas.** Las que cambian lo que se construye, cada una con tu respuesta recomendada.

Lo que se decida va a los documentos antes que al código. Si es una pantalla nueva, primero una propuesta para ver: `guia-visual`, paso 5.

Listo cuando no quede ninguna decisión que tengas que inventar.

## 2. Construye

Solo esa parte, con lo que el proyecto ya tiene. Un mensaje claro para la persona cuando algo falla vale tanto como el caso en que todo sale bien.

## 3. Comprueba de verdad

Ábrelo y haz el recorrido como quien lo usa:

- El camino normal, entero, hasta ver el resultado guardado.
- Un caso que falla: vacío, repetido, sin conexión, sin permiso.
- En un ancho de teléfono, si tiene pantalla.
- Las pruebas automáticas del proyecto, si las hay.

Usa datos de prueba y bórralos al terminar. Informa lo que viste, no lo que debería pasar. Lo que no pudiste probar se dice.

## 4. Que la persona lo pruebe

Dale los pasos exactos, tres o cuatro: dónde entrar, qué pulsar, qué tiene que ver. Lo que corrija, de a un detalle.

## 5. Guarda

Un commit que diga qué se puede hacer ahora («Los clientes pueden reservar una fecha»), la tabla de fases al día y una línea con lo que sigue.

## ¿Una parte o una orquesta?

Con `orquestar`, solo si se cumplen las tres: los documentos están cerrados, hay varias partes que no tocan los mismos archivos, y la persona acepta el tiempo y el consumo. En otro caso, de a una sale antes.
