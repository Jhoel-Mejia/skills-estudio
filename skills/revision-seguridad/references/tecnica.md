# Revisión técnica

Usa los apartados que apliquen. Entre paréntesis, la categoría del OWASP Top 10 de 2025, la lista de referencia del oficio.

## Quién puede ver y cambiar qué (A01, la más frecuente)

Para **cada** ruta, acción de servidor, función y consulta: ¿el servidor comprueba quién es, y que **ese** registro sea suyo?

- Cambiar el número de la dirección o del cuerpo (`/pedido/124` → `125`) no debe mostrar lo ajeno. Busca consultas que filtran por `id` sin filtrar por dueño.
- Esconder un botón no protege: la ruta se puede llamar igual.
- El rol, el precio, el dueño o el estado nunca se toman de lo que manda el navegador. Mira los `update({...body})`.
- **Supabase o Firebase:** reglas por fila activas en cada tabla y archivo, y escritas por usuario; `using (true)` es dejar abierto. La clave `anon` es pública por diseño y todo depende de esas reglas.
- Enlaces privados (vitrina, propuesta, factura): código largo al azar, que se pueda anular, y `noindex`.
- Entornos de prueba y paneles de administración: también piden sesión.

## Claves y secretos (A02, A04)

- Todo lo que va al navegador es público, incluido lo que empieza con `NEXT_PUBLIC_`, `VITE_`, `PUBLIC_` o `EXPO_PUBLIC_`. Ahí nunca van claves secretas de cobro, `service_role`, correo ni IA: el navegador llama a tu servidor y el servidor usa la clave.
- En su equipo, `.env` o `.dev.vars` fuera de git, con un `.env.example` sin valores. Publicado, los secretos del hosting.
- Una clave por proyecto y por entorno, con el permiso mínimo. Las que tienen que verse, como la de Maps, se limitan al dominio, y las de pago por uso llevan tope de gasto.

## Lo que llega de afuera (A05)

- Base de datos: valores por parámetros, nunca pegados al texto de la consulta.
- Página: el texto de un usuario se muestra como texto. Sigue el dato hasta `innerHTML`, `dangerouslySetInnerHTML`, `v-html` o plantillas sin escapar. Un nombre de cliente guardado que ejecuta código en tu panel es de los fallos más dañinos.
- Comandos, rutas de archivo y direcciones que el servidor visita: solo desde una lista permitida.
- Archivos: límite de peso, tipo comprobado por contenido, nombre nuevo, guardados fuera del código. Un SVG puede llevar programa.
- **IA:** lo que lee el modelo es de afuera. Que no tenga permisos que el usuario no tiene, y que un mensaje no pueda sacar datos de otros.

## Cuentas (A07)

- Mejor un servicio conocido que uno propio. Si es propio: Argon2, scrypt o bcrypt para contraseñas; sesión en cookie `HttpOnly`, `Secure`, `SameSite`; se anula al salir y al cambiar la clave.
- Límite de intentos al entrar, recuperar y enviar códigos. El mismo mensaje exista o no el correo.
- Enlaces de recuperación de un solo uso y que caducan.

## Dinero y reglas del negocio (A06, A08)

- El precio y el total los calcula el servidor. Cantidades negativas, cupones repetidos y doble clic: probar.
- El pago se da por hecho con el **aviso firmado** de la pasarela (webhook), comprobando firma, monto, moneda y que no se procese dos veces. La página de «gracias» no prueba nada.
- Los números de tarjeta los recibe la pasarela, no la web.
- Dos personas reservando lo último a la vez: lo decide la base de datos.

## Abuso y gasto

- Formularios: comprobación en el servidor, tope por conexión y antibots. Lo que manda correos o SMS o llama a una IA cuesta dinero por envío: tope por usuario y por día, y aviso de gasto en la cuenta.

## Configuración (A02)

- https obligatorio y estas cabeceras: `Strict-Transport-Security`, `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `frame-ancestors` y `Referrer-Policy`. En Cloudflare, el archivo `_headers` solo vale para archivos estáticos; lo que responde un Worker las pone en su código.
- CORS: orígenes concretos si hay sesión.
- Se publica una carpeta de salida, no la raíz del proyecto. `.git`, `.env`, copias, `CLIENTE.md` y `LANZAMIENTO.md` responden 404.
- Los errores muestran un mensaje simple; el detalle va al registro.

## Librerías (A03)

- Archivo lock en git. `npm audit --omit=dev` consulta el registro de npm: mira si el fallo llega de verdad a tu código antes de alarmar.
- Una librería nueva con nombre raro, recién creada o sugerida por una IA se comprueba en su página oficial: se publican falsas con nombres parecidos.
- Código cargado de otro servidor: copia propia, o versión fija con `integrity`.

## Cuando algo sale mal (A09, A10)

- Si falla la comprobación de permisos o del pago, se niega. Busca `catch` vacíos que dejan seguir.
- Registro de entradas, cambios de permisos, pagos y borrados, sin contraseñas ni datos de más. Alguien recibe el aviso.
- Copia de seguridad automática, fuera del mismo servidor, y **restaurada una vez** para saber que sirve.

## Fuentes

top10.owasp.org/2025 · cheatsheetseries.owasp.org · developers.cloudflare.com/workers/static-assets · método de evidencia contrastado con `security-review` de Sentry (Apache 2.0) y `security-audit` de Cloudflare (MIT).
