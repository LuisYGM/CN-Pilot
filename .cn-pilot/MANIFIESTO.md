# Distribución de CN Pilot

El inventario versionado con hashes se encuentra en [update/manifest.json](update/manifest.json). La distribución incluye `AGENTS.md`, el Core de `.cn-pilot/` y las skills nativas administradas de `.agents/skills/`.

El updater conserva archivos del proyecto y aplica cambios solo a partir del inventario y los hashes del baseline. Los documentos de contexto, recursos, producto, entregables, configuraciones personales y runtime quedan bajo control del proyecto.

La verificación de una distribución canónica debe incluir `node .cn-pilot/update/updater.mjs verify-manifest` además de Core QA y las pruebas.
