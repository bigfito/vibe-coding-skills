// Copyright (c) 2026 Adolfo Orozco <bigfito@gmail.com>
// Licencia MIT. Adaptación nativa de la skill, sin reglas ni índices.
import { join, dirname, basename, resolve, isAbsolute, parse, relative, sep } from "node:path";
import { homedir } from "node:os";
import { fileURLToPath } from "node:url";
import { lstat, readFile } from "node:fs/promises";
import { LOOP, adapters, detect } from "./loop-detection.mjs";

export const AUDIT = "revision-documental";
export const SYNC = "context-synchronization";
export const MULTI = "project-manager-multiagentic";
const comunes = ["codex-desktop", "grok-build", "antigravity-desktop", "kimi-desktop", "vscode",
  "codex-cli", "antigravity-cli", "kimi-cli", "kimi-work"];
const revisionYContexto = [...comunes, "claude-desktop", "claude-cli", "qwen-desktop", "qwen-cli"];
export const portables = {
  [LOOP]: {
    ids: [...comunes, "deepseek-desktop"],
    files: ["assets/phase-progress.md", "assets/execution-report.md", "references/recovery.md",
      "scripts/evaluate.mjs", "SKILL.md"],
  },
  [AUDIT]: {
    ids: revisionYContexto,
    files: ["agents/openai.yaml", "references/revision-tecnica.md", "references/evaluacion.md",
      "scripts/puntuar.mjs", ...["AUDIT_REPORT", "FINDINGS", "GAP_ANALYSIS", "REMEDIATION_PLAN",
        "TRACEABILITY", "CHANGELOG"].map(name => "assets/DOCUMENTATION_" + name + ".md"), "SKILL.md"],
  },
  [SYNC]: {
    ids: revisionYContexto,
    files: ["agents/openai.yaml", "references/git.md", "SKILL.md"],
  },
  [MULTI]: {
    ids: ["codex-desktop", "codex-cli"],
    files: ["agents/openai.yaml", "assets/planificacion.md", "assets/despacho.md",
      "assets/evidencia.md", "references/calidad.md", "SKILL.md"],
  },
};
export const sourceOf = skill => fileURLToPath(new URL("../portable/" + skill, import.meta.url));
export const source = sourceOf(LOOP);

export function plan(ids, scopes, project, options = {}) {
  const skills = options.skills ?? [LOOP];
  const eligible = id => skills.filter(skill => portables[skill].ids.includes(id));
  const results = detect(ids.filter(id => eligible(id).length), { ...options, project });
  const env = options.env || process.env;
  const targets = new Map();
  for (const app of results) {
    if (app.status !== "INSTALLED_SUPPORTED") continue;
    const adapter = adapters[app.id];
    for (const scope of scopes) {
      const global = scope === "global";
      const home = options.home || homedir();
      let root = global ? (app.globalRoot ?? join(home, adapter.global)) : join(project, adapter.local);
      if (global && app.id.startsWith("claude-") && env.CLAUDE_CONFIG_DIR) {
        if (!isAbsolute(env.CLAUDE_CONFIG_DIR)) {
          app.reason = "global omitido por CLAUDE_CONFIG_DIR relativo";
          continue;
        }
        root = join(env.CLAUDE_CONFIG_DIR, "skills");
      }
      if (global && app.id === "deepseek-desktop" && (options.env || process.env).DSH_HOME &&
          resolve((options.env || process.env).DSH_HOME) !== resolve(home, ".dsh")) {
        app.reason = "global omitido por DSH_HOME personalizado";
        continue;
      }
      for (const skill of eligible(app.id)) {
        const path = join(root, skill);
        if (!targets.has(path)) targets.set(path, []);
        targets.get(path).push(app.id);
      }
    }
  }
  return { results, targets, skills };
}

export function showPlan({ results, targets, skills }) {
  console.log("\n" + skills.join(", ") + " · " + process.platform);
  for (const { id, status, reason, version } of results) {
    const action = status === "INSTALLED_SUPPORTED" ? "compatible" : "omitido";
    console.log("  " + [id, status, version, action, reason].filter(Boolean).join(" · "));
  }
  for (const [path, ids] of targets) console.log("  " + ids.join(", ") + " → " + path);
  for (const skill of skills) {
    if (![...targets.keys()].some(path => basename(path) === skill))
      console.log("  Sin destinos verificados. Se omite " + skill);
  }
}

async function existing(path) {
  try { return await lstat(path); }
  catch (e) { if (e.code === "ENOENT") return null; throw e; }
}

// No seguir enlaces, uniones o archivos compartidos al sobrescribir.
async function inspect(path) {
  const parent = dirname(path);
  if (!isAbsolute(path)) throw Error("Destino relativo");
  let dir = parse(parent).root;
  for (const part of relative(dir, parent).split(sep)) {
    dir = join(dir, part);
    const st = await existing(dir);
    if (!st) return null;
    if (!st.isDirectory() || st.isSymbolicLink()) throw Error("Directorio no válido: " + dir);
  }
  const st = await existing(path);
  if (!st) return null;
  if (!st.isFile() || st.nlink !== 1) throw Error("Archivo no válido: " + path);
  return readFile(path);
}

export async function deploy(target, ctx, copy) {
  const skill = basename(target);
  if (!Object.hasOwn(portables, skill)) throw Error("Skill portable desconocida");
  const source = sourceOf(skill);
  const { files } = portables[skill];
  const pending = [];
  for (const name of files) {
    const from = join(source, name);
    const to = join(target, name);
    const data = await readFile(from);
    const old = await inspect(to);
    if (old?.equals(data)) continue;
    if (old && !ctx.force) return "Omitida por conflicto en " + name + " (usa --force)";
    pending.push({ from, to });
  }
  if (!pending.length) return "Ya instalada y verificada";
  for (const { from, to } of pending) await copy(from, to, ctx);
  if (ctx.dryRun) return "Simulada";
  for (const name of files) {
    const bytes = await inspect(join(target, name));
    if (!bytes?.equals(await readFile(join(source, name)))) throw Error("Falló la verificación de " + name);
  }
  return "Instalada y verificada";
}
