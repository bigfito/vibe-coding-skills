// Copyright (c) 2026 Adolfo Orozco <bigfito@gmail.com>
// Licencia MIT. Adaptación nativa de la skill, sin reglas ni índices.
import { join, dirname, resolve, isAbsolute, parse, relative, sep } from "node:path";
import { homedir } from "node:os";
import { fileURLToPath } from "node:url";
import { lstat, readFile } from "node:fs/promises";
import { LOOP, adapters, detect } from "./loop-detection.mjs";

export const source = fileURLToPath(new URL("../portable/" + LOOP, import.meta.url));
const files = ["assets/phase-progress.md", "assets/execution-report.md", "references/recovery.md",
  "scripts/evaluate.mjs", "SKILL.md"];

export function plan(ids, scopes, project, options = {}) {
  const results = detect(ids, { ...options, project });
  const targets = new Map();
  for (const app of results) {
    if (app.status !== "INSTALLED_SUPPORTED") continue;
    const adapter = adapters[app.id];
    for (const scope of scopes) {
      const global = scope === "global";
      const home = options.home || homedir();
      const root = global ? (app.globalRoot ?? join(home, adapter.global)) : join(project, adapter.local);
      const path = join(root, LOOP);
      if (global && app.id === "deepseek-desktop" && (options.env || process.env).DSH_HOME &&
          resolve((options.env || process.env).DSH_HOME) !== resolve(home, ".dsh")) {
        app.reason = "global omitido por DSH_HOME personalizado";
        continue;
      }
      if (!targets.has(path)) targets.set(path, []);
      targets.get(path).push(app.id);
    }
  }
  return { results, targets };
}

export function showPlan({ results, targets }) {
  console.log("\n" + LOOP + " · " + process.platform);
  for (const { id, status, reason, version } of results) {
    const action = status === "INSTALLED_SUPPORTED" ? "compatible" : "omitido";
    console.log("  " + [id, status, version, action, reason].filter(Boolean).join(" · "));
  }
  for (const [path, ids] of targets) console.log("  " + ids.join(", ") + " → " + path);
  if (!targets.size) console.log("  Sin destinos verificados. Se omite la skill.");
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
