// Revisión de Google: qué oculta una web, qué la frena y qué está bien. Solo lee: no envía formularios ni cambia archivos.
// Uso: node web.mjs <carpeta | archivo.html | https://…> [--max 40] [--sin-navegador]
//   Carpeta: la sirve en este equipo y revisa también las páginas que nadie enlaza. Dirección: recorre el sitio publicado desde esa página.
//   El navegador compara lo que hay antes y después de JavaScript. Si falta: npm i --prefix /tmp/npmx puppeteer-core
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path'; import http from 'node:http'; import { parseArgs } from 'node:util'

const { values: op, positionals: [entrada] } = parseArgs({ allowPositionals: true, options: { max: { type: 'string', default: '40' }, 'sin-navegador': { type: 'boolean' } } })
if (!entrada) { console.error('Di qué revisar: una carpeta, un archivo .html o una dirección https://…'); process.exit(1) }
const MAX = +op.max, enLinea = /^https?:/.test(entrada), SALTA = /^(node_modules|dist|arte|referencia|pruebas|tests?|coverage|\..*)$/
const TIPOS = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', mjs: 'text/javascript', json: 'application/json', svg: 'image/svg+xml', xml: 'application/xml', txt: 'text/plain; charset=utf-8', webp: 'image/webp', avif: 'image/avif', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', ico: 'image/x-icon', woff2: 'font/woff2', mp4: 'video/mp4', glb: 'model/gltf-binary' }

const hallazgos = [], bien = []
const anota = (nivel, que, donde = '') => { const h = hallazgos.find(x => x.nivel === nivel && x.que === que); if (!h) hallazgos.push({ nivel, que, donde: donde ? [donde] : [] }); else if (donde && !h.donde.includes(donde)) h.donde.push(donde) }
const OCULTA = 'OCULTA', ARREGLAR = 'ARREGLAR', MEJORAR = 'MEJORAR'

