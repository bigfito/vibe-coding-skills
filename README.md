<div align="center">

# 🎓 Vibe Coding Skills

**Convierte tu asistente de IA en un equipo de especialistas.**

[![Versión](https://img.shields.io/github/package-json/v/bigfito/vibe-coding-skills?label=versi%C3%B3n&color=blue)](RELEASES.md)
[![Licencia MIT](https://img.shields.io/badge/licencia-MIT-green)](LICENSE)
[![Node.js 18+](https://img.shields.io/badge/Node.js-18%2B-brightgreen?logo=node.js&logoColor=white)](https://nodejs.org/es/download)
[![Windows · macOS · Linux](https://img.shields.io/badge/Windows%20%C2%B7%20macOS%20%C2%B7%20Linux-informational)](#5--instalación-en-4-pasos)
[![Pruebas de extremo a extremo](https://img.shields.io/badge/pruebas-de%20extremo%20a%20extremo-success)](#-para-el-dueño-del-repositorio)

7 skills clásicas · 3 skills portables para implementación, auditoría y sincronización de contexto

</div>

---

## 📖 Índice

**1.** [¿Qué es esto y para qué sirve?](#1--qué-es-esto-y-para-qué-sirve)
  · 1.1 [Funcionan en cuatro herramientas](#11--funcionan-en-cuatro-herramientas)
  · 1.2 [Lo que hace el instalador por ti](#12--lo-que-hace-el-instalador-por-ti)

**2.** [Las siete skills clásicas](#2--las-siete-skills-clásicas)
  · 2.1 [Ejecutar o reanudar una fase](#21-ejecutar-o-reanudar-una-fase)
  · 2.2 [Revisión documental](#22-revisión-documental)
  · 2.3 [Sincronización de contexto](#23-sincronización-de-contexto)

**3.** [¿Qué necesita mi computador?](#3--qué-necesita-mi-computador)
  · 3.1 [Compruébalo sin instalar nada](#31--compruébalo-sin-instalar-nada)
  · 3.2 [Qué hace el instalador en cada caso](#32--qué-hace-el-instalador-en-cada-caso)
  · 3.3 [Modo sin Node](#33--modo-sin-node)

**4.** [¿Global o por proyecto?](#4--global-o-por-proyecto)

**5.** [Instalación en 4 pasos](#5--instalación-en-4-pasos)
  · 5.1 [Abre la terminal](#51--abre-la-terminal)
  · 5.2 [Ejecuta el instalador](#52--ejecuta-el-instalador)
  · 5.3 [Responde tres preguntas](#53--responde-tres-preguntas)
  · 5.4 [Comprueba que funcionó](#54--comprueba-que-funcionó)

**6.** [Si algo sale mal](#6--si-algo-sale-mal)

**7.** [Mantenimiento](#7--mantenimiento)

**8.** [Opciones avanzadas](#8--opciones-avanzadas)

---

## 1. 💡 ¿Qué es esto y para qué sirve?

Una **skill** es un documento de instrucciones que tu asistente de IA lee antes de responderte.

| Sin skills 😐 | Con skills 🎯 |
|---|---|
| Responde con criterio genérico | Responde como un especialista |
| Se lanza a escribir código | Un arquitecto te pregunta qué necesitas **antes** de diseñar |
| Improvisa el plan | Un gerente de proyecto arma un plan realista |
| Te deja un puerto abierto | Un experto en nube se niega a dejarlo |

> [!TIP]
> No tienes que escribir nada especial ni recordar ningún comando. Una vez instaladas, **el asistente las usa solo** cuando la conversación lo amerita.

### 1.1 🛠️ Funcionan en cuatro herramientas

| | Herramienta |
|---|---|
| 🤖 | **Claude Code** |
| ✨ | **Cursor** |
| 🧠 | **IntelliJ IDEA Ultimate (Junie)** |
| 🚀 | **Google Antigravity** |

Puedes instalar las siete skills clásicas en una o en todas. La [skill de ejecución por fases](#21-ejecutar-o-reanudar-una-fase) tiene su propia matriz de compatibilidad.

### 1.2 ✅ Lo que hace el instalador por ti

- 🔍 **Detecta tu sistema operativo** y qué asistentes tienes instalados.
- 📦 **Comprueba los programas necesarios** y, si falta alguno, **te pide permiso** y lo instala.
- 🌍 **Las deja disponibles en todos tus proyectos** (o solo en uno, si lo prefieres).

---

## 2. 📚 Las siete skills clásicas

| | Skill | Para qué sirve |
|:---:|---|---|
| 🏗️ | `solution-architect` | Te entrevista para entender qué necesitas y produce arquitectura, modelo de datos, pantallas y un plan por fases |
| 📋 | `project-manager` | Plan de proyecto, cronograma, dependencias, riesgos, métricas y reportes de estado |
| 🧪 | `prototype-kickoff` | Coordina un equipo de agentes para construir un prototipo completo que funcione |
| ☕ | `java-developer` | Escribe Java 25 y Spring Boot legible y mantenible, con sus pruebas en JUnit 6, Mockito y AssertJ |
| 🐍 | `python-developer` | Escribe Python 3.14, FastAPI y Django con buenas prácticas |
| ☁️ | `gcp-expert` | Arquitectura, datos, redes y seguridad en Google Cloud |
| 🟧 | `aws-expert` | Arquitectura, serverless, datos y DevOps en Amazon Web Services |

> [!TIP]
> Instala solo las que te sirvan. Si no trabajas con Java, no instales `java-developer`.

---

## 2.1 Ejecutar o reanudar una fase

Usa [autonomous-implementation-loop](portable/autonomous-implementation-loop/SKILL.md) cuando ya tengas un plan, por ejemplo para terminar una migración, corregir fallos de integración o retomar una fase interrumpida. El agente inspecciona el repositorio, contrasta lo ya implementado, ordena dependencias y elige una tarea viable. Implementa, prueba cada criterio, corrige y vuelve a probar. Continúa con trabajo independiente si encuentra un bloqueo.

### Instalación de esta skill

Desde la raíz de este repositorio, con Node.js 18+, npm, npx y git, puedes elegirla en el menú habitual o ejecutar estos comandos. Sustituye la ruta del proyecto por una carpeta existente.

```bash
node bin/vibe-coding-skills.cjs --skills=autonomous-implementation-loop --global --local --dry-run
node bin/vibe-coding-skills.cjs --skills=autonomous-implementation-loop --envs=codex-cli,vscode --local --dir="/ruta/al/proyecto" --no-install --yes
node bin/vibe-coding-skills.cjs --skills=autonomous-implementation-loop --global --yes
```

El primer comando comprueba aplicaciones y muestra el plan. El segundo instala solo para las dos integraciones seleccionadas en ese proyecto. El último abarca todos los destinos personales compatibles detectados. `--yes` acepta la operación. `--no-install` impide instalar requisitos. Si hay archivos personalizados, se omite esa copia completa salvo que indiques `--force`. Haz una copia de tus cambios antes de reemplazarlos.

La [matriz de compatibilidad](docs/compatibilidad-loop.md) detalla los diez selectores, fuentes, versiones, rutas compartidas y límites de detección de Codex, Grok Build, Antigravity, Kimi Code, Kimi Work, VS Code con Copilot y DeepSeek Harness. El menú y `--all` de Node incluyen la skill. Los instaladores sin Node, los auxiliares de Antigravity y el paquete clásico de siete skills mantienen sus destinos originales. La comprobación específica se hace con `--dry-run`. `--check` conserva el diagnóstico clásico.

### Kimi Work en Windows

Abre **Work** en la aplicación Kimi para inicializar el catálogo del usuario. Desde el repositorio ejecuta la simulación y comprueba el destino antes de instalar.

```powershell
node bin/vibe-coding-skills.cjs --skills=autonomous-implementation-loop --envs=kimi-work --global --dry-run
node bin/vibe-coding-skills.cjs --skills=autonomous-implementation-loop --envs=kimi-work --global --yes --no-install
```

En **Work → Plugins → Skills → Added**, abre `autonomous-implementation-loop` y pulsa **Use**. Si el listado estaba abierto, vuelve a entrar en Skills. El selector `kimi-work` usa el catálogo de Work de tu perfil de Windows. Los selectores `kimi-desktop` y `kimi-cli` siguen reservados a Kimi Code.

### Pedir una fase

Abre el proyecto de destino. En Codex CLI escribe `$autonomous-implementation-loop`. En Antigravity o Copilot de VS Code empieza con `/autonomous-implementation-loop`. En Kimi Code CLI usa `/skill:autonomous-implementation-loop`. En Grok Build y Kimi Code Desktop elige la skill en el menú `/`. En ChatGPT de escritorio usa el selector `@`. En DeepSeek Harness pídela por nombre. Añade una petición como esta.

> Usa autonomous-implementation-loop para ejecutar la fase 3 de docs/plan.md. Continúa implementando, verificando y corrigiendo hasta cumplir todos los criterios obligatorios. Guarda el progreso en docs/implementation/fase-3.md. Tras tres correcciones sin avance, revisa la estrategia. Informa de las pruebas y resultados por criterio.

Para reanudar, indica el mismo plan, fase y archivo, y pide que se revalide lo registrado. La [plantilla](portable/autonomous-implementation-loop/assets/phase-progress.md) usa por defecto `docs/implementation/phase-progress.md`. Guarda evidencia, última acción, problemas y commits por tarea. El parámetro `threshold` controla cuántas correcciones consecutivas sin mejora del mismo problema obligan a reevaluar la causa. El valor inicial es 3. Si hay una alternativa fundamentada el agente sigue trabajando.

La fase solo llega a **COMPLETED** con tareas y criterios verificados, pruebas pertinentes en verde, integraciones operativas, documentación coherente, evidencia vigente y sin regresiones conocidas ni defectos bloqueantes. Un corte parcial acordado se registra como **PARTIALLY_COMPLETED**, un impedimento sin trabajo viable como **BLOCKED** y una cancelación o límite de sesión como **INTERRUPTED**. El registro permite retomar el trabajo. Programar otra sesión requiere un mecanismo externo.

El evaluador opcional lee el bloque JSON de la plantilla y propone la próxima acción. Proporciona una revisión que también refleje cambios locales, sin contar el propio registro. El agente debe comprobar la evidencia directamente.

```bash
node portable/autonomous-implementation-loop/scripts/evaluate.mjs docs/implementation/fase-3.md revision-actual
```

**Si algo falla**, revisa primero el estado de detección en la matriz. Confirma versión, permisos y perfil. Si la skill no aparece, comprueba el ámbito y abre una sesión nueva. Los directorios compartidos pueden hacerla visible a varios agentes. Para retirarla borra exclusivamente la subcarpeta `autonomous-implementation-loop` de cada destino elegido. Conserva el registro si vas a reanudar.

---

## 2.2 Revisión documental

[revision-documental](portable/revision-documental/SKILL.md) compara requisitos, arquitectura, diagramas, ADR, contratos, datos, código, pruebas y guías operativas. Primero presenta un inventario y una propuesta de ejecución. **Espera tu decisión antes de iniciar la auditoría completa.** Puedes responder «Hazlo tú, sin subagentes» o «Autorizo como máximo 2 subagentes para esta auditoría». Un sí sin cantidad requiere aclaración. El alcance y los entregables se mantienen si decides trabajar sin subagentes.

Con Node.js 18+, npm, npx y Git, desde este repositorio puedes simular, instalar para todas las aplicaciones compatibles detectadas o elegir destinos concretos.

```powershell
node bin/vibe-coding-skills.cjs --skills=revision-documental --global --dry-run
node bin/vibe-coding-skills.cjs --skills=revision-documental --global --yes --no-install
node bin/vibe-coding-skills.cjs --skills=revision-documental --envs=codex-desktop,codex-cli --local --yes
```

| Producto | Selectores de revisión documental y sincronización de contexto | Catálogo personal |
|---|---|---|
| [Codex](https://learn.chatgpt.com/docs/build-skills) | `codex-desktop`, `codex-cli` | `~/.agents/skills` |
| [Claude Code](https://code.claude.com/docs/en/skills), sesiones locales | `claude-desktop`, `claude-cli` | `~/.claude/skills` o `skills` bajo un `CLAUDE_CONFIG_DIR` absoluto |
| [Google Antigravity](https://antigravity.google/docs/skills/) | `antigravity-desktop`, `antigravity-cli` | `~/.gemini/config/skills` |
| [Grok Build, Agents Window](https://docs.grok.com/build/agents-window/skills) | `grok-build` | `~/.agents/skills` |
| [Kimi Code](https://www.kimi.com/code/docs/en/kimi-code-desktop/settings-and-extensions.html) | `kimi-desktop`, `kimi-cli` | `~/.agents/skills` |
| [Kimi Work en Windows](https://www.kimi.com/en/help/kimi-work/overview) | `kimi-work` | Catálogo de Work inicializado en el perfil, visible en Plugins → Skills → Added |
| [Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/features/skills/) | `qwen-desktop`, `qwen-cli` | `~/.qwen/skills` |
| [Visual Studio Code con Copilot](https://code.visualstudio.com/docs/agents/reference/agent-skills-reference) | `vscode` | `~/.copilot/skills` |

El menú de Node y `--all` incluyen esta skill. Los perfiles compartidos reciben una sola copia. Una CLI puede preparar el catálogo compartido aunque el cliente de escritorio esté ausente. La detección de cada cliente es independiente. En la distribución que conserva el nombre Cursor se comprueba también la marca interna de Grok Build. Los selectores clásicos y `--sin-node` conservan las siete skills originales. Si una copia tiene cambios, revísalos antes de repetir con `--force`.

En Codex usa `$revision-documental`. En Claude Code, Antigravity o Copilot escribe `/revision-documental`. En Kimi Code usa `/skill:revision-documental`. En los demás clientes elige la skill en su catálogo o pídela por nombre. Abre una sesión local nueva si la lista estaba en caché.

> Usa revision-documental para evaluar si otra persona puede instalar y operar este proyecto. Contrasta el README, los diagramas y los contratos con el código. No edites los originales. Guarda los informes en docs/revision-entrega/.

Por defecto se entregan seis archivos Markdown en `docs/auditoria-documental/` con el informe, hallazgos, brechas, plan, trazabilidad y bitácora. La [evaluación](portable/revision-documental/references/evaluacion.md) distingue evidencia pendiente, defectos y bloqueos. El cálculo opcional usa Node y no emite por sí mismo un veredicto.

---

## 2.3 Sincronización de contexto

Usa [context-synchronization](portable/context-synchronization/SKILL.md) para retomar trabajo después de cambios de otro agente o desarrollador. Actualiza lo que el asistente entiende del proyecto en la conversación actual. La inspección es de solo lectura. Conserva tus archivos y el índice de Git, sin descargar cambios remotos, instalar dependencias ni ejecutar los scripts del proyecto.

Desde la raíz de este repositorio, con Node.js 18+, npm, npx y Git, usa el menú de Node o ejecuta estos comandos. Puedes limitar los destinos con los [selectores del apartado 2.2](#22-revisión-documental).

```powershell
node bin/vibe-coding-skills.cjs --skills=context-synchronization --global --dry-run
node bin/vibe-coding-skills.cjs --skills=context-synchronization --global --yes --no-install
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

---

## 3. 🧰 ¿Qué necesita mi computador?

Los apartados siguientes describen el catálogo clásico. Para ejecutar fases usa el [apartado 2.1](#21-ejecutar-o-reanudar-una-fase).

Cuatro programas: **Node.js 18+**, **npm**, **npx** y **git**. 🙌 **No tienes que instalarlos tú.**

### 3.1 🔎 Compruébalo sin instalar nada

**🪟 Windows (PowerShell)**

```powershell
$env:VIBE_SKILLS_CHECK=1; irm https://raw.githubusercontent.com/bigfito/vibe-coding-skills/main/install.ps1 | iex
```

**🍎 macOS · 🐧 Linux**

```bash
curl -fsSL https://raw.githubusercontent.com/bigfito/vibe-coding-skills/main/install.sh | bash -s -- --check
```

Te responde dos cosas y **termina sin tocar nada**:

1. ✅ Si tu sistema tiene lo necesario, y con qué comando instalaría lo que falte.
2. ✅ Qué asistentes tienes instalados y en qué carpeta quedarían las skills de cada uno.

Funciona **aunque todavía no tengas Node.js**.

### 3.2 🤔 Qué hace el instalador en cada caso

| Situación | Qué hace |
|---|---|
| ✅ No te falta nada | Sigue de largo y te muestra el menú |
| 📦 Falta algo y hay gestor de paquetes | Te enseña la orden exacta, **te pide permiso** y lo instala |
| 🚫 Dices que no | No toca nada; te deja las instrucciones para hacerlo a mano |
| 🤖 Nadie puede responder (script automático) | Se detiene: **nunca instala sin autorización** |
| 🔐 Tu sistema pide contraseña | Te la pide la propia orden `sudo`, no el instalador |
| ❓ No hay gestor de paquetes conocido | Te dice cómo instalarlo a mano, paso a paso |
| 🕰️ Tu Linux solo trae un Node antiguo | Te lo dice y te da los comandos de `nvm` |
| 🙅 No quieres instalar nada | Te ofrece el **[modo sin Node](#33--modo-sin-node)** |
| 🧩 No tienes ningún asistente instalado | Te lo dice y te deja seguir: las carpetas quedan listas |
| 🔄 Se instaló pero la terminal no lo ve | Te avisa de que la cierres y la vuelvas a abrir |

> [!IMPORTANT]
> En todos los casos **comprueba el resultado**: después de instalar verifica que los programas existan de verdad, en lugar de fiarse de que el gestor dijera que fue bien.

**Lo que el instalador *no* hace:** ❌ no cambia versiones que ya te funcionan · ❌ no instala nada fuera de esos cuatro programas · ❌ no modifica tu sistema si respondes que no.

Los únicos archivos que escribe son las carpetas de skills de la tabla de [4](#4--global-o-por-proyecto) y, en la instalación global, el bloque del índice dentro de `~/.junie/AGENTS.md` y `~/.gemini/AGENTS.md` — entre marcas y sin tocar el resto del archivo.

### 3.3 🪶 Modo sin Node

¿No puedes instalar Node (sin permisos de administrador) o no quieres? Las skills son solo archivos de texto:

```bash
curl -fsSL https://raw.githubusercontent.com/bigfito/vibe-coding-skills/main/install.sh | bash -s -- --sin-node
```

```powershell
$env:VIBE_SKILLS_SIN_NODE=1; irm https://raw.githubusercontent.com/bigfito/vibe-coding-skills/main/install.ps1 | iex
```

Descarga las skills, te pregunta dónde las quieres y las copia. **Nada más.** Y si dices que **no** a instalar Node durante la instalación normal, el propio instalador te ofrece este camino.

> [!NOTE]
> Para las siete skills clásicas, su **menú** es más corto, porque no pregunta qué skills quieres. El resultado es idéntico, archivo por archivo, y las banderas `--skills=`, `--envs=`, `--dir=`, `--global`, `--local`, `--force` y `--yes` funcionan igual que en la instalación normal.

---

## 4. 🌍 ¿Global o por proyecto?

| | 🌍 **Global** | 📁 **Por proyecto** |
|---|---|---|
| **Dónde** | Tu carpeta personal | La carpeta del proyecto |
| **Para qué** | Todos tus proyectos, también los de mañana | Solo ese proyecto |
| **Se comparte con tu equipo** | ❌ No | ✅ Sí, si lo subes a git |
| **Cómo pedirlo** | `--global` *(por defecto)* | `--local` |

> [!TIP]
> **Lo normal es la global.** La instalación por proyecto tiene sentido cuando quieres que tu equipo reciba las mismas skills al clonar el repositorio.

Si eliges **por proyecto** y no estás dentro de la carpeta del proyecto, el instalador te la preguntará: puedes **arrastrar la carpeta hasta la ventana** de la terminal y pulsar Enter. También puedes indicarla de antemano con `--dir=/ruta/de/mi/proyecto`.

<details>
<summary><b>📂 Dónde queda cada archivo</b></summary>

<br>

| Herramienta | 🌍 Global | 📁 Por proyecto |
|---|---|---|
| 🤖 Claude Code | `~/.claude/skills/` y `~/.claude/agents/` | `.claude/skills/` y `.claude/agents/` |
| ✨ Cursor | `~/.cursor/rules/` | `.cursor/rules/` |
| 🧠 Junie | `~/.junie/rules/` + índice en `~/.junie/AGENTS.md` | `.junie/rules/` |
| 🚀 Antigravity | `~/.gemini/antigravity/` + índice en `~/.gemini/AGENTS.md` | `.agents/rules/` y `.agents/workflows/` |

- En Windows, `~` es tu carpeta de usuario (`C:\Users\TuNombre`).
- Son **carpetas ocultas** (empiezan por punto). Para verlas: macOS **⌘ + Shift + .** en Finder; Windows **Ver → Elementos ocultos**.
- Si usas `CLAUDE_CONFIG_DIR`, Claude Code se instala ahí en lugar de en `~/.claude`.

</details>

<details>
<summary><b>⚠️ Un detalle por herramienta (importante para la instalación global)</b></summary>

<br>

Las cuatro documentan su carpeta personal de forma distinta:

- 🤖 **Claude Code** — documenta `~/.claude/skills` como carpeta personal: lo que se instala ahí se carga en todas tus sesiones. ✅ Nada más que hacer.
- ✨ **Cursor** — su vía oficial son las *User Rules* (Ajustes → Rules), que son texto en la configuración, no archivos. Las versiones que leen `~/.cursor/rules` tomarán las skills de ahí; si la tuya no lo hace, copia el contenido de la regla que te interese en Ajustes.
- 🧠 **Junie** — lee sus guías globales de `~/.junie/AGENTS.md`. Las reglas se copian a `~/.junie/rules/` y en ese archivo se añade **un índice** que las señala.
- 🚀 **Antigravity** — igual: las reglas van a `~/.gemini/antigravity/` y el índice a `~/.gemini/AGENTS.md`. Las versiones recientes también leen **Skills nativas**; para instalarlas en ese formato, mira [Skills nativas de Google Antigravity](#8--opciones-avanzadas) en las opciones avanzadas.

> [!NOTE]
> El índice va entre marcas (`<!-- vibe-coding-skills: inicio -->` … `<!-- vibe-coding-skills: fin -->`). Se reescribe entero en cada instalación y **nunca toca lo que hayas escrito alrededor**.

</details>

---

## 5. 🚀 Instalación en 4 pasos

Ya sabes **qué skills hay**, **qué necesita tu computador** y **dónde van a quedar**. Esto es lo único que falta hacer.

> [!NOTE]
> Si nunca has usado una terminal, no te preocupes: sigue estos pasos en orden. Toma unos **tres minutos**.

### 5.1 🖥️ Abre la terminal

La terminal es una ventana donde se escriben comandos en lugar de hacer clic. Viene incluida en todos los sistemas.

<details>
<summary><b>🪟 En Windows</b></summary>

1. Pulsa la tecla **Windows**.
2. Escribe `PowerShell`.
3. Haz clic en **Windows PowerShell**.

</details>

<details>
<summary><b>🍎 En macOS</b></summary>

1. Pulsa **Command (⌘) + Barra espaciadora**.
2. Escribe `Terminal`.
3. Pulsa **Enter**.

</details>

<details>
<summary><b>🐧 En Linux</b></summary>

1. Pulsa **Ctrl + Alt + T**.
2. O busca "Terminal" en tus aplicaciones.

</details>

Se abrirá una ventana con texto y un cursor parpadeando. Es normal que se vea vacía. 👌

---

### 5.2 ▶️ Ejecuta el instalador

Elige **una** de las dos opciones.

#### 🖱️ Opción A — Doble clic (sin escribir nada)

Descarga el lanzador de tu sistema desde la carpeta [`lanzadores/`](lanzadores) y ábrelo:

| Sistema | Archivo | Cómo abrirlo |
|:---:|---|---|
| 🪟 Windows | `instalar-windows.bat` | Doble clic. Si sale un aviso azul: **Más información → Ejecutar de todas formas**. |
| 🍎 macOS | `instalar-macos.command` | **Clic derecho → Abrir → Abrir** la primera vez. |
| 🐧 Linux | `instalar-linux.sh` | Clic derecho → **Ejecutar como programa**. |

Se abre una ventana y el instalador te va preguntando. **No hay que escribir comandos.**

#### ⌨️ Opción B — Una línea en la terminal

Copia la línea de tu sistema, pégala y pulsa **Enter**.

**🪟 Windows (PowerShell)**

```powershell
irm https://raw.githubusercontent.com/bigfito/vibe-coding-skills/main/install.ps1 | iex
```

**🍎 macOS · 🐧 Linux**

```bash
curl -fsSL https://raw.githubusercontent.com/bigfito/vibe-coding-skills/main/install.sh | bash
```

> [!TIP]
> **Para pegar en la terminal:** en Windows haz **clic derecho**; en macOS **⌘ + V**; en Linux **Ctrl + Shift + V**.

---

### 5.3 🙋 Responde tres preguntas

El instalador revisa primero tu computador. Si le falta algo, **te lo dice y te pide permiso**:

```text
  Faltan requisitos para poder continuar:
   • git: no está instalado  — npx lo necesita para descargar el paquete

  Puedo instalarlos con APT:
      sudo apt-get update
      sudo apt-get install -y git

  ¿Los instalo ahora? [S/n]
```

👉 Pulsa **Enter** y los instala. Responde `n` y **no toca nada**: te deja las instrucciones para hacerlo a mano.

Después vienen las tres preguntas:

**1️⃣ ¿Qué skills quieres?**

```text
   1. aws-expert          Arquitectura, serverless, CloudOps...
   2. gcp-expert          Arquitectura, datos, redes...
   3. java-developer      Java 25 y Spring Boot...

Números separados por coma (p. ej. 1,3,5-7) o Enter para todas:
```

- ⏎ **Enter** → todas
- ✏️ `2,4,5` → solo esas
- ➖ `1-3` → un rango (las skills 1, 2 y 3)

**2️⃣ ¿En qué herramientas?** Enter para todas (no estorba tenerlas).

**3️⃣ ¿Dónde las instalo?** Antes de preguntarlo te muestra lo que encontró:

```text
Herramientas detectadas en este computador
  Claude Code                      detectada
    global:   ~/.claude
    proyecto: .claude
  Cursor                           no detectada

¿Dónde quieres instalarlas?
   1. Global — en tu carpeta personal, disponibles en todos tus proyectos
   2. Solo en este proyecto
   3. En los dos sitios
```

👉 Pulsa **Enter** para la **global**: así sirven para cualquier proyecto que empieces después.

---

### 5.4 🎉 Comprueba que funcionó

Verás un mensaje como este:

```text
✓ 96 archivo(s) instalados.
```

Ahora abre tu asistente y pídele algo relacionado, por ejemplo:

> *"Quiero construir una aplicación para gestionar inventario"*

Si instalaste `solution-architect`, en lugar de lanzarse a escribir código debería **empezar haciéndote preguntas**. 🎯

> [!IMPORTANT]
> Si el asistente ya estaba abierto, **ciérralo y vuelve a abrirlo** para que cargue las skills nuevas.

---

## 6. 🆘 Si algo sale mal

| 😕 Lo que ves | 💡 Qué significa y qué hacer |
|---|---|
| `Faltan requisitos para poder continuar` | Normal la primera vez. Pulsa **Enter** y los instala por ti. |
| `No hay terminal interactiva` | Nadie puede responder. Repite añadiendo `--yes` al final. |
| `Se instaló, pero todavía falta…` | Se instaló, pero tu terminal no lo ve. **Ciérrala, ábrela** y repite. |
| `Hace falta sudo…` | Tu usuario no puede instalar programas. Pide ayuda a quien administre el equipo, o usa `nvm`. |
| `curl: command not found` en Windows | Estás usando el comando de macOS. Usa la línea de **PowerShell**. |
| `ya existían y no se tocaron` | Ya las tenías. Para reemplazarlas, añade `--force` al final. |
| No pasa nada al pegar | Puede que no se pegara. Prueba **clic derecho** (Windows) o **⌘ + V** (macOS). |
| La ventana del lanzador se cierra sola | Ábrelo desde la terminal para leer el mensaje: `bash instalar-macos.command`. |
| macOS dice que no se puede abrir | Es el aviso para archivos de internet. **Clic derecho → Abrir → Abrir**. |
| Instaló, pero el asistente no cambia | Cierra y vuelve a abrir el asistente. En Cursor, mira **Settings → Rules**. |

---

## 7. 🔧 Mantenimiento

- 🔢 **Saber qué versión tienes:** añade `--version` a cualquiera de las líneas del paso [5.2](#52--ejecuta-el-instalador). Lo que trae cada versión está en [RELEASES.md](RELEASES.md).
- 🔄 **Actualizar:** repite el paso [5.2](#52--ejecuta-el-instalador) añadiendo `--force`, para que reemplace los archivos anteriores.
- 🗑️ **Quitar las skills:** borra las carpetas de la tabla de [¿Global o por proyecto?](#4--global-o-por-proyecto). No hay desinstalador porque no hace falta: solo son archivos de texto. Si las instalaste globalmente, borra además el bloque entre `<!-- vibe-coding-skills: inicio -->` y `<!-- vibe-coding-skills: fin -->` de `~/.junie/AGENTS.md` y `~/.gemini/AGENTS.md`.
- 👥 **Trabajo en equipo:** si tu proyecto usa git, sube las carpetas al repositorio (`git add .claude .cursor .junie .agents`). Así todo el equipo obtiene el mismo comportamiento sin instalar nada.

---

## 8. ⚙️ Opciones avanzadas

<details>
<summary><b>Saltarse el menú y automatizar la instalación</b></summary>

<br>

```bash
npx github:bigfito/vibe-coding-skills --all --envs=claude,cursor --yes      # global
npx github:bigfito/vibe-coding-skills --all --local --yes                   # solo este proyecto
npx github:bigfito/vibe-coding-skills --all --scope=global,proyecto --yes   # los dos
npx github:bigfito/vibe-coding-skills --skills=gcp-expert,project-manager --envs=claude --yes
npx github:bigfito/vibe-coding-skills --all --dry-run                       # simula, no escribe nada
```

| Opción | Efecto |
|---|---|
| `--skills=a,b` | Instala solo esas skills |
| `--dir=ruta` | Carpeta del proyecto donde instalar (por defecto, la actual) |
| `--global` | En tu carpeta personal: sirve para todos tus proyectos *(por defecto sin menú)* |
| `--local` | Solo en este proyecto |
| `--scope=a,b` | Ámbitos: `global`, `proyecto`; indica los dos para instalar en ambos |
| `--envs=a,b` | Destinos: `claude`, `cursor`, `junie`, `antigravity` |
| `--all` | Todas las skills |
| `--yes`, `-y` | Sin pedir confirmación |
| `--force` | Sobrescribe lo ya instalado |
| `--dry-run` | Muestra qué haría, sin tocar nada |
| `--check` | Solo diagnostica: no instala ni cambia nada |
| `--no-install` | Nunca instala requisitos: solo dice qué falta |
| `--sin-node` | Copia las skills sin Node *(solo en `install.sh` e `install.ps1`)* |
| `--version`, `-v` | Muestra la versión y termina |
| `--help` | Ayuda |

Para las siete skills clásicas, todas funcionan igual por los dos caminos (con Node y con `--sin-node`), salvo `--sin-node` mismo, que solo tiene sentido en los arranques `install.sh` e `install.ps1`.

**Variables de entorno** (útiles en PowerShell, donde `irm … | iex` no admite argumentos):

| Variable | Equivale a |
|---|---|
| `VIBE_SKILLS_ASSUME_YES=1` | `--yes` |
| `VIBE_SKILLS_NO_INSTALL=1` | `--no-install` |
| `VIBE_SKILLS_CHECK=1` | `--check` |
| `VIBE_SKILLS_SIN_NODE=1` | `--sin-node` *(solo en los arranques)* |
| `VIBE_SKILLS_AMBITO=global` | `--global` |

> [!NOTE]
> Antes se llamaban `AGENT_SKILLS_*`. Esos nombres **siguen funcionando**, así que no hace falta cambiar nada de lo que ya tuvieras escrito.

</details>

<details>
<summary><b>Instalación manual y detalles técnicos</b></summary>

<br>

- 📄 **Instalación manual:** cada skill clásica tiene su `INSTALL.md` dentro de [`skills/`](skills), con los cuatro caminos explicados, y un archivo `.skill` que se instala directamente en Claude.ai o Cowork.
- 🧰 **Requisitos:** Node.js 18+, npm, npx y git. Sin dependencias externas: solo módulos nativos de Node.
- 📦 **Gestores de paquetes que reconoce:** Homebrew (macOS); APT, DNF/YUM, pacman, apk y zypper (Linux y WSL); winget, Chocolatey y Scoop (Windows).
- 🧩 **Antigravity:** las guías largas se instalan partidas en varios archivos numerados, porque esa herramienta limita el tamaño de cada archivo de reglas; se leen como un solo documento.
- 🗂️ **solution-architect** incluye plantillas adicionales que el instalador copia junto a la regla.

</details>

<details>
<summary><b>🚀 Skills nativas de Google Antigravity</b></summary>

<br>

Antigravity documenta ahora **Skills** con el mismo formato que Claude Code: una carpeta por skill con su `SKILL.md`. En ese formato cada skill se instala **completa**, sin partir en archivos numerados ni índice en `~/.gemini/AGENTS.md`.

El instalador principal sigue instalando reglas y flujos. Para instalar las Skills nativas, desde una **copia local del repositorio** (`git clone https://github.com/bigfito/vibe-coding-skills.git`):

| | 🌍 Global | 📁 Por proyecto |
|---|---|---|
| **Dónde** | `~/.gemini/config/skills/` | `.agents/skills/` |
| 🍎 🐧 **macOS · Linux** | `bash scripts/instalar-antigravity.sh` | `bash scripts/instalar-antigravity.sh --dir=/ruta/del/proyecto` |
| 🪟 **Windows** | `powershell -ExecutionPolicy Bypass -File scripts\instalar-antigravity.ps1` | `powershell -ExecutionPolicy Bypass -File scripts\instalar-antigravity.ps1 -Dir C:\ruta\del\proyecto` |

- Instala las siete skills y **reemplaza** la copia anterior de cada una, así que repetirlo sirve para actualizar.
- Copia también `references/`, `assets/` y `agents/`, que los `SKILL.md` citan por ruta relativa.

> [!WARNING]
> Elige **un solo formato** para Antigravity. Si instalas las reglas (`--envs=antigravity`) **y** las Skills nativas, el asistente verá cada guía dos veces.

</details>

---

## 🔬 Para el dueño del repositorio

**Pruebas de extremo a extremo** (usan gestores de paquetes simulados en carpetas temporales: no tocan el sistema ni tu carpeta personal):

```bash
npm run test:loop   # pruebas portables con Node
bash tests/run-tests.sh   # regresiones clásicas en Linux
npm test            # ambas suites
```

Cubren la sintaxis de los puntos de entrada, la detección de sistema y gestor, el diálogo de consentimiento (incluido que cancelar no instale nada), la instalación y su reverificación, los dos ámbitos y la copia de skills en las cuatro herramientas. Las de PowerShell se ejecutan si hay `pwsh` instalado, y se saltan si no.

**Comprobación rápida** desde cualquier carpeta:

```bash
npx github:bigfito/vibe-coding-skills --check
```

**Publicar una versión.** El versionamiento es secuencial: cada entrega sube un escalón, sin saltos.

```bash
bash scripts/version.sh parche     # 2.1.0 → 2.1.1   correcciones
bash scripts/version.sh menor      # 2.1.0 → 2.2.0   funcionalidad nueva
bash scripts/version.sh mayor      # 2.1.0 → 3.0.0   cambios incompatibles
```

El script actualiza `package.json` (la fuente de verdad), la versión escrita en los dos arranques y abre la sección correspondiente en [RELEASES.md](RELEASES.md) para que se escriba qué cambió. Después:

```bash
git add -A && git commit -m "Versión X.Y.Z: …"
git tag -a vX.Y.Z -m "Versión X.Y.Z" && git push --follow-tags
```

---
<div align="center">

**Vibe Coding Skills** · Copyright © 2026 Adolfo Orozco · Licencia [MIT](LICENSE)

Hecho para que tu asistente trabaje como un especialista 🎓

</div>
