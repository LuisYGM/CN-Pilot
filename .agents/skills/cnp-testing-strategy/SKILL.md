---
name: cnp-testing-strategy
description: Diseña y ejecuta pruebas proporcionales para funcionalidades, regresiones y cambios de riesgo cuando importa elegir la evidencia adecuada.
---

# Estrategia de pruebas

Elige pruebas según el comportamiento y el riesgo. Para texto o CSS localizado comprueba la fuente y la salida afectada cuando el runtime esté disponible. Para un bug reproduce el fallo, explica la causa y verifica una regresión. Para funcionalidad, enlaza criterios con evidencia del flujo normal. Para auth, pagos, persistencia, redirects y migraciones comprueba casos negativos, estado final, límites y recuperación.

Usa checks existentes de sintaxis, tipos, build o dominio cuando detecten el fallo. Añade integración o navegador cuando la afirmación requiera runtime. Distingue fallo de la herramienta y fallo del producto. Después de corregir, repite los checks afectados y reutiliza la evidencia vigente. Una autocorrección sigue siendo comprobación propia.

Antes de probar UI revisa HTML, CSS, semántica, tamaños intrínsecos, wrapping, estados y navegación. Selecciona viewports representativos por puntos de cambio y referencia aprobada. Para móvil genérico, 360 px es un punto inicial. Cubre foco y teclado, comportamiento entre anchos, red y consola cuando importen. Usa captura cuando permita comprobar paridad o una decisión visual. Una revisión humana puede aportar evidencia de composición que un escaneo automatizado no transmite.

Abre directamente HTML portátil cuando baste. Usa HTTP local si el navegador lo exige y el runtime real si se verifica backend. En prototipos comprueba estados representados y evita declarar integración. Para contratos complejos, verifica primero un recorrido real que atraviese UI, API y datos antes de ampliar superficie.

Si una comprobación propia controla publicación, seguridad o cierre, valida su interpretación con un caso conocido que pase y otro que falle por la condición esperada. Usa un fixture aislado y evita ejecutar el efecto protegido. Si falta evidencia material, explica qué quedó sin verificar.
