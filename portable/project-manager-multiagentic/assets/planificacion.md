# Plantillas del espacio local

Crea los siguientes cinco archivos en la carpeta ignorada de la iniciativa. Completa los campos con decisiones y evidencia. Usa «pendiente» cuando falte confirmación. Los ejemplos de dependencias se sustituyen por el plan real.

## README.md

- Iniciativa, resultado esperado, patrocinador, responsable, estado y próxima puerta.
- Roster vigente resumido y enlace a la tabla canónica en `PLAN-MAESTRO.md`.
- Mapa de `PREREQUISITES.md`, `PROTOCOLO-TRANSFERENCIA.md`, `RAID-Y-RACI.md`, `prompts/`, `entregas/` y `revisiones/`.
- Cómo reanudar desde la última revisión verificada y dónde están los entregables de producto.

## PLAN-MAESTRO.md

### Alcance y decisiones

Objetivo, usuarios, éxito medible, tecnología, límites de tiempo y coste, integraciones, exclusiones, enfoque predictivo o híbrido, rama base y estrategia de integración.

| ID | Requisito | Criterio verificable | Paquete WBS | Prueba | Evidencia vigente |
|---|---|---|---|---|---|
| R01 | … | … | … | … | … |

### Roster Vigente

| Rol | Trabajo | Agente y modelo | Esfuerzo | Nativo o copiable | Cuota y sustituto |
|---|---|---|---|---|---|
| Orquestación | Plan, control y Git | … | … | … | … |
| Implementación alta | Arquitectura crítica, seguridad, datos, concurrencia y contratos | … | … | … | … |
| Implementación media | Módulos, vistas e integración acotada | … | … | … | … |
| Implementación baja | Lotes homogéneos verificables | … | … | … | … |
| Documentación | Guías, enlaces y trazabilidad | … | … | … | … |
| QA | Auditoría independiente de solo lectura | … | … | … | … |
| Rescate | Causa raíz tras agotar las correcciones | … | … | … | … |
| Especialistas | Nube, E2E, seguridad o datos según alcance | … | … | … | … |

| Quién puede delegar | Autorizado sí/no | Modelo y esfuerzo por función | Máximo simultáneo | Rutas exclusivas y coste |
|---|---|---|---|---|
| Implementadores | … | … | … | … |
| Orquestador | … | Apoyo … / QA … / Rescate … | … | … |

Registra cadencia, máximo de correcciones, permiso de commit, política de merge y estado del permiso de push por separado. Para cada cambio guarda fecha y zona horaria, motivo, decisión del usuario, responsable saliente y entrante, último artefacto válido y trabajo pendiente.

### WBS y tablero

| Etapa y paquete | Dueño | Predecesor y relación | Rutas y contrato | Entregable | Criterios de salida | Duración |
|---|---|---|---|---|---|---|
| E1 / 1.1 | … | G0 | … | … | … | … |

FC significa fin a comienzo, CC comienzo a comienzo, FF fin a fin y CF comienzo a fin. Verifica que la red no tenga ciclos y que las ramas paralelas tengan un punto de integración probado.

| Puerta | Estado | Entrega y revisión | Correcciones usadas / máximo | Evidencia y commit | Bloqueo y siguiente paso |
|---|---|---|---|---|---|
| G0 | Pendiente | Línea base | — | … | … |
| G1 | Pendiente | E1 v1 | 0 / 2 | … | … |

Para planes no triviales adapta el diagrama. Mantén el cronograma en tabla Markdown.

```mermaid
flowchart LR
  G0 --> E1 --> G1
  G1 --> E2 --> G2
  G1 --> E3 --> G3
  G2 --> Integracion
  G3 --> Integracion
  Integracion --> GN
```

## PREREQUISITES.md

| Control de G0 | Comando o fuente | Esperado | Resultado y fecha | Responsable de desbloquear |
|---|---|---|---|---|
| Alcance, roster y ambos permisos de subagentes | … | Confirmados | … | … |
| Base, estado Git y carpeta ignorada | … | Limpios y verificados | … | … |
| Herramientas, versiones, accesos y cuotas | … | Suficientes | … | … |
| Servicios, puertos y procesos | … | Sin conflictos | … | … |
| Pruebas de referencia | … | Sin fallos | … | … |

Guarda el hash de partida, pendientes y decisión sobre la apertura de G0.

## PROTOCOLO-TRANSFERENCIA.md

Especifica roles, medio de despacho, acuse, intervalo y zona horaria, límite de correcciones, regla de rescate, ruta de evidencias, control de cambios, permisos Git y responsable de detener servicios. Usa las plantillas de despacho y evidencia de la skill para redactar archivos autocontenidos.

```mermaid
sequenceDiagram
  participant O as Orquestador
  participant I as Implementador
  participant Q as QA
  O->>I: Alcance, contrato y permisos
  I->>O: Entrega y pruebas
  O->>Q: Revision exacta y criterios
  Q->>O: Dictamen reproducible
  alt Aprobado y con permiso
    O->>O: Verificar cambios y registrar commit
  else Rechazado
    O->>O: Corregir o rescatar y repetir QA
  end
```

## RAID-Y-RACI.md

Mantén registros separados con ID, fecha, dueño, estado y próxima revisión.

| Riesgo futuro | Probabilidad | Impacto | Mitigación | Disparador | Contingencia | Dueño |
|---|---|---|---|---|---|---|
| … | … | … | … | … | … | … |

- Supuestos. Hipótesis, forma de validarla, fecha límite y consecuencia si es falsa.
- Incidencias. Hecho ocurrido, impacto actual, acción, plazo y evidencia de resolución.
- Dependencias. Proveedor, consumidor, relación, contrato y condición de liberación.

| Etapa | R ejecuta | A aprueba | C consultado o auditor QA | I informado |
|---|---|---|---|---|
| E1 | … | … | … | … |

Un único responsable de ejecución y un único aprobador por paquete. Actualiza al reasignar y conserva el historial.
