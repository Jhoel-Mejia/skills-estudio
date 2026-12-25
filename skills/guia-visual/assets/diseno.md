# Diseño de <proyecto…>

Dice cómo se ve. Se ve puesto en [`guia-visual/index.html`](guia-visual/index.html). Actualizado: <fecha…>.

## La idea

<Tres frases: a qué se parece, qué lo distingue y qué evita…>

**Referencias:** <enlace, y qué se tomó de cada una…>

## Color

| Nombre | Valor | Para qué |
|---|---|---|
| `fondo` | | |
| `texto` | | |
| `texto-suave` | | |
| `principal` | | La acción más importante de la pantalla |
| `borde` | | |
| `foco` | | El aro al moverse con el teclado |

**Contraste calculado:** <par · resultado · mínimo…>

### Estados

El color acompaña al nombre del estado; nunca va solo.

| Cosa | Estado | Color |
|---|---|---|

## Letra

| Uso | Letra | Tamaño e interlineado | Grosor |
|---|---|---|---|

## Espacio, esquinas y sombras

- Escala: 4 · 8 · 12 · 16 · 24 · 32 · 48
- Esquinas: <…>
- Sombras: <cuáles y solo para qué…>
- Densidad: <pública…> · <panel…>

## Movimiento

<Qué se mueve, cuánto dura y qué se queda quieto. Con «reducir movimiento», la versión quieta…>

## Componentes

| Pieza | Variantes | Cuándo se usa |
|---|---|---|

## Palabras

<Cómo habla: de tú o de usted, botones con verbo, cómo se dice un error…>

## Lo que no se usa

<Degradados, sombras de color, más de una acción principal por pantalla…>

## Antes de dar por terminado un componente

- [ ] Usa solo valores de esta guía.
- [ ] Tiene estado normal, al pasar, al pulsar, con foco de teclado y deshabilitado; si aplica, error y elegido.
- [ ] Se usa entero con el teclado y dice su nombre a un lector de pantalla.
- [ ] Mide 44 px o más si se toca en el teléfono.
- [ ] Aguanta un texto largo y uno vacío.
- [ ] Se ve bien a 390 y a 1280 px.
- [ ] Queda quieto con «reducir movimiento».
