# Cómo determinar qué existe

## Mapa con cobertura verificable

1. Recorre recursivamente la raíz autorizada con herramientas de lectura. Cuenta también el trabajo local sin seguimiento y las rutas ocultas pertinentes como configuraciones de entrega. No te limites a los archivos rastreados por Git. Evita enlaces que salgan de la raíz, ciclos, historiales internos y zonas privadas.
2. Agrupa por función. Identifica entradas y rutas, aplicaciones, módulos compartidos, servicios, datos y migraciones, empaquetado, infraestructura, documentación y pruebas. Distingue fuente, demostraciones, copias y salidas generadas. Si hay varios productos, explica cómo se relacionan o por qué son independientes.
3. Omite el contenido masivo de dependencias, cachés, binarios y artefactos generados cuando exista su fuente. Si solo hay una distribución compilada, identifica sus entradas y limitaciones. No excluyas una carpeta propia solo por su nombre. En árboles grandes, divide la lectura por módulo, busca símbolos y lee tramos. Lleva un registro mental de lo inspeccionado y de los huecos. No anuncies cobertura total si hubo muestreo o truncamiento.
4. Usa la documentación para identificar promesas y contrástalas con las conexiones reales del código. No supongas que el entorno, los servicios contratados o la versión desplegada coinciden con el repositorio.

## Sigue el dato, no solo la pantalla

Escoge las acciones que dan valor al producto o pueden causar daño si fallan. Por cada una sigue la entrada del usuario, el controlador, las reglas y permisos, la escritura o servicio, la lectura posterior y el comportamiento ante fallos. Comprueba si la implementación está conectada a la entrada activa. Una función sin llamadores o una ruta que devuelve éxito fijo cambia el diagnóstico.

Usa etiquetas precisas según la evidencia:

- **Visible** cuando solo se ve un control o una pantalla.
- **Simulado** cuando un ejemplo fijo, temporizador o mensaje sustituye una operación prometida.
- **Implementado en el código** cuando se puede seguir la acción hasta su efecto. Distingue estado temporal, persistencia local, servicio compartido e integración externa. Nombra el último eslabón encontrado.
- **Parcial** cuando falta una conexión, una regla o parte del recorrido. Explica cuál.
- **No verificable** cuando falta acceso o contexto. Reserva «comprobado en ejecución» para evidencia de ejecución ya aportada y especifica qué demuestra.

Ejemplo de respuesta útil: «El botón Cobrar guarda la última venta en este navegador. En caja.js, guardarVenta sustituye la misma clave en cada operación. No encontré un envío al servidor en ese recorrido. En otra caja el saldo podría diferir». Evita afirmar que una capacidad ausente del material no existe en ningún lugar.

## Clasifica en tres ejes independientes

- **Función.** Captar contactos, informar, vender, gestionar operaciones, automatizar, ofrecer una API, biblioteca u otra finalidad. Una vitrina pública y un panel privado pueden tener necesidades distintas.
- **Destino actual.** Navegador, web instalable, programa local, móvil Android o iOS, servidor, terminal o combinación. Busca puntos de arranque, puentes nativos, proyectos de plataforma, instaladores y canales de entrega. Distingue destino configurado, compilación conocida, instalación observada y funcionamiento comprobado. Una captura vertical no prueba Android. Una carpeta android no prueba una aplicación distribuible.
- **Madurez.** Boceto, prototipo navegable, implementación parcial, herramienta funcional para un alcance concreto o producto operativo con evidencia suficiente. Valora cada capacidad frente a su propósito. Una página HTML puede cumplir plenamente la captación por enlace. Una base local puede ser suficiente para uso individual.

Al informar, resume cobertura y límites en una línea. Si hay varios recorridos, usa una tabla breve con función, evidencia localizable, estado y consecuencia. Explica con claridad qué faltaría probar en lugar de ejecutar esas pruebas.
