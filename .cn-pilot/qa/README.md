# Mantenimiento del Core

Desde la raíz canónica, con Node.js disponible:

    node .cn-pilot/qa/core-check.mjs
    node --test .cn-pilot/qa/core-check.test.mjs

Estos checks validan estructura e instrucciones; no prueban que Codex aplique una skill ni que un producto funcione. No forman parte del flujo de trabajo de proyectos derivados. El workflow de GitHub solo ejecuta los checks en el repositorio canónico; no exige Node en copias.

Para evaluar comportamiento en el futuro, usa copias temporales con casos pequeños y resultados conocidos: bug responsive, feature con prueba de regresión, recuperación de una tarea desde ESTADO.md, implementación guiada por referencia, tarea no web y manejo de permisos. Usa mensajes naturales sin nombrar CN Pilot ni pedir skills. Compara el resultado, evidencia, cambios ajenos preservados y coste/duración bajo condiciones comparables. Distingue descubrimiento de skills, uso observado y resultado efectivo. Registra bloqueos de entorno como inconclusos y no deduzcas rendimiento de una sola ejecución.
