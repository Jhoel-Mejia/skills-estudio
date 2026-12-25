# Volver al camino

Cuando algo se desvía, insistir lo empeora: cada parche se apoya en el anterior. Se para, se vuelve al último punto bueno y se avanza con una parte más pequeña.

## 1. Para

Deja de editar. Dilo sin culpas y en una línea: «Llevo dos intentos con el mismo fallo; paro para mirar la causa».

## 2. Nombra el desvío

| Señal | Qué suele haber detrás | Vuelta |
|---|---|---|
| El mismo arreglo falla dos veces | Se arregla el síntoma; nadie reprodujo la causa | [Un fallo que se repite](#un-fallo-que-se-repite) |
| «No es lo que pedí» | Un hueco que la IA rellenó sola | Pregunta por ese hueco, escribe la respuesta en `docs/producto.md` y rehaz solo esa parte |
| Construyó de más | El encargo no decía dónde parar | Separa lo pedido de lo extra. Lo extra se retira o se anota en su fase; lo decide la persona |
| Contradice una decisión | No leyó el ADR, o la decisión ya no sirve | Si sigue siendo buena, se respeta. Si no, un ADR nuevo reemplaza al viejo, y después el código |
| Cada pantalla se ve distinta | Falta la guía, o nadie la abre | Parada 3, con `guia-visual` |
| Arreglar una cosa rompe otra | Partes demasiado grandes y sin comprobación | Vuelve al último commit bueno y parte el trabajo |
| Resultado genérico o rechazado dos veces | La skill no es la indicada, o le falta material | [La skill no ayuda](#la-skill-no-ayuda) |
| Olvida acuerdos, se repite | Chat demasiado largo | [Chat nuevo con relevo](#chat-nuevo-con-relevo) |
| Nadie sabe en qué va | Los documentos quedaron viejos | Compara `docs/producto.md` con lo que hay y corrige la tabla de fases |

Listo cuando puedas decir en una frase **dónde** se salió, no solo que salió mal.

## 3. Vuelve al último punto bueno

Busca con la persona el último momento en que funcionaba: un commit, una versión publicada, una captura. Si lo de ahora no sirve, muestra qué se perdería y guárdalo en una rama aparte antes de volver. Descartar trabajo necesita su permiso.

## 4. Sigue con menos

1. Escribe el objetivo en una frase que se pueda comprobar: «al pulsar Reservar, la fecha queda ocupada».
2. Haz la parte más pequeña que lo demuestre.
3. Compruébala como la usaría la persona, y que la pruebe.

## 5. Deja la lección

Una línea, donde la lea quien venga después: una regla en `AGENTS.md`, un dato en `docs/producto.md`, un ADR, o una prueba automática si es algo que una máquina puede vigilar. Si el desvío no cambió nada de esto, volverá.

---

## Un fallo que se repite

1. **Reprodúcelo** tú: los pasos exactos y lo que se ve. Sin reproducirlo, lo demás es adivinar.
2. **Busca la diferencia:** cuándo funcionó por última vez y qué cambió desde entonces.
3. **Una causa posible, una prueba** que pueda desmentirla. Lee el error completo; mira qué valor llega de verdad.
4. Arregla la causa y repite los pasos del punto 1.

Si a la tercera causa probada sigue, pide **otra mirada**: un chat nuevo u otro modelo, solo lectura, con los pasos para reproducirlo y lo ya descartado. Sin tu opinión, para no contagiarla.

## La skill no ayuda

Una skill es una ayuda, no una orden. Mira cuál de estos casos es:

- **Es de otra parada.** Una skill de diseño no arregla una idea sin definir. Vuelve a la tabla de `camino`.
- **Le falta material.** Da genérico porque recibió genérico: pide una referencia, un ejemplo real o el dato que falta, y repite una vez.
- **Le sobra tamaño.** Pide diez pasos para un cambio de color. Toma lo que sirve y deja lo demás.
- **Choca con otra.** Mandan, en este orden: la persona, los documentos del proyecto, la skill más específica. Las otras se callan.
- **Quedó vieja.** Nombra un archivo, comando o versión que no existe. Compruébalo en la documentación oficial y sigue con lo comprobado.
- **Dos rondas sin mejorar.** Déjala. Di a la persona que esa skill no está sirviendo aquí, vuelve al objetivo en una frase y trabaja directo con lo que se ve.

## Chat nuevo con relevo

Un chat largo recuerda peor. Al cerrar una parte, o si ya se nota, escribe `docs/relevo.md`:

```markdown
# Relevo · <fecha y hora>
Objetivo: <una frase>
Hecho y comprobado: <qué, y cómo se comprobó>
A medias: <archivo y qué falta>
Ya descartado: <qué se probó y por qué no>
Siguiente paso: <uno>
Lee antes: <documentos y archivos>
```

Enlaza lo que ya está escrito, sin copiarlo, y deja fuera claves y datos personales. La persona abre un chat nuevo y dice: «Lee `docs/relevo.md`, comprueba que siga siendo cierto y continúa». Al retomarlo, se borra.

## Cuándo hace falta una persona

Dilo claro y a tiempo: datos que se perdieron y no hay copia, un acceso ajeno en sus cuentas, dinero que se cobró mal, contratos, salud, impuestos, o un sistema del que depende el sustento de alguien y nadie sabe mantener.
