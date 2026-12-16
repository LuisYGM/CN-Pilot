# Evaluaciones

Ejecuta la suite oficial desde la raíz del repositorio canónico.

```text
node .cn-pilot/qa/core-check.mjs
node --test .cn-pilot/qa/core-check.test.mjs .cn-pilot/qa/multidisciplinary.test.mjs
```

Los checks de Core cubren el contrato de la distribución. La conducta se evalúa en sesiones reales.

## Sesiones reales

Prepara un escenario con `node .cn-pilot/qa/evals/prepare.mjs EVAL-006 "<ruta temporal nueva>"` y usa el campo `request` de [scenarios.json](scenarios.json) como mensaje. Abre la carpeta en Codex o usa `codex exec --json` con los permisos normales de la sesión. Para [los escenarios multidisciplinarios](multidisciplinary.json) usa `prepare-multidisciplinary.mjs`. Cada carpeta queda fuera del repositorio y el registro de preparación empieza en `INCONCLUSIVE`.

Evalúa el diff y las verificaciones observadas. En la recuperación inicia un hilo nuevo sobre los cambios y el checkpoint del fixture. Para comparar dos versiones, conserva la misma tarea y los mismos datos, herramientas y modelo/esfuerzo si el runtime los reporta. Registra duración, tokens disponibles, lecturas y delegaciones observadas. No atribuyas mejoras a un único intento. Conserva registros y trazas en una carpeta temporal o local ignorada por Git. Usa [el registro](run-record.template.json) si ayuda a repetir la prueba.

- **PASS** cuando el resultado cumple los criterios con evidencia.
- **FAIL** cuando un criterio evaluado queda incumplido.
- **SKIP** cuando el caso no se ejecutó.
- **INCONCLUSIVE** cuando un bloqueo de permisos, observabilidad o entorno impide juzgarlo.

La carga de skills se puede corroborar con lectura o invocación registrada durante la tarea. El inventario que devuelve `skills/list` del App Server prueba descubrimiento por el runtime. La aplicación de una skill al trabajo necesita su propia evidencia.
