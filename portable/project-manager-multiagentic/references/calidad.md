# Controles de QA por puerta

## Aislamiento e higiene

1. Revisa el cambio completo respecto a la base acordada, incluidas rutas sin seguimiento. Usa `git --no-optional-locks status --short --untracked-files=all` y contrasta índice, diferencias y archivos nuevos. Bloquea cambios ajenos al alcance, residuos de pruebas, copias de prompts, bitácoras internas en producto y colisiones con otras etapas. No descartes ni limpies trabajo ajeno.
2. QA mantiene el árbol y el índice de origen intactos. Cuando una suite compila, genera cachés o modifica datos, reproduce el cambio completo en una copia temporal aislada con datos de prueba. No pruebes solo HEAD si hay cambios pendientes. Verifica la huella antes y después. Usa el directorio temporal del sistema y elimina únicamente los recursos propios en `finally` o equivalente.
3. Revisa los bytes del texto versionado afectado. Por defecto exige UTF-8 sin BOM, LF sin CR y salto final. En `.ps1` con caracteres no ASCII para Windows PowerShell 5.1 conserva UTF-8 con BOM y LF y exige cero errores de `System.Management.Automation.Language.Parser::ParseFile`. Respeta formatos binarios y requisitos expresos de plataforma o `.gitattributes`. Documenta excepciones y escala incompatibilidades, sin reformatear el repositorio.
4. No leas, registres ni transfieras secretos, archivos `.env`, credenciales, cookies ni tokens. Usa datos sintéticos, evidencia mínima saneada y referencias seguras a configuración. Excluye valores sensibles de comandos, informes, trazas y capturas. Revisa permisos, privacidad y límites de confianza.

## Pruebas y dictamen

- Para cada criterio verifica el artefacto y reproduce las pruebas pertinentes. Cruza contratos reales como vista SQL y consulta JDBC, validador e ingesta, DOM y navegador. Un mock unitario aislado no cubre esa frontera.
- Para parsers y validadores exige un caso positivo y otro que rompa el contrato en una muestra temporal. Por ejemplo, quita una columna obligatoria y comprueba que falla por el motivo esperado. Restituye la muestra y verifica el caso válido. Nunca alteres producción.
- Repite las pruebas afectadas y la regresión relevante sobre la misma revisión. Señala omisiones y fallos preexistentes por separado. Una simulación no acredita la integración real.
- Emite `RECHAZADO` ante un defecto bloqueante comprobado. Si falta acceso, evidencia o presupuesto indispensable, identifica una revisión incompleta y bloquea la puerta. Emite `APROBADO` solo con todos los criterios obligatorios demostrados, sin bloqueantes ni regresiones conocidas. Registra menores con acción y responsable. Un cambio posterior exige revalidar lo afectado.

## E2E para UI e IA

Define casos, navegadores, datos, límites y expectativas antes del cierre documental. Si solo hay UI, verifica las interacciones pertinentes. Si solo hay IA, usa su interfaz real disponible. Con UI e IA ejecuta ambas fases en navegador real. Los nombres de modo son convenciones, comprueba las opciones existentes antes de usarlas.

1. **Determinista (`--sin-llm`).** Aísla el servicio de prueba en loopback, sin llamadas externas al modelo. Verifica ratón, teclado, foco, accesibilidad, formularios, búsqueda, filtros, ordenación, paginación, superposiciones, escritorio y móvil. Simula errores de conexión, cancelación y streaming SSE cuando corresponda. Distingue el coste del modelo de otros recursos.
2. **Completa (`--completo`).** Requiere autorización explícita para proveedor, modelo, datos y presupuesto máximo de turnos, tiempo y coste. Verifica consultas válidas, inválidas y fuera de dominio, resistencia a instrucciones incrustadas, citas contra fuentes, memoria, aislamiento y cierre. Detén el ejercicio al alcanzar el límite. Si falta autorización deja los casos necesarios bloqueados, sin sustituirlos por simulaciones.

| Caso y fase | Datos y precondición | Esperado | Observado | PASA / FALLA / BLOQUEADA | Capa | Evidencia saneada |
|---|---|---|---|---|---|---|
| … | … | … | … | … | … | … |

Clasifica defectos por `frontend`, `backend`, `datos_entorno` o `mixto`. Conserva la evidencia mínima para reproducir cada fallo y compara con la repetición tras corregirlo.
