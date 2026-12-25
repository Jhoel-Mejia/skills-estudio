#!/usr/bin/env node
// Comprueba que el paquete esté completo y sano. Uso: node herramientas/comprobar.mjs
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const raiz = path.join(import.meta.dirname, '..'), fallos = [], falla = (d, q) => fallos.push(`${d}: ${q}`);
const lee = f => fs.readFileSync(path.join(raiz, f), 'utf8'), hay = f => fs.existsSync(path.join(raiz, f));
const anda = d => fs.readdirSync(path.join(raiz, d), { withFileTypes: true }).flatMap(h => /^(\.git|node_modules)$/.test(h.name) ? [] : h.isDirectory() ? anda(path.join(d, h.name)) : [path.join(d, h.name)]);
const archivos = anda('.').map(f => f.split(path.sep).join('/'));
const skills = fs.readdirSync(path.join(raiz, 'skills'));

// 1. Cada skill
for (const s of skills) {
  const f = `skills/${s}/SKILL.md`; if (!hay(f)) { falla(s, 'no tiene SKILL.md'); continue; }
  const t = lee(f), cabeza = t.match(/^---\nname: (.+)\ndescription: "(.+)"\nlicense: "CC BY-NC 4\.0.+PERMISO\.md.+"\n---\n/);
  if (!cabeza) { falla(f, 'la cabecera no tiene name, description y license, en ese orden'); continue; }
  if (cabeza[1] !== s) falla(f, `se llama «${cabeza[1]}» y su carpeta «${s}»`);
  if (cabeza[2].length > 1024) falla(f, `la descripción tiene ${cabeza[2].length} caracteres; el máximo es 1024`);
  if (t.split('\n').length > 200) falla(f, 'pasa de 200 líneas: mueve el detalle a references/');
  const y = `skills/${s}/agents/openai.yaml`;
  if (!hay(y)) falla(s, 'falta agents/openai.yaml'); else if (!lee(y).includes('$' + s)) falla(y, `el ejemplo no usa $${s}`);
}

// 2. Enlaces y rutas de los documentos
for (const f of archivos.filter(f => f.endsWith('.md'))) {
  const t = lee(f).replace(/```[\s\S]*?```/g, ''), carpeta = path.dirname(f);
  const plantilla = /\/assets\/(producto|adr|adr-indice|diseno|AGENTS|bloque-agents)\.md$/.test(f);
  for (const [, u] of t.matchAll(/\]\((?!https?:|mailto:)([^)\s]+)\)/g)) {
    const [ruta, ancla] = u.split('#'), destino = ruta ? path.join(carpeta, decodeURIComponent(ruta)) : f;
    if (!plantilla && !hay(destino)) { falla(f, `enlace roto: ${u}`); continue; }
    if (ancla && /\.md$/.test(destino) && hay(destino)) {
      const titulos = [...lee(destino).matchAll(/^#+ (.+)$/gm)].map(m => m[1].toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').trim().replace(/\s/g, '-'));
      if (!titulos.includes(ancla)) falla(f, `no existe el apartado: ${u}`);
    }
  }
  const skill = f.match(/^skills\/[^/]+/)?.[0]; // rutas en código que apuntan dentro de la propia skill
  if (skill && !plantilla) for (const [, u] of t.matchAll(/`((?:assets|references|scripts)\/[\w./-]+)`/g)) if (!hay(`${skill}/${u}`)) falla(f, `ruta que no existe: ${u}`);
}

// 3. Solo skills: ni webs, ni efectos, ni archivos pesados
for (const f of archivos) {
  if (/(^|\/)(biblioteca|webs|efectos|clientes)\//.test(f)) falla(f, 'aquí van solo skills');
  if (fs.statSync(path.join(raiz, f)).size > 300_000) falla(f, 'pesa más de 300 KB');
}

// 4. Los dos bloques «Cómo trabajamos» dicen lo mismo
const bloque = f => lee(f).match(/## Cómo trabajamos\n([\s\S]*?)(?=\n## |$)/)?.[1].trim();
if (bloque('skills/camino/assets/bloque-agents.md') !== bloque('skills/documentar-proyecto/assets/AGENTS.md')) falla('Cómo trabajamos', 'los dos bloques son distintos');

// 5. El catálogo del complemento y el README nombran todas
const listado = JSON.parse(lee('.claude-plugin/marketplace.json')).plugins[0].skills.map(s => path.basename(s));
for (const s of skills) { if (!listado.includes(s)) falla('marketplace.json', `falta ${s}`); if (!lee('README.md').includes(`skills/${s}/SKILL.md`)) falla('README.md', `no enlaza ${s}`); }
for (const s of listado) if (!skills.includes(s)) falla('marketplace.json', `nombra ${s}, que no existe`);

// 6. Nada personal ni claves
const texto = archivos.filter(f => /\.(md|m?js|html|css|json|ya?ml|cjs|txt)$/.test(f) && f !== 'herramientas/comprobar.mjs');
const PRIVADO = [['ruta de una computadora', /\/(?:home|Users)\/(?!runner\b)[a-z][\w.-]+\//i], ['correo personal', /[\w.+-]+@(?:gmail|hotmail|outlook|yahoo)\.\w+/i], ['clave', /\b(?:sk-[A-Za-z0-9_-]{24,}|gh[pousr]_[A-Za-z0-9]{30,}|AKIA[0-9A-Z]{16}|AIza[\w-]{35})/], ['nota solo del estudio', /solo aquí -->/]];
for (const f of texto) for (const [n, p] of PRIVADO) if (p.test(lee(f))) falla(f, n);

// 7. Los scripts se pueden leer
for (const f of archivos.filter(f => f.endsWith('.mjs'))) { const r = spawnSync(process.execPath, ['--check', path.join(raiz, f)], { encoding: 'utf8' }); if (r.status) falla(f, r.stderr.split('\n')[0]); }

if (fallos.length) { console.error(`${fallos.length} por corregir\n` + fallos.map(x => '  ✗ ' + x).join('\n')); process.exit(1); }
console.log(`✓ ${skills.length} skills y ${archivos.length} archivos en orden`);
