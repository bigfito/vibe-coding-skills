# Plantillas de evidencia y comunicación

## entregas/E<N>-entrega-v<k>.md

- Identidad de la etapa, versión, agente, modelo, rol, esfuerzo, modo, subagentes realmente utilizados y responsables de cada ruta.
- Fecha, zona horaria, inicio, reportes visibles y fin. Si falta una marca, indícalo.
- Base, rama, rutas, huella exacta del cambio auditado (incluidos archivos nuevos), contrato y exclusiones.
- Decisiones, correcciones intentadas, resultado antes y después, desviaciones, deuda y riesgos.
- Evidencias saneadas, costes observables y pendientes para el siguiente agente.

| Requisito y criterio | Cambio | Comando y entorno | Esperado | Observado y código de salida | Evidencia |
|---|---|---|---|---|---|
| … | … | … | … | … | … |

Para cada suite cuenta ejecutadas, aprobadas, fallidas, omitidas y bloqueadas sin duplicar casos. Distingue pruebas repetidas de casos únicos. Si la herramienta no ofrece un dato, indícalo.

## revisiones/E<N>-revision-v<k>.md

El orquestador conserva el resultado devuelto por QA sin cambiar su sentido.

- Revisor, independencia o excepción aceptada, fecha, horas, objeto revisado y comprobación de su huella.
- Alcance, criterios reproducidos, controles de higiene y privacidad, comandos, conteos y resultados de QA separados de los del autor.
- Para cada hallazgo indica ID, severidad, requisito, archivo y línea o escenario, pasos mínimos, esperado, observado, impacto y condición de cierre. Clasifica `B-01` y siguientes como bloqueantes, `M-01` y siguientes como menores con dueño y plazo.
- Dictamen completo — `APROBADO` o `RECHAZADO`. Si falta evidencia obligatoria, deja la revisión pendiente y la puerta bloqueada. Identifica qué falta y quién lo resuelve.
- Próxima acción, responsable y versión. Vincula el commit solo tras verificarlo.

## Informe tras revisión o etapa

**Estado** — Verde / Ámbar / Rojo, con motivo.

- **Global** — <aprobadas>/<N> etapas, <100 × aprobadas / N> %, puerta actual y enlace al tablero. Excluye G0. Si N aún no está definido, informa «sin calcular».
- **Local** — E<n>, responsable, versión, intentos, correcciones consumidas y rescates. Dictamen, pruebas por suite y commit verificado o motivo pendiente.
- **Entregado y siguiente paso** — Hitos comprobados, trabajo abierto, siguiente puerta, prerrequisito y responsable.
- **Riesgos o incidencias** — Hasta tres, cada uno con dueño y mitigación.
- **Decisión** — Opciones, recomendación y conveniencia de cambiar agente, modelo o presupuesto.

En el cierre añade alcance entregado y excluido, trazabilidad, validación integral, estado de merge y publicación, servicios detenidos y acciones de retrospectiva con fecha y dueño.
