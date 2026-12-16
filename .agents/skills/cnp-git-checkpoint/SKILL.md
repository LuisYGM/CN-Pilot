---
name: cnp-git-checkpoint
description: Preparar o crear commits locales seguros, revisar cambios y recuperar el estado Git sin mezclar trabajo ajeno ni publicar.
---

# Git y continuidad

Si existe Git, inspecciona rama, status, diff e índice antes de editar o crear commits. No inicialices Git por rutina. Conserva cambios ajenos; evita secretos, datos privados y temporales. Agrupa cambios por unidad lógica, verifica lo afectado y stagea solo rutas pertinentes. Usa Conventional Commits con descripción en español. Comprueba hash y estado final. El commit local no implica push ni publicación.

Si una interrupción deja trabajo pendiente, registra en ESTADO.md el punto de continuidad y contrástalo con los archivos y Git al retomar. No crees un registro por cada acción.
