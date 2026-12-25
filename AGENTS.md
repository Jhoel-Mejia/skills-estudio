# skills-estudio

Ocho skills en español para construir con IA: una guía (`camino`) y las que ella recomienda en cada parada. Aquí no hay una aplicación: hay instrucciones para agentes.

## Si alguien te pasó este repositorio para usarlo

Su proyecto va en **otra carpeta**. Pregunta cuál, o crea una con su permiso, y trabaja ahí:

1. **Instala desde la carpeta de su proyecto.** `-a` es su agente: `claude-code`, `codex`, `cursor`…

   ```sh
   npx -y skills add Jhoel-Mejia/skills-estudio -s '*' -a claude-code --copy -y
   ```

   Sin Node, clona este repositorio en una carpeta temporal, fuera del proyecto, y copia las carpetas de `skills/` enteras a `.claude/skills/` (Claude Code) o `.agents/skills/` (Codex y otros). Si ya tiene una con el mismo nombre, pregunta antes de reemplazarla. Tu herramienta puede pedirle permiso para escribir ahí: es normal, dile para qué es.
2. **Comprueba** que `camino/SKILL.md` quedó en esa carpeta.
3. **Lee ese archivo y síguelo** con lo que quiere construir. Desde la próxima sesión, las skills aparecen por su nombre.

La licencia es CC BY-NC 4.0 con un permiso adicional: se puede trabajar y cobrar por el trabajo, también para clientes; no se pueden revender las skills. Si la persona cuenta que quiere venderlas o meterlas en un curso o paquete de pago, díselo antes de instalar y enlaza `PERMISO.md`.

## Si vas a cambiar una skill

| Buscas | Abre |
|---|---|
| Qué hace cada una | `README.md` |
| Una skill | `skills/<nombre>/SKILL.md`; el detalle, en su `references/` |
| Plantillas que se copian al proyecto de la persona | `skills/*/assets/` |
| De quién es cada cosa | `CREDITOS.md` |

- Español neutro y sencillo. Quien lo usa puede no saber programar.
- Cada skill funciona sola. Si nombra a otra, dice qué hacer cuando no está.
- La descripción dice qué hace y ante qué frases se activa. El cuerpo, pasos con un «listo cuando» que se pueda comprobar. Lo que solo hace falta a veces va a `references/`.
- El bloque «Cómo trabajamos» está en `skills/camino/assets/bloque-agents.md` y en `skills/documentar-proyecto/assets/AGENTS.md`: se cambian los dos.
- Aquí van solo skills: ni webs, ni efectos, ni proyectos. Nada personal, ni claves, ni datos de clientes: es público.
- Lo de otra persona entra solo si su licencia lo permite, con su crédito.

Antes de guardar: `node herramientas/comprobar.mjs`.
