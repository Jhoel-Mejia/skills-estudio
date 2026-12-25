#!/usr/bin/env node
// Señala las líneas de código donde suelen esconderse los fallos más dañinos. Son pistas para leer, no hallazgos.
// Solo lee archivos de la carpeta: sin red ni cambios, y muestra archivo y línea, nunca el contenido.
// Uso: node pistas.mjs <carpeta>      (Node 18 o más)
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.argv[2] || '.');
if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) { console.error('Di la carpeta del proyecto'); process.exit(2); }
const SKIP = /^(node_modules|\.git|\.next|\.nuxt|\.astro|\.svelte-kit|\.wrangler|\.vercel|\.cache|dist|build|out|coverage|vendor|__pycache__|\.venv|venv|\.claude|\.agents|\.codex)$/;
const CODE = /\.(m?[jt]sx?|cjs|vue|svelte|astro|py|php|rb|go|sql|rules)$/i, TEST = /(\.|_)(test|spec)\.|(^|\/)(__tests__|tests?|fixtures|mocks?)\//i;
const files = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isSymbolicLink() || SKIP.test(e.name)) continue;
    const f = path.join(dir, e.name), rel = path.relative(root, f).split(path.sep).join('/');
    if (e.isDirectory()) walk(f);
    else if (CODE.test(e.name) && !TEST.test(rel) && !/\.min\./.test(e.name) && fs.statSync(f).size < 1e6) files.push([rel, fs.readFileSync(f, 'utf8')]);
  }
})(root);

const leads = new Map();
const add = (what, rel, text, index) => {
  const list = leads.get(what) || leads.set(what, []).get(what), where = `${rel}:${text.slice(0, index).split('\n').length}`;
  if (!list.includes(where)) list.push(where);
};
const each = (what, rel, text, pattern) => { for (const m of text.matchAll(pattern)) add(what, rel, text, m.index); };

