---
name: autonomous-implementation-loop
description: Ejecuta o reanuda una fase de un plan de implementación de software. Úsala cuando se pida implementar tareas dependientes, verificar criterios, corregir fallos y persistir evidencia hasta cerrar la fase o encontrar un impedimento real.
---

# Ejecución verificable de una fase

## Inspeccionar y preparar

1. Lee el plan y las instrucciones aplicables. Delimita la fase solicitada y sus entregables obligatorios. Contrasta dependencias, integraciones y criterios con el repositorio, cambios locales, pruebas, comandos y documentación. Conserva el trabajo ajeno. Si falta un criterio, búscalo en los requisitos. Si sigue indeterminado, registra el bloqueo preciso y avanza en tareas independientes.
2. Abre el registro indicado por el usuario, por defecto `docs/implementation/phase-progress.md` dentro del proyecto. Si falta, parte de la [plantilla de progreso](assets/phase-progress.md). Preserva el formato preexistente y separa proyectos y fases. Escribe solo en la ruta de progreso autorizada, sin alterar código para guardar estado. Omite secretos, datos privados y salidas sensibles. Si no puedes persistir, informa del impedimento y entrega un punto de reanudación.
3. Reconcilia el plan con el registro en cada inicio. Incluye todas las tareas obligatorias, incluso las ya implementadas. Registra ID, descripción, dependencias, criterios observables y cómo comprobar cada uno. Examina implementación, revisión y cambios sin commit. Revalida la evidencia contra el estado actual. Reabre tareas obsoletas y dependientes afectadas. Reintenta bloqueos solo si cambiaron sus condiciones. Tras una interrupción revisa los efectos de la última acción antes de repetirla.
4. Usa una revisión de trabajo distinguible, por ejemplo commit y huella del diff relevante incluidos archivos nuevos, excluyendo el registro. Actualízala al cambiar el alcance o el código. Renueva evidencia solo después de comprobar que sigue vigente. Guarda el registro tras cada transición, corrección, verificación y bloqueo, y antes de detenerte si es posible.

## Ejecutar hasta agotar el trabajo viable

- Elige en orden del plan la primera tarea pendiente con dependencias comprobadas. Prioriza terminar trabajo en curso. Comprueba primero si ya satisface los criterios. Si requiere cambios, pasa a IN_PROGRESS y aplica el mínimo cambio coherente con arquitectura, seguridad, dependencias y pruebas del proyecto. Respeta el alcance, autorizaciones, cancelación y presupuesto.
- Pasa a VERIFYING. Ejecuta las comprobaciones pertinentes, por ejemplo pruebas de aceptación, unitarias, integración, compilación, tipos o validación funcional. Asocia cada criterio con método, resultado real, revisión y evidencia reproducible (comando, código de salida, cantidades o artefacto). Una prueba omitida, fallida o imposible sigue abierta. Solo marca COMPLETED con todos los criterios vigentes y sin incidencias abiertas.
- Ante fallos aplica la [recuperación](references/recovery.md), vuelve a verificar y registra el resultado. Si una tarea queda BLOCKED, continúa con las independientes. Detecta dependencias inexistentes o cíclicas. Repite el ciclo sin pedir aprobación para pasos rutinarios y sin sobrepasar permisos.
- Al terminar las tareas comprueba la fase integrada. Exige cobertura de todas las tareas y criterios obligatorios, pruebas pertinentes en verde, integraciones operativas, documentación coherente, ausencia de regresiones conocidas y defectos bloqueantes, y evidencia registrada. Si algo falla reabre el trabajo afectado y repite. Generar código, compilar o pasar una prueba aislada es insuficiente.

## Decidir y salir

Con el formato de la plantilla puedes ejecutar el [evaluador opcional](scripts/evaluate.mjs) con `node <ruta-de-la-skill>/scripts/evaluate.mjs <registro> <revisión-actual>`. Solo lee el registro. No ejecuta comandos del plan ni comprueba por sí mismo la veracidad de la evidencia. Sin ese entorno aplica los mismos criterios manualmente.

Si queda trabajo viable, continúa. Al salir guarda un [informe](assets/execution-report.md) con exactamente un estado de fase.

- INTERRUPTED si cancelación, herramientas, sesión o límites detienen la ejecución. Si el corte fue abrupto reconstruye el estado en la próxima sesión.
- COMPLETED únicamente cuando se cumple todo el cierre anterior.
- BLOCKED si un impedimento concreto deja sin trabajo viable incluso después de completar tareas independientes.
- PARTIALLY_COMPLETED si hubo entregas verificadas y queda trabajo pendiente en un corte parcial acordado.

La continuación entre sesiones requiere volver a invocar la skill con el plan y el registro. La programación externa y la ampliación de permisos quedan fuera de esta tarea.
