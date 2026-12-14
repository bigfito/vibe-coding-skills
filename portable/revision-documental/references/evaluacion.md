# Evaluación, evidencia y decisión de entrega

## Clasificación

Por cada hallazgo registra ID estable, categoría, severidad, documento, ubicación exacta, descripción, evidencia, impacto, recomendación, estado y confianza justificada. Vincula requisitos, símbolos, pruebas, ADR, revisión y acciones cuando existan. Si el defecto consiste en una ausencia, delimita los lugares examinados. Usa confianza alta para evidencia directa corroborada, media para una observación parcial y baja para una hipótesis que requiere verificación.

| Severidad | Criterio |
|---|---|
| CRITICAL | Riesgo grave de seguridad, operación, comprensión esencial o entrega responsable |
| HIGH | Contradicción arquitectónica relevante, error técnico importante o información esencial ausente |
| MEDIUM | Omisión relevante, información parcialmente desactualizada o inconsistencia acotada |
| LOW | Problema menor de claridad, formato o redacción |
| INFO | Mejora sugerida sin defecto confirmado |

Usa OPEN para un defecto vigente, FIXED solo con la verificación posterior satisfactoria, NEEDS_DECISION para una resolución humana, NEEDS_VERIFICATION para una comprobación pendiente, ACCEPTED_RISK solo con referencia a aceptación explícita por quien puede decidir y NOT_APPLICABLE con justificación. Nunca conviertas una condición bloqueante en resuelta por cambiarle la etiqueta.

## Calificación reproducible

Fija previamente los criterios observables y la población por dimensión. Define qué afirmaciones, procesos o documentos se comprobarán y cómo vas a muestrearlos. Usa resultados binarios para criterios atómicos. Separa criterios parciales antes de evaluarlos. No cambies el denominador para ocultar incumplimientos. En cada dimensión cita evidencia, cuenta aprobados, fallidos y pendientes, justifica cobertura y limitaciones y distingue antes y después.

| Dimensión | Clave | Peso | Ejemplos de comprobaciones |
|---|---|---:|---|
| Exactitud técnica | exactitud | 20 | Procedimientos reproducibles, versiones y ejemplos correctos |
| Correspondencia con código | codigo | 20 | Rutas, comportamiento, fallos y contratos contrastados |
| Consistencia transversal | consistencia | 15 | Misma semántica entre diseño, configuración, guías y pruebas |
| Cobertura documental | cobertura | 15 | Artefactos esenciales y recorrido de operación cubiertos |
| Diagramas | diagramas | 10 | Contenido, dirección, legibilidad y vigencia comprobados |
| Trazabilidad y decisiones | trazabilidad | 10 | Enlaces de requisitos y motivos verificables de ADR |
| Calidad editorial | editorial | 5 | Comprensión, idioma, ejemplos, enlaces y estructura |
| Mantenibilidad | mantenibilidad | 5 | Fuente editable clara, control de duplicados y actualización |

Puntuación por dimensión = 100 × aprobados / (aprobados + fallidos). Excluye únicamente criterios genuinamente inaplicables y justifícalos. Un documento necesario cuya ausencia confirmaste es un fallo. Una fuente inaccesible implica evidencia pendiente. Si no hay muestra defendible o falta verificación relevante, marca NOT ASSESSED y explica el efecto. No publiques una nota global definitiva si hay dimensiones sin evaluar. Para una dimensión íntegramente inaplicable explica el ajuste de pesos antes de puntuar. Solo entonces redistribuye su peso de forma proporcional entre las demás. Otros ajustes deben quedar justificados y sumar 100.

Global = suma de notas por pesos dividida entre la suma de los pesos aplicables. Clasifica antes de redondear. Desde 95, Excellent. Desde 85, Very Good. Desde 70, Acceptable with Improvements. Desde 50, Significant Remediation Required. Por debajo de 50, Not Ready. La banda orienta la priorización y es independiente del veredicto.

### Cálculo opcional

Con Node 18+ ejecuta `node <ruta-de-skill>/scripts/puntuar.mjs <datos.json>` sobre datos saneados. El script lee un objeto por claves de la tabla con los pesos originales. Cada clave contiene una lista de criterios con `criterio`, `resultado` (PASS, FAIL, PENDING o NA) y `evidencia` (referencia, limitación o justificación de exclusión). Ejemplo parcial que debe producir una global nula mientras falten las otras dimensiones.

```json
{
  "codigo": [
    {"criterio":"La ruta coincide", "resultado":"PASS", "evidencia":"API-1 y prueba de ruta T-1"},
    {"criterio":"El error coincide", "resultado":"FAIL", "evidencia":"H-02"}
  ],
  "diagramas": [
    {"criterio":"Legibilidad", "resultado":"PENDING", "evidencia":"Sin renderizador local"}
  ]
}
```

El cálculo no comprueba las fuentes ni decide la entrega. Si usas pesos personalizados, documenta el cálculo manual.

## Cierre

Confirma que inventariaste las fuentes accesibles y revisaste todas las áreas acordadas, contrastaste las afirmaciones relevantes, evaluaste diagramas y decisiones, buscaste contradicciones y brechas, trazaste requisitos y pruebas, aplicaste y verificaste las correcciones seguras autorizadas, documentaste las limitaciones y pendientes y emitiste el veredicto. Si falta una actividad, indica auditoría parcial y su impacto.

Aplica esta prioridad y emite exactamente un veredicto.

1. **NOT READY** ante un bloqueo demostrado. Incluye CRITICAL sin resolver, HIGH que compromete un requisito esencial, contradicciones arquitectónicas críticas, procedimiento indispensable incorrecto, falta confirmada de documentación de seguridad esencial o incumplimiento obligatorio de entrega.
2. **INSUFFICIENT EVIDENCE** cuando no hay bloqueo ya demostrado pero falta evidencia de componentes críticos o la cobertura impide decidir. Nunca declares lista la entrega si falta evidencia crítica.
3. **READY WITH CONDITIONS** solo si los criterios esenciales están demostrados y quedan condiciones acotadas sin bloqueos, con acción, responsable por confirmar si se desconoce y criterio de cierre.
4. **READY FOR DELIVERY** si están demostrados los criterios de aceptación y no quedan condiciones ni bloqueos. Cita la evidencia decisiva. Una nota alta por sí sola no habilita este resultado.
