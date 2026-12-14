# Compatibilidad de autonomous-implementation-loop

Revisión del 13 de diciembre de 2026. El adaptador copia una sola carpeta [Agent Skills](https://agentskills.io/specification) con `SKILL.md`, recursos y un evaluador opcional. Cada ruta de la tabla recibe la subcarpeta `autonomous-implementation-loop/`. Se indican primero el directorio personal y después el relativo al proyecto. W, M y L significan Windows, macOS y Linux.

| Producto, proveedor y distribución | Sistemas | Compatibilidad | Selector de instalación | Personal · proyecto | Cómo activarla |
|---|---|---|---|---|---|
| [Codex en ChatGPT de escritorio](https://developers.openai.com/learn/developers-codex-plugin), OpenAI | W, M | NATIVE_SUPPORTED | `codex-desktop` | `~/.agents/skills` · `.agents/skills` | En ChatGPT escribe `@` y elige la skill. En la vista Codex también puedes pedirla por nombre. |
| [Grok Build, Agents Window](https://docs.grok.com/build/agents-window/get-started/quickstart), SpaceXAI | W, M, L | NATIVE_SUPPORTED | `grok-build` | `~/.agents/skills` · `.agents/skills` | En Agent abre `/` y selecciona la skill para el mensaje. |
| [Antigravity App](https://antigravity.google/docs/getting-started/), Google | W, M, L | NATIVE_SUPPORTED | `antigravity-desktop` | `~/.gemini/config/skills` · `.agents/skills` | `/autonomous-implementation-loop` |
| [Kimi Code Desktop](https://www.kimi.com/code/docs/en/kimi-code-desktop/getting-started.html), Moonshot AI | W, M, L (x86_64) | NATIVE_SUPPORTED | `kimi-desktop` | `~/.agents/skills` · `.agents/skills` | En Composer abre `/` y selecciona la variante de tu proyecto. |
| [Kimi Work en Kimi Desktop](https://www.kimi.com/en/help/kimi-work/overview), Moonshot AI | W, M (automático solo W) | NATIVE_SUPPORTED | `kimi-work` | `%APPDATA%/kimi-desktop/daimon-share/daimon/skills` · `.agents/skills` | Work → Plugins → Skills → Added → abre la skill → Use |
| [Visual Studio Code Desktop con GitHub Copilot](https://code.visualstudio.com/docs/agents/reference/agent-skills-reference), Microsoft y GitHub | W, M, L | NATIVE_SUPPORTED | `vscode` | `~/.copilot/skills` · `.github/skills` | En el agente Copilot usa `/autonomous-implementation-loop`. |
| [DeepSeek Harness para escritorio](https://www.deepseek.com/en/download/), DeepSeek AI | W, M (Apple Silicon, 13+) | NATIVE_SUPPORTED | `deepseek-desktop` | `~/.dsh/skills` · `.dsh/skills` | Pide por nombre que use la skill local del catálogo. |
| [Codex CLI](https://github.com/openai/codex), OpenAI | W, M, L | NATIVE_SUPPORTED | `codex-cli` | `~/.agents/skills` · `.agents/skills` | `$autonomous-implementation-loop` o selector `/skills` |
| [Antigravity CLI](https://antigravity.google/docs/getting-started/?tab=cli), Google | W, M, L | NATIVE_SUPPORTED | `antigravity-cli` | `~/.gemini/config/skills` · `.agents/skills` | `/autonomous-implementation-loop` |
| [Kimi Code CLI](https://github.com/MoonshotAI/kimi-code), Moonshot AI | W, M, L | NATIVE_SUPPORTED | `kimi-cli` | `~/.agents/skills` · `.agents/skills` | `/skill:autonomous-implementation-loop` |

**Alcance de la evidencia.** NATIVE_SUPPORTED significa formato oficial. ADAPTER_SUPPORTED requiere conversión documentada, DOCUMENTED_MANUAL_ONLY una vía manual, UNSUPPORTED evidencia negativa y UNVERIFIED evidencia insuficiente. Solo se habilita la copia automática para las combinaciones identificadas y compatibles. Las carpetas compartidas pueden ser visibles para otros lectores presentes o futuros. La selección controla las escrituras, sin aislar esos catálogos. Se agrupan destinos iguales. Instalar en ambos ámbitos puede producir dos variantes.

## Descubrimiento y requisitos

- [OpenAI](https://learn.chatgpt.com/docs/build-skills) lee desde el directorio actual hasta la raíz y detecta cambios. Reinicia si no aparecen. Desktop y CLI comparten rutas. Un proceso de escritorio por sí solo no acredita la CLI.
- [Grok Build](https://docs.grok.com/build/agents-window/skills) descubre al arrancar. Reinicia tras copiar. [El identificador de bundle puede coincidir con Cursor](https://docs.grok.com/build/agents-window/enterprise/deployment-patterns). Se exige el nombre de producto Grok Build. El TUI `grok` y Grok Bot son productos distintos.
- [Google](https://antigravity.google/docs/skills/) descubre por descripción en cada turno. App y CLI comparten las rutas elegidas. En CLI usa `/skills reload` o una conversación nueva. El selector histórico `antigravity` conserva las reglas originales.
- [Desktop de Kimi](https://www.kimi.com/code/docs/en/kimi-code-desktop/settings-and-extensions.html) comparte con [CLI](https://www.kimi.com/code/docs/en/kimi-code-cli/customization/skills) el catálogo automático y los directorios `.kimi-code/skills` y `.agents/skills`. Se usa el segundo para evitar depender de KIMI_CODE_HOME. Selecciona la raíz Git y abre una sesión nueva. La aplicación genérica Kimi no identifica Kimi Code.
- [VS Code 1.109](https://code.visualstudio.com/updates/v1_109) hizo estable el soporte. Desde [1.116](https://code.visualstudio.com/updates/v1_116/) puede traer Copilot Chat integrado. Se comprueba su manifiesto instalado, incluido el del perfil estándar. Verifica acceso, activación y políticas en [Chat: Open Customizations](https://code.visualstudio.com/docs/agent-customization/agent-skills). Otros agentes de VS Code pueden leer rutas distintas.
- [DeepSeek Harness](https://www.deepseek.com/harness/en/) usa un [registro, proveedor de archivos y herramienta skill](https://deepseek-harness.github.io/deepseek-harness/en/reference/subsystems/skills). El [proveedor](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/skill/skill-filesystem/README.md) observa cambios sin reinicio, también lee `.agents/skills` y admite DSH_HOME. La [integración como proveedor de modelos](https://api-docs.deepseek.com/quick_start/agent_integrations/codex/) depende del agente anfitrión. Una extensión de IDE, una CLI, la interfaz web y envoltorios de terceros quedan fuera de la detección de escritorio.

Salvo Copilot y los componentes de Harness indicados, no se requiere un complemento adicional para el formato. Los permisos para ejecutar herramientas, las cuentas, la confianza del proyecto y los agentes remotos son independientes de la copia local.

## Qué comprueba el instalador

| Selector | Evidencia necesaria además de la versión | Referencia de versión o política local | Validación en Windows |
|---|---|---|---|
| `codex-desktop` | Registro OpenAI y ejecutable de Codex, incluido el manifiesto Appx | Canal de escritorio con Skills, sin mínimo oficial identificado | Detectado 26.1209.5187.0 |
| `grok-build` | Producto Grok Build y proveedor compatible. Si figura como Cursor, se exige además `displayBrand=grok-build` en los metadatos del producto | [Cambio de marca](https://forum.cursor.com/t/cursor-is-now-grok-build/179623/1), sin mínimo publicado identificado | Detectado 3.34.14 con marca verificada |
| `antigravity-desktop` | Producto Antigravity de Google con ejecutable | App 2.x o posterior | Detectado 2.38.0 |
| `kimi-desktop` | Producto Kimi Code de Moonshot con ejecutable | Desktop actual, mínimo sin confirmar | Omitido, solo fixture |
| `kimi-work` | Registro de Kimi, editor de Moonshot, ejecutable, componente Daimon y catálogo inicializado | Kimi 3.2.33 con @kimi/daimon 1.0.22, mínimo sin confirmar | Copia global, catálogo y ficha de Skills verificados en Windows |
| `vscode` | Producto Microsoft, manifiesto GitHub.copilot-chat y su módulo principal | Estable desde 1.109, se omite la vista previa anterior | Detectado 1.150.0 con Chat integrado |
| `deepseek-desktop` | Producto DeepSeek Harness y marcadores de dsh-skill-filesystem y dsh-tool-skill en el paquete de escritorio | Vista previa con esos componentes, mínimo sin confirmar | Detectado 0.2.2-rc.5 |
| `codex-cli` | `codex --version` con prefijo codex-cli | Desde [0.100.0 con lectura de .agents](https://github.com/openai/codex/blob/rust-v0.100.0/codex-rs/core/src/skills/loader.rs) | Detectado 0.177.4 |
| `antigravity-cli` | `agy --version` y ayuda de agy con sus opciones de comandos y prompt | Serie 1.x o posterior con esa interfaz | Detectado 1.5.29 |
| `kimi-cli` | `kimi --version` y ayuda que identifique Kimi Code CLI | [CLI de Moonshot](https://www.kimi.com/code/docs/en/kimi-code-cli/guides/getting-started.html) 2.x o posterior | Detectado 2.10.0 |

Los cortes de versión son políticas conservadoras de este instalador. Salvo la disponibilidad general indicada para VS Code, no se afirma que sean las primeras versiones compatibles. Cuando falta un mínimo documentado, se comprueban producto, proveedor, versión interpretable y capacidades observables. Las pruebas de escritorio identifican una instalación, sin certificar inicio de sesión, habilitación del agente o versiones futuras.

- Windows consulta el [registro de desinstalación](https://learn.microsoft.com/en-us/windows/win32/msi/uninstall-registry-key) de usuario y equipo y el [manifiesto Appx](https://learn.microsoft.com/en-us/powershell/module/appx/get-appxpackagemanifest). Las CLI requieren un ejecutable en PATH. Para lanzadores npm de Codex y Kimi se valida el paquete y se usa su entrada JS con Node.
- macOS consulta [Info.plist y el ejecutable del bundle](https://developer.apple.com/documentation/bundleresources/information-property-list/cfbundleexecutable) en Applications del usuario o del sistema. No se ejecutaron aplicaciones reales en macOS.
- Linux contrasta [entradas de escritorio](https://specifications.freedesktop.org/desktop-entry/latest/recognized-keys.html) del sistema con ejecutable absoluto y metadatos de dpkg o RPM. WSL se considera Linux. Las instalaciones de Windows se verifican desde Windows. En Ubuntu se usaron aplicaciones simuladas.
- En las CLI se comprueban los candidatos de PATH sin ejecutar cadenas del proyecto. Usa una terminal de confianza. No se instalan aplicaciones. Los bundles renombrados, AppImage sin registro, perfiles personalizados, formatos de ayuda distintos, variantes de empaquetado de Harness y ubicaciones no estándar pueden quedar fuera. Si DSH_HOME cambia, se omite el destino global de Harness.

## Catálogo de Kimi Work

La [guía de Work](https://www.kimi.com/en/help/kimi-work/overview) describe las skills locales. La ruta de Windows se comprobó en la distribución instalada. La guía `skill-creator/SKILL.md` incluida por Kimi indica usar el catálogo administrado para el usuario y `.agents/skills` para un proyecto explícito. El README de `@kimi/daimon` documenta el gestor incluido. El instalador verifica el componente del producto, la identidad del paquete y la correspondencia entre `.daimon-managed-builtin-skills.json` y los recursos de ese perfil. El índice de fábrica se conserva intacto.

Si Work aún no se ha inicializado, ábrelo y repite la simulación. Un perfil alternativo indicado por `KIMI_SHARE_DIR` o `KIMI_SKILLS_ROOT`, un esquema desconocido o un nombre reservado impiden la copia. En macOS la detección automática del catálogo de Work queda sin verificar y se omite. La opción local se probó con datos simulados.

En Windows el gestor incluido mostró la skill global como `managed` con `skill list` y devolvió su contenido con `skill view autonomous-implementation-loop`. En la aplicación se abrió su ficha con los cinco archivos y el botón **Use**. Esta comprobación no inició una tarea.

## Diagnóstico, retirada y límites

| Estado | Decisión |
|---|---|
| NOT_INSTALLED | No se encontró una instalación por los mecanismos indicados. Revisa el registro o PATH. |
| INSTALLED_SUPPORTED | Se propone la ruta documentada. Verifica el perfil activo y la disponibilidad del agente. |
| INSTALLED_UNSUPPORTED_VERSION | La versión queda fuera del soporte estable adoptado. |
| DETECTED_UNVERIFIED | Identidad, versión, distribución o integración sin confirmar. No se copia. |
| DETECTION_FAILED | Falló la lectura, el permiso o la consulta. Revisa el diagnóstico y repite la simulación. |

Para todos los adaptadores se valida el contenido de los cinco archivos byte a byte. Una instalación idéntica se omite. Si falla una copia, revisa los permisos, corrige la causa y repite. Evita enlaces y directorios redirigidos. `--force` reemplaza archivos del paquete, sin borrar archivos adicionales. Para desinstalar, retira solo la carpeta de esta skill de las rutas elegidas y recarga la sesión.

La [matriz de CI inicial](https://github.com/bigfito/vibe-coding-skills/actions/runs/49163021278) ejecutó 20 pruebas sin omisiones en Windows, macOS y Ubuntu con Node 24 y en Ubuntu con Node 18. Los inventarios simulados comprueban las decisiones del instalador. En Windows se verificaron las tres copias locales agrupadas en un proyecto temporal y la repetición sin nuevas escrituras. La comprobación global de Kimi Work se detalla arriba. Ninguna prueba de archivos o fixture demuestra que una aplicación real haya ejecutado una fase. Para comprobarlo, usa la invocación de la tabla en un proyecto de prueba y contrasta el informe con las pruebas y los cambios reales.
