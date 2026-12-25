# Lista de seguridad y legal

Usa solo lo que aplica al proyecto.

## Lo compruebas tú

**En cualquier web**
- Ninguna clave en el código, en lo que baja el navegador ni en el historial de git.
- `.env` y parecidos fuera de git; `.env.example` sin valores.
- https obligatorio y cabeceras de seguridad.
- Archivos internos responden 404 en la dirección publicada.
- Política de privacidad que coincide con lo que el código hace, enlazada en el pie y en cada formulario.
- Casilla de aceptación sin marcar; el servidor rechaza el envío si falta.
- Nada que mida, grabe o haga anuncios carga antes del permiso, y «Rechazar» funciona de verdad.
- Fotos, letras y código con licencia conocida; nada inventado en reseñas o cifras.

**Si tiene servidor, cuentas o base de datos**
- Cada ruta comprueba sesión y dueño en el servidor, probado con dos cuentas.
- Cada respuesta lleva solo los campos que usa su pantalla.
- Los archivos de clientes son privados y se abren con enlaces que caducan.
- Las respuestas privadas no se guardan en cachés compartidas.
- Los datos se validan en el servidor; el texto ajeno no se ejecuta.
- Topes por conexión en formularios, entrada y lo que cuesta dinero.
- Librerías sin fallos graves que lleguen al código.
- Los errores no enseñan detalles y las fallas niegan el paso.
- Se puede borrar a una persona y todo lo suyo, también sus archivos.

**Si cobra**
- Precio y total calculados en el servidor; pago confirmado por aviso firmado y una sola vez.
- Un pago cancelado, devuelto o fallido quita el acceso, y eso lo comprueba el servidor.
- Condiciones, devoluciones y renovación visibles junto al botón.

## Lo hace la persona

Pregunta en qué está cada una. Entre paréntesis, cómo mirarlo o hacerlo.

1. **Verificación en dos pasos** en el correo principal, GitHub, hosting, dominio, pagos y redes. El correo va primero: con él se recupera lo demás. (Cuenta → Seguridad.)
2. **Contraseñas distintas**, en un gestor de contraseñas.
3. **Claves separadas** de prueba y reales, y anuladas las que se pegaron en un chat, una captura o un commit. (Panel de cada servicio → API keys → crear otra, cambiarla, anular la vieja.)
4. **Tope o alerta de gasto** en IA, nube, mapas y mensajes. (Facturación → Presupuesto o Límites.)
5. **Copia de seguridad automática y una restauración probada.** (Pregunta: ¿cuándo fue la última vez que recuperaste una?)
6. **Quién tiene acceso** hoy: quitar a quien ya no trabaja y las cuentas compartidas.
7. **Cuentas y dominio a nombre del cliente**, con él como dueño y tú como invitado.
8. **Datos del responsable** para la política: nombre legal, domicilio, correo de contacto, cuánto guardar los datos.
9. **Dónde están los clientes**: país, y si vende a Europa o a EE. UU.
10. **Permisos** de fotos, logos, personas y reseñas, por escrito.
11. **Permisos del rubro** (sanitario, salud, alcohol, sorteos, finanzas), si los pide.
12. **Contrato firmado** antes de recibir accesos o datos reales.
13. **Un abogado revisó los textos**, si hay menores, salud, dinero ajeno, suscripciones a EE. UU. o ventas a Europa.
14. **A quién se avisa si pasa algo**: teléfono, quién apaga, quién habla con los clientes.
15. **Correo protegido contra suplantación** (SPF, DKIM y DMARC), para que nadie escriba a los clientes en nombre del negocio. (El proveedor de correo da los tres registros; se pegan donde se administra el dominio.)
16. **Direcciones viejas quitadas**: un subdominio que apunta a un servicio que ya no se usa lo puede tomar otra persona. (Dominio → registros DNS.)
