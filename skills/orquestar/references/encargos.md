# Encargos por papel

Cambia lo que va entre `<…>`. Un encargo corto que **señala** los documentos funciona mejor que uno largo que los resume.

## Para empezar (lo escribe la persona)

> Usa `orquestar`. A partir de `docs/`, construye <la fase o función…>.
> Plan y verificación: <modelo capaz…>. Construcción: <modelo económico…>.
> Si algo queda pendiente, da otra vuelta, hasta <3…> como máximo.
> Trabaja en una rama. No publiques ni toques datos reales. Muéstrame el plan antes de repartir.

Con varias cuentas, añade: «Antes de abrir cada tarea, mira qué cuenta tiene más uso disponible». Usa solo las que la persona nombró.

## Plan

> Eres quien planifica. No escribas código.
> Lee `docs/producto.md`, los ADR que toquen <la función…>, `docs/diseno.md` y el código relacionado.
> Divide el trabajo en partes que se puedan probar por separado. De cada una: qué se podrá hacer, archivos que toca, de cuál depende, cómo se comprueba.
> Marca cuáles pueden ir a la vez: solo las que no comparten archivos.
> Si algo contradice un ADR o falta una decisión, ponlo primero y no lo resuelvas por tu cuenta.

## Construcción

> Construye solo la parte <n…> del plan en `docs/orquesta.md`.
> Lee antes: <documentos y archivos…>. Puedes cambiar: <archivos…>. Si necesitas otro, para y dilo.
> Usa los componentes y patrones que ya existen.
> Termina cuando <comprobación…> pase. Usa datos de prueba y bórralos.
> Devuelve: qué cambiaste, qué comprobaste y el resultado, y qué no pudiste comprobar.

## Verificación

> No construiste esto. No cambies nada; solo lee y prueba.
> Recorre cada punto de «Terminado» en `docs/orquesta.md` usando el producto, también con un caso que falle, y a 390 y 1280 px si tiene pantallas.
> Mira además: permisos entre usuarios, datos que se repiten o se pierden, lo que contradiga un ADR o `docs/diseno.md`, y restos de pruebas.
> Devuelve en este orden:
> 1. Pendientes: qué pasa, cómo repetirlo y dónde está.
> 2. Observaciones que no cuentan como pendiente.
> 3. Lo que tiene que mirar una persona.
> 4. Una última línea: `VEREDICTO: LISTO` o `VEREDICTO: PENDIENTES`.

## Bitácora

```markdown
# Orquesta · <función…> · rama <…>

## Terminado cuando
- [ ] <punto…> · se comprueba <cómo…>

## Acuerdos
Papeles: <…> · Límite: <3 vueltas…> · Fuera: publicar, borrar, pagar, datos reales

## Vueltas
| Vuelta | Partes | Veredicto | Quedó |
|---|---|---|---|
```
