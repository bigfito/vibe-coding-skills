// Copyright (c) 2026 Adolfo Orozco <bigfito@gmail.com>
// Licencia MIT. Evaluador de solo lectura para el registro de fase.
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const text = value => typeof value === "string" && value.trim().length > 0;
const states = ["PENDING", "IN_PROGRESS", "VERIFYING", "COMPLETED", "BLOCKED"];
const gates = ["tests", "integrations", "documentation", "regressions", "defects"];

export function parse(markdown) {
  const blocks = [...markdown.matchAll(/^```json\s*\n([\s\S]*?)^```\s*$/gm)];
  if (blocks.length !== 1) throw Error("Se requiere un único bloque JSON");
  return JSON.parse(blocks[0][1]);
}

function review(attempts, threshold) {
  const counts = new Map();
  for (const a of attempts) {
    if (![a.problem, a.signature, a.change, a.outcome].every(text) || typeof a.progress !== "boolean")
      throw Error("Intento sin diagnóstico o resultado");
    counts.set(a.problem, a.progress || text(a.review) ? 0 : (counts.get(a.problem) || 0) + 1);
  }
  return [...counts].filter(([, count]) => count >= threshold).map(([id]) => id);
}

export function evaluate(record, revision) {
  const { project, phase, tasks, threshold = 3, stop = null } = record;
  if (![project, phase, record.revision, revision].every(text) || !Array.isArray(tasks) || !tasks.length ||
      !Number.isSafeInteger(threshold) || threshold < 1 || ![null, "INTERRUPTED", "PARTIALLY_COMPLETED"].includes(stop))
    throw Error("Registro, límite o revisión inválidos");

  const byId = new Map();
  const current = check => check?.result === "PASS" && text(check.evidence) &&
    check.revision === revision && record.revision === revision;
  const valid = t => t.criteria.length && t.criteria.every(c => text(c.criterion) && text(c.method));
  for (const t of tasks) {
    if (!text(t.id) || byId.has(t.id) || !text(t.description) || !states.includes(t.status) ||
        ![t.criteria, t.depends, t.attempts, t.issues].every(Array.isArray))
      throw Error("Datos de tarea inválidos o ID duplicado");
    byId.set(t.id, t);
  }
  if (stop === "INTERRUPTED") return { status: stop };

  // Cerrar transitivamente solo tareas con evidencia actual, sin asumir orden topológico.
  const done = new Set();
  const ready = t => t.depends.every(id => done.has(id));
  let previous;
  do {
    previous = done.size;
    for (const t of tasks) {
      if (ready(t) && t.status === "COMPLETED" && valid(t) && !t.issues.length && t.criteria.every(current))
        done.add(t.id);
    }
  } while (done.size !== previous);

  if (done.size === tasks.length) {
    const pending = gates.filter(key => !current(record.gates?.[key]));
    return pending.length ? { action: "VERIFY_PHASE", pending } : { status: "COMPLETED" };
  }
  if (done.size && stop === "PARTIALLY_COMPLETED") return { status: stop };

  const remaining = tasks.filter(t => !done.has(t.id));
  const next = remaining.filter(t => ready(t) && valid(t) && t.status !== "BLOCKED");
  const task = next.find(t => ["IN_PROGRESS", "VERIFYING"].includes(t.status)) || next[0];
  if (!task) return { status: "BLOCKED", blocked: remaining.map(t => ({
    id: t.id, issues: t.issues, missingCriteria: !valid(t), dependencies: t.depends.filter(id => !done.has(id))
  })) };
  const problems = review(task.attempts, threshold);
  if (problems.length) return { action: "REASSESS", task: task.id, problems };
  const action = task.status === "COMPLETED" ? "REVALIDATE" : task.status === "VERIFYING" ? "VERIFY" : "INSPECT";
  return { action, task: task.id };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [, , path, revision] = process.argv;
  console.log(JSON.stringify(evaluate(parse(readFileSync(path, "utf8")), revision), null, 2));
}
