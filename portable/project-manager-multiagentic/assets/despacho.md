# Despachos autocontenidos

Guarda en `prompts/` un archivo por etapa, corrección y rescate, además de `PLANTILLA-REVISION-QA.md` y `PLANTILLA-RESCATE.md`. Para cada encargo copia primero el bloque 0 sin insertar título ni preámbulo. Sustituye todos los campos y añade la parte común y un único rol. Explicita las dos políticas incluso cuando ambas sean negativas.

```text
0. REGLA OBLIGATORIA DE REPORTE DE ESTATUS Y POLÍTICA DE SUBAGENTES
- Tras leer el plan, anuncia el inicio en el chat. Informa al cerrar cada subbloque y como máximo cada <X, por defecto 5> minutos mientras trabajas. Comprueba la hora entre operaciones y divide esperas largas si es posible.
- Usa 2–3 líneas visibles y este formato literal con valores reales.
  [HH:MM | E<N> · <Agente>] Haciendo: <actividad> | Avance: <resultado concreto> | Siguiente: <paso>
- Registra las horas en <iniciativa>/entregas/E<N>-entrega-v<k>.md. Si eres QA, devuélvelas en el chat para que las registre el orquestador en el dictamen.
- Subagentes de implementación — <NO AUTORIZADOS | AUTORIZADOS, modelo, esfuerzo, máximo, rutas disjuntas y límites>.
- Subagentes del orquestador — <NO AUTORIZADOS | AUTORIZADOS, modelo y esfuerzo para apoyo, QA y rescate, máximo y límites>.
- No heredes permisos de otro rol. Si el cliente no permite reportar durante una operación, avisa antes y reporta al recuperar control. No inventes horas ni programes trabajo futuro.
```

## Parte común

- Identifícate como <rol, agente, modelo, esfuerzo, modo>. Confirma la recepción, revisión base, etapa y versión. Informa de límites de capacidad o cuota antes de actuar.
- Objetivo, requisitos, criterios, exclusiones y contrato congelado — <texto suficiente para ejecutar y verificar>. Entradas y dependencias — <archivos, secciones, revisiones y activos comprobables>.
- Ámbito de escritura — <rutas exactas o ninguna>. Respeta el trabajo de otros agentes. Si hay una colisión, detén esa parte y avisa. Prohibido commit, push, merge, revelar secretos o cambiar el entorno compartido.
- Verificación — <comandos, resultados esperados, prueba negativa y condiciones de bloqueo>. Entrega — <ruta de salida o respuesta en chat, estructura y evidencia requerida>. Si no tienes acceso al material, indica cuál falta.

## Implementación o documentación

Realiza solo <paquete WBS>. Comprueba las fronteras reales entre capas. Entrega archivos modificados, resultados por criterio, fallos, limitaciones y pendientes. Para corrección <i de máximo> añade los bloqueantes de la última revisión, reproduce el fallo, corrige la causa y comprueba las regresiones. Conserva el alcance.

## Revisión QA

Actúa como auditor de solo lectura. Compara <base y huella de cambios> con <entrega>. Reproduce por tu cuenta las pruebas en un entorno aislado. Revisa criterios, higiene, seguridad, privacidad, contratos y regresiones. Devuelve en el chat evidencia por criterio, bloqueantes B-01 y menores M-01 con pasos reproducibles, conteos y dictamen. Si una comprobación obligatoria es imposible, deja constancia del bloqueo sin aprobar. No edites ni siquiera el informe en el proyecto.

## Rescate técnico

Lee <todas las entregas y revisiones hasta la última> y explica por qué persisten los bloqueantes. Conserva el contrato y el comportamiento ya aprobado. Demuestra el fallo antes de corregirlo, realiza la intervención mínima en <rutas> y presenta una nueva entrega y la evidencia de regresión. Si necesitas modificar el contrato o no hay solución viable, detente y eleva opciones. Espera un QA independiente.
