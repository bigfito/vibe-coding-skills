<div align="center">

# 🎓 Vibe Coding Skills

**Convierte tu asistente de IA en un equipo de especialistas.**

[![Versión](https://img.shields.io/github/package-json/v/bigfito/vibe-coding-skills?label=versi%C3%B3n&color=blue)](RELEASES.md)
[![Licencia MIT](https://img.shields.io/badge/licencia-MIT-green)](LICENSE)
[![Node.js 18+](https://img.shields.io/badge/Node.js-18%2B-brightgreen?logo=node.js&logoColor=white)](https://nodejs.org/es/download)
[![Windows · macOS · Linux](https://img.shields.io/badge/Windows%20%C2%B7%20macOS%20%C2%B7%20Linux-informational)](#5--instalación-en-4-pasos)
[![Pruebas portables](https://github.com/bigfito/vibe-coding-skills/actions/workflows/loop.yml/badge.svg)](https://github.com/bigfito/vibe-coding-skills/actions/workflows/loop.yml)

**11 skills** · 7 clásicas y 4 portables · Instalación global o por proyecto

</div>

## 📖 Índice

[1. Primeros pasos](#1-primeros-pasos) · [2. Catálogo](#2-catálogo-de-skills) · [3. Requisitos](#3-requisitos-y-diagnóstico) · [4. Compatibilidad y rutas](#4-compatibilidad-y-rutas) · [5. Instalación en 4 pasos](#5--instalación-en-4-pasos) · [6. Solución de problemas](#6-solución-de-problemas) · [7. Mantenimiento](#7-mantenimiento) · [8. Opciones avanzadas](#8-opciones-avanzadas) · [Pruebas y versiones](#pruebas-y-versiones)

## 1. Primeros pasos

Una **skill** reúne instrucciones y, cuando hacen falta, plantillas o scripts que tu asistente puede usar para una tarea. Elige la que encaje con tu objetivo y comprueba qué [destinos admite](#4-compatibilidad-y-rutas).

| Quiero… | Skill o catálogo | Qué obtengo |
|---|---|---|
| Coordinar varios agentes de IA y controlar la entrega de cada etapa | [`project-manager-multiagentic`](#24-coordinación-multiagente) | Plan maestro, asignaciones, QA independiente y rescate |
| Retomar un proyecto después de cambios de otra persona o agente | [`context-synchronization`](#23-sincronización-de-contexto) | Una lectura actualizada del repositorio, sin modificarlo |
| Ejecutar una fase de un plan y corregir fallos hasta verificarla | [`autonomous-implementation-loop`](#21-ejecutar-o-reanudar-una-fase) | Progreso reanudable y evidencia por criterio |
| Comprobar si la documentación refleja el sistema real | [`revision-documental`](#22-revisión-documental) | Una propuesta de auditoría y, tras tu decisión, seis informes |
| Diseñar, planificar, desarrollar en Java o Python o trabajar en la nube | [Siete skills clásicas](#2-catálogo-de-skills) | Guías especializadas para cuatro herramientas |

### Probar antes de instalar

Si tienes **Node.js 18+, npm, npx y Git**, ejecuta este comando desde cualquier carpeta para ver dónde se instalarían las cuatro skills portables.

```bash
npx --allow-git=root github:bigfito/vibe-coding-skills --skills=autonomous-implementation-loop,revision-documental,context-synchronization,project-manager-multiagentic --global --dry-run
```

Revisa los destinos y quita `--dry-run` para instalar con confirmación. En PowerShell puedes usar `npx.cmd` si la política de ejecución bloquea `npx.ps1`. Si prefieres el menú o te faltan requisitos, sigue la [instalación en cuatro pasos](#5--instalación-en-4-pasos).

**Con npm 12**, coloca [`--allow-git=root`](https://docs.npmjs.com/cli/install/#allow-git) antes de `github:bigfito/vibe-coding-skills`. Autoriza la descarga directa desde Git solo para ese comando. Con npm 11 o anterior, omite esa opción en los ejemplos. Los scripts de arranque de `main` y los lanzadores que los descargan eligen la opción automáticamente, sin modificar `.npmrc`.

> [!NOTE]
> [ProjectMentor Multi-Agente](#24-coordinación-multiagente) está disponible desde la [versión 2.5.0](https://github.com/bigfito/vibe-coding-skills/releases/tag/v2.5.0). Para usar esa versión concreta, sustituye `github:bigfito/vibe-coding-skills` por `github:bigfito/vibe-coding-skills#v2.5.0` en los comandos de `npx`.

## 2. Catálogo de skills

Las siete skills de [`skills/`](skills/) se distribuyen para Claude Code, Cursor, Junie y Antigravity. Cada una incluye su guía de instalación. Las cuatro de [`portable/`](portable/) usan el formato de carpeta con `SKILL.md` y se instalan con el menú de Node o por nombre.

### Skills clásicas

| | Skill | Para qué sirve |
|:---:|---|---|
| 🏗️ | [`solution-architect`](skills/solution-architect/SKILL.md) | Entrevista, requisitos, arquitectura, modelo de datos, pantallas y plan por fases |
| 📋 | [`project-manager`](skills/project-manager/SKILL.md) | Cronograma, dependencias, riesgos, métricas y reportes de estado |
| 🧪 | [`prototype-kickoff`](skills/prototype-kickoff/SKILL.md) | Coordinación de agentes para construir un prototipo funcional |
| ☕ | [`java-developer`](skills/java-developer/SKILL.md) | Java 25, Spring Boot y pruebas con JUnit, Mockito y AssertJ |
| 🐍 | [`python-developer`](skills/python-developer/SKILL.md) | Python, FastAPI y Django |
| ☁️ | [`gcp-expert`](skills/gcp-expert/SKILL.md) | Arquitectura, datos, redes y seguridad en Google Cloud |
| 🟧 | [`aws-expert`](skills/aws-expert/SKILL.md) | Arquitectura, serverless, datos y DevOps en Amazon Web Services |

### Cómo leer los ejemplos de las portables

Los comandos que empiezan por `node bin/` se ejecutan desde la raíz de una copia local de este repositorio. Para usarlos desde otra carpeta, sustituye `node bin/vibe-coding-skills.cjs` por `npx --allow-git=root github:bigfito/vibe-coding-skills` con npm 12. Elige el comando que corresponda al ámbito deseado.

```bash
git clone https://github.com/bigfito/vibe-coding-skills.git
cd vibe-coding-skills
node bin/vibe-coding-skills.cjs --help
```

### 2.1 Ejecutar o reanudar una fase

Usa [autonomous-implementation-loop](portable/autonomous-implementation-loop/SKILL.md) cuando ya tengas un plan, por ejemplo para terminar una migración, corregir fallos de integración o retomar una fase interrumpida. El agente inspecciona el repositorio, contrasta lo ya implementado, ordena dependencias y elige una tarea viable. Implementa, prueba cada criterio, corrige y vuelve a probar. Continúa con trabajo independiente si encuentra un bloqueo.

Para ver ambos ámbitos, simula la instalación. Para limitarla a un proyecto, cambia la ruta del segundo ejemplo por una carpeta existente.

```bash
node bin/vibe-coding-skills.cjs --skills=autonomous-implementation-loop --global --local --dry-run
node bin/vibe-coding-skills.cjs --skills=autonomous-implementation-loop --envs=codex-cli,vscode --local --dir="/ruta/al/proyecto" --no-install --yes
```

La [matriz de ejecución por fases](docs/compatibilidad-loop.md) detalla los diez selectores, las versiones comprobadas y los límites de detección.

#### Pedir una fase

Abre el proyecto de destino. En Codex CLI escribe `$autonomous-implementation-loop`. En Antigravity o Copilot de VS Code empieza con `/autonomous-implementation-loop`. En Kimi Code CLI usa `/skill:autonomous-implementation-loop`. En Grok Build y Kimi Code Desktop elige la skill en el menú `/`. En ChatGPT de escritorio usa el selector `@`. En DeepSeek Harness pídela por nombre. Añade una petición como esta.

> Usa autonomous-implementation-loop para ejecutar la fase 3 de docs/plan.md. Continúa implementando, verificando y corrigiendo hasta cumplir todos los criterios obligatorios. Guarda el progreso en docs/implementation/fase-3.md. Tras tres correcciones sin avance, revisa la estrategia. Informa de las pruebas y resultados por criterio.

Para reanudar, indica el mismo plan, fase y archivo, y pide que se revalide lo registrado. La [plantilla](portable/autonomous-implementation-loop/assets/phase-progress.md) usa por defecto `docs/implementation/phase-progress.md`. Guarda evidencia, última acción, problemas y commits por tarea. El parámetro `threshold` controla cuántas correcciones consecutivas sin mejora del mismo problema obligan a reevaluar la causa. El valor inicial es 3. Si hay una alternativa fundamentada el agente sigue trabajando.

La fase solo llega a **COMPLETED** con tareas y criterios verificados, pruebas pertinentes en verde, integraciones operativas, documentación coherente, evidencia vigente y sin regresiones conocidas ni defectos bloqueantes. Un corte parcial acordado se registra como **PARTIALLY_COMPLETED**, un impedimento sin trabajo viable como **BLOCKED** y una cancelación o límite de sesión como **INTERRUPTED**. El registro permite retomar el trabajo. Programar otra sesión requiere un mecanismo externo.

El [evaluador opcional](portable/autonomous-implementation-loop/scripts/evaluate.mjs) lee el registro y propone el siguiente paso. Puedes probarlo con la plantilla incluida. Para un proyecto real, sustituye ambos argumentos por el registro y la revisión vigente, incluidos los cambios locales relevantes. El agente debe comprobar la evidencia antes de cerrar la fase.

```bash
node portable/autonomous-implementation-loop/scripts/evaluate.mjs portable/autonomous-implementation-loop/assets/phase-progress.md r1
```

### 2.2 Revisión documental

[revision-documental](portable/revision-documental/SKILL.md) compara requisitos, arquitectura, diagramas, ADR, contratos, datos, código, pruebas y guías operativas. Primero presenta un inventario y una propuesta de ejecución. **Espera tu decisión antes de iniciar la auditoría completa.** Puedes responder «Hazlo tú, sin subagentes» o «Autorizo como máximo 2 subagentes para esta auditoría». Un sí sin cantidad requiere aclaración. El alcance y los entregables se mantienen si decides trabajar sin subagentes.

Para ver los destinos compatibles o elegir un proyecto con Codex, usa una de estas opciones.

```bash
node bin/vibe-coding-skills.cjs --skills=revision-documental --global --dry-run
node bin/vibe-coding-skills.cjs --skills=revision-documental --envs=codex-desktop,codex-cli --local --yes --no-install
```

El segundo comando usa la carpeta actual como proyecto. Añade `--dir="ruta del proyecto"` si trabajas en otro repositorio.

En Codex usa `$revision-documental`. En Claude Code, Antigravity o Copilot escribe `/revision-documental`. En Kimi Code usa `/skill:revision-documental`. En los demás clientes elige la skill en su catálogo o pídela por nombre. Abre una sesión local nueva si la lista estaba en caché.

> Usa revision-documental para evaluar si otra persona puede instalar y operar este proyecto. Contrasta el README, los diagramas y los contratos con el código. No edites los originales. Guarda los informes en docs/revision-entrega/.

Por defecto se entregan seis archivos Markdown en `docs/auditoria-documental/` con el informe, hallazgos, brechas, plan, trazabilidad y bitácora. La [evaluación](portable/revision-documental/references/evaluacion.md) distingue evidencia pendiente, defectos y bloqueos. El [evaluador de puntuación](portable/revision-documental/scripts/puntuar.mjs) calcula ocho dimensiones y deja la nota global sin determinar si falta evidencia. El agente emite el veredicto de entrega.

### 2.3 Sincronización de contexto

Usa [context-synchronization](portable/context-synchronization/SKILL.md) para retomar trabajo después de cambios de otro agente o desarrollador. Actualiza lo que el asistente entiende del proyecto en la conversación actual. La inspección es de solo lectura. Conserva tus archivos y el índice de Git, sin descargar cambios remotos, instalar dependencias ni ejecutar los scripts del proyecto.

Para instalarla solo en Copilot de VS Code, revisa la simulación y después ejecuta la segunda línea. Para elegir otros destinos usa la [tabla de selectores](#destinos-portables).

```bash
node bin/vibe-coding-skills.cjs --skills=context-synchronization --envs=vscode --global --dry-run
node bin/vibe-coding-skills.cjs --skills=context-synchronization --envs=vscode --global --yes --no-install
```

Selecciona la skill por nombre en el asistente y escribe una de estas instrucciones **en el chat**.

| Instrucción | Qué revisa | Qué devuelve |
|---|---|---|
| `SYNC_CONTEXT` | Cambios relevantes, incluidos el índice y los archivos sin seguimiento | Confirmación breve |
| `SYNC_CONTEXT --report` | Mismo alcance | Informe de cambios y riesgos |
| `SYNC_CONTEXT --full` | También arquitectura, módulos, dependencias, configuración, pruebas y documentación | Confirmación breve |
| `SYNC_CONTEXT --full --report` | Revisión amplia | Informe de cambios y riesgos |

Ejemplo en Codex con referencia conocida.

> $context-synchronization SYNC_CONTEXT --report. Compara con el último commit que revisamos y comprueba si sigue vigente el contrato de importación.

Si la referencia previa se desconoce, el agente reconstruye el presente e indica el límite de la comparación. Si no puede inspeccionar algo esencial, informa del alcance pendiente. El informe solicitado se entrega en el chat. La skill no guarda archivos de estado.

### 2.4 Coordinación multiagente

Usa [ProjectMentor Multi-Agente](portable/project-manager-multiagentic/SKILL.md) cuando varios agentes de IA vayan a entregar un proyecto por etapas. Para cronogramas, seguimiento de riesgos y reportes generales también está disponible la skill clásica [project-manager](skills/project-manager/SKILL.md).

Desde la raíz del repositorio, simula la copia y luego instálala una sola vez para tu perfil. Basta con que el instalador verifique uno de los dos clientes de Codex. Ambos comparten `~/.agents/skills/project-manager-multiagentic/`.

```bash
node bin/vibe-coding-skills.cjs --skills=project-manager-multiagentic --global --dry-run
node bin/vibe-coding-skills.cjs --skills=project-manager-multiagentic --global --no-install --yes
```

En otro proyecto de Codex, selecciona la skill con `$` y prueba esta petición.

> $project-manager-multiagentic Planifica la migración del portal con varios agentes. Antes de G0, pregúntame por el alcance, los roles y los permisos de subagentes. Por ahora trabaja solo en el chat.

En ChatGPT de escritorio escribe `@` y busca **ProjectMentor Multi-Agente**. La [guía de OpenAI](https://learn.chatgpt.com/docs/build-skills) distingue las skills personales de los plugins que se distribuyen también en web y móvil. La instalación local cubre el perfil de este equipo.

La skill incluye [plan maestro y RAID/RACI](portable/project-manager-multiagentic/assets/planificacion.md), [prompts](portable/project-manager-multiagentic/assets/despacho.md), [informes](portable/project-manager-multiagentic/assets/evidencia.md) y [controles de QA y E2E](portable/project-manager-multiagentic/references/calidad.md). Cada iniciativa conserva su propio estado. Por defecto, tras dos correcciones rechazadas se activa un rescate con nueva revisión.

---

## 3. Requisitos y diagnóstico

El instalador de Node comprueba **Node.js 18 o posterior, npm, npx y Git**. Los scripts [install.ps1](install.ps1) e [install.sh](install.sh) pueden ayudarte a instalar requisitos que falten. Las aplicaciones de IA se instalan por separado.

### Qué comprueba cada opción

| Quieres comprobar… | Comando desde la raíz del repositorio |
|---|---|
| Requisitos del sistema y cuatro destinos clásicos | `node bin/vibe-coding-skills.cjs --check` |
| Destinos compatibles con una portable, sin copiar archivos | `node bin/vibe-coding-skills.cjs --skills=revision-documental --dry-run` |
| Qué haría el instalador con todo el catálogo | `node bin/vibe-coding-skills.cjs --all --dry-run` |

**Si aún no tienes Node**, puedes consultar los requisitos con el script de tu sistema. Si falta alguno, el diagnóstico termina antes de mostrar el catálogo clásico.

**🪟 Windows · PowerShell**

```powershell
& ([scriptblock]::Create((Invoke-RestMethod https://raw.githubusercontent.com/bigfito/vibe-coding-skills/main/install.ps1))) --check
```

**🍎 macOS · 🐧 Linux**

```bash
curl -fsSL https://raw.githubusercontent.com/bigfito/vibe-coding-skills/main/install.sh | bash -s -- --check
```

### Qué ocurre si falta un requisito

Los scripts buscan un gestor de paquetes, muestran la orden y piden autorización antes de ejecutarla. Si aceptas, vuelven a comprobar los programas. Si falta el gestor, no tienes permisos o prefieres hacerlo por tu cuenta, consulta las instrucciones que muestra la terminal. Es posible que necesites abrir una nueva terminal para actualizar el `PATH`.

> [!IMPORTANT]
> `--yes` puede autorizar también la instalación de requisitos. Añade `--no-install` para impedirla. Para simular la copia usa `--dry-run` con el comando de Node. Al ejecutar los scripts de arranque, combina `--dry-run` con `--no-install` porque la comprobación de requisitos precede a la simulación. Los comandos remotos pueden descargar archivos temporales o utilizar la caché de npm.

### Modo sin Node

`--sin-node` copia únicamente las **siete skills clásicas**. Si incluyes una portable en `--skills=`, el instalador indicará que la omite. Para las portables usa Node, que permite verificar las aplicaciones de destino.

```powershell
& ([scriptblock]::Create((Invoke-RestMethod https://raw.githubusercontent.com/bigfito/vibe-coding-skills/main/install.ps1))) --sin-node
```

```bash
curl -fsSL https://raw.githubusercontent.com/bigfito/vibe-coding-skills/main/install.sh | bash -s -- --sin-node
```

El menú abreviado pregunta por el ámbito y las herramientas. Si quieres una selección concreta, indica `--skills=`. También admite `--envs=` con selectores clásicos, `--dir=`, `--global`, `--local`, `--scope=`, `--dry-run`, `--force` y `--yes`.

---

## 4. Compatibilidad y rutas

| Ámbito | Cuándo elegirlo | Opción |
|---|---|---|
| Global | Quieres usar las skills en todos tus proyectos con el mismo perfil | `--global`, predeterminado sin menú |
| Por proyecto | Quieres compartirlas en un repositorio o limitar su alcance | `--local` |
| Ambos | Necesitas una copia personal y otra del proyecto | `--global --local` o `--scope=global,proyecto` |

`--dir=` fija la carpeta del proyecto y debe apuntar a un directorio existente. Combínalo con `--local` para instalar allí. Sin `--dir=`, el destino local es la carpeta actual. En Windows, `~` representa tu carpeta de usuario.

### Destinos portables

El menú muestra los clientes compatibles con las skills seleccionadas. Después, el instalador verifica cada aplicación o CLI por separado y solo planifica la copia en los destinos que pudo verificar. Añade el nombre de la skill a la ruta de la tabla. Por ejemplo, la copia global para Codex queda en `~/.agents/skills/context-synchronization/SKILL.md`.

| Herramienta | Selectores de `--envs=` | Portables disponibles | Global | Por proyecto |
|---|---|---|---|---|
| [Codex y ChatGPT de escritorio](https://learn.chatgpt.com/docs/build-skills) | `codex-desktop`, `codex-cli` | Las cuatro | `~/.agents/skills` | `.agents/skills` |
| [Google Antigravity](https://antigravity.google/docs/skills/) | `antigravity-desktop`, `antigravity-cli` | Fases, revisión y sincronización | `~/.gemini/config/skills` | `.agents/skills` |
| [Grok Build, Agents Window](https://docs.grok.com/build/agents-window/skills) | `grok-build` | Fases, revisión y sincronización | `~/.agents/skills` | `.agents/skills` |
| [Kimi Code](https://www.kimi.com/code/docs/en/kimi-code-desktop/settings-and-extensions.html) | `kimi-desktop`, `kimi-cli` | Fases, revisión y sincronización | `~/.agents/skills` | `.agents/skills` |
| [Kimi Work en Windows](https://www.kimi.com/en/help/kimi-work/overview) | `kimi-work` | Fases, revisión y sincronización | `%APPDATA%/kimi-desktop/daimon-share/daimon/skills` | `.agents/skills` |
| [VS Code con Copilot](https://code.visualstudio.com/docs/agents/reference/agent-skills-reference) | `vscode` | Fases, revisión y sincronización | `~/.copilot/skills` | `.github/skills` |
| [Claude Code](https://code.claude.com/docs/en/skills) | `claude-desktop`, `claude-cli` | Revisión y sincronización | `~/.claude/skills` | `.claude/skills` |
| [Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/features/skills/) | `qwen-desktop`, `qwen-cli` | Revisión y sincronización | `~/.qwen/skills` | `.qwen/skills` |
| [DeepSeek Harness](https://www.deepseek.com/en/download/) | `deepseek-desktop` | Ejecución por fases | `~/.dsh/skills` | `.dsh/skills` |

- **Rutas compartidas.** Si eliges varios clientes que leen la misma ruta, se escribe una sola copia por skill. Otros clientes también pueden verla. La presencia de esa carpeta por sí sola no confirma que tengas instalada la aplicación de escritorio.
- **Claude Code.** El instalador respeta `CLAUDE_CONFIG_DIR`. Para el destino global de las portables debe ser una ruta absoluta.
- **DeepSeek Harness.** Si `DSH_HOME` apunta a otra carpeta que `~/.dsh`, el instalador omite la copia global.
- **Grok Build.** Cuando el producto figura como Cursor, el instalador comprueba además la marca interna de Grok Build.
- **VS Code.** Se comprueba la versión del editor (1.109 o posterior) y la presencia de Copilot Chat, integrado o instalado.
- **Kimi Work.** Abre Work en la aplicación Kimi para inicializar el catálogo. Tras instalar, ve a **Work → Plugins → Skills → Added**, abre la ficha y pulsa **Use**. Los selectores de Kimi Code corresponden a clientes diferentes.

### Destinos clásicos

Las clásicas permiten preparar las carpetas aunque el instalador no detecte la aplicación. Elige solo los destinos que necesites.

| Herramienta | Selector | Global | Por proyecto |
|---|---|---|---|
| 🤖 Claude Code | `claude` | `~/.claude/skills/` y `~/.claude/agents/` | `.claude/skills/` y `.claude/agents/` |
| ✨ Cursor | `cursor` | `~/.cursor/rules/` | `.cursor/rules/` |
| 🧠 Junie | `junie` | `~/.junie/rules/` e índice en `~/.junie/AGENTS.md` | `.junie/rules/` |
| 🚀 Antigravity | `antigravity` | `~/.gemini/antigravity/rules/`, `~/.gemini/antigravity/global_workflows/` e índice en `~/.gemini/AGENTS.md` | `.agents/rules/` y `.agents/workflows/` |

En Claude Code, las definiciones de agentes corresponden a `prototype-kickoff`. Si Cursor no carga las reglas globales de tu versión, revisa **Settings → Rules**. En Junie y Antigravity, el instalador actualiza el índice global entre marcas y conserva el texto exterior. Incluye en cada instalación las skills que quieras mantener en ese índice.

> [!TIP]
> Para combinar ambos catálogos en Claude Code, usa por ejemplo `--skills=java-developer,revision-documental --envs=claude,claude-cli`. Para Antigravity, `antigravity` instala las reglas y flujos clásicos, mientras que `antigravity-desktop` y `antigravity-cli` instalan las portables. También puedes elegir el [formato nativo de las clásicas](#skills-clásicas-en-formato-nativo-de-antigravity).

---

## 5. 🚀 Instalación en 4 pasos

Si ya conoces las opciones, puedes [instalar sin menú](#8-opciones-avanzadas).

### 5.1 Abre la terminal

En Windows abre **PowerShell** desde Inicio. En macOS abre **Terminal** con Spotlight. En Linux busca **Terminal** en el menú de aplicaciones. Si vas a instalar por proyecto, sitúate en su carpeta.

### 5.2 Ejecuta el instalador

Puedes elegir cualquiera de estas vías.

**Con Node y Git disponibles**, abre el menú desde la terminal.

```bash
npx --allow-git=root github:bigfito/vibe-coding-skills
```

Con npm 11 o anterior, omite `--allow-git=root`.

**Para detectar la versión automáticamente o instalar requisitos**, usa el script de tu sistema. Los comandos descargan y ejecutan el instalador de `main`. Puedes revisar [el script de Windows](install.ps1) o [el de macOS y Linux](install.sh) antes de usarlo.

```powershell
Invoke-RestMethod https://raw.githubusercontent.com/bigfito/vibe-coding-skills/main/install.ps1 | Invoke-Expression
```

```bash
curl -fsSL https://raw.githubusercontent.com/bigfito/vibe-coding-skills/main/install.sh | bash
```

**Con doble clic**, descarga el [lanzador de Windows](lanzadores/instalar-windows.bat), [macOS](lanzadores/instalar-macos.command) o [Linux](lanzadores/instalar-linux.sh) y ábrelo. Si tu sistema impide abrirlo, revisa el archivo y las políticas del equipo antes de continuar.

### 5.3 Elige las skills, los destinos y el ámbito

Si faltan requisitos, revisa primero la orden que propone el instalador y responde si autorizas ejecutarla. Si la carpeta actual no parece un proyecto, el menú de Node puede pedirte otra ubicación.

1. **Skills.** Escribe números separados por comas, un rango como `1-3` o pulsa Enter para elegir las once. Las cuatro portables aparecen al final de la lista.
2. **Herramientas.** El menú muestra los destinos correspondientes a tu selección. Enter selecciona todos los que se muestran. Para las clásicas, esto puede crear carpetas de aplicaciones que no tienes instaladas.
3. **Ámbito.** Elige `1` para global, `2` para el proyecto o `3` para ambos. Enter acepta la opción global.

Revisa las rutas y las omisiones del plan antes de confirmar la copia. Para cancelar responde `n`.

### 5.4 Comprueba que funcionó

El total cuenta **archivos copiados**. Para cada destino portable busca `Instalada y verificada` o `Ya instalada y verificada`. Si repites la instalación y los archivos coinciden, el contador puede quedar en cero.

Abre una sesión nueva en el asistente y busca la skill por nombre. Para una comprobación de solo lectura, elige `context-synchronization` y escribe `SYNC_CONTEXT` en el chat. Si instalaste `solution-architect`, pídele que te ayude a diseñar una aplicación de inventario y comprueba que comienza por recopilar requisitos.

---

## 6. Solución de problemas

| Lo que ves | Qué hacer |
|---|---|
| `EALLOWGIT` | Usa el [script de tu sistema](#52-ejecuta-el-instalador) o ejecuta `npx --allow-git=root github:bigfito/vibe-coding-skills`. Si colocas la opción después del repositorio, la recibe el instalador y npm bloquea la descarga antes de iniciarlo. |
| `--check` muestra solo cuatro herramientas | Es el diagnóstico clásico. Para ver las portables, usa `--skills=nombre --dry-run` con el instalador de Node. |
| `NOT_INSTALLED` | Comprueba que esté instalado el cliente elegido. Si es una CLI, comprueba que su ejecutable esté en el `PATH` de esa terminal. |
| `DETECTED_UNVERIFIED` o `INSTALLED_UNSUPPORTED_VERSION` | Revisa identidad del producto, versión, perfil y complementos. El instalador omite destinos que no puede verificar. |
| `DETECTION_FAILED` | Revisa el mensaje de la consulta y los permisos. Repite la simulación desde una terminal de confianza. |
| `Sin destinos verificados` | Comprueba que combinaste la skill con el selector correcto. En particular, `claude` y `claude-cli` corresponden a catálogos distintos. |
| `No hay terminal interactiva` | Especifica `--skills=nombre` o `--all` junto con `--yes`. Para simular, elige las skills y añade `--dry-run`. |
| `Omitida por conflicto` | El instalador compara los archivos de la portable byte a byte. Incluso un cambio de finales de línea entre LF y CRLF basta para omitirla. Revisa el archivo indicado antes de usar `--force`. |
| Faltan requisitos o no se detectan tras instalarlos | Abre una terminal nueva y repite `--check`. Si usas WSL, comprueba los requisitos de Linux dentro de WSL. |
| El instalador solo diagnostica o entra siempre en modo sin Node | Revisa las [variables de entorno](#variables-de-entorno) que siguen definidas en tu terminal. |
| La skill no aparece en el asistente | Comprueba el perfil, el ámbito y la carpeta del proyecto. Abre otra sesión o reinicia el cliente. En Kimi Work, vuelve a entrar en la pestaña Skills. |

## 7. Mantenimiento

**Consultar la versión.** Ejecuta `node bin/vibe-coding-skills.cjs --version` desde el repositorio o `npx --allow-git=root github:bigfito/vibe-coding-skills --version` desde otra carpeta con npm 12. Consulta [RELEASES.md](RELEASES.md) para las versiones publicadas.

**Actualizar.** Usa una copia actualizada de `main` o el comando de `npx`. Repite tu selección de skills, destinos y ámbito con `--dry-run`. Las clásicas conservan los archivos existentes y regeneran los índices globales de Junie y Antigravity. Las portables completan los archivos faltantes cuando el resto coincide. Si un archivo del paquete difiere, se omite esa skill en ese destino. Para aplicar el plan, quita `--dry-run`. Añade `--force` solo si quieres reemplazar los archivos del paquete y ya respaldaste tus cambios.

**Desinstalar.** Conserva los directorios compartidos, que pueden contener configuraciones y skills de otras fuentes.

- Para una portable, retira solo la subcarpeta con el nombre de esa skill en las [rutas elegidas](#destinos-portables). Todos los clientes que lean esa copia dejarán de verla.
- Para una clásica, consulta su `INSTALL.md` en [`skills/`](skills/) e identifica las reglas, flujos, recursos y agentes propios de la skill. Retira únicamente esos archivos. En Junie y Antigravity globales actualiza el índice de `AGENTS.md`. Si quitas todas las clásicas puedes borrar el bloque generado entre las marcas de `vibe-coding-skills`, preservando el resto.
- Si piensas retomar una implementación, conserva su registro de progreso. Los informes de auditoría también pertenecen al proyecto.

**Compartir con el equipo.** Instala con `--local`. Revisa `git status --short` y añade a Git únicamente los archivos que quieras distribuir. Evita incluir ajustes personales, credenciales o carpetas completas de otros asistentes.

## 8. Opciones avanzadas

### Instalación sin menú

Simula las combinaciones antes de aplicarlas. El primer ejemplo selecciona las dos portables compatibles con Claude Code CLI. El segundo combina una clásica y una portable en Antigravity para el proyecto actual.

```bash
npx --allow-git=root github:bigfito/vibe-coding-skills --all --envs=claude-cli --global --dry-run
npx --allow-git=root github:bigfito/vibe-coding-skills --skills=java-developer,context-synchronization --envs=antigravity,antigravity-cli --local --dry-run
```

Para automatizar la instalación, sustituye `--dry-run` por `--yes --no-install` cuando ya estén disponibles los requisitos.

| Opción | Efecto |
|---|---|
| `--skills=a,b` | Selecciona nombres de skills y omite el menú de Node |
| `--all` | Selecciona el catálogo completo de Node. Cada destino recibe solo las skills compatibles |
| `--envs=a,b` | Limita los [destinos](#4-compatibilidad-y-rutas). Para omitir el menú de Node, combínala con `--skills=` o `--all` |
| `--dir=ruta` | Define la carpeta del proyecto. Usa comillas si contiene espacios |
| `--global` | Instala en el perfil personal |
| `--local`, `--proyecto` | Instala en el proyecto |
| `--scope=global,proyecto` | Selecciona ambos ámbitos. También se acepta `--ambito=` |
| `--yes`, `-y` | Acepta las confirmaciones. Por sí sola no elige las skills |
| `--force` | Permite sobrescribir archivos existentes del paquete |
| `--dry-run` | Simula la copia de skills |
| `--check`, `--doctor` | Diagnostica requisitos y destinos clásicos |
| `--no-install` | Impide instalar requisitos del sistema. Con el entorno completo se pueden copiar skills |
| `--sin-node` | Copia solo el catálogo clásico desde `install.sh` o `install.ps1` |
| `--version`, `-v` | Muestra la versión y termina |
| `--help`, `-h` | Muestra la ayuda del instalador de Node y los selectores por skill |

### Variables de entorno

Los scripts de arranque aceptan estas variables. Resultan útiles cuando ejecutas el instalador desde PowerShell mediante `Invoke-RestMethod … | Invoke-Expression`. Si las defines en tu terminal, seguirán afectando a las siguientes ejecuciones de esa sesión hasta que las retires.

| Variable | Efecto |
|---|---|
| `VIBE_SKILLS_ASSUME_YES=1` | Autoriza los requisitos del arranque. Para la confirmación de copia de Node usa `--yes` explícitamente |
| `VIBE_SKILLS_NO_INSTALL=1` | Desactiva la instalación automática de requisitos |
| `VIBE_SKILLS_CHECK=1` | Activa el diagnóstico |
| `VIBE_SKILLS_SIN_NODE=1` | Activa el modo sin Node en los scripts de arranque |
| `VIBE_SKILLS_AMBITO=global` | Fija el ámbito. También admite `proyecto` |

Se mantiene la compatibilidad con los nombres anteriores que empiezan por `AGENT_SKILLS_`.

### Instalación manual

Las siete clásicas incluyen un `INSTALL.md` y un paquete `.skill` por especialidad en [`skills/`](skills/). Para los destinos portables, el [instalador](lib/loop-install.mjs) copia y verifica el conjunto de archivos de cada skill. Si una herramienta admite la instalación manual, conserva la carpeta completa, incluidas sus referencias, plantillas, metadatos y scripts.

El instalador usa módulos nativos de Node. Los scripts de arranque reconocen Homebrew en macOS, APT, DNF/YUM, pacman, apk y zypper en Linux, y winget, Chocolatey o Scoop en Windows.

### Skills clásicas en formato nativo de Antigravity

Si prefieres las siete clásicas en formato de carpeta con `SKILL.md`, usa los auxiliares de una copia local del repositorio. Copian también los recursos de `references/`, `assets/` y `agents/` cuando existen. Los paquetes de [`portable/`](portable/) se instalan por separado con el instalador de Node.

| Sistema | Global | Por proyecto |
|---|---|---|
| Destino | `~/.gemini/config/skills/` | `.agents/skills/` |
| macOS y Linux | `bash scripts/instalar-antigravity.sh` | `bash scripts/instalar-antigravity.sh --dir="/ruta/al/proyecto"` |
| Windows | `powershell -File .\scripts\instalar-antigravity.ps1` | `powershell -File .\scripts\instalar-antigravity.ps1 -Dir "C:\ruta al proyecto"` |

> [!WARNING]
> Estos auxiliares reemplazan las copias de las siete clásicas sin pedir `--force`. Respalda tus personalizaciones y elige un solo formato por skill para evitar duplicar las guías con las reglas del selector `antigravity`.

---

## Pruebas y versiones

### Comprobar el instalador

Desde la raíz del repositorio, con Node y Git, puedes ejecutar la [suite portable](tests/loop.test.mjs) en Windows, macOS y Linux. Cubre la detección, las rutas compartidas, conflictos de copia y reinstalación, además de la reanudación de fases, la puntuación documental y la inspección de repositorios Git temporales.

```bash
npm run test:loop
```

La [matriz de GitHub Actions](.github/workflows/loop.yml) ejecuta esa suite con Node 24 en los tres sistemas y con Node 18 en Ubuntu. Las aplicaciones simuladas comprueban las decisiones del instalador. Para verificar que un cliente real descubre la skill, sigue el [paso 5.4](#54-comprueba-que-funcionó).

Para las [pruebas de integración](tests/run-tests.sh) usa Linux o WSL con Node, npm, npx, Git y Python 3 instalados en Linux. El conjunto usa gestores simulados y carpetas temporales. Las pruebas de PowerShell requieren `pwsh` y se omiten si falta. Usa una copia sin espacios en la ruta para las pruebas de descarga local.

```bash
bash tests/run-tests.sh   # solo integración y regresiones
npm test                  # suite portable seguida de integración
```

### Preparar una versión

Elige un solo incremento según el cambio. Los ejemplos parten de la versión `2.5.0`.

```bash
bash scripts/version.sh parche    # 2.5.0 → 2.5.1
bash scripts/version.sh menor     # 2.5.0 → 2.6.0
bash scripts/version.sh mayor     # 2.5.0 → 3.0.0
```

El [script de versión](scripts/version.sh) actualiza [package.json](package.json), `install.sh` e `install.ps1` y abre una sección en [RELEASES.md](RELEASES.md). Completa las notas, ejecuta las pruebas y revisa el diff. El commit, la etiqueta anotada y el push son pasos separados. Sustituye `X.Y.Z` por la versión generada.

```bash
git add package.json install.sh install.ps1 RELEASES.md README.md
git diff --cached
git commit -m "Publicar la versión X.Y.Z"
git tag -a vX.Y.Z -m "Versión X.Y.Z"
git push --follow-tags
```

En GitHub Releases, selecciona la etiqueta recién publicada y usa la sección correspondiente de `RELEASES.md` como notas de la entrega.

---
<div align="center">

**Vibe Coding Skills** · Copyright © 2026 Adolfo Orozco · Licencia [MIT](LICENSE)

Hecho para que tu asistente trabaje como un especialista 🎓

</div>
