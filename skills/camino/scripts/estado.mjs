#!/usr/bin/env node
// En qué parada está un proyecto y si muestra señales de desvío. Solo lee: no cambia, instala ni envía nada.
// Uso: node estado.mjs [carpeta]      (Node 18 o más; git es opcional)
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const raiz = path.resolve(process.argv[2] || '.');
if (!fs.existsSync(raiz) || !fs.statSync(raiz).isDirectory()) { console.error(`No existe la carpeta: ${raiz}`); process.exit(2); }

const en = (...p) => path.join(raiz, ...p);
const primero = lista => lista.find(f => fs.existsSync(en(f)));
const lee = f => f ? fs.readFileSync(en(f), 'utf8') : '';
const cuenta = (texto, patron) => (texto.match(patron) || []).length;
const cuantos = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
const git = (...a) => { const r = spawnSync('git', ['-C', raiz, '-c', 'core.quotepath=off', ...a], { encoding: 'utf8', maxBuffer: 3e7 }); return r.status === 0 ? r.stdout.trim() : null; };

// Archivos del proyecto, sin lo que se genera ni lo instalado
const SALTAR = /^(node_modules|\.git|\.next|\.nuxt|\.astro|\.svelte-kit|dist|build|out|coverage|vendor|target|\.venv|venv|__pycache__|\.claude|\.agents|\.codex|\.cursor)$/;
const CODIGO = /\.(html?|css|scss|m?[jt]sx?|vue|svelte|astro|py|php|rb|go|rs|java|kt|swift|dart|cs|sql)$/i;
const archivos = [];
(function anda(dir, hondo) {
  if (hondo > 8 || archivos.length > 20000) return;
  let hijos; try { hijos = fs.readdirSync(en(dir), { withFileTypes: true }); } catch { return; }
  for (const h of hijos) {
    const r = path.join(dir, h.name);
    if (h.isDirectory()) { if (!SALTAR.test(h.name)) anda(r, hondo + 1); } else if (h.isFile()) archivos.push(r);
  }
})('', 0);
const esCodigo = f => CODIGO.test(f) && !/^docs[\\/]/.test(f);
const codigo = archivos.filter(esCodigo);

// Documentos
const producto = primero(['docs/producto.md', 'docs/product.md', 'docs/PRD.md', 'PRD.md', 'docs/spec.md', 'SPEC.md']);
const carpetaAdr = primero(['docs/adr', 'docs/adrs', 'docs/decisiones', 'docs/decisions', 'adr']);
const adrs = carpetaAdr ? fs.readdirSync(en(carpetaAdr)).filter(f => /^\d+.*\.md$/i.test(f)) : [];
const agentes = primero(['AGENTS.md', 'CLAUDE.md']);
const diseno = primero(['docs/diseno.md', 'docs/diseño.md', 'docs/design.md', 'DESIGN.md']);
const guia = primero(['docs/guia-visual/index.html', 'docs/guia-visual.html']);
const componentes = primero(['src/components/ui', 'components/ui', 'app/components/ui', 'src/lib/components/ui', 'src/ui', 'src/components', 'components']);
const lanzamiento = primero(['LANZAMIENTO.md', 'docs/LANZAMIENTO.md']);
const relevo = primero(['docs/relevo.md', 'relevo.md']);
const tProducto = lee(producto), tAgentes = lee(agentes), tLanza = lee(lanzamiento);
const abiertas = cuenta(tProducto, /por decidir|\bTBD\b/gi) + cuenta(tProducto, /<[^>\n]*…>/g);

const ideaVacia = /<[^>\n]*…>/.test(tProducto.split('\n').slice(0, 4).join('\n'));

// Git
const hayGit = git('rev-parse', '--is-inside-work-tree') === 'true';
const commits = hayGit ? (git('log', '-10', '--relative', '--name-only', '--format=%x01%s', '--', '.') || '').split('\x01').filter(Boolean).map(c => { const [asunto, ...f] = c.split('\n').filter(Boolean); return { asunto, archivos: f }; }) : [];
const sinGuardar = hayGit ? (git('status', '--porcelain', '--', '.') || '').split('\n').filter(Boolean).length : 0;

// Paradas
const paradas = [
  ['Idea', producto ? ideaVacia ? 'medio' : 'si' : 'no', producto ? ideaVacia ? `${producto} sigue con la plantilla sin llenar` : `escrita en ${producto}` : 'no hay una frase escrita que diga para quién es y qué resuelve'],
  ['Documentos', producto && agentes && !abiertas ? 'si' : producto || adrs.length || agentes ? 'medio' : 'no',
    [producto ? abiertas ? `${producto}, con ${cuantos(abiertas, 'punto', 'puntos')} por decidir` : producto : 'falta docs/producto.md',
      adrs.length ? cuantos(adrs.length, 'decisión anotada', 'decisiones anotadas') : 'sin decisiones anotadas (ADR)', agentes ? `${agentes} con ${tAgentes.split('\n').length} líneas` : 'falta AGENTS.md'].join(' · ')],
  ['Diseño', diseno && (guia || componentes) ? 'si' : diseno || guia ? 'medio' : 'no',
    [diseno || 'falta docs/diseno.md', guia ? `guía visible en ${guia}` : 'sin guía para ver', componentes ? `componentes en ${componentes}` : 'sin carpeta de componentes'].join(' · ')],
  ['Construcción', codigo.length ? 'medio' : 'no', codigo.length ? `${cuantos(codigo.length, 'archivo', 'archivos')} de código${commits.length ? ` · último guardado: «${commits[0].asunto}»` : ''}` : 'todavía no hay código'],
  ['Lanzamiento', lanzamiento && !cuenta(tLanza, /^\s*[-*] \[ \]/gm) ? 'si' : lanzamiento ? 'medio' : 'no',
    lanzamiento ? `${lanzamiento}: ${cuantos(cuenta(tLanza, /^\s*[-*] \[ \]/gm), 'punto pendiente', 'puntos pendientes')}` : 'sin revisión de lanzamiento'],
];

