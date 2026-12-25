# Del problema a una decisión defendible

Consulta solo los apartados que cambian la decisión. Parte del trabajo real del negocio y del coste de equivocarse. Una tecnología preferida puede ahorrar tiempo, pero no resuelve por sí sola una regla del negocio.

## Preguntas que separan caminos

| Si está en duda | Pregunta útil | Qué cambia |
|---|---|---|
| Propósito | ¿El cliente solo necesita conseguir consultas o también confirmar pedidos, cobrar y descontar existencias? | Sitio informativo, servicio externo o sistema transaccional |
| Alcance | Cuéntame una operación de principio a fin. ¿Quién puede corregirla o anularla? | Reglas, estados, permisos, historial y responsabilidades |
| Conectividad | Si se cae internet en hora punta, ¿qué debe seguir funcionando y por cuánto tiempo? | Consulta en caché, escritura local, servicio en la sucursal o dependencia central |
| Coordinación | ¿Cuántos equipos trabajan a la vez sobre el mismo dato? ¿Sigue disponible la red interna durante el corte? | Un dispositivo, coordinación en la red local o varios equipos aislados |
| Consistencia | Si dos cajas intentan vender la última unidad sin poder comunicarse, ¿qué resultado aceptaría el negocio? | Reservas, cupos, bloqueo selectivo o conciliación |
| Plataformas | ¿Quién usa qué equipo, con qué impresora, lector, cámara, GPS o requisito de instalación? | Web adaptable, PWA, escritorio, móvil, servicios locales o combinación |
| Capacidad | En el minuto más ocupado, ¿cuántas operaciones coinciden, qué volumen se guarda y cuánto pueden tardar? | Concurrencia, recursos, pruebas de carga y coste |
| Continuidad | Si se rompe el equipo principal, ¿cuánto tiempo pueden parar y cuántos datos podrían volver a registrar? | Redundancia, copias externas, frecuencia y recuperación |
| Operación | ¿Quién será dueño de los datos y las cuentas? ¿Quién responde si falla el sábado y con qué presupuesto? | Servicio administrado, servidor propio, soporte y salida del proveedor |

Incluye sistemas existentes, importaciones, integraciones, privacidad, ubicación y obligaciones sectoriales cuando afecten el diseño. Distingue sedes del mismo negocio y empresas independientes. No deduzcas usuarios simultáneos, tráfico ni presupuesto a partir del número de empleados.

## Si se exige trabajo sin internet

Diferencia abrir la aplicación, consultar la última copia y confirmar operaciones duraderas. Separa corte de internet, caída de la red interna, pérdida de energía y avería del equipo. Define qué permite, bloquea o deja pendiente cada caso y cómo lo ve el operador.

- **Un equipo aislado.** Considera aplicación local con SQLite y copia recuperable fuera del dispositivo. En un navegador revisa persistencia, cuotas, borrado de datos y procedimiento de recuperación. Una caché de pantalla no confirma una venta.
- **Varias cajas con red interna estable.** Evalúa un servicio de sucursal que controle las escrituras y reglas locales durante el corte. Define qué hacer si ese servicio falla. Evita abrir una misma base SQLite como archivo compartido por varias cajas en red.
- **Equipos incomunicados.** Si se permite operar, define propiedad de recursos, cupos o límites. Dos equipos aislados no pueden garantizar simultáneamente ventas sin restricción y un saldo global exacto. Expón el sacrificio antes de elegir.
- **Al reconectar.** Indica quién origina y confirma cada operación. Guarda el cambio y el envío pendiente de forma duradera. Usa identificadores únicos, reintentos que no dupliquen efectos, confirmaciones y conciliación de discrepancias. Explica quién resuelve conflictos y cómo se auditan anulaciones, devoluciones y traspasos. Evita sobrescribir saldos por «último cambio gana». Define permisos vigentes sin conexión y qué datos pueden quedar desactualizados.
- **Servicios externos.** Mantén separados venta registrada, pago autorizado y documento fiscal emitido. No prometas que un tercero funcionará sin conexión. Pide su contrato o valida la capacidad cuando sea decisiva.

