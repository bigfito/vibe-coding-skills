# Guía de contraste técnico

## Fijar evidencia y cobertura

Registra fecha, rama, commit o versión, cambios sin confirmar y fuentes accesibles. Si no hay control de versiones, identifica los artefactos mediante versión, fecha y huella cuando sea viable. Separa lo desplegado, lo que pertenece a la revisión y lo que solo existe en la rama de trabajo. No mezcles versiones de un contrato.

Localiza README, guías de contribución y desarrollo, arquitectura y decisiones, requisitos funcionales y no funcionales, API, datos, diagramas, instalación, configuración, despliegue, infraestructura, dependencias, integraciones, CI/CD, pruebas, seguridad, observabilidad, runbooks, glosarios, cambios y limitaciones. Incluye documentación generada, imágenes y fuentes externas accesibles. Marca duplicados, contradicciones, omisiones, versiones obsoletas e históricos válidos.

Para cada afirmación relevante registra su lugar y contrástala con una fuente independiente cuando exista. Recorre el camino inverso desde puntos de entrada, migraciones, configuración y pruebas hasta su documentación. Usa rutas y líneas comprobadas, símbolos, secciones, ID de prueba, ADR o revisión. Si falta evidencia describe dónde buscaste. Clasifica la implementación como implementada, parcial, planeada, obsoleta o no verificable.

## Distribución y revisión

El agente principal conserva alcance, autorización, adjudicación y cierre. Si delegas, delimita por rutas y preguntas independientes. Pide resultados breves con afirmación, evidencia reproducible, impacto, confianza y limitaciones. Agrupa A y E con documentación operativa y B, C y D con seguridad técnica si hay dos revisores. Con cuatro puedes separar A, B, C y agrupar D–F por los módulos que compartan. Con seis puedes repartir A–F. Asegura que cada área tenga responsable, incluso cuando el máximo sea menor. El agente principal cubre lo restante y evita duplicaciones.

### A · Calidad editorial

Comprueba redacción, ortografía, gramática, puntuación, acrónimos, precisión, idioma, glosario, redundancias, ambigüedades y orden para el lector objetivo. Valida encabezados, tablas, Markdown, código, ejemplos, enlaces internos, anclas y referencias externas accesibles. Conserva el vocabulario del proyecto y evita retoques subjetivos. Un enlace que responde puede remitir a la versión incorrecta.

### B · Arquitectura y decisiones

Reconstruye responsabilidades, módulos y límites, servicios, dependencias, protocolos, integraciones, flujos síncronos y asíncronos, persistencia, errores, configuración e infraestructura. Señala componentes sin equivalente en uno u otro sentido. Contrasta diagramas, ADR, dependencias declaradas, commits, PR e incidencias accesibles. Distingue arquitectura actual y objetivo.

Busca decisiones sobre tecnología y patrones, estado y evolución de datos, seguridad, resiliencia, escalado, observabilidad, compatibilidad, pruebas, errores, despliegue y restricciones. Para cada decisión importante comprueba contexto, problema, alternativas, elección, motivos, consecuencias, riesgos y estado. La dependencia instalada demuestra una elección técnica solo en el alcance observado. Si falta el motivo histórico, déjalo pendiente de confirmación.

### C · Código, contratos y datos

Sigue el comportamiento desde rutas y configuración hasta implementación y pruebas. Contrasta OpenAPI, JSON Schema, Protobuf, eventos y mensajes con métodos, versiones, parámetros, esquemas de entrada y salida, códigos, validación, autenticación, autorización y errores reales. Distingue contrato formal y comportamiento observado. Compara modelos conceptuales y lógicos con entidades, colecciones, tablas, relaciones, índices, restricciones, validaciones, migraciones, retención y versiones físicas.

### D · Diagramas

Inventaría C4, componentes, secuencias, clases, despliegue, infraestructura, entidad-relación, estados, flujos, integraciones y procesos. Por diagrama revisa finalidad, notación, legibilidad, nombres, responsabilidades, omisiones, elementos futuros u obsoletos, relaciones, dirección y datos transmitidos frente al código y otros diagramas. En secuencias verifica participantes, orden, mensajes, respuestas, condiciones, caminos alternativos, fallos, sincronía y transacciones.

Separa en el informe cuatro comprobaciones por diagrama. Son sintaxis del fuente, renderizado, inspección visual y exactitud semántica. Usa herramientas locales disponibles en un entorno seguro. Inspecciona las imágenes estáticas si puedes. Si solo leíste el fuente, deja pendiente la inspección visual. Si solo renderizaste, sigue pendiente la fidelidad técnica. Nunca subas material privado a servicios de renderizado sin permiso.

### E · Requisitos y trazabilidad

Traza cada requisito a diseño, implementación, prueba y documentación. Añade filas inversas para funciones sin requisito conocido. Marca explícitamente cada enlace ausente, ambiguo, contradictorio, obsoleto o no comprobado. Separa incumplimiento funcional, defecto documental, falta de evidencia y decisión pendiente. Si una implementación contradice un requisito aprobado, conserva ambos, registra el impacto y pide resolución al responsable. Por ejemplo, si un requisito exige rechazar entradas vacías y el código las acepta, evita documentar la aceptación como contrato válido.

### F · Seguridad y operaciones

Comprueba identidad, autenticación, autorización, aislamiento, datos sensibles, cifrado, secretos, controles de acceso, auditoría, dependencias críticas, vulnerabilidades, configuración segura y recuperación de incidentes. Para cada control diferencia lo documentado, lo implementado y lo probado. Si detectas material sensible, indica solo la ubicación y el tipo, sin valores, fragmentos ni salidas que los reproduzcan.

Reproduce el recorrido de una persona nueva desde propósito y componentes hasta preparación, instalación, servicios, arranque, pruebas, despliegue, diagnóstico, registros, métricas y recuperación. Compara guías con archivos de configuración, canalizaciones e infraestructura. Inspecciona primero cada comando. Ejecuta solo validaciones pertinentes y autorizadas en entornos seguros. Registra contexto, comando saneado, resultado, código de salida y limitaciones. Evita acciones destructivas o sobre infraestructura externa sin autorización.

## Consolidar, corregir y comprobar

Contrasta README, arquitectura, requisitos, diagramas, contratos, código, persistencia, pruebas, ADR, seguridad y operación por tema y versión. Resuelve discrepancias por la calidad de la evidencia. Conserva incertidumbres en vez de decidir por mayoría. No cuentes dos veces una misma causa. Valora brechas según tamaño, madurez, audiencia, integraciones, riesgo y objetivo de entrega.

Se pueden corregir ortografía, gramática, formato, enlaces internos inequívocos, terminología y descripciones demostradas dentro del alcance autorizado. Edita la fuente de los documentos generados y regenera solo si es seguro. Preserva historia y cambios ajenos. Detén cualquier modificación de decisiones, requisitos, contratos, reglas de negocio, documentos importantes o diagramas ambiguos hasta obtener una decisión específica. Deja código de producción, comportamiento, configuraciones operativas e infraestructura fuera de la auditoría.

Tras cada cambio vuelve a abrir los documentos y verifica las afirmaciones afectadas y sus referencias entrantes y salientes. Usa validadores disponibles de Markdown, enlaces, diagramas y ejemplos. Distingue fallos previos de regresiones. Si una prueba requiere un recurso ausente, identifica qué evidencia falta para cerrar y conserva el hallazgo abierto.
