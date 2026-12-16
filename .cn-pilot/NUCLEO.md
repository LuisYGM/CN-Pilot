# Núcleo de CN Pilot

## Organización

- recursos/: referencias originales y materiales proporcionados; no los alteres por rutina.
- producto/: código o fuente de producción de proyectos nuevos cuando tenga sentido. Un proyecto existente mantiene sus rutas y convenciones; no lo migres para satisfacer esta plantilla.
- artefactos/: entregables de apoyo, diseños, informes y documentación cuya conservación aporte valor. Crea carpetas solo cuando haya contenido real.

En WordPress nuevo que controla su código fuente, usa la estructura nativa bajo producto/wp-content/; no incluyas instalaciones completas ni datos vivos por defecto. Una referencia aprobada rige únicamente su alcance y fidelidad; diferencia inspiración, autorización de uso y decisión confirmada.

## Contexto y continuidad

Consulta lo pertinente al comenzar o retomar: PROYECTO.md (objetivo, fuentes y entorno), REQUISITOS.md (alcance y criterios), DECISIONES.md (acuerdos duraderos), ESTADO.md (situación, dificultad pendiente y siguiente acción) y ARTEFACTOS.md (índice de entregables útiles). Mantén estos documentos solo cuando la información tenga valor en futuras sesiones. Las plantillas especializadas de .cn-pilot/plantillas/ son opcionales; para documentos simples usa el contexto existente o una estructura adaptada a la tarea. Para decisiones de arquitectura que necesiten detalle, registra contexto, alternativas, razón y consecuencias sin duplicar DECISIONES.md. No dupliques historias, chats, planes ni registros.

Para retomar una tarea, contrasta ESTADO.md con los archivos, Git y la evidencia vigente. Si hay trabajo ajeno o incierto, consérvalo y evita mezclarlo. Antes de interrumpir un trabajo complejo deja la próxima acción y lo que falte verificar en ESTADO.md. No existe checkpoint técnico obligatorio.

## Trabajo y evidencia

Elige el stack, herramientas y método según el encargo y los permisos reales. Planifica cuando dependencias o riesgo lo justifiquen; no impongas artefactos, fases, revisiones ni subagentes. Un bug merece reproducción y regresión; un cambio visual, comprobar los estados y rangos afectados; datos, permisos, pagos y producción, precondiciones y recuperación acordes al riesgo. Reutiliza evidencia vigente y distingue pruebas locales de resultados en el destino.

Usa Git si está presente: inspecciona rama, diff e índice, preserva modificaciones ajenas y crea commits locales solo cuando corresponda. No inicialices un repositorio ni publiques sin autorización. Conserva configuración privada fuera del repositorio y nunca registres secretos.