// Señales
const avisos = [], avisa = (que, hacer) => avisos.push([que, hacer]);
if (relevo) avisa(`Hay un relevo sin retomar: ${relevo}`, 'léelo antes que nada y bórralo al retomarlo');
if (!hayGit) { if (codigo.length) avisa('El proyecto no usa git: no hay forma de volver a un punto bueno', 'iniciar git y guardar lo que hoy funciona'); }
else {
  const arreglos = commits.filter(c => /\b(fix(es|ed)?|bug|hotfix|arregl\w*|corrig\w*|correcci\w*|error(es)?)\b/i.test(c.asunto)).length;
  if (arreglos >= 5) avisa(`${arreglos} de los últimos ${commits.length} guardados son arreglos`, 'buscar la causa común antes de otro parche');
  const veces = {}; for (const c of commits) for (const f of new Set(c.archivos)) if (esCodigo(f)) veces[f] = (veces[f] || 0) + 1;
  const [f, n] = Object.entries(veces).sort((a, b) => b[1] - a[1])[0] || [];
  if (n >= 6) avisa(`${f} cambió en ${n} de los últimos ${commits.length} guardados`, 'mirar si es un arreglo que se repite o un archivo que hace demasiado');
  if (sinGuardar >= 25) avisa(`${sinGuardar} archivos sin guardar en git`, 'comprobar lo que funciona y guardarlo en partes');
  const claves = (git('ls-files', '--', '.') || '').split('\n').filter(x => /(^|\/)\.env(\.(?!example|sample|template|ejemplo)[\w-]+)?$/.test(x));
  if (claves.length) avisa(`Archivo de claves dentro de git: ${claves.join(', ')}`, 'urgente: usar revision-seguridad; las claves de ahí se cambian');
  if (producto) {
    const ultimo = git('log', '-1', '--format=%H', '--', 'docs', producto);
    const despues = ultimo ? (git('log', '--format=%x01', '--relative', '--name-only', `${ultimo}..HEAD`, '--', '.') || '').split('\x01').filter(c => c.split('\n').some(esCodigo)).length : 0;
    if (despues >= 15) avisa(`${despues} guardados con código desde que se tocaron los documentos`, 'comparar docs/ con lo que hay y ponerlos al día');
  }
}
if (codigo.length > 5 && !producto) avisa('Hay código y ningún documento dice qué se construye', 'diagnostico-proyecto para saber qué hay; luego documentar-proyecto');
if (tAgentes.split('\n').length > 200) avisa(`${agentes} pasa de 200 líneas`, 'mover el detalle a docs/ y dejar solo el índice');
if (agentes === 'AGENTS.md' && fs.existsSync(en('CLAUDE.md')) && !/@AGENTS\.md/.test(lee('CLAUDE.md'))) avisa('CLAUDE.md no apunta a AGENTS.md: puede haber dos versiones de las reglas', 'dejar en CLAUDE.md solo «@AGENTS.md»');
const rotas = [...new Set([...tAgentes.matchAll(/`((?:[\w.-]+\/)+[\w.-]+\.\w+)`|\]\((?!https?:|#|mailto:)([^)\s#]+)/g)].map(m => m[1] || m[2]))].filter(r => !fs.existsSync(en(r)));
if (rotas.length) avisa(`${agentes} nombra archivos que no encuentro: ${rotas.slice(0, 4).join(', ')}${rotas.length > 4 ? '…' : ''}`, 'corregir la ruta o quitar la línea; si es un atajo que el propio archivo explica, está bien');

// Salida
const signo = { si: '✓', medio: '◐', no: '·' };
console.log(`\n${path.basename(raiz)}\n`);
for (const [n, e, d] of paradas) console.log(`  ${signo[e]} ${n.padEnd(13)} ${d}`);
console.log(avisos.length ? '\nSeñales de desvío' : '\nSin señales de desvío en los archivos.');
for (const [q, h] of avisos) console.log(`  ! ${q}\n    → ${h}`);
const falta = paradas.find(p => p[1] !== 'si');
console.log(`\nPrimera parada sin cerrar: ${falta ? falta[0] : 'ninguna; toca la siguiente fase'}`);
if (producto && agentes && !/cómo trabajamos/i.test(tAgentes)) console.log(`Falta en ${agentes} el bloque «Cómo trabajamos» (assets/bloque-agents.md).`);
console.log('✓ hay prueba   ◐ a medias   · falta. Esto mira archivos: si lo escrito es bueno, hay que leerlo.\n');