// ── De dónde se lee
let base, sueltas = [], servidor
if (enLinea) base = new URL(entrada)
else {
  const abs = path.resolve(entrada); if (!fs.existsSync(abs)) { console.error('No existe ' + abs); process.exit(1) }
  const esArchivo = fs.statSync(abs).isFile(), raiz = esArchivo ? path.dirname(abs) : abs
  if (!esArchivo) (function busca(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { if (SALTA.test(e.name)) continue; const f = path.join(d, e.name); if (e.isDirectory()) busca(f); else if (/\.html?$/.test(e.name)) sueltas.push('/' + path.relative(raiz, f).split(path.sep).join('/')) } })(raiz)
  servidor = await new Promise(r => { const s = http.createServer((q, res) => {
    let f = path.join(raiz, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (f.startsWith(raiz) && fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html')
    if (!f.startsWith(raiz) || !fs.existsSync(f)) return res.writeHead(404).end()
    res.writeHead(200, { 'content-type': TIPOS[path.extname(f).slice(1).toLowerCase()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res)
  }).listen(0, '127.0.0.1', () => r(s)) })
  const inicio = esArchivo ? '/' + path.basename(abs) : sueltas.includes('/index.html') ? '/' : sueltas.sort((a, b) => a.split('/').length - b.split('/').length)[0]
  if (!inicio) { console.error('No hay páginas .html en ' + abs + '. Si es un proyecto con React, Astro o similar, compílalo o pasa su dirección publicada.'); process.exit(1) }
  base = new URL(inicio, `http://127.0.0.1:${servidor.address().port}`)
}
const mismo = u => u.origin === base.origin, corto = u => enLinea ? new URL(u).pathname + new URL(u).search : decodeURI(new URL(u).pathname)
const pide = async (u, manual) => { for (let i = 0; ; i++) try { const r = await fetch(u, { redirect: manual ? 'manual' : 'follow', headers: { 'user-agent': 'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Mobile Safari/537.36 revision-web' }, signal: AbortSignal.timeout(20000) }); return r } catch (e) { if (i) return { status: 0, ok: false, headers: new Headers(), url: String(u), text: async () => '', error: e.cause?.code || e.name } } }
const suelta = r => r.body?.cancel?.().catch(() => {})

// ── Leer el HTML
const atributos = t => Object.fromEntries([...t.matchAll(/([\w:@.-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g)].slice(1).map(m => [m[1].toLowerCase(), limpia(m[2] ?? m[3] ?? m[4] ?? '')]))
const limpia = s => s.replace(/&(amp|quot|lt|gt|nbsp|#39|apos);/g, (_, e) => ({ amp: '&', quot: '"', lt: '<', gt: '>', nbsp: ' ', '#39': "'", apos: "'" })[e])
const palabras = s => (s.match(/[\p{L}\p{N}]{2,}/gu) || []).length
function lee(html) {
  const h = html.replace(/<!--[\s\S]*?-->/g, ''), ld = [...h.matchAll(/<script\b[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1])
  const s = h.replace(/<(script|style|template|svg)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, ' '), et = n => [...s.matchAll(new RegExp(`<${n}\\b(?:"[^"]*"|'[^']*'|[^>"'])*>`, 'gi'))].map(m => atributos(m[0]))
  const metas = et('meta'), meta = n => metas.find(m => (m.name || m.property || '').toLowerCase() === n)?.content, links = et('link')
  const texto = limpia(s.replace(/<(head|noscript)\b[\s\S]*?<\/\1\s*>/gi, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ')
  return { titulo: limpia(s.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] || '').replace(/\s+/g, ' ').trim(), desc: meta('description')?.trim(), robots: [meta('robots'), meta('googlebot')].filter(Boolean).join(','), viewport: meta('viewport'), og: { titulo: meta('og:title'), imagen: meta('og:image') },
    lang: et('html')[0]?.lang, canon: links.filter(l => /\bcanonical\b/i.test(l.rel || '')).map(l => l.href), icono: links.some(l => /icon/i.test(l.rel || '')), h1: [...s.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map(m => limpia(m[1].replace(/<img\b[^>]*?\balt\s*=\s*"([^"]*)"[^>]*>/gi, ' $1 ').replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim()),
    enlaces: et('a'), imgs: et('img'), ids: new Set([...s.matchAll(/\s(?:id|name)\s*=\s*["']?([^"'\s>]+)/gi)].map(m => m[1])), ld, texto, n: palabras(texto), refresco: metas.some(m => /refresh/i.test(m['http-equiv'] || '') && /url=/i.test(m.content || '')), http: [...s.matchAll(/\b(?:src|srcset|poster)\s*=\s*["']http:\/\/(?!127\.|localhost)[^"']+/gi)].length, frames: et('iframe').length }
}

// ── robots.txt según Google: manda la regla más larga; en empate, permitir
function reglas(txt) {
  const g = []; let ag = [], abierto = false
  for (const l of txt.split(/\r?\n/)) { const m = l.replace(/#.*/, '').match(/^\s*([\w-]+)\s*:\s*(.*?)\s*$/); if (!m) continue; const k = m[1].toLowerCase()
    if (k === 'user-agent') { if (!abierto) ag = []; ag.push(m[2].toLowerCase()); abierto = true } else if (k === 'allow' || k === 'disallow') { abierto = false; g.push({ ag, si: k === 'allow', r: m[2] }) } }
  const mias = g.some(x => x.ag.includes('googlebot')) ? g.filter(x => x.ag.includes('googlebot')) : g.filter(x => x.ag.includes('*'))
  return ruta => { const c = mias.filter(x => x.r && new RegExp('^' + x.r.replace(/[.+?^{}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\\?\$$/, '$')).test(ruta)).sort((a, b) => b.r.length - a.r.length || b.si - a.si); return !c.length || c[0].si }
}
const rob = await pide(new URL('/robots.txt', base)), robTxt = rob.ok && !/html/.test(rob.headers.get('content-type') || '') ? await rob.text() : ''
if (!robTxt) suelta(rob)
const permitido = reglas(robTxt)
if (enLinea && rob.status >= 500) anota(OCULTA, `robots.txt responde ${rob.status}. Google deja de recorrer el sitio mientras falle`)
if (robTxt) bien.push('robots.txt existe'); else anota(MEJORAR, 'No hay robots.txt. No es obligatorio; sirve para decir dónde está el sitemap')

// ── Sitemap
const delMapa = new Set(), mapas = [...robTxt.matchAll(/^\s*sitemap\s*:\s*(\S+)/gim)].map(m => m[1])
const abreMapa = async (u, nivel = 0) => { let d; try { d = new URL(u, base) } catch { return false } if (!enLinea) d = new URL(d.pathname, base); const r = await pide(d); if (!r.ok) { suelta(r); return false } const t = await r.text(); if (!/<(urlset|sitemapindex)\b/.test(t)) return false
  const locs = [...t.matchAll(/<loc>\s*([\s\S]*?)\s*<\/loc>/g)].map(m => limpia(m[1])); if (/<sitemapindex\b/.test(t)) { if (!nivel) for (const l of locs.slice(0, 10)) await abreMapa(l, 1) } else locs.forEach(l => delMapa.add(l)); return true }
let hayMapa = false; for (const m of mapas.length ? mapas : ['/sitemap.xml']) hayMapa = await abreMapa(m) || hayMapa
if (!hayMapa) anota(mapas.length ? ARREGLAR : MEJORAR, mapas.length ? 'robots.txt anuncia un sitemap que no abre' : 'No hay sitemap.xml. Una sola página se encuentra igual; con varias, conviene')
else bien.push(`sitemap con ${delMapa.size} direcciones`)

// ── Recorrer
const paginas = new Map(), enlaces = new Map(), cola = [base.href], norma = u => { const x = new URL(u); x.hash = ''; if (!enLinea && /\/index\.html$/.test(x.pathname)) x.pathname = x.pathname.replace(/index\.html$/, ''); return x.href }
const semilla = new Set([...[...delMapa].flatMap(u => { try { const x = new URL(u); if (!enLinea) return [new URL(x.pathname, base).href]; if (!mismo(x)) { anota(ARREGLAR, 'El sitemap lista direcciones de otro dominio', u); return [] } return [x.href] } catch { anota(ARREGLAR, 'El sitemap tiene una dirección que no es válida', u); return [] } }), ...sueltas.map(s => new URL(encodeURI(s), base).href)].map(norma))
let recorridas = 0, terminoCola = false
for (;;) {
  if (!cola.length) { if (terminoCola) break; terminoCola = true; for (const s of semilla) if (!paginas.has(s)) cola.push(s); if (!cola.length) break }
  const u = norma(cola.shift()); if (paginas.has(u)) continue; if (recorridas >= MAX) break; paginas.set(u, null)
  const r = await pide(u), tipo = r.headers.get('content-type') || ''; if (r.ok && !/html/.test(tipo)) { suelta(r); paginas.delete(u); enlaces.set(u, { ...enlaces.get(u), estado: r.status, visto: true }); continue }
  recorridas++; const html = await r.text(), p = { u, estado: r.status, final: norma(r.url || u), cabecera: r.headers.get('x-robots-tag') || '', peso: Buffer.byteLength(html), suelta: terminoCola && u !== norma(base), error: r.error, ...lee(html) }; paginas.set(u, p)
  if (p.final !== u) { if (new URL(p.final).origin !== base.origin) { if (u === norma(base.href)) { console.log(`La dirección lleva a ${p.final}. Revisa esa.`); process.exit(0) } continue } if (paginas.get(p.final)) { p.repetida = true; continue } paginas.set(p.final, p) }
  if (!r.ok) continue
  for (const a of p.enlaces) { if (!a.href || /^(mailto|tel|sms|whatsapp|javascript|data|blob):/i.test(a.href)) continue; let d; try { d = new URL(a.href, p.final) } catch { anota(ARREGLAR, 'Un enlace tiene una dirección que no es válida', corto(u) + ' → ' + a.href); continue }
    if (!mismo(d)) continue; const x = norma(d); if (!enlaces.has(x)) enlaces.set(x, { desde: corto(u) }); if (!terminoCola && !paginas.has(x)) cola.push(x) }
}
const vistas = [...new Set([...paginas.values()].filter(Boolean))].filter(p => !p.repetida), buenas = vistas.filter(p => p.estado >= 200 && p.estado < 300), solo404 = p => /\/404(\.html)?$/.test(new URL(p.u).pathname)
if (!buenas.length) { console.log(`No se pudo abrir ninguna página: ${vistas.map(p => corto(p.u) + ' ' + (p.estado || p.error)).join(', ')}\nGoogle ve lo mismo. Eso va primero.`); servidor?.close(); process.exit(0) }
let publicas = buenas.filter(p => !solo404(p))

// ── Por página
for (const p of vistas) if (!(p.estado >= 200 && p.estado < 300)) anota(p.estado === 404 || p.estado === 410 ? ARREGLAR : OCULTA, p.estado === 404 ? 'Un enlace propio o el sitemap lleva a una página que no existe' : `La página responde ${p.estado || p.error} en lugar de abrirse`, corto(p.u) + (enlaces.get(p.u)?.desde ? ' (desde ' + enlaces.get(p.u).desde + ')' : ''))
const relleno = /\[(?:falta|tu |tú |nombre|direcci|tel[eé]fono|precio|correo|horario|ciudad|whatsapp|dato)[^\]]{0,60}\]|lorem ipsum|\btudominio\b|\bejemplo\.com\b|\bexample\.com\b/i, genericos = /^(inicio|home|index|p[aá]gina|document|untitled|vite app|vite \+ react|react app|mi sitio|web)$/i
for (const p of publicas) {
  const d = corto(p.u), canon = p.canon[0]
  if (/noindex|\bnone\b/i.test(p.robots)) anota(OCULTA, 'La página pide a Google que no la muestre (meta «noindex»). Correcto solo si es privada', d)
  if (/noindex|\bnone\b/i.test(p.cabecera)) anota(OCULTA, 'El servidor pide a Google que no la muestre (cabecera X-Robots-Tag). Correcto solo si es privada', d)
  if (!permitido(new URL(p.u).pathname + new URL(p.u).search)) anota(OCULTA, 'robots.txt no deja que Google entre', d)
  if (/noindex|\bnone\b/i.test(p.robots + ',' + p.cabecera) && p.u !== norma(base.href)) { p.oculta = true; p.sinDestino = []; continue } // privada a propósito: lo demás no le importa a Google
  if (p.peso > 2 * 1024 * 1024) anota(OCULTA, `El HTML pesa más de 2 MB y Google solo lee los primeros 2`, d)
  if (p.refresco) anota(ARREGLAR, 'La página manda a otra con «refresh». Usa una redirección del servidor (301)', d)
  if (p.canon.length > 1) anota(ARREGLAR, 'Hay más de una dirección oficial (canonical) en la misma página', d)
  if (canon && !/\[/.test(canon)) { let c; try { c = new URL(canon, p.final) } catch {} if (!c) anota(ARREGLAR, 'La dirección oficial (canonical) no es válida', d + ' → ' + canon); else if (enLinea ? norma(c) !== norma(p.final) : norma(new URL(c.pathname, base)) !== norma(p.final)) anota(OCULTA, 'La página dice que su versión oficial es otra, y Google mostrará esa. Correcto solo si es una copia', d + ' → ' + canon); else if (!/^https?:/.test(canon)) anota(MEJORAR, 'La dirección oficial (canonical) conviene escribirla completa, con https://', d) } else if (!canon) anota(MEJORAR, 'Falta la dirección oficial de la página (canonical)', d)
  if (!p.titulo) anota(ARREGLAR, 'Falta el título (<title>)', d); else if (genericos.test(p.titulo)) anota(ARREGLAR, 'El título no dice de qué trata', d + ' «' + p.titulo + '»'); else if (p.titulo.length > 65) anota(MEJORAR, 'El título es largo y Google puede cortarlo (orientación: unos 60 caracteres)', `${d} (${p.titulo.length})`)
  if (!p.desc) anota(ARREGLAR, 'Falta la descripción que suele salir bajo el título', d); else if (p.desc.length > 165) anota(MEJORAR, 'La descripción es larga y puede salir cortada', `${d} (${p.desc.length})`)
  if (!p.lang) anota(MEJORAR, 'Falta el idioma en <html lang="es">', d)
  if (!p.viewport || !/width\s*=\s*device-width/.test(p.viewport)) anota(ARREGLAR, 'La página no está preparada para celular (falta viewport)', d)
  const sinAlt = p.imgs.filter(i => i.alt === undefined && !/hidden|presentation|none/.test((i['aria-hidden'] === 'true' ? 'hidden' : '') + (i.role || ''))).length; if (sinAlt) anota(ARREGLAR, 'Hay fotos sin texto alternativo (alt)', `${d} (${sinAlt} de ${p.imgs.length})`)
  if (!p.og.imagen) anota(MEJORAR, 'Sin imagen para cuando la compartan por WhatsApp o redes (og:image)', d); else if (!/^https?:/.test(p.og.imagen)) anota(ARREGLAR, 'La imagen para compartir necesita la dirección completa, con https://', d)
  if (p.http) anota(ARREGLAR, 'Carga archivos por http:// y el navegador los puede bloquear', `${d} (${p.http})`)
  const f = p.texto.match(relleno); if (f) anota(ARREGLAR, 'Quedó texto de relleno a la vista', `${d} «${f[0].slice(0, 50)}»`)
  const muertos = p.enlaces.filter(a => a.href === '#' || /^javascript:/i.test(a.href || '')).length, sinDestino = p.enlaces.filter(a => /^#./.test(a.href || '') && !/^#(top|!|\/)/.test(a.href) && !p.ids.has(decodeURIComponent(a.href.slice(1)))); if (muertos) anota(ARREGLAR, 'Hay enlaces que no llevan a ninguna parte (href="#")', `${d} (${muertos})`)
  const hueco = [p.titulo, p.desc, canon, p.og.titulo, p.og.imagen].find(x => /\[[^\]]+\]/.test(x || '')); if (hueco) anota(ARREGLAR, 'Queda un hueco por llenar en los datos que lee Google', `${d} «${hueco.slice(0, 60)}»`)
  p.sinDestino = sinDestino.map(a => a.href)
  if (p.enlaces.some(a => /^#\//.test(a.href || ''))) anota(OCULTA, 'Las secciones se abren con «#/…» y Google las ve como una sola página', d)
  if (!p.icono) p.sinIcono = true
  for (const t of p.ld) datos(t, d)
  if (p.suelta) anota(enLinea ? MEJORAR : ARREGLAR, 'Ninguna otra página enlaza a esta: a Google le cuesta encontrarla', d)
}
function datos(t, d) { let j; try { j = JSON.parse(t) } catch { return anota(ARREGLAR, 'Los datos para Google (JSON-LD) tienen un error y se ignoran', d) }
  const nodos = []; (function baja(x) { if (Array.isArray(x)) x.forEach(baja); else if (x && typeof x === 'object') { if (x['@type']) nodos.push(x); Object.values(x).forEach(baja) } })(j); const tipos = nodos.flatMap(n => n['@type']); bien.push(`datos para Google en ${d}: ${[...new Set(tipos)].join(', ')}`)
  for (const n of nodos) if (n.address && !n.name) anota(ARREGLAR, 'Los datos del negocio no llevan nombre', d)
  if (nodos.some(n => n.aggregateRating && /Business|Organization|Store|Restaurant|Cafe|Bakery|Salon|Clinic|Dentist/i.test([n['@type']].flat().join()))) anota(ARREGLAR, 'El negocio se pone estrellas a sí mismo en los datos para Google. Google no las acepta de la propia empresa', d) }
const ocultas = publicas.filter(p => p.oculta).length; publicas = publicas.filter(p => !p.oculta)
for (const [campo, que] of [['titulo', 'Varias páginas comparten el mismo título'], ['desc', 'Varias páginas comparten la misma descripción']]) { const g = Map.groupBy(publicas.filter(p => p[campo]), p => p[campo]); for (const [t, l] of g) if (l.length > 1) anota(ARREGLAR, que, `«${t.slice(0, 50)}»: ${l.map(p => corto(p.u)).slice(0, 5).join(', ')}`) }

// ── Enlaces a archivos propios y las que quedaron fuera del límite
const porVer = [...enlaces].filter(([u, e]) => !paginas.has(u) && !e.visto).slice(0, 150)
await Promise.all(Array.from({ length: 6 }, async () => { for (let x; (x = porVer.pop());) { const r = await pide(x[0]); suelta(r); if (!r.ok) anota(ARREGLAR, 'Un enlace propio está roto', `${corto(x[0])} ${r.status || r.error} (desde ${x[1].desde})`) } }))
for (const p of publicas) if (URL.canParse(p.og.imagen || '') && (enLinea ? mismo(new URL(p.og.imagen)) : true)) { const o = enLinea ? p.og.imagen : new URL(new URL(p.og.imagen).pathname, base), r = await pide(o); suelta(r); if (!r.ok) anota(enLinea ? ARREGLAR : MEJORAR, enLinea ? 'La imagen para compartir no abre' : 'No encuentro en la carpeta la imagen para compartir', corto(p.u)); break }

// ── El sitio entero
const nada = await pide(new URL('/pagina-que-no-existe-' + Math.random().toString(36).slice(2, 9), base)); suelta(nada)
if (enLinea) {
  if (nada.ok) anota(ARREGLAR, 'Una dirección inventada responde «todo bien» (200). Debe responder 404, o Google guardará páginas vacías'); else if ([404, 410].includes(nada.status)) bien.push('lo que no existe responde ' + nada.status)
  if (base.protocol !== 'https:') anota(OCULTA, 'La web abre sin https'); else { const h = await pide(new URL(base.href.replace('https:', 'http:')), true); suelta(h); if (h.status >= 300 && h.status < 400 && /^https:/.test(new URL(h.headers.get('location') || '', base).href)) bien.push('http pasa a https'); else if (h.status) anota(ARREGLAR, `La versión http:// responde ${h.status} en lugar de pasar a https`) }
  const partes = base.hostname.split('.'), prestado = /\.(workers|pages|vercel|netlify|github|web|onrender|surge)\.(dev|app|io|com|sh)$/.test(base.hostname) || /\.(wixsite|webflow|framer|lovable|myshopify)\.\w+$/.test(base.hostname)
  if (prestado) anota(ARREGLAR, 'Usa una dirección prestada del hosting. Google puede mostrarla, pero lo que ganes ahí se pierde al cambiar a tu dominio', base.hostname)
  else if (base.pathname === '/' && (partes[0] === 'www' || partes.length <= 3)) { const otro = new URL(base.href); otro.hostname = partes[0] === 'www' ? partes.slice(1).join('.') : 'www.' + base.hostname; const r = await pide(otro, true); suelta(r); if (r.status >= 200 && r.status < 300) anota(ARREGLAR, 'La web abre igual con www y sin www. Elige una y que la otra lleve a ella', otro.hostname); else if (r.status >= 300 && r.status < 400) bien.push('www y sin www van al mismo sitio'); else if (partes.length === 2 || partes[0] === 'www') anota(MEJORAR, 'No abre con la otra forma (con o sin www); hay quien la escribe así', otro.hostname) }
} else if (!sueltas.some(s => /\/404\.html$/.test(s)) && sueltas.length) anota(MEJORAR, 'No hay página 404 propia')
for (const u of delMapa) { let p; try { p = paginas.get(norma(enLinea ? u : new URL(new URL(u).pathname, base))) } catch {} if (p && (/noindex/i.test(p.robots + p.cabecera) || (enLinea && p.final !== norma(u)))) anota(ARREGLAR, 'El sitemap incluye páginas ocultas o que llevan a otra', corto(p.u)) }
if (hayMapa) for (const p of publicas) if (![...delMapa].some(u => { try { return norma(new URL(new URL(u).pathname, base)) === norma(new URL(new URL(p.u).pathname, base)) } catch { return false } }) && !/noindex/i.test(p.robots + p.cabecera)) anota(MEJORAR, 'Hay páginas que no están en el sitemap', corto(p.u))

// ── Con navegador: lo que se ve cuando corre JavaScript
let pp; if (!op['sin-navegador']) try { pp = createRequire(import.meta.url)(process.env.PUPPETEER || '/tmp/npmx/node_modules/puppeteer-core') } catch { console.log('Sin navegador de prueba: no se comparó la página con y sin JavaScript. Para tenerlo: npm i --prefix /tmp/npmx puppeteer-core\n') }
if (pp) {
  const chrome = process.env.CHROME || ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(f => fs.existsSync(f))
  const b = chrome && await pp.launch({ executablePath: chrome, headless: true, args: ['--no-first-run', '--disable-dev-shm-usage'] }).catch(e => { console.log('El navegador no abrió: ' + e.message.split('\n')[0] + '\n') })
  if (b) try { for (const p of publicas.slice(0, 8)) { const d = corto(p.u), q = await b.newPage(), errores = []; q.on('pageerror', e => errores.push(e.message.split('\n')[0].slice(0, 110))); await q.setViewport({ width: 390, height: 780, isMobile: true, hasTouch: true })
    try { await q.goto(p.u, { waitUntil: 'load', timeout: 45000 }); await new Promise(r => setTimeout(r, 4000)) } catch (e) { anota(ARREGLAR, 'La página no termina de cargar en 45 segundos', d); await q.close(); continue }
    const v = await q.evaluate(() => { const visible = e => { const s = getComputedStyle(e), r = e.getBoundingClientRect(); return s.display !== 'none' && s.visibility !== 'hidden' && +s.opacity > .05 && r.width * r.height > innerWidth * innerHeight * .5 && r.top < innerHeight && r.bottom > 0 }
      let tapa = ''; for (let e = document.elementFromPoint(innerWidth / 2, innerHeight / 2); e && e !== document.body; e = e.parentElement) if ((getComputedStyle(e).position === 'fixed' || e.matches('dialog[open]')) && visible(e) && (e.matches('dialog,[role=dialog],[aria-modal=true]') || /modal|popup|overlay|cookie|consent|load|carga|intro|splash|telon|age|edad/i.test(e.id + ' ' + e.className) || +getComputedStyle(e).zIndex >= 50) && !e.contains(document.querySelector('h1'))) { tapa = e.tagName.toLowerCase() + (e.id ? '#' + e.id : e.classList[0] ? '.' + e.classList[0] : ''); break }
      const c = document.body.cloneNode(true); c.querySelectorAll('script,style,template,svg,noscript').forEach(e => e.remove()); for (const e of c.querySelectorAll('*')) e.append(' ')
      return { texto: c.textContent, titulo: document.title, robots: [...document.querySelectorAll('meta[name=robots i],meta[name=googlebot i]')].map(m => m.content).join(), h1: [...document.querySelectorAll('h1')].map(e => (e.getAttribute('aria-label') || e.textContent.trim() || [...e.querySelectorAll('img[alt]')].map(i => i.alt).join(' ')).replace(/\s+/g, ' ').trim()).filter(Boolean), sobra: document.documentElement.scrollWidth - innerWidth, tapa, ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map(e => e.textContent), ids: [...document.querySelectorAll('[id],[name]')].flatMap(e => [e.id, e.getAttribute('name')]), sinHref: [...document.querySelectorAll('a:not([href])')].filter(e => e.textContent.trim()).length } })
    const n = palabras(v.texto); p.rn = n; p.h1 = v.h1
    if (n > 60 && p.n < n * .35) anota(ARREGLAR, 'Casi todo el texto aparece solo cuando corre JavaScript. Google suele leerlo más tarde y otros buscadores, nada', `${d} (${p.n} palabras sin JavaScript, ${n} con él)`)
    if (/noindex/i.test(v.robots) && !/noindex/i.test(p.robots)) anota(OCULTA, 'JavaScript añade un «noindex» a la página', d)
    if (v.tapa) anota(ARREGLAR, 'A los 4 segundos algo tapa casi toda la pantalla del celular', `${d} (${v.tapa})`)
    if (v.sobra > 2) anota(ARREGLAR, 'En celular la página se desborda hacia un lado', `${d} (${v.sobra} px)`)
    if (errores.length) anota(ARREGLAR, 'La página da errores al abrir', `${d}: ${errores[0]}`)
    if (v.sinHref) anota(MEJORAR, 'Hay enlaces sin dirección (<a> sin href) que Google no puede seguir', `${d} (${v.sinHref})`)
    p.sinDestino = p.sinDestino.filter(h => !v.ids.includes(decodeURIComponent(h.slice(1)))); for (const t of v.ld.slice(p.ld.length)) datos(t, d)
    await q.close() } } finally { await b.close() }
}
for (const p of publicas) { const d = corto(p.u), n = p.rn ?? p.n; if (!p.h1.filter(Boolean).length) anota(ARREGLAR, 'Falta un titular principal (h1) con texto', d); if (p.h1.length > 1) anota(MEJORAR, 'Hay varios titulares principales (h1). No es un error; uno solo se entiende mejor', `${d} (${p.h1.length})`); if (n < 120) anota(ARREGLAR, 'Tiene muy poco texto para entender de qué trata. Google no pide una cantidad, pero una página casi vacía suele quedar fuera', `${d} (${n} palabras)`); if (p.sinDestino.length) anota(ARREGLAR, 'Un botón o enlace apunta a una sección que no existe', `${d} (${[...new Set(p.sinDestino)].slice(0, 4).join(', ')})`) }
if (publicas.every(p => p.sinIcono)) { const r = await pide(new URL('/favicon.ico', base)); suelta(r); if (!r.ok) anota(MEJORAR, 'Sin icono propio (favicon); Google lo muestra junto al resultado') }
if (!publicas.some(p => p.ld.length) && !bien.some(x => x.startsWith('datos para Google'))) anota(MEJORAR, 'Sin datos del negocio para Google (JSON-LD LocalBusiness u otro que corresponda)')
servidor?.close()

// ── Resumen
console.log(`${enLinea ? base.origin : path.resolve(entrada)} · ${publicas.length} ${publicas.length === 1 ? 'página revisada' : 'páginas revisadas'}${recorridas >= MAX ? ` (límite de ${MAX}; hay más, sube --max)` : ''}${ocultas ? ` · ${ocultas} con noindex, sin revisar a fondo` : ''}`)
for (const p of publicas.slice(0, 12)) console.log(`  ${corto(p.u)} · «${p.titulo || 'sin título'}» · h1: «${(p.h1[0] || 'no hay').slice(0, 60)}» · ${p.rn ?? p.n} palabras · HTML ${Math.round(p.peso / 1024)} KB`)
for (const [n, t] of [[OCULTA, 'PUEDE OCULTARLA DE GOOGLE'], [ARREGLAR, 'HAY QUE ARREGLAR'], [MEJORAR, 'SE PUEDE MEJORAR']]) { const l = hallazgos.filter(h => h.nivel === n); console.log(`\n${t} (${l.length})`); for (const h of l) { console.log('- ' + h.que); for (const x of h.donde.slice(0, 6)) console.log('    ' + x); if (h.donde.length > 6) console.log(`    y ${h.donde.length - 6} más`) } }
console.log(`\nBIEN\n${[...new Set(bien)].map(x => '- ' + x).join('\n') || '- nada que destacar'}`)
if (!enLinea) console.log('\nEs una carpeta: falta comprobar en internet https, www, el 404 real y las cabeceras. Repítelo con la dirección publicada.')
process.exit(0)
