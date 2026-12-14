// Copyright (c) 2026 Adolfo Orozco <bigfito@gmail.com>
// Licencia MIT. Inventario de solo lectura, separado de los indicios del catálogo clásico.
import { spawnSync } from "node:child_process";
import { closeSync, openSync, readFileSync, readSync, readdirSync, statSync } from "node:fs";
import { delimiter, dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { homedir } from "node:os";

export const LOOP = "autonomous-implementation-loop";
const shared = ".agents/skills";
const google = ".gemini/config/skills";
const desktop = (nombre, vendor, global = shared, local = shared) => ({ nombre, vendor, global, local });
const cli = (nombre, command, identity, global = shared) => ({ nombre, command, identity, global, local: shared });

export const adapters = {
  "codex-desktop": desktop("Codex", /openai/i),
  "grok-build": desktop("Grok Build", /spacex|xai|anysphere|com\.todesktop\.230313mzl4w4u92/i),
  "antigravity-desktop": desktop("Antigravity", /google/i, google),
  "kimi-desktop": desktop("Kimi Code", /moonshot|kimi|月之暗面/i),
  vscode: desktop("Visual Studio Code", /microsoft/i, ".copilot/skills", ".github/skills"),
  "deepseek-desktop": desktop("DeepSeek Harness", /deepseek/i, ".dsh/skills", ".dsh/skills"),
  "codex-cli": cli("Codex CLI", "codex", /^codex-cli /),
  "antigravity-cli": cli("Antigravity CLI", "agy", /Usage of agy(?:\.exe)?:[\s\S]*--disable-slash-commands[\s\S]*--prompt-interactive/i, google),
  "kimi-cli": cli("Kimi Code CLI", "kimi", /Kimi Code CLI|kimi-code as an Agent Client Protocol/i),
  // Kimi Work es un modo del cliente Kimi. Su catálogo personal lo administra Daimon.
  "kimi-work": {
    ...desktop("Kimi Work", /^(?:北京月之暗面科技有限公司|Moonshot AI)$/i, null),
    product: "Kimi",
  },
  "claude-desktop": {
    ...desktop("Claude Code Desktop", /anthropic/i, ".claude/skills", ".claude/skills"),
    product: "Claude",
  },
  "claude-cli": { ...cli("Claude Code CLI", "claude", /\(Claude Code\)$/, ".claude/skills"), local: ".claude/skills" },
  "qwen-desktop": desktop("Qwen Code Desktop", /alibaba|qwen/i, ".qwen/skills", ".qwen/skills"),
  "qwen-cli": { ...cli("Qwen Code CLI", "qwen", /^Qwen Code -/m, ".qwen/skills"), local: ".qwen/skills" },
};

function run(file, args) {
  const r = spawnSync(file, args, { encoding: "utf8", timeout: 8000, windowsHide: true, shell: false });
  if (r.error || r.status !== 0) throw Error(r.error?.code || "salida " + r.status);
  return [r.stdout, r.stderr].join("\n").trim();
}

function file(path) {
  return statSync(path, { throwIfNoEntry: false })?.isFile();
}

function dirs(path) {
  try { return readdirSync(path, { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name); }
  catch (e) { if (e.code === "ENOENT") return []; throw e; }
}

function windows() {
  // No se ejecutan comandos ni desinstaladores obtenidos del registro.
  const script = String.raw`
    [Console]::OutputEncoding = [Text.UTF8Encoding]::new($false)
    $ErrorActionPreference = 'Stop'
    $apps = @(
      Get-AppxPackage -Name OpenAI.Codex | Where-Object { $_.Status -eq 'Ok' } | ForEach-Object {
        $manifest = Get-AppxPackageManifest $_
        $exe = @($manifest.Package.Applications.Application)[0].Executable
        if ($exe -and $_.PackageFamilyName -eq 'OpenAI.Codex_2p2nqsd0c76g0') {
          @{ name='Codex'; vendor='OpenAI'; version=$_.Version.ToString(); path=(Join-Path $_.InstallLocation $exe) }
        }
      }
      Get-AppxPackage -Name Claude | Where-Object { $_.Status -eq 'Ok' -and $_.PackageFamilyName -eq 'Claude_pzs8sxrjxfjjc' } | ForEach-Object {
        $exe = ((Get-AppxPackageManifest $_).Package.Applications.Application | Where-Object Id -eq 'Claude').Executable
        if ($exe) {
          @{ name='Claude'; vendor='Anthropic'; version=$_.Version.ToString(); path=(Join-Path $_.InstallLocation $exe) }
        }
      }
      foreach ($root in 'HKCU:\Software','HKLM:\Software','HKLM:\Software\WOW6432Node') {
        $keys = "$root\Microsoft\Windows\CurrentVersion\Uninstall"
        if (Test-Path $keys) {
          Get-ItemProperty "$keys\*" | Where-Object { $_.DisplayName -match 'Codex|Antigravity|Visual Studio Code|Grok Build|^Cursor|Kimi Code|^Kimi$|DeepSeek Harness|^Claude$|Qwen Code Desktop' } | ForEach-Object {
            @{ name=$_.DisplayName; vendor=$_.Publisher; version=$_.DisplayVersion; path=([string]$_.DisplayIcon -replace ',\s*\d+$','').Trim('"') }
          }
        }
      }
    )
    ConvertTo-Json -InputObject $apps -Compress`;
  const ps = join(process.env.SystemRoot, "System32/WindowsPowerShell/v1.0/powershell.exe");
  return JSON.parse(run(ps, ["-NoProfile", "-NonInteractive", "-Command", script]));
}

function mac() {
  const apps = [];
  for (const root of ["/Applications", join(homedir(), "Applications")]) {
    for (const name of dirs(root).filter(n => /^(Codex|Grok Build|Cursor|Antigravity|Kimi Code|Visual Studio Code|DeepSeek Harness|Claude|Qwen Code Desktop)\.app$/.test(n))) {
      const base = join(root, name, "Contents");
      const info = JSON.parse(run("/usr/bin/plutil", ["-convert", "json", "-o", "-", join(base, "Info.plist")]));
      const path = join(base, "MacOS", info.CFBundleExecutable);
      apps.push({ name: info.CFBundleDisplayName || info.CFBundleName, vendor: info.CFBundleIdentifier,
        version: info.CFBundleShortVersionString, path, resources: join(base, "Resources") });
    }
  }
  return apps;
}

function linux() {
  const apps = [];
  const root = "/usr/share/applications";
  for (const entry of readdirSync(root).filter(n => n.endsWith(".desktop"))) {
    const data = readFileSync(join(root, entry), "utf8").split(/\n\[(?!Desktop Entry\])/)[0];
    const name = data.match(/^Name=(.+)$/m)?.[1];
    if (!["Visual Studio Code", "Antigravity", "Kimi Code", "Grok Build", "Cursor", "Qwen Code Desktop"].includes(name)) continue;
    const exec = data.match(/^Exec=(?:"([^"]+)"|(\/\S+))/m);
    const path = exec?.[1] || exec?.[2];
    if (!path || !isAbsolute(path) || !file(path)) continue;
    let metadata = "";
    if (file("/usr/bin/dpkg-query")) {
      const pkg = run("/usr/bin/dpkg-query", ["-S", path]).split(":")[0];
      metadata = run("/usr/bin/dpkg-query", ["-W", "-f=${Version} ${Maintainer}", pkg]);
    } else if (file("/usr/bin/rpm")) {
      metadata = run("/usr/bin/rpm", ["-qf", "--queryformat", "%{VERSION} %{VENDOR}", path]);
    }
    apps.push({ name, path, version: metadata.split(/[- ]/)[0], vendor: metadata });
  }
  return apps;
}

// Copilot Chat puede estar integrado en el editor o instalado en el perfil.
function hasCopilot(app, home) {
  const root = dirname(app.path);
  const resources = [app.resources || join(root, "resources")];
  for (const sub of dirs(root).filter(n => /^[a-f0-9]{8,40}$/i.test(n))) resources.push(join(root, sub, "resources"));
  const extensions = join(home, ".vscode/extensions");
  const paths = dirs(extensions).filter(n => /^github\.copilot-chat-\d/i.test(n)).map(n => join(extensions, n));
  for (const res of resources) paths.push(join(res, "app/extensions/copilot-chat"), join(res, "app/extensions/copilot"));
  return paths.some(path => {
    const manifest = join(path, "package.json");
    if (!file(manifest)) return false;
    const pkg = JSON.parse(readFileSync(manifest, "utf8"));
    if (pkg.publisher?.toLowerCase() !== "github" || pkg.name !== "copilot-chat" || !pkg.main) return false;
    const main = join(path, pkg.main);
    return file(main) || file(main + ".js");
  });
}

// En Harness la presencia de la aplicación por sí sola no acredita los plugins.
function hasSkills(app) {
  const archive = join(app.resources || join(dirname(app.path), "resources"), "app.asar");
  if (!file(archive)) return false;
  const fd = openSync(archive, "r");
  try {
    const buf = Buffer.alloc(4 * 1024 * 1024);
    const header = buf.subarray(0, readSync(fd, buf));
    return ["dsh-skill-filesystem", "dsh-tool-skill"].every(name => header.includes(name));
  } finally { closeSync(fd); }
}

const supported = (version, reason = "") => ({ status: "INSTALLED_SUPPORTED", version, reason });
const unknown = reason => ({ status: "DETECTED_UNVERIFIED", reason });
const failed = e => ({ status: "DETECTION_FAILED", reason: e.code || e.message });
const missing = { status: "NOT_INSTALLED", reason: "sin registro o ejecutable verificable" };

// Comprobar tanto el componente de la aplicación como el catálogo inicializado
// en el perfil. No crear perfiles, editar el índice de fábrica ni ejecutar el bundle.
function kimiWork(app, env) {
  const read = path => file(path) ? JSON.parse(readFileSync(path, "utf8")) : null;
  const resources = join(dirname(app.path), "resources/resources");
  const manifest = read(join(resources, "daimon-package-manifest.json"));
  if (manifest?.components?.core?.archive !== "daimon-core.tar.gz" || !file(join(resources, "daimon-core.tar.gz")))
    return unknown("Kimi sin componente de Work verificable");
  if (!isAbsolute(env.APPDATA || "")) return unknown("APPDATA no disponible");
  const profile = join(env.APPDATA, "kimi-desktop");
  const bundle = join(profile, "daimon-bundle/app/daimon");
  const share = join(profile, "daimon-share");
  const globalRoot = join(share, "daimon/skills");
  if ((env.KIMI_SHARE_DIR && relative(share, env.KIMI_SHARE_DIR)) ||
      (env.KIMI_SKILLS_ROOT && relative(globalRoot, env.KIMI_SKILLS_ROOT)))
    return unknown("perfil personalizado de Kimi Work sin verificar");
  const catalog = read(join(globalRoot, ".daimon-managed-builtin-skills.json"));
  if (read(join(bundle, "package.json"))?.name !== "@kimi/daimon" ||
      catalog?.schemaVersion !== 1 || !isAbsolute(catalog.sourceRoot || "") ||
      relative(join(bundle, "assets/builtin-skills"), catalog.sourceRoot) ||
      !Array.isArray(catalog.skills) || !catalog.skills.includes("skill-creator") ||
      !file(join(globalRoot, "skill-creator/SKILL.md")))
    return unknown("abre Work en Kimi para inicializar su catálogo de skills");
  if (catalog.skills.includes(LOOP)) return unknown("nombre reservado por Kimi Work");
  return { ...supported(app.version), globalRoot };
}

function classify(id, version) {
  if (!/^\d+\.\d+\.\d+(?:\.\d+)?(?:[-+][\w.-]+)?$/.test(version)) return unknown("versión indeterminada");
  const [major, minor] = version.split(".").map(Number);
  // Líneas antiguas sin evidencia suficiente para estas rutas compartidas.
  if ((id === "codex-cli" && major === 0 && minor < 100) ||
      (id === "kimi-cli" && major < 2) || (id === "antigravity-cli" && major < 1) ||
      (id === "antigravity-desktop" && major < 2))
    return unknown("versión fuera de las líneas verificadas: " + version);
  if (id === "vscode" && (major < 1 || major === 1 && minor < 109))
    return { status: "INSTALLED_UNSUPPORTED_VERSION", version, reason: "se requiere VS Code estable ≥1.109" };
  return supported(version);
}

function inside(base, path) {
  const rel = relative(base, path);
  return !isAbsolute(rel) && rel !== ".." && !rel.startsWith(".." + sep);
}

// En Windows npm genera .cmd. Leer el bin declarado evita invocar cmd.exe.
function npmCli(dir, command, execute) {
  const pkg = { codex: "@openai/codex", kimi: "@moonshot-ai/kimi-code",
    claude: "@anthropic-ai/claude-code", qwen: "@qwen-code/qwen-code" }[command];
  if (!pkg || !file(join(dir, command + ".cmd"))) return;
  const standalone = join(dir, "../qwen-code/lib");
  const root = command === "qwen" && file(join(standalone, "package.json"))
    ? standalone : join(dir, "node_modules", pkg);
  const metadata = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
  const bin = typeof metadata.bin === "string" ? metadata.bin : metadata.bin?.[command];
  if (metadata.name !== pkg || !bin) return;
  const path = resolve(root, bin);
  if (inside(root, path) && /\.[cm]?js$/.test(path) && file(path))
    return flag => execute(process.execPath, [path, flag]);
}

function probeCli(id, adapter, env, platform, execute, project) {
  let result = missing;
  for (const dir of new Set((env.PATH || "").split(delimiter))) {
    if (!isAbsolute(dir)) continue;
    const untrusted = [process.cwd(), project].some(base =>
      resolve(base) === resolve(dir) || (resolve(base) !== homedir() && dirname(base) !== base && inside(base, dir)));
    if (untrusted) continue;
    const path = join(dir, adapter.command + (platform === "win32" ? ".exe" : ""));
    try {
      const probe = file(path) ? flag => execute(path, [flag])
        : platform === "win32" && npmCli(dir, adapter.command, execute);
      if (!probe) continue;
      const out = probe("--version");
      const identity = ["codex-cli", "claude-cli"].includes(id) ? out : probe("--help");
      if (!adapter.identity.test(identity)) { result = unknown("identidad ambigua"); continue; }
      const version = out.replace(/^codex-cli /, "").replace(/ \(Claude Code\)$/, "").replace(/^v/, "");
      result = classify(id, version);
      if (result.status === "INSTALLED_SUPPORTED") break;
    } catch (e) { result = failed(e); }
  }
  return result;
}

function probeDesktop(id, adapter, apps, home, env) {
  let result = missing;
  for (const app of apps) {
    const product = app.name?.replace(/^Microsoft /, "").replace(/ \(User\)$| \d+\.\d+\.\d+$/, "");
    const cursor = id === "grok-build" && product === "Cursor";
    if (!cursor && product !== (adapter.product || adapter.nombre)) continue;
    try {
      if (cursor) {
        const branding = join(app.resources || join(dirname(app.path), "resources"), "app/product.json");
        if (!file(branding) || JSON.parse(readFileSync(branding, "utf8")).displayBrand !== "grok-build") continue;
      }
      if (!adapter.vendor.test(app.vendor) || !isAbsolute(app.path || "") || !file(app.path) ||
          process.platform === "win32" && !/\.exe$/i.test(app.path)) {
        result = unknown("registro o identidad incompletos");
        continue;
      }
      result = classify(id, app.version);
      if (result.status !== "INSTALLED_SUPPORTED") continue;
      if (id === "kimi-work") {
        result = kimiWork(app, env);
        if (result.status === "INSTALLED_SUPPORTED") return result;
        continue;
      }
      if (id === "vscode" && !hasCopilot(app, home)) result = unknown("editor presente, falta confirmar GitHub Copilot Chat");
      else if (id === "deepseek-desktop" && !hasSkills(app)) result = unknown("faltan componentes de skills de Harness");
      else return result;
    } catch (e) { result = failed(e); }
  }
  return result;
}

export function detect(ids, { platform = process.platform, env = process.env, home = homedir(),
  inventory = { win32: windows, darwin: mac, linux }[platform], execute = run, project = process.cwd() } = {}) {
  let apps, error;
  if (ids.some(id => !adapters[id].command)) {
    try { apps = inventory(); } catch (e) { error = failed(e); }
  }
  return ids.map(id => {
    const adapter = adapters[id];
    let result;
    if (!["win32", "darwin", "linux"].includes(platform)) result = unknown("sistema no verificado");
    else if (id === "kimi-work" && platform !== "win32")
      result = unknown("catálogo local de Kimi Work verificado solo en Windows");
    else if (platform === "linux" && ["codex-desktop", "deepseek-desktop", "claude-desktop"].includes(id))
      result = unknown("distribución de escritorio sin confirmar en Linux");
    else result = adapter.command ? probeCli(id, adapter, env, platform, execute, project)
      : error || probeDesktop(id, adapter, apps, home, env);
    return { id, ...result };
  });
}
