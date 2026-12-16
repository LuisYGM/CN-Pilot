# Actualizar CN Pilot

Requiere Git y Node.js 20 o posterior. Ejecuta el updater sobre una rama con el árbol de archivos rastreados limpio. Comprueba que sea el proyecto correcto y que no haya un checkpoint abierto. Conserva las personalizaciones y decide cómo reconciliar cualquier conflicto antes de repetir.

## Desde 3.2.3 o una instalación versionada anterior

Una vez que el Core 4.0.0 esté publicado en el `main` canónico, clona esa fuente en una carpeta aparte. Usa el updater de la **fuente nueva**, porque los updaters anteriores validan el esquema y las comprobaciones de su generación.

```powershell
git clone --branch main https://github.com/LuisYGM/CN-Pilot.git CN-Pilot-fuente
git -C CN-Pilot-fuente remote get-url origin
git -C CN-Pilot-fuente rev-parse HEAD
node CN-Pilot-fuente/.cn-pilot/update/updater.mjs verify-manifest
node CN-Pilot-fuente/.cn-pilot/update/updater.mjs status --target "<proyecto>" --source-dir "CN-Pilot-fuente"
node CN-Pilot-fuente/.cn-pilot/update/updater.mjs update --target "<proyecto>" --source-dir "CN-Pilot-fuente"
```

Contrasta el SHA de la fuente con el publicado y confirma versión, compatibilidad y conflictos antes de ejecutar `update`. El candidato local se prueba en clones aislados. El proceso normal empieza cuando la versión esté disponible en el repositorio canónico.

La retirada se basa en los archivos y hashes del manifiesto instalado. Un archivo administrado modificado bloquea su retirada. Tus archivos fuera del inventario, incluidas configuraciones y skills propias, conservan su ubicación. Ajusta manualmente las personalizaciones que dependan de los procedimientos anteriores antes de volver a actualizar.

## Desde 4.0.0

```powershell
node .cn-pilot/update/updater.mjs status
node .cn-pilot/update/updater.mjs update
```

El updater verifica fuente, inventario y hashes, y crea un commit local después de Core QA. Revisa ese commit y el estado de Git.

## Incidencias

Si faltan el manifiesto o su procedencia, recupera el baseline verificable de la instalación y revisa sus diferencias. No uses el arranque sin baseline para retirar archivos antiguos. Una migración histórica de rutas del proyecto es una operación aparte. `migrate` muestra el plan de 1.x a 2.0 y `--approve-migration` requiere autorización específica.

Si falla QA tras aplicar, el updater deja el diff sin commit para recuperación. Inspecciona el SHA anterior y el diff. Identifica las rutas escritas con el manifiesto viejo y el nuevo. Si decides revertir, restaura solo los cambios administrados desde el SHA anterior y retira únicamente las altas verificadas del intento. Conserva el resto del árbol. Corrige la causa y vuelve a comprobar `status` antes de repetir.
