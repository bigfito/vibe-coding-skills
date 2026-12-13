# Registro de fase

Sustituye los ejemplos. Mantén un único bloque JSON y añade notas fuera de él. Usa PENDING, IN_PROGRESS, VERIFYING, COMPLETED o BLOCKED. Cada comprobación requiere `result` igual a PASS, `evidence` y `revision` vigentes para cerrar. Registra también FAIL y SKIPPED cuando proceda. Usa `issues` para pendientes y `commits` para identificadores disponibles. Completa los cinco controles de cierre con el mismo formato de evidencia.

```json
{
  "project": "mi-proyecto",
  "phase": "3",
  "revision": "r1",
  "threshold": 3,
  "stop": null,
  "tasks": [{
    "id": "T1",
    "description": "Rechazar una entrada vacía",
    "depends": [],
    "status": "PENDING",
    "criteria": [{
      "criterion": "La entrada vacía produce un error de validación",
      "method": "Prueba de aceptación de entradas",
      "result": null,
      "evidence": "",
      "revision": ""
    }],
    "lastAction": "Identificado en el plan",
    "attempts": [],
    "issues": [],
    "commits": []
  }],
  "gates": {
    "tests": {},
    "integrations": {},
    "documentation": {},
    "regressions": {},
    "defects": {}
  }
}
```

Para un control sin aplicación documenta la comprobación que demuestra esa conclusión. Nunca registres como aprobada una prueba que omitiste.
