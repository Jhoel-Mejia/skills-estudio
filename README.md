<p align="center">
  <img src="docs/portada.webp" width="100%" alt="Construye con IA sin perder el camino. Un camino con cinco paradas: idea, documentos, diseño, construcción y lanzamiento. Un desvío sale de él y vuelve.">
</p>

Ocho skills en español para construir una app, una web o un sistema con IA **aunque no sepas programar**. Una te guía: mira en qué va tu proyecto, te dice qué sigue y qué skill usar, y se da cuenta cuando algo se está desviando. Las otras siete hacen cada parte del trabajo.

Una *skill* es una carpeta con instrucciones que tu agente lee cuando la necesita. Estas sirven en cualquiera que lea skills: Claude Code, Codex, Cursor y otros.

## Empieza en un minuto

Abre tu agente en la carpeta de tu proyecto, aunque esté vacía, y pega esto:

```text
Instala en este proyecto las skills de https://github.com/Jhoel-Mejia/skills-estudio
siguiendo su AGENTS.md. Después usa camino: quiero construir
[tu idea, como se la contarías a un amigo]
```

Te hará preguntas antes de construir. Es a propósito: lo que no le digas, la IA lo inventa.

<details>
<summary><b>Prefiero instalarlas yo</b></summary>

<br>

**Con un comando.** Necesita [Node](https://nodejs.org); te deja elegir cuáles y para qué agente:

```sh
npx skills add Jhoel-Mejia/skills-estudio
```

**En Claude Code, como complemento:**

```
/plugin marketplace add Jhoel-Mejia/skills-estudio
/plugin install skills-estudio@skills-estudio
```

**A mano.** [Descarga el ZIP](https://github.com/Jhoel-Mejia/skills-estudio/archive/refs/heads/main.zip) y copia las carpetas de `skills/`, enteras, en `.claude/skills/` (Claude Code) o `.agents/skills/` (Codex y otros) dentro de tu proyecto. Abre una sesión nueva.

Cada una funciona sola: puedes llevarte solo las que quieras.

</details>

## El camino

| Parada | Skill | Qué hace | Cómo pedirla |
|---|---|---|---|
| **Siempre** | [camino](skills/camino/SKILL.md) | Ubica el proyecto, propone el siguiente paso y corrige el rumbo | «¿Qué sigue?» |
| **1 · Idea**<br>**2 · Documentos** | [documentar-proyecto](skills/documentar-proyecto/SKILL.md) | Te entrevista y deja escrito qué se construye y por qué se decidió así | «Entrevístame sobre mi idea» |
| **3 · Diseño** | [guia-visual](skills/guia-visual/SKILL.md) | De tus referencias a una guía, componentes y una propuesta que ves antes de programar | «Que se parezca a esto» |
| | [mi-estudio](skills/mi-estudio/SKILL.md) | Landings con carácter propio: una idea del negocio, movimiento con motivo y revisión en celular | «Hazme una landing para…» |
| **4 · Construcción** | [orquestar](skills/orquestar/SKILL.md) | Varios agentes: uno planifica, otros construyen, otro verifica, hasta que quede | «Orquesta la fase 1» |
| **5 · Lanzamiento** | [revision-seguridad](skills/revision-seguridad/SKILL.md) | Claves expuestas, permisos, cobros, datos personales y problemas legales | «¿Me pueden hackear?» |
| | [revision-web](skills/revision-web/SKILL.md) | Qué te oculta o te frena en Google y qué falta para lanzar | «No aparezco en Google» |
| **Si ya hay algo hecho** | [diagnostico-proyecto](skills/diagnostico-proyecto/SKILL.md) | Qué tienes de verdad, qué es solo apariencia y qué falta | «¿Qué tengo aquí?» |

El tamaño manda: cambiar un color no pasa por cinco paradas. Un sistema con cuentas y cobros, sí.

**Para orquestar** ayuda una aplicación que maneje varios agentes a la vez, como [Deska](https://deska.dev) u [Orca](https://orca.dev). Es lo recomendado, no un requisito: Claude Code y Codex traen sus propios subagentes y `orquestar` está escrita para usarlos, aunque esa forma aún no la hemos probado de principio a fin. Las demás skills no necesitan nada de esto.

## Cuando se desvía

Casi todos los proyectos con IA se tuercen igual: el mismo arreglo falla una y otra vez, cada pantalla sale distinta, o el agente construye algo que nadie pidió. Di:

```text
Usa camino. Esto se descontroló.
```

Para, busca **dónde** se salió, vuelve al último punto que funcionaba y sigue con una parte más pequeña. También reconoce cuándo el problema es la propia skill: si no encaja o lleva dos rondas sin mejorar, la deja de lado y te lo dice.

## Lo que queda en tu proyecto

```
tu-proyecto/
├── AGENTS.md              cómo se trabaja aquí; lo lee cualquier agente
├── CLAUDE.md              una línea que apunta a AGENTS.md
├── LANZAMIENTO.md         qué está listo y qué falta (no lo publiques)
└── docs/
    ├── producto.md        qué se construye, reglas y fases
    ├── adr/               por qué se decidió cada cosa importante
    ├── diseno.md          cómo se ve, con valores exactos
    └── guia-visual/       lo mismo, para verlo en el navegador
```

Son archivos de texto tuyos. Sirven aunque cambies de chat, de agente o de computadora, y aunque desinstales las skills.

## Antes de confiar

- **Lee lo que instalas**, aquí y en cualquier parte: una skill le da órdenes a tu agente. Estas son texto, más cuatro herramientas de Node que solo leen tu proyecto: `estado.mjs`, `web.mjs`, `seguridad.mjs` y `pistas.mjs`.
- `revision-web` y `revision-seguridad` piden Node 24. La primera usa Chrome y `puppeteer-core` para comparar la página con y sin JavaScript; sin ellos revisa lo demás.
- Las revisiones reducen riesgos. No certifican nada ni reemplazan a un abogado o a un especialista.
- Borrar, pagar, publicar o tocar datos reales: están escritas para pedirte permiso. Aun así, trabaja con git y con copias.

## Licencia

**Puedes trabajar con esto y cobrar por tu trabajo**: para ti, para tu negocio o para tus clientes. **Lo que no se permite es revenderlo**: ni sueltas, ni cambiadas, ni dentro de un curso o paquete de pago.

Es la licencia [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/deed.es) con un [permiso para trabajar](PERMISO.md). ¿Quieres darle otro uso? [Escríbeme en un issue](https://github.com/Jhoel-Mejia/skills-estudio/issues).

## Créditos

El método de `documentar-proyecto`, `guia-visual` y `orquestar` nace de tres videos del curso de IA de **pasho | dev + ai**: [documentar](https://www.youtube.com/watch?v=SEdIkRLCPiU), [diseñar](https://www.youtube.com/watch?v=hKuwsG7axx4) y [orquestar](https://www.youtube.com/watch?v=P0mMFwBwn6A). Vale la pena verlos. La forma de entrevistar viene de las [skills de Matt Pocock](https://github.com/mattpocock/skills).

[Todos los créditos y licencias](CREDITOS.md). Lo de otras personas conserva su propia licencia.

¿Algo falla o se entiende mal? [Abre un issue](https://github.com/Jhoel-Mejia/skills-estudio/issues): contar dónde te perdiste ya ayuda.
