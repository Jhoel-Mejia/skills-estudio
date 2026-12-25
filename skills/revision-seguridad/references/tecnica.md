# Revisión técnica

Usa los apartados que apliquen. Entre paréntesis, la categoría del OWASP Top 10 de 2025, la lista de referencia del oficio.

## Quién puede ver y cambiar qué (A01, la más frecuente)

Para **cada** ruta, acción de servidor, función y consulta: ¿el servidor comprueba quién es, y que **ese** registro sea suyo?

- **Pruébalo con dos cuentas.** Crea A y B con datos de prueba. Con la sesión de A, pide lo de B cambiando el id en cada dirección, cuerpo y enlace de archivo: ver, editar, borrar y exportar. Repite sin sesión. Todo tiene que responder 403 o 404.
- Cambiar el número de la dirección o del cuerpo (`/pedido/124` → `125`) no debe mostrar lo ajeno. Busca consultas que filtran por `id` sin filtrar por dueño.
- Un id largo y al azar cuesta más de adivinar y no reemplaza la comprobación: los enlaces se reenvían y quedan en registros.
- Esconder un botón no protege: la ruta se puede llamar igual. Tampoco basta comprobarlo solo en el middleware: se repite donde se lee el dato.
- Los avisos en vivo (websockets, canales en tiempo real) y las exportaciones piden la misma comprobación que la página.
- El rol, el precio, el dueño o el estado nunca se toman de lo que manda el navegador. Mira los `update({...body})`.
- **Supabase o Firebase:** reglas por fila activas en cada tabla y archivo, y escritas por usuario; `using (true)` es dejar abierto. La clave `anon` es pública por diseño y todo depende de esas reglas.
- Enlaces privados (vitrina, propuesta, factura): código largo al azar, que se pueda anular, y `noindex`.
- Entornos de prueba y paneles de administración: también piden sesión.

## Lo que sale del servidor (A01)

Esconder un campo en la pantalla no lo oculta: cualquiera abre la pestaña Red del navegador y lee la respuesta entera.

- Compara **cada respuesta con su pantalla**. Si la página enseña un nombre, la respuesta lleva un nombre; no el correo, el teléfono, la dirección, la contraseña cifrada ni las notas internas.
- Escribe los campos que se mandan, uno por uno. `select('*')`, `SELECT *` y devolver el objeto `user` entero mandan también las columnas que se añadan mañana.
- Mira los datos incrustados en el HTML y lo que un componente de servidor le pasa a uno del navegador: también se descargan.
- Las listas tienen un máximo por pedido, para que nadie se baje todos los clientes de una vez.
- Las respuestas privadas llevan `Cache-Control: private, no-store`. Una caché compartida puede entregar la página de una persona a la siguiente.

## Los archivos de las personas (A01)

En una carpeta o bucket público, el enlace es la única cerradura, y no caduca.

- Documentos, carnets, facturas, comprobantes y fotos de clientes van en un bucket **privado**. En uno público, solo lo que podría estar en la portada.
- El servidor comprueba quién pide y entonces da un **enlace firmado que caduca** en minutos, o entrega él mismo el archivo.
- Las reglas cubren leer, listar, subir, reemplazar y borrar. Listar es la que suele quedar abierta.
- Pruébalo: copia el enlace de un archivo privado, cierra sesión y ábrelo en otro navegador. Repítelo una hora después.
- Volver privado un bucket no recoge lo que ya fue público: mueve o renombra esos archivos y limpia la CDN.
- Las fotos de un teléfono pueden llevar la ubicación: quítala al subirlas.

## Claves y secretos (A02, A04)

- Todo lo que va al navegador es público, incluido lo que empieza con `NEXT_PUBLIC_`, `VITE_`, `PUBLIC_` o `EXPO_PUBLIC_`. Ahí nunca van claves secretas de cobro, `service_role`, correo ni IA: el navegador llama a tu servidor y el servidor usa la clave.
- En su equipo, `.env` o `.dev.vars` fuera de git, con un `.env.example` sin valores. Publicado, los secretos del hosting.
- Una clave por proyecto y por entorno, con el permiso mínimo. Las que tienen que verse, como la de Maps, se limitan al dominio, y las de pago por uso llevan tope de gasto.

## Lo que llega de afuera (A05)

- Base de datos: valores por parámetros, nunca pegados al texto de la consulta.
- Página: el texto de un usuario se muestra como texto. Sigue el dato hasta `innerHTML`, `dangerouslySetInnerHTML`, `v-html` o plantillas sin escapar. Un nombre de cliente guardado que ejecuta código en tu panel es de los fallos más dañinos.
- Comandos, rutas de archivo y direcciones que el servidor visita: solo desde una lista permitida. Lo mismo con la dirección a la que se manda a alguien después de entrar (`?next=`).
- Exportar a Excel: una celda que empieza con `=`, `+`, `-` o `@` puede ejecutarse como fórmula cuando la abre el dueño.
- Archivos: límite de peso, tipo comprobado por contenido, nombre nuevo, guardados fuera del código. Un SVG puede llevar programa.
- **IA:** lo que lee el modelo es de afuera. Que no tenga permisos que el usuario no tiene, y que un mensaje no pueda sacar datos de otros.

## Cuentas (A07)

- Mejor un servicio conocido que uno propio. Si es propio: Argon2, scrypt o bcrypt para contraseñas; sesión en cookie `HttpOnly`, `Secure`, `SameSite`; se anula al salir y al cambiar la clave.
- Límite de intentos al entrar, recuperar y enviar códigos. El mismo mensaje exista o no el correo.
- Enlaces de recuperación de un solo uso y que caducan.
- Con la sesión en una cookie, otra web puede mandar pedidos en nombre del usuario (CSRF): `SameSite` y comprobar el origen en todo lo que cambia datos.
- Entrar con Google o parecidos: direcciones de vuelta exactas, y cuentas que se unen solo si ese correo está verificado.

## Dinero y reglas del negocio (A06, A08)

- El precio y el total los calcula el servidor. Cantidades negativas, cupones repetidos y doble clic: probar.
- El pago se da por hecho con el **aviso firmado** de la pasarela (webhook). Primero se comprueba la firma sobre el cuerpo sin tocar, con la librería de la pasarela; después monto, moneda y que no se haya procesado ya. Prueba a mandarlo sin firma: tiene que responder 400 y no cambiar nada. La página de «gracias» no prueba nada.
- Los números de tarjeta los recibe la pasarela, no la web.
- Dos personas reservando lo último a la vez: lo decide la base de datos.
- Lo que se pagó se comprueba en el servidor al usarlo. Prueba a cancelar, devolver y que falle una tarjeta: ¿se corta el acceso?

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
