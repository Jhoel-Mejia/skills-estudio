// Ritmo: el scroll dice hasta dónde llegar y la escena va a su paso, con un tope de velocidad.
// Despacio, sigue al dedo; con un deslizón fuerte en el teléfono, no se salta nada.
//   const ver = ritmo(seccion, { segundos: 2.6, pinta: p => … });   pinta recibe el avance, de 0 a 1.
//   segundos: lo que tarda, como mínimo, la escena entera.
// La sección es más alta que la pantalla y lo que se ve queda fijo dentro, con position: sticky.
window.ritmo = (seccion, { segundos = 2.6, pinta, parada = true }) => {
  const tope = 1 / segundos;
  let p = -1, v = 0, antes = 0, pedido = 0;
  const lim = (n, a, b) => Math.min(b, Math.max(a, n));
  function cuadro(t) {
    pedido = 0;
    const dt = lim((t - antes) / 1000, 0, .034); antes = t;
    const r = seccion.getBoundingClientRect(), meta = lim(-r.top / (r.height - innerHeight || 1), 0, 1), falta = meta - p;
    // Al abrir la página, o si la sección no se ve, no hay nada que contar: va directo a su sitio.
    if (p < 0 || r.bottom <= 0 || r.top >= innerHeight || Math.abs(falta) < .0004) { p = meta; v = 0; pinta(p); return; }
    // Arranca y frena suave: nunca pasa del tope ni llega tan rápido que no pueda parar.
    const quiere = Math.sign(falta) * Math.min(tope, Math.abs(falta) * 12);
    v += lim(quiere - v, -tope * 7 * dt, tope * 7 * dt); p = lim(p + v * dt, 0, 1);
    pinta(p); pide();
  }
  // Un solo cuadro pendiente a la vez; pedir dos duplicaría la animación.
  function pide() { pedido ||= requestAnimationFrame(cuadro); }
  function despierta() { if (!pedido) antes = performance.now(); pide(); }
  addEventListener('scroll', despierta, { passive: true }); addEventListener('resize', despierta); despierta();
  if (parada) parar(seccion);
  return despierta;
};

// Con el dedo, un deslizón se detiene en cada punto de la escena en vez de pasarla de largo.
//   parar(seccion)                    se detiene al principio y al final.
//   parar(seccion, [.33, .66, 1])     y en esos puntos del recorrido: una pasada, un paso.
window.parar = (seccion, puntos = [1]) => {
  if (!seccion || !matchMedia('(pointer: coarse)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const paradas = [], marcas = [0, ...puntos], alto = seccion.offsetHeight / innerHeight - 1;
  if (getComputedStyle(seccion).position === 'static') seccion.style.position = 'relative';
  // Cada marca ocupa una pantalla. Sin la del final, un deslizón muy fuerte salta directo a lo que sigue.
  // Entre dos marcas lejanas hay descansos: un deslizón los pasa de largo, y quien arrastra despacio no vuelve atrás.
  marcas.forEach((p, k) => {
    const n = k ? Math.max(1, Math.ceil((p - marcas[k - 1]) * alto / .4)) : 1, desde = marcas[k - 1] ?? p;
    for (let j = 1; j <= n; j++) {
      const i = document.createElement('i'); i.ariaHidden = 'true'; seccion.append(i); if (j === n) paradas.push(i);
      i.style.cssText = `position:absolute;top:calc((100% - 100svh)*${desde + (p - desde) * j / n});left:0;width:1px;height:100svh;margin:0;pointer-events:none;visibility:hidden;scroll-snap-align:start`;
    }
  });
  // Lo que rodea a la sección también es parada: si no, la página tiraría de vuelta hacia ella.
  for (let e = seccion; e !== document.body; e = e.parentElement) paradas.push(...e.parentElement.children);
  // Primero medir todo y luego poner; el imán se activa al final. Si se activa antes, la página salta sola al abrir.
  const medidas = paradas.filter(e => !e.contains(seccion) && getComputedStyle(e).position !== 'fixed').map(e => [e, e.getBoundingClientRect().top + scrollY]);
  for (const [e, y] of medidas) {
    e.style.scrollSnapAlign = 'start'; e.style.scrollSnapStop = 'always';
    // Si la primera empieza unos píxeles más abajo, que la página pueda descansar arriba del todo.
    if (y > 0 && y < 80) e.style.scrollMarginTop = y + 'px';
  }
  document.documentElement.style.scrollSnapType = 'y mandatory';
};
