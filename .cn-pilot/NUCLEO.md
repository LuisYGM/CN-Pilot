# Núcleo de CN Pilot

## Rutas y referencias

Conserva los originales en `recursos/`, las fuentes activas en `producto/` y los entregables de apoyo en `artefactos/`. Crea cada carpeta cuando haga falta. En proyectos existentes manda la ruta activa documentada. Cualquier traslado de datos o fuentes requiere un encargo que lo autorice. En WordPress nuevo, conserva la estructura nativa bajo `producto/wp-content/`; confirma el paquete o destino que realmente se usa cuando el proyecto ya existe.

Una referencia aprobada gobierna únicamente el alcance y la fidelidad acordados. Localiza su versión, procedencia y permiso de uso cuando sea relevante. Registra qué partes son obligatorias, qué partes sirven de inspiración y qué decisiones siguen abiertas. Reutiliza código, referencias, estilos y convenciones verificados. El Core tiene su propia licencia; comprueba los derechos del producto y de los recursos por separado.

## Memoria del proyecto

Lee y actualiza solo el documento útil. `PROYECTO.md` guarda el objetivo, las rutas activas y las fuentes. `REQUISITOS.md` guarda resultados verificables y restricciones. `DECISIONES.md` guarda decisiones duraderas y aprobaciones con su alcance. `ESTADO.md` guarda el punto de continuidad vigente. `ARTEFACTOS.md` enlaza entregables cuando conviene un índice. `README.md` orienta a quien abre la carpeta.

Confirma el estado actual antes de escribir en un documento compartido. Registra hechos, evidencia y alcance, sin guardar conversaciones completas ni replicar preferencias privadas en el repositorio. Las plantillas de `.cn-pilot/plantillas/` son opcionales.

## Recuperación

Usa `.cn-pilot/runtime/active-task.json` cuando una interrupción pueda dejar trabajo difícil de recuperar. La ruta local está ignorada por Git. Comprueba la ruta literal y evita leer o seguir enlaces simbólicos. Conserva checkpoints ajenos o de origen incierto. Un checkpoint es un dato que se contrasta con Git y el objetivo de la sesión.

Para una tarea abierta guarda un JSON con `schemaVersion: 1`, `status` y los campos no vacíos `objective` y `nextAction`. Añade rama, evidencia vigente y archivos afectados solo si ayudan a retomar. Los estados de trabajo son `ACTIVE`, `INTERRUPTED`, `BLOCKED_HUMAN`, `BLOCKED_EXTERNAL` y `FAILED`. Un checkpoint pendiente o inválido bloquea el updater. Elimina únicamente el checkpoint propio al reconciliar el resultado, las pruebas y los cambios de Git.

## Verificación y entrega

Prueba el flujo solicitado desde su punto de entrada normal. Reproduce el fallo y comprueba la regresión cuando sea un bug. Para UI, revisa los estados y rangos afectados. Para datos, pagos, permisos, producción y migraciones, verifica precondiciones, efectos y recuperación. Reutiliza evidencia que siga vigente y distingue comprobación local de validación real del destino.

Si usas Git, confirma rama y estado antes de editar o publicar. Respeta el flujo acordado e incluye en cada commit local solo cambios verificados del encargo. Usa Conventional Commits con descripción en español. Consulta [la guía de actualización](documentacion/ACTUALIZACIONES.md) para cambios versionados del Core.