const ASK = {
  owner: 'Busca un registro por el id que le llega y no menciona quién lo pide. ¿Veo lo de otra persona si cambio el número?',
  price: 'Toma un precio, total o descuento de lo que manda el navegador. ¿Puedo pagar $1 por algo de $100?',
  webhook: 'Recibe avisos y no se ve que compruebe la firma. ¿Puedo mandar un «pago recibido» falso?',
  files: 'Deja archivos abiertos a quien tenga el enlace. ¿Hay alguno privado: carnets, facturas, fotos de personas?',
  excess: 'Pide registros enteros. ¿La respuesta lleva correos, teléfonos o direcciones que la pantalla no enseña?',
  mass: 'Guarda lo que mande el navegador. ¿Puedo añadir «rol: admin» o cambiar el dueño?',
  rules: 'Una regla de la base de datos deja pasar a todos. ¿Esa tabla o archivo es público a propósito?',
  norules: 'Una tabla sin reglas por fila. ¿Cualquiera la lee con la clave pública?',
  html: 'Escribe HTML sin escaparlo. ¿Puede llevar texto de un usuario?',
  query: 'Arma una consulta o un comando pegando texto. ¿Algún trozo viene de afuera?',
  redirect: 'Manda a la persona a una dirección que llega de afuera. ¿Sirve para llevarla a una web falsa?',
  cors: 'Deja que cualquier web lea sus respuestas. ¿Devuelve algo que no sea público?',
};
const SERVER = /(^|\/)(api|server|servidor|functions|routes?|controllers?|actions?|workers?|backend|handlers?|webhooks?)(\/|\.|-)|(^|\/)\+?(server|route|worker|actions?)\.[mc]?[jt]s$/i;
const USES_REQUEST = /\breq(uest)?\.(body|query|params|json|formData)|\bparams\b|['"]use server['"]|\$_(GET|POST|REQUEST)|request\.(form|args|get_json|POST|GET)\b/;

for (const [rel, text] of files) {
  if (/\.sql$/i.test(rel)) continue;
  const server = SERVER.test(rel) || USES_REQUEST.test(text);
  if (server) {
    // 1. Un registro buscado por el id que llega, en un archivo que no menciona quién lo pide
    if (!/\b(user_?id|owner(_?id)?|session|auth\w*|current_?user|getUser|account_?id|tenant\w*|org(anization)?_?id|usuario\w*|sesion|due[nñ]o)\b/i.test(text))
      each(ASK.owner, rel, text, /\b(params|query|body|searchParams\.get\(['"])\.?\w*id\b|\$_(GET|POST|REQUEST)\[['"]\w*id['"]\]|\.eq\(\s*['"]id['"]|\bwhere\s*:\s*\{\s*id\b|\bWHERE\s+id\s*=/gi);
    // 2. Dinero que viene del navegador
    each(ASK.price, rel, text, /\b(body|req\.body|data|input|payload|formData\.get\(['"])\.?(price|amount|total|unit_amount|discount|precio|monto|importe|descuento)\b/gi);
    each(ASK.price, rel, text, /\{[^{}\n]*\b(price|amount|total|discount|precio|monto|importe|descuento)\b[^{}\n]*\}\s*=\s*(await\s+)?(req|request|c\.req|ctx\.request|event)\b/gi);
    // 5. Registros enteros que quizá salen tal cual
    each(ASK.excess, rel, text, /\.select\(\s*(['"`]\s*\*[^'"`]*['"`])?\s*\)|\bSELECT\s+(\w+\.)?\*\s+FROM\b/gi);
    each(ASK.excess, rel, text, /\b(json|send)\(\s*(user|users|customer|customers|account|profile|usuario|usuarios|cliente|clientes)\s*[),]/gi);
    // Todo lo que manda el navegador entra al registro
    each(ASK.mass, rel, text, /\b(update|insert|create|upsert|assign)\w*\([^;]{0,80}\.\.\.\s*(req\.body|body|data|input|payload)\b|\b(update|insert|create|upsert)\w*\(\s*(req\.body|await\s+req(uest)?\.json\(\))/gi);
    each(ASK.redirect, rel, text, /\bredirect\w*\([^)\n]{0,60}\b(searchParams|query|params|body)\b/gi);
  }
  // 3. Avisos de pago sin comprobar la firma
  if (/webhook/i.test(rel) || /['"`][^'"`\n]*\/webhooks?\b[^'"`\n]*['"`]\s*,\s*(async\b|\(|function)/i.test(text))
    if (!/constructEvent|signature|firma|hmac|createHmac|timingSafeEqual|svix|x-hub|unwrap\(|verif(y|ied|ica)\w*\(/i.test(text)) add(ASK.webhook, rel, text, Math.max(0, text.search(/webhook/i)));
  // 4. Archivos que abre cualquiera con el enlace
  each(ASK.files, rel, text, /createBucket\([^;]{0,120}public\s*:\s*true|\.getPublicUrl\(|['"]?ACL['"]?\s*[:=]\s*['"]public-read|access\s*:\s*['"]public['"]|\.makePublic\(/gi);
  each(ASK.html, rel, text, /dangerouslySetInnerHTML|\bv-html\b|\.innerHTML\s*\+?=(?!\s*(['"`])[^$'"`]*\1\s*;?\s*$)|\bset:html\b|\{@html\b|\|\s*safe\b/gim);
  each(ASK.query, rel, text, /(query|execute|raw|\$queryRawUnsafe|\$executeRawUnsafe|prepare)\(\s*(`[^`]*\$\{|['"][^'"\n]*['"]\s*\+|f['"])|\b(exec|execSync)\(\s*`[^`]*\$\{/gi);
  each(ASK.cors, rel, text, /access-control-allow-origin['"]?\s*[,:=]\s*['"]\*['"]|\borigin\s*:\s*(true|['"]\*['"])/gi);
  if (/\.rules$/i.test(rel)) each(ASK.rules, rel, text, /allow\s+[\w,\s]+:\s*if\s+true/gi);
}

// Reglas de la base de datos: se leen todos los .sql juntos, porque una migración completa a otra
const sql = files.filter(([rel]) => /\.sql$/i.test(rel)), all = sql.map(([, t]) => t.replace(/--.*$/gm, '')).join('\n');
if (/row level security|storage\.buckets|auth\.uid\(\)/i.test(all) || files.some(([, t]) => /@supabase\/|supabase\.co\b/.test(t))) for (const [rel, text] of sql) for (const m of text.matchAll(/create\s+table\s+(?:if\s+not\s+exists\s+)?(?:"?public"?\.)?"?(\w+)"?\s*\(/gi))
  if (!new RegExp(`alter\\s+table\\s+(?:if\\s+exists\\s+)?(?:only\\s+)?(?:"?public"?\\.)?"?${m[1]}"?\\s+(?:force\\s+|enable\\s+)+row\\s+level\\s+security`, 'i').test(all)) add(ASK.norules, `${rel} (${m[1]})`, text, m.index);
for (const [rel, text] of sql) {
  each(ASK.rules, rel, text, /(using|with\s+check)\s*\(\s*\(?\s*true\s*\)?\s*\)/gi);
  each(ASK.files, rel, text, /insert\s+into\s+storage\.buckets[^;]*\btrue\b/gi);
}

console.log(`${root} · ${files.length} archivos de código leídos`);
let total = 0;
for (const what of Object.values(ASK)) {
  const list = leads.get(what);
  if (!list) continue;
  total += list.length;
  console.log(`\n${what} (${list.length})`);
  for (const w of list.slice(0, 12)) console.log('    ' + w);
  if (list.length > 12) console.log(`    y # más`.replace('#', list.length - 12));
}
console.log(total ? `\n${total} pistas. Abre cada una y sigue el dato. Que no haya pistas no quiere decir que no haya fallos: solo conoce formas comunes.` : '\nSin pistas. Eso no quiere decir que no haya fallos: solo conoce formas comunes, y los permisos se leen.');
