# Implementación de autonomous-implementation-loop

Proyecto bigfito/vibe-coding-skills · base d078863 · rama feature/autonomous-implementation-loop

## Evaluación y plan

El paquete 2.3.0 usa Node ≥18 sin dependencias, preflight CommonJS, menú ESM y cuatro destinos históricos. Los dos instaladores sin Node y los dos auxiliares de Antigravity recorren skills/* sin filtro. Los .skill de ese árbol incluyen instrucciones para otros destinatarios. Mantener el catálogo nuevo en portable/ evita publicarlo por esas rutas. Incluirlo en files de npm y en el menú existente, con detección independiente y copia del directorio completo. Conservar los números y la semántica del catálogo histórico. No había workflows ni guía de contribución adicional. Probar con node:test y tests/run-tests.sh, sin publicar una versión.

| ID | Depende de | Trabajo y criterio de aceptación | Método y última evidencia | Estado |
|---|---|---|---|---|
| 1 | — | Identificar todos los puntos de copia | Lectura de README, package.json, bin, lib, scripts y pruebas | COMPLETED |
| 2 | 1 | Verificar nueve superficies con fuentes primarias | Matriz de nueve superficies con enlaces a las fuentes primarias | COMPLETED |
| 3 | 2 | Ciclo portable y reanudable | quick_validate válido, prueba independiente T1/T2 con 2 fallos corregidos, revisión renovada y cierre verificado | COMPLETED |
| 4 | 2 | Separar identidad, versión, integración y destino | Windows reconoció siete superficies, Copilot integrado verificado por manifiesto. Las restantes se probaron con fixtures | COMPLETED |
| 5 | 3,4 | Integrar menú, CLI y paquete | Dry-run de ambos ámbitos, 15 archivos instalados en tres rutas temporales y cinco recursos incluidos por npm | COMPLETED |
| 6 | 5 | Probar fallos, recuperación y regresiones | 20 pruebas verdes en Windows. Ejecutar de nuevo la suite de Linux tras agregar soporte para npm en Windows | VERIFYING |
| 7 | 5 | Instrucciones reproducibles | Revisar ejemplos y enlaces | PENDING |
| 8 | 6,7 | Revisar resultado y cambios | Inspeccionar diff y paquete | PENDING |
| 9 | 8 | Registrar commits e intentar publicación | Comprobar rama remota y PR | PENDING |

## Incidencias

La ejecución inicial de la suite en WSL encontró supuestos de UID, terminal y rutas file:// sin espacios. Repetir con git archive en un directorio temporal, setsid y espacio de nombres de usuario aislado. Usar Node y PowerShell temporales verificados por SHA-256.
