---
name: revision-web
description: "Revisión de Google y de lanzamiento para una landing o web: encuentra qué la oculta o la frena en los buscadores, mide velocidad, comprueba si convence y lleva la lista de lo que ya está y lo que falta. Úsala ante «revisión de Google», SEO, posicionamiento, «no aparece en Google» o Maps, «¿qué falta para lanzarla?» y «¿por dónde íbamos con la lista?». Primero solo lee; arregla cuando se lo encarguen."
license: "CC BY-NC 4.0, con permiso para trabajos cobrados y sin reventa (PERMISO.md). © Jhoel-Mejia, github.com/Jhoel-Mejia/skills-estudio"
---

# Revisión de web

Tres momentos: **revisar** sin tocar nada, **marcar** con la persona lo que ya hizo, y **cerrar** lo que falta, de a una cosa. Habla en español sencillo y di qué pierde el negocio con cada fallo; el término del oficio se nombra una vez, con su significado.

Nadie puede prometer que Google muestre una página ni en qué puesto. Lo que sí se logra: quitar todo lo que la oculta, cumplir sus requisitos y medir. Dilo así, también en textos para un cliente.

`<skill>` es esta carpeta. `<estudio>` es la que contiene `skills/`: resuelve el enlace con `realpath` y sube dos niveles. Si llegó sola, sin el estudio, sirve igual: cada paso dice qué usar en su lugar.

## 1. Revisa

Si existe `LANZAMIENTO.md` en el proyecto, léelo: di en dos líneas cómo va y vuelve a comprobar lo que un agente puede comprobar.

```
node <skill>/scripts/web.mjs <carpeta o https://…>
node <estudio>/herramientas/celular.mjs --carga <carpeta o https://…>
```

Las dos abren Chrome: en el estudio, antepón `flock /tmp/chrome-gestor.lock`. Sin `celular.mjs`, mide la velocidad con pagespeed.web.dev o `npx lighthouse <dirección> --only-categories=performance`.

Con la web publicada, revisa la dirección: ahí se ven https, 404 y cabeceras. Con las dos cosas, revisa ambas. La herramienta señala; tú confirmas:

- **Lo que «puede ocultarla»** se decide según el propósito. Una agenda, una propuesta privada o una demo llevan `noindex` a propósito. Si no sabes si la página debe salir en Google, es la primera pregunta.
- **Lee la página como quien busca.** ¿El titular y el título dicen qué vende y dónde? «Flatwhite» no; «Café de especialidad en Sopocachi», sí. ¿Responde lo que esa persona pregunta antes de comprar?
- **Compara con las prácticas que Google castiga**, en [Por qué Google la oculta](references/por-que-google-la-oculta.md). Léelo siempre que la persona diga que no aparece.
- **Mira si convence**, con «La página convence» de [la lista](references/lista.md), en una captura a 390 px y otra a 1280.

Listo cuando cada punto de «Lo compruebas tú» de la lista tenga un resultado con su prueba: archivo y línea, dirección o medida.

## 2. Informa

En el chat, la respuesta primero: ¿puede salir en Google hoy, sí o no, y qué es lo más urgente? Después, una tabla corta:

| Qué pasa | Qué provoca | Arreglo | Quién |
|---|---|---|---|

Ordena por daño: lo que la oculta, lo que hace perder clientes, lo que mejora. Agrupa lo repetido. Las medidas van en palabras: «abre en 6 segundos; Google pide menos de 2,5».

## 3. Marca lo que ya tiene

Hay cosas que solo sabe la persona. Toma «Lo hace la persona» de [la lista](references/lista.md), quita lo que no aplica o ya comprobaste, y pregunta lo demás **en un solo mensaje, numerado**, para contestar «1 sí, 2 no, 3 no sé». Si dice «no sé», explica cómo mirarlo en un minuto.

Con sus respuestas crea o actualiza `LANZAMIENTO.md` en la raíz del proyecto:

```markdown
# Lanzamiento de <negocio>
Revisado el <fecha> · <dirección>

## Google y ventas
- [x] Título y descripción propios (agente, 24 dic: 6 páginas)
- [ ] Ficha de Google verificada (persona: falta el video de verificación)
- [-] Sitemap: es una sola página

## Seguridad y legal
(lo llena `revision-seguridad`)
```

`[x]` hecho con su prueba o su «me lo dijo», `[ ]` falta y de quién depende, `[-]` no aplica y por qué. Este archivo es interno: si se publica la carpeta entera, añádelo a `.assetsignore` (Cloudflare) o a lo que use ese hosting. Una pieza de la biblioteca todavía no se lanza: su resultado se queda en el chat.

## 4. Cierra lo que falta

Propón lo primero que más cambia el resultado. Lo que es de la persona, con los pasos exactos y de a uno. Lo que es del código, cuando lo encargue: arregla, repite la misma comprobación y marca. Compara antes y ahora:

| | Antes | Ahora |
|---|---|---|

Si están instaladas, apóyate en otras guías: para lo lento, `<estudio>/skills/mi-estudio/references/celular.md`; para el mensaje y la oferta, `marketing-y-ventas`; para la pantalla, `better-interface`; y si el resultado aún no convence y la persona lo pide, `unslop` como último recurso.

La lista está cerrada cuando no quedan `[ ]`. Entonces di cuándo volver a mirar: Google tarda de días a semanas en reflejar un cambio, así que la siguiente revisión es a las 2 o 3 semanas, en Search Console.
