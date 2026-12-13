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
| 6 | 5 | Probar fallos, recuperación y regresiones | Node 24 en Windows 20/20. Ubuntu WSL2 con Node 22 y PowerShell 7.7.1, npm test 20/20 y 256/256 incluidas las 252 regresiones | COMPLETED |
| 7 | 5 | Instrucciones reproducibles | README, matriz y 15 enlaces locales verificados. Menú del tarball npm con CLI simulada y diff de los cinco archivos sin diferencias | COMPLETED |
| 8 | 6,7 | Revisar resultado y cambios | YAML y quick_validate válidos, diff --check limpio, sin coincidencias en el barrido de secretos. Sin cambios en skills, .claude, bin o entornos.cjs | COMPLETED |
| 9 | 8 | Registrar commits e intentar publicación | Rama publicada. [CI en 8ebec7d](https://github.com/bigfito/vibe-coding-skills/actions/runs/49163021278) exitosa. PR intentado y deshabilitado en el repositorio | COMPLETED |

## Incidencias

La ejecución inicial de la suite en WSL encontró supuestos de UID, terminal y rutas file:// sin espacios. Resuelto con git archive en un directorio temporal, setsid y un espacio de nombres de usuario aislado. Node y PowerShell temporales verificados por SHA-256.

El primer inventario omitió Copilot integrado por el nombre de su carpeta. Se validó la identidad del manifiesto en ambas ubicaciones y se agregó una regresión. La prueba de entrada inicialmente exclusiva de POSIX se amplió a lanzadores npm en Windows. La segunda instalación local en Windows copió cero archivos.

Los ensayos usan directorios temporales. La prueba de comportamiento independiente ejecutó dos tareas dependientes, corrigió una resta por una suma, reprodujo 2/2 casos correctos y obtuvo 5 en el ejemplo integrado. El evaluador exigió revalidar T1 al cambiar la revisión. La [matriz](../compatibilidad-loop.md) separa pruebas con fixtures, detección de productos y validación pendiente dentro de las aplicaciones.

## Cierre de la fase

**COMPLETED** según el criterio de publicación condicionada a permisos. La rama contiene el plan y la matriz (8f4afb2), el núcleo (cf47ad8), la integración y sus pruebas (0136ea1), los ajustes y la documentación (27f0606) y el disparador de CI (8ebec7d). La [ejecución de GitHub Actions](https://github.com/bigfito/vibe-coding-skills/actions/runs/49163021278) registró 20 aprobadas, cero fallos y cero omisiones en cada una de cuatro combinaciones de sistema y Node. Windows, macOS y Ubuntu usaron Node 24. Ubuntu también probó Node 18. La suite completa se ejecutó localmente en WSL2.

La integración de GitHub devolvió HTTP 403 al crear el PR. GitHub CLI rechazó CreatePullRequest y la API del repositorio confirmó `has_pull_requests=false`. El trabajo se conserva en [la rama publicada](https://github.com/bigfito/vibe-coding-skills/tree/feature/autonomous-implementation-loop). La configuración del repositorio y main se mantienen sin cambios. No se publicó una versión de npm.

## Ampliación de Kimi Work en Windows

**COMPLETED**. Se añadió el selector `kimi-work` para la skill de ejecución de fases y se verificó el catálogo de Work en Kimi 3.2.33. El instalador copió los cinco archivos en el perfil personal y sus SHA-256 coincidieron con los originales. La segunda ejecución escribió cero archivos. El índice de recursos de fábrica quedó intacto. El gestor de Kimi enumeró la entrada como `managed` y devolvió el manifiesto completo. La ficha de Work mostró los archivos y la opción **Use**.

Pasaron 23 pruebas portables en Windows y 23 en Ubuntu WSL2. También pasaron las 256 comprobaciones de integración y regresión en Ubuntu. La detección de Work omite sistemas sin un catálogo de Windows verificado.
