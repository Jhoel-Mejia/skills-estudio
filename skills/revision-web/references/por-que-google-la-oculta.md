# Por qué Google oculta una página

Comprobado en la documentación de Google el 24 de diciembre de 2026.

Google hace tres cosas en orden: **entra** (rastrear), **guarda** (indexar) y **ordena** (posicionar). Averigua primero en cuál se quedó, porque cada una se arregla distinto.

1. Busca `site:sudominio.com`. Si sale, está guardada: el problema es el puesto.
2. En Search Console, «Inspección de URL» dice el motivo exacto. Sin Search Console se adivina: conectarlo es el primer paso.

## No pudo entrar o le dijeron que no

| Lo que dice Search Console | En palabras | Arreglo |
|---|---|---|
| Excluida por «noindex» | La página pide que no la muestren. Suele quedar olvidado de las pruebas | Quitar la etiqueta o la cabecera `X-Robots-Tag` |
| Bloqueada por robots.txt | No la dejan entrar | Quitar la regla. Para ocultar algo se usa `noindex` y se deja entrar: si no entra, no lee el `noindex` |
| Error del servidor (5xx) | Se cayó cuando Google pasó | Revisar el servidor y sus registros |
| 401 o 403 | Pide clave, o un antibots frena a Google | Abrir lo público; permitir a los buscadores en el antibots |
| No encontrada (404) | No existe | Si se movió, redirección 301. Si se borró, está bien |
| Error de redirección | Una dirección lleva a otra en círculo | Un solo salto a la definitiva |

## Entró y decidió no guardarla

| Lo que dice Search Console | En palabras | Arreglo |
|---|---|---|
| Descubierta: actualmente sin indexar | Sabe que existe y no ha pasado | En una web nueva, esperar. Enlazarla desde la portada, ponerla en el sitemap, pedir la indexación una vez |
| Rastreada: actualmente sin indexar | La leyó y no le pareció necesaria | Darle algo propio: servicio real, fotos, precios, zona, dudas reales. O unirla con otra |
| Soft 404 | Responde bien y está vacía o dice «no hay nada» | Contenido de verdad, o un 404 real. Mirar si el texto depende de JavaScript y falla |
| Duplicada, o Google eligió otra versión | Hay dos direcciones con lo mismo | Una sola oficial (`canonical`), y las demás llevan a ella: www, http, `/index.html` |
| Página alternativa con canónica adecuada, o página con redirección | Es la copia, no la buena | Normal; no se toca |

Google lee los primeros 2 MB del HTML. Lo que aparece solo con JavaScript lo lee si el programa funciona; otros buscadores y varios asistentes, no. El texto que vende va en el HTML. Secciones con `#/ruta` cuentan como una sola página.

## La castigó

Se ve en Search Console, «Acciones manuales» y «Problemas de seguridad». Baja de puesto o desaparece. Lo que toca de cerca a una landing:

- **Páginas por ciudad casi iguales** («Plomero en X», «Plomero en Y» con el mismo texto). Una por zona solo si dice algo propio de ella.
- **Muchos textos hechos en serie para posicionar**, con IA o sin ella. Usar IA está permitido; publicar en masa sin aportar nada, no.
- **Texto escondido o repetir palabras clave.**
- **Enlaces comprados** o intercambiados para subir.
- **Mostrar a Google algo distinto** de lo que ve la gente.
- **Atrapar el botón Atrás.** Pasa sin mala intención: una intro o un modal que mete pasos en el historial. Se prueba entrando desde otra página y volviendo con un solo «Atrás».
- **Botones que engañan**, descargas inesperadas, precios de suscripción que no se ven, o parecer otra empresa.
- **Sitio hackeado.** El navegador muestra un aviso rojo. Se limpia todo, se cierra la entrada y se pide revisión. Va con `revision-seguridad`.
- **Dominio usado antes para otra cosa.** Antes de comprar uno, mirar su pasado en web.archive.org.
- **Estrellas propias en los datos.** Google no acepta que el negocio se puntúe a sí mismo en JSON-LD.

## Está guardada y nadie la encuentra

Aquí manda la relevancia: que la página responda mejor que otras a lo que se busca. Ayudan un título claro, una página útil por servicio real, enlaces de sitios de verdad, y para un local la ficha de Google (relevancia, distancia y qué tan conocido es). La velocidad cuenta y desempata; no salva una página que no responde.

Límites de Google con usuarios reales, en 3 de cada 4 visitas: lo principal antes de 2,5 s (LCP), responder al toque en 200 ms (INP), saltos por debajo de 0,1 (CLS). Un aviso que tapa la pantalla al entrar perjudica; una franja pequeña, no.

## Lo que se puede ignorar

La etiqueta `keywords`, un número de palabras mínimo, el orden exacto de los títulos, palabras clave en el dominio, una nota de 100, y `llms.txt`: Google dice que no lo usa ni para sus respuestas con IA. Para salir en ellas hace falta lo mismo que para salir en el buscador. Las preguntas frecuentes sirven a la persona; el resultado especial de Google para ellas ya no existe.

## Fuentes

- Motivos: support.google.com/webmasters/answer/7440203
- Requisitos y castigos: developers.google.com/search/docs/essentials/technical y …/essentials/spam-policies
- 2 MB: developers.google.com/search/docs/crawling-indexing/googlebot
- Avisos que tapan: …/docs/appearance/avoid-intrusive-interstitials
- Respuestas con IA: …/docs/fundamentals/ai-optimization-guide
- Ficha y puesto en Maps: support.google.com/business/answer/7091
- Método contrastado con las skills `seo-audit` (coreyhaines31) y `seo` (addyosmani), ambas MIT.