Ejemplo de aceptación para una ferretería: se corta internet después de registrar una venta y antes de recibir confirmación. Al volver, dos reintentos deben producir una sola venta y un solo descuento. El encargado ve lo pendiente y el saldo conciliado. Si falla también la red interna, aplica la política acordada para equipos aislados.

## Ajusta la solución al tamaño

Conserva los elementos útiles y la experiencia visual. Prefiere TypeScript para lógica y tipos compartidos cuando ahorre trabajo. Identifica qué se comparte y qué requiere adaptadores, permisos, almacenamiento, distribución o pruebas por sistema. Justifica cualquier cambio de lenguaje por una limitación concreta. No des por hecho que todo se resuelve con una web ni que una interfaz en HTML requiere reescritura.

| Necesidad | Candidatos que vale la pena contrastar | Pregunta de descarte |
|---|---|---|
| Sitio público | HTML, CSS y JavaScript existentes, hosting estático en Cloudflare u otro proveedor | ¿Hay datos privados o reglas que deban ejecutarse fuera del navegador? Si los hay, separa ese flujo. |
| Panel compartido | Web con TypeScript, API y base relacional administrada, por ejemplo PostgreSQL con Supabase | ¿Qué operaciones exigen transacciones, permisos por empresa o seguir escribiendo sin red? |
| Datos por documento y sincronización | Firebase con el producto concreto, por ejemplo Firestore, u otra plataforma administrada | ¿Cómo encajan consultas, invariantes, conflictos, plataforma de destino y coste por uso? |
| Aplicación instalable | Web instalable si cubre el hardware, Tauri para aprovechar una interfaz web, Expo con React Native o desarrollo nativo si lo exigen las capacidades móviles | ¿Qué integración, tienda o comportamiento en segundo plano es imprescindible? |
| Servicios y procesos | Funciones gestionadas, procesos en una plataforma administrada o VPS | ¿Hay procesos continuos, red privada, cargas especiales o requisitos de control que justifiquen operar servidores? |

Compara solo alternativas del mismo nivel. Un proveedor de alojamiento, una base de datos y un entorno de interfaz pueden convivir. Considera construcción, operación mensual, soporte humano, crecimiento, dependencia del proveedor y salida. Si necesitas precios, límites o compatibilidad actual, contrasta documentación oficial pública sin compartir datos del proyecto. Si no puedes comprobarlos, deja la cifra o capacidad pendiente. No inventes planes, garantías ni cotizaciones.

## Desde la entrega inicial hasta el mantenimiento

- Define un primer flujo que atraviese interfaz, reglas, persistencia y lectura, con un criterio observable de éxito y otro de fallo. Propón módulos con responsabilidades y límites de datos simples. Introduce servicios separados solo por una presión concreta de carga, despliegue, aislamiento o continuidad.
- Para crecer, parte de una métrica medible y un síntoma. Ejemplos: demora de caja en hora punta, bloqueos de inventario, retraso de sincronización, coste por operación. Explica qué medir, qué umbral pactar y qué mejora probar primero. Distingue visitas públicas de escrituras simultáneas. No prometas capacidad sin mediciones.
- Planifica migración y verificación de datos, permisos mínimos, auditoría, pruebas de aceptación y recuperación, piloto representativo, capacitación, reversión y despliegue gradual donde proceda. Para una web sencilla pueden bastar contenido, enlaces, móvil, accesibilidad, rendimiento, publicación y reversión.
- Aclara responsables de cuentas, dominio, actualizaciones, alertas, incidentes, copias y pruebas de restauración. Define entrega de documentación, soporte, exportación de datos y salida del proveedor. Propón responsabilidades si falta el acuerdo, sin adjudicarlas como hechos.
