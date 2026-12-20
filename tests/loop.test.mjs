// Copyright (c) 2026 Adolfo Orozco <bigfito@gmail.com>
// Licencia MIT. Pruebas aisladas, sin instalar aplicaciones.
import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join, delimiter, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync,
  realpathSync, rmSync, statSync, symlinkSync, writeFileSync } from "node:fs";
import { adapters, detect, LOOP } from "../lib/loop-detection.mjs";
import { AUDIT, SYNC, MULTI, deploy, plan, source, sourceOf, portables } from "../lib/loop-install.mjs";
import { pesos, puntuar } from "../portable/revision-documental/scripts/puntuar.mjs";
import { evaluate, parse } from "../portable/autonomous-implementation-loop/scripts/evaluate.mjs";

const read = path => readFileSync(path, "utf8");
const template = read(join(source, "assets/phase-progress.md"));
const entry = fileURLToPath(new URL("../bin/vibe-coding-skills.cjs", import.meta.url));

function temp(t) {
  const dir = mkdtempSync(join(realpathSync(tmpdir()), "loop test "));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}
function put(path, content = "") {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content, { mode: 0o755 });
  return path;
}

test("el arranque limita --allow-git=root al repositorio oficial con npx 12 o posterior", t => {
  const dir = temp(t);
  const win = process.platform === "win32";
  const script = join(dirname(dirname(entry)), win ? "install.ps1" : "install.sh");
  const repo = "github:bigfito/vibe-coding-skills";
  const args = ["--skills=context-synchronization", "--envs=vscode", "--local", "--dry-run"];
  // Simular npx para que la prueba nunca necesite GitHub ni una caché de npm.
  if (win) {
    put(join(dir, "npx.ps1"), "throw 'Usar npx.cmd'");
    put(join(dir, "npx.cmd"), '@echo off\r\nif "%1"=="--version" (echo %TEST_NPX_VERSION%) else (echo NPX %*)\r\n');
  } else {
    put(join(dir, "npx"), '#!/bin/sh\nif [ "$1" = --version ]; then echo "$TEST_NPX_VERSION"; else echo "NPX $*"; fi\n');
  }
  for (const [version, origin, allow] of [
    ["12.2.3", "", true], ["13.0.0", repo + "#v2.4.0", true],
    ["11.9.0", repo, false], ["12.0.0", repo + "-fork", false], ["12.0.0", dir, false],
  ]) {
    const env = { ...process.env };
    for (const key of Object.keys(env)) {
      if (/^(VIBE_SKILLS_|AGENT_SKILLS_|PATH$)/i.test(key)) delete env[key];
    }
    env.PATH = dir + delimiter + process.env.PATH;
    env.TEST_NPX_VERSION = version;
    env.VIBE_SKILLS_REPO = origin;
    const result = spawnSync(win ? "powershell.exe" : "bash",
      [...(win ? ["-NoProfile", "-File"] : []), script, ...args],
      { cwd: dir, env, encoding: "utf8", timeout: 15000 });
    assert.equal(result.status, 0, result.error?.message || result.stderr + result.stdout);
    const line = result.stdout.split(/\r?\n/).find(s => s.startsWith("NPX "));
    assert.equal(line?.replaceAll('"', ""), ["NPX", "-y", ...(allow ? ["--allow-git=root"] : []),
      origin || repo, ...args].join(" "), version + " " + origin);
  }
});

test("ProjectMentor comparte un catálogo de usuario en dos proyectos y respeta el ámbito local", async t => {
  const home = temp(t);
  const project = temp(t);
  const other = temp(t);
  const bin = temp(t);
  const path = put(join(bin, "codex.exe"));
  const opts = {
    skills: [MULTI], home, platform: "win32", env: { PATH: bin },
    inventory: () => [{ name: "Codex", vendor: "OpenAI", version: "26.1215.5372.0", path }],
    execute: () => "codex-cli 0.179.0",
  };
  const ids = ["codex-desktop", "codex-cli"];
  const catalog = join(home, ".agents/skills");
  const global = join(catalog, MULTI);
  const local = join(project, ".agents/skills", MULTI);
  const classic = put(join(catalog, "project-manager/SKILL.md"), "existente");
  const all = plan(Object.keys(adapters), ["global", "proyecto"], project, opts);
  assert.deepEqual([...all.targets], [[global, ids], [local, ids]]);
  assert.deepEqual([...plan(ids, ["global"], other, opts).targets], [[global, ids]]);
  assert.deepEqual([...plan(["vscode", "claude-cli"], ["global"], other, opts).targets], []);
  assert.equal(await deploy(global, { dryRun: true }, copy), "Simulada");
  assert.equal(existsSync(global), false);
  assert.equal(await deploy(global, {}, copy), "Instalada y verificada");
  assert.equal(await deploy(global, {}, assert.fail), "Ya instalada y verificada");
  assert.equal(read(classic), "existente");
  assert.deepEqual(readdirSync(project), []);
  assert.deepEqual(readdirSync(other), []);
  const md = read(join(global, "SKILL.md"));
  assert.match(md, /^---\r?\nname: project-manager-multiagentic\r?\ndescription: [^\n]+\n---/);
  assert.ok(read(join(global, "agents/openai.yaml")).includes("$" + MULTI));
  const linked = [...md.matchAll(/\]\(((?:assets|references)\/[^)]+)\)/g)].map(m => m[1]);
  assert.deepEqual(new Set([...linked, "SKILL.md", "agents/openai.yaml"]), new Set(portables[MULTI].files));
  for (const file of portables[MULTI].files)
    assert.equal(read(join(global, file)), read(join(sourceOf(MULTI), file)));
  put(join(global, "assets/despacho.md"), "personalizado");
  assert.match(await deploy(global, {}, assert.fail), /conflicto/);
  assert.equal(read(join(global, "assets/despacho.md")), "personalizado");
});

test("context-synchronization conserva los cuatro modos y se instala sin duplicar el catálogo", async t => {
  const home = temp(t);
  const path = put(join(home, "Codex.exe"));
  const opts = {
    skills: [SYNC], platform: "win32", home, env: {},
    inventory: () => [{ name: "Codex", vendor: "OpenAI", version: "26.1209.5187.0", path },
      { name: "Kimi Code", vendor: "Moonshot", version: "1.7.0", path }],
  };
  const p = plan(["codex-desktop", "kimi-desktop", "deepseek-desktop"], ["global"], home, opts);
  const target = join(home, ".agents/skills", SYNC);
  assert.deepEqual([...p.targets], [[target, ["codex-desktop", "kimi-desktop"]]]);
  assert.equal(await deploy(target, { dryRun: true }, copy), "Simulada");
  assert.ok(!existsSync(target));
  assert.equal(await deploy(target, {}, copy), "Instalada y verificada");
  assert.equal(await deploy(target, {}, assert.fail), "Ya instalada y verificada");
  const md = read(join(target, "SKILL.md"));
  assert.match(md, /^---\r?\nname: context-synchronization\r?\ndescription: .*SYNC_CONTEXT/);
  assert.match(read(join(target, "agents/openai.yaml")), /\$context-synchronization/);
  for (const mode of ["", " --report", " --full", " --full --report"])
    assert.ok(md.includes("`SYNC_CONTEXT" + mode + "`"));
  assert.ok(md.includes("(references/git.md)"));
  assert.equal(read(join(target, "references/git.md")), read(join(sourceOf(SYNC), "references/git.md")));
  put(join(target, "SKILL.md"), "personalizado");
  assert.match(await deploy(target, {}, assert.fail), /conflicto/);
});

// Solo el montaje de la prueba escribe en este repositorio temporal.
function syncRepo(t) {
  const root = temp(t);
  const cwd = join(root, "proyecto con espacios");
  mkdirSync(cwd);
  const env = { ...process.env, HOME: root, USERPROFILE: root, GIT_CONFIG_NOSYSTEM: "1",
    GIT_CONFIG_GLOBAL: join(root, "sin-config"), GIT_TERMINAL_PROMPT: "0" };
  for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE", "GIT_COMMON_DIR", "GIT_OBJECT_DIRECTORY"])
    delete env[key];
  function git(args, status = 0) {
    const result = spawnSync("git", args, { cwd, env, encoding: "utf8", timeout: 10000 });
    assert.equal(result.status, status, args.join(" ") + " " + result.stderr);
    return result.stdout.trimEnd();
  }
  git(["init", "-b", "main"]);
  git(["config", "user.name", "Test"]);
  git(["config", "user.email", "test@example.invalid"]);
  const write = (name, data) => put(join(cwd, name), data);
  const prefix = "git --no-pager --no-optional-locks --no-lazy-fetch -c core.fsmonitor=false ";
  const guide = read(join(sourceOf(SYNC), "references/git.md")).replaceAll("\r", "");
  function inspect(query, base, status) {
    // Comprobar el comando publicado, sin evaluar como shell texto extraído de Markdown.
    assert.ok(guide.split("\n").includes(prefix + query), query);
    return git((prefix + query).slice(4).split(" ").map(arg => arg.replace("BASE", base)), status);
  }
  const state = () => inspect("status --porcelain=v2 --branch --untracked-files=all --ignore-submodules=dirty");
  const ancestor = (base, expected) => inspect("merge-base --is-ancestor BASE HEAD", base, expected);
  return { cwd, git, write, inspect, state, ancestor };
}

test("sincronización distingue commits, índice, árbol y archivos nuevos sin escribir", t => {
  const { cwd, git, write, inspect, state, ancestor } = syncRepo(t);
  assert.match(state(), /branch.oid \(initial\)/);
  write("config.txt", "3000\n");
  write("anterior.txt", "inicial\n");
  git(["add", "."]);
  git(["commit", "-m", "base"]);
  const base = git(["rev-parse", "HEAD"]);
  git(["rm", "anterior.txt"]);
  git(["commit", "-m", "retirar componente"]);
  const head = git(["rev-parse", "HEAD"]);
  write("config.txt", "4000\n");
  git(["add", "config.txt"]);
  write("config.txt", "3000\n");
  write("nuevo modulo/api.txt", "local\n");
  const snapshot = () => ["config.txt", "nuevo modulo/api.txt", ".git/index", ".git/HEAD", ".git/refs/heads/main"]
    .map(name => readFileSync(join(cwd, name)));
  const before = snapshot();
  // Windows puede expresar la misma raíz con el nombre largo o su alias 8.3.
  function identity(path) {
    const { dev, ino } = statSync(path, { bigint: true });
    return [dev, ino];
  }
  assert.deepEqual(identity(inspect("rev-parse --show-toplevel")), identity(cwd));
  assert.match(state(), /^1 MM .*config\.txt$/m);
  for (const args of ["--cached ", ""])
    assert.equal(inspect("diff --no-ext-diff --no-textconv " + args + "--name-status --ignore-submodules=dirty"), "M\tconfig.txt");
  assert.equal(inspect("ls-files --others --exclude-standard"), "nuevo modulo/api.txt");
  assert.equal(inspect("log -n 10 --format=%h --no-show-signature").split("\n").length, 2);
  ancestor(base, 0);
  assert.equal(inspect("diff --no-ext-diff --no-textconv --name-status BASE HEAD --", base), "D\tanterior.txt");
  assert.ok(head.startsWith(inspect("log --format=%h --no-show-signature BASE..HEAD --", base)));
  assert.deepEqual(snapshot(), before);
});

test("sincronización detecta divergencia, HEAD separado y conflictos sin resolverlos", t => {
  const { cwd, git, write, state, ancestor } = syncRepo(t);
  write("contrato.txt", "base\n");
  git(["add", "."]);
  git(["commit", "-m", "base"]);
  git(["switch", "-c", "otro"]);
  write("contrato.txt", "externo\n");
  git(["commit", "-am", "externo"]);
  const other = git(["rev-parse", "HEAD"]);
  git(["switch", "--detach", "main"]);
  assert.match(state(), /branch.head \(detached\)/);
  git(["switch", "main"]);
  write("contrato.txt", "local\n");
  git(["commit", "-am", "local"]);
  ancestor(other, 1);
  git(["merge", "--no-edit", "otro"], 1);
  const before = readFileSync(join(cwd, ".git/index"));
  assert.match(state(), /^u UU .*contrato\.txt$/m);
  assert.deepEqual(readFileSync(join(cwd, ".git/index")), before);
  assert.ok(existsSync(join(cwd, ".git/MERGE_HEAD")));
});

test("revisión documental distribuye las seis plantillas con sus recursos y metadatos", async t => {
  const root = sourceOf(AUDIT);
  const target = join(temp(t), AUDIT);
  await deploy(target, {}, copy);
  const md = read(join(target, "SKILL.md"));
  assert.match(md, /^---\r?\nname: revision-documental\r?\ndescription: [^\n]+\n---/);
  assert.match(read(join(target, "agents/openai.yaml")), /\$revision-documental/);
  const links = [...md.matchAll(/\]\(([^)]+)\)/g)].map(m => m[1]);
  assert.equal(links.filter(f => f.startsWith("assets/")).length, 6);
  assert.deepEqual(new Set([...links, "SKILL.md", "agents/openai.yaml"]), new Set(portables[AUDIT].files));
  for (const f of portables[AUDIT].files) assert.equal(read(join(target, f)), read(join(root, f)));
  const report = read(join(target, "assets/DOCUMENTATION_AUDIT_REPORT.md"));
  assert.match(report, /Audit Execution Governance/);
  assert.equal(report.match(/^## \d+\./gm).length, 20);
  for (const [, link] of report.matchAll(/\]\(([^)]+)\)/g)) assert.ok(existsSync(join(target, "assets", link)));
  put(join(target, "references/evaluacion.md"), "local");
  assert.match(await deploy(target, {}, assert.fail), /conflicto/);
});

test("la puntuación pondera evidencia y separa las dimensiones pendientes de las inaplicables", () => {
  const check = resultado => ({ criterio: "validación", evidencia: "prueba T1", resultado });
  const all = Object.fromEntries(Object.keys(pesos).map(k => [k, [check("PASS")]]));
  assert.equal(puntuar(all).global, 100);
  assert.equal(puntuar({}).global, null);
  assert.equal(puntuar({ ...all, codigo: [check("PENDING")] }).global, null);
  const partial = { ...all, codigo: [check("FAIL"), { ...check("PASS"), criterio: "otro" }] };
  assert.equal(puntuar(partial).global, 90);
  assert.equal(puntuar(partial).banda, "Very Good");
  const adjusted = puntuar({ ...partial, diagramas: [check("NA")] });
  assert.equal(adjusted.pesoAplicable, 90);
  assert.equal(adjusted.global, 8000 / 90);
  assert.throws(() => puntuar({ codigo: [check("PASS"), check("FAIL")] }), /duplicado/);
  assert.throws(() => puntuar({ codigo: [{ ...check("PASS"), evidencia: "" }] }), /evidencia/);
  assert.throws(() => puntuar({ codigo: [check("SKIPPED")] }));
});

test("política de destinos por skill, configuración de Claude y rutas compartidas", t => {
  const { home, app, config } = fixture(t);
  const settings = { ...config, skills: [LOOP, AUDIT] };
  const make = (name, vendor) => ({ ...app, name, vendor });
  settings.inventory = () => [make("Claude", "Anthropic"), make("Qwen Code Desktop", "Alibaba"),
    make("Codex", "OpenAI"), make("Kimi Code", "Moonshot")];
  settings.env.CLAUDE_CONFIG_DIR = join(home, "perfil");
  const p = plan(["claude-desktop", "qwen-desktop", "codex-desktop", "kimi-desktop"], ["global"], home, settings);
  assert.deepEqual(p.targets.get(join(home, "perfil/skills", AUDIT)), ["claude-desktop"]);
  assert.deepEqual(p.targets.get(join(home, ".qwen/skills", AUDIT)), ["qwen-desktop"]);
  assert.deepEqual(p.targets.get(join(home, ".agents/skills", AUDIT)), ["codex-desktop", "kimi-desktop"]);
  assert.deepEqual(p.targets.get(join(home, ".agents/skills", LOOP)), ["codex-desktop", "kimi-desktop"]);
  assert.equal(p.targets.size, 4);
  assert.equal(plan(["claude-desktop", "qwen-desktop"], ["global"], home, { ...settings, skills: [LOOP] }).targets.size, 0);
  assert.equal(plan(["deepseek-desktop"], ["global"], home, { ...settings, skills: [AUDIT] }).results.length, 0);
});

test("Grok Build exige su marca si el producto registrado sigue siendo Cursor", t => {
  const { config, app, home } = fixture(t);
  Object.assign(app, { name: "Cursor (User)", vendor: "Anysphere" });
  const brand = join(home, "resources/app/product.json");
  const status = () => detect(["grok-build"], config)[0].status;
  put(brand, JSON.stringify({ displayBrand: "cursor" }));
  assert.equal(status(), "NOT_INSTALLED");
  put(brand, JSON.stringify({ displayBrand: "grok-build" }));
  assert.equal(status(), "INSTALLED_SUPPORTED");
});

test("Claude Code y Qwen Code CLI necesitan identificación independiente", t => {
  const bin = temp(t);
  for (const name of ["claude", "qwen"]) put(join(bin, name));
  const opts = { env: { PATH: bin }, platform: "linux", execute: () => "1.2.3" };
  const check = () => detect(["claude-cli", "qwen-cli"], opts).map(row => row.status);
  assert.deepEqual(check(), ["DETECTED_UNVERIFIED", "DETECTED_UNVERIFIED"]);
  opts.execute = (path, flags) => path.endsWith("claude") ? "2.1.346 (Claude Code)"
    : flags.includes("--help") ? "Qwen Code - Launch an interactive CLI" : "0.29.10";
  assert.deepEqual(check(), ["INSTALLED_SUPPORTED", "INSTALLED_SUPPORTED"]);
});

test("manifiesto YAML de dos escalares simples, nombre, recursos y portabilidad", () => {
  const md = read(join(source, "SKILL.md")).replaceAll("\r", "");
  // Subconjunto intencionadamente estricto de YAML, sin coerciones ni claves duplicadas.
  const [, name, description] = md.match(/^---\nname: ([a-z0-9-]+)\ndescription: ([A-Za-z][^:#\n]{20,1023})\n---\n/);
  assert.equal(name, LOOP);
  assert.ok(description.trim());
  const refs = [...md.matchAll(/\]\(([^)]+)\)/g)].map(m => m[1]);
  assert.equal(refs.length, 4);
  for (const path of refs) {
    assert.match(path, /^(assets|references|scripts)\/[\w.-]+$/);
    assert.ok(read(join(source, path)).trim());
  }
  assert.doesNotMatch(md, /[A-Z]:\\|~\/|\.agents\/|codex|copilot|antigravity|deepseek|kimi code|grok build/i);
});

function fixture(t) {
  const home = temp(t);
  const path = put(join(home, "editor.exe"));
  const app = { name: "Visual Studio Code", vendor: "Microsoft Corporation", version: "1.109.0", path };
  const config = { platform: "win32", home, env: {}, inventory: () => [app] };
  const probe = () => detect(["vscode"], config)[0].status;
  return { home, path, app, config, probe };
}

test("VS Code antiguo, sin Chat, extensión equivocada, integrada y varias versiones", t => {
  const { home, app, config, probe } = fixture(t);
  app.version = "1.108.9";
  assert.equal(probe(), "INSTALLED_UNSUPPORTED_VERSION");
  config.inventory = () => [app, { ...app, version: "1.150.0" }];
  assert.equal(probe(), "DETECTED_UNVERIFIED");
  const root = join(home, "aabbccddee/resources/app/extensions/copilot");
  const manifest = { publisher: "Otro", name: "copilot-chat", main: "dist/extension" };
  put(join(root, "package.json"), JSON.stringify(manifest));
  put(join(root, "dist/extension.js"));
  assert.equal(probe(), "DETECTED_UNVERIFIED");
  put(join(root, "package.json"), JSON.stringify({ ...manifest, publisher: "GitHub" }));
  assert.equal(probe(), "INSTALLED_SUPPORTED");
});

test("una carpeta, un producto genérico o una CLI no acreditan Desktop", t => {
  const { config, home, app } = fixture(t);
  mkdirSync(join(home, ".agents"));
  config.inventory = () => ["Kimi", "Cursor", "Grok Bot", "Antigravity IDE"].map(name => ({ ...app, name }));
  const ids = Object.keys(adapters);
  const result = plan(ids, ["global"], home, config);
  assert.equal(result.targets.size, 0);
  for (const r of result.results)
    assert.equal(r.status, r.id === "kimi-work" ? "DETECTED_UNVERIFIED" : "NOT_INSTALLED");
  config.inventory = () => { throw Object.assign(Error(), { code: "EACCES" }); };
  assert.equal(detect(["kimi-desktop"], config)[0].status, "DETECTION_FAILED");
});

function workFixture(t) {
  const { app, config, home } = fixture(t);
  Object.assign(app, { name: "Kimi", vendor: "北京月之暗面科技有限公司", version: "3.2.33" });
  config.env.APPDATA = join(home, "Roaming");
  const profile = join(config.env.APPDATA, "kimi-desktop");
  const bundle = join(profile, "daimon-bundle/app/daimon");
  const catalog = join(profile, "daimon-share/daimon/skills");
  const manifest = join(catalog, ".daimon-managed-builtin-skills.json");
  const builtins = { schemaVersion: 1, sourceRoot: join(bundle, "assets/builtin-skills"), skills: ["skill-creator"] };
  const resources = join(home, "resources/resources");
  put(join(resources, "daimon-package-manifest.json"), JSON.stringify({ components: { core: { archive: "daimon-core.tar.gz" } } }));
  put(join(resources, "daimon-core.tar.gz"));
  function initialize() {
    put(join(bundle, "package.json"), JSON.stringify({ name: "@kimi/daimon" }));
    put(join(catalog, "skill-creator/SKILL.md"));
    put(manifest, JSON.stringify(builtins));
  }
  const probe = () => plan(["kimi-work"], ["global"], home, config);
  return { config, app, home, catalog, manifest, builtins, initialize, probe };
}

test("Kimi Work identifica su propio catálogo sin instalar en Kimi Code", async t => {
  const { config, home, catalog, manifest, initialize } = workFixture(t);
  initialize();
  const before = read(manifest);
  const p = plan(["kimi-work", "kimi-desktop", "kimi-cli"], ["global"], home, config);
  assert.deepEqual(p.results.map(r => r.status), ["INSTALLED_SUPPORTED", "NOT_INSTALLED", "NOT_INSTALLED"]);
  const target = join(catalog, LOOP);
  assert.deepEqual([...p.targets], [[target, ["kimi-work"]]]);
  assert.equal(await deploy(target, { dryRun: true }, copy), "Simulada");
  assert.ok(!existsSync(target));
  assert.equal(await deploy(target, {}, copy), "Instalada y verificada");
  assert.equal(read(join(target, "SKILL.md")), read(join(source, "SKILL.md")));
  assert.equal(await deploy(target, {}, assert.fail), "Ya instalada y verificada");
  assert.equal(read(manifest), before);
  assert.ok(!existsSync(join(home, ".agents")));
  assert.deepEqual([...plan(["kimi-work"], ["proyecto"], home, config).targets.keys()],
    [join(home, ".agents/skills", LOOP)]);
});

test("Kimi Work omite perfiles sin iniciar, inconsistentes, alternativos o con nombres reservados", t => {
  const { config, catalog, manifest, builtins, initialize, probe } = workFixture(t);
  assert.equal(probe().targets.size, 0);
  assert.ok(!existsSync(catalog));
  initialize();
  config.env.KIMI_SKILLS_ROOT = join(catalog, "otro");
  assert.equal(probe().targets.size, 0);
  delete config.env.KIMI_SKILLS_ROOT;
  for (const change of [{ sourceRoot: catalog }, { skills: ["skill-creator", LOOP] }, { schemaVersion: 2 }]) {
    put(manifest, JSON.stringify({ ...builtins, ...change }));
    assert.equal(probe().targets.size, 0);
  }
  put(manifest, "{");
  assert.equal(probe().results[0].status, "DETECTION_FAILED");
});

test("Kimi Work requiere la aplicación, el componente de Work y el sistema verificado", t => {
  const { config, app, home, initialize, probe } = workFixture(t);
  initialize();
  for (const platform of ["linux", "darwin"])
    assert.equal(plan(["kimi-work"], ["global"], home, { ...config, platform }).targets.size, 0);
  app.name = "Kimi Code";
  assert.equal(probe().results[0].status, "NOT_INSTALLED");
  app.name = "Kimi";
  app.path = put(join(home, "otra/Kimi.exe"));
  assert.equal(probe().results[0].status, "DETECTED_UNVERIFIED");
});

test("proveedor de Harness, nombre de producto y editor verificables", t => {
  const { config, app, home } = fixture(t);
  Object.assign(app, { name: "DeepSeek Harness", vendor: "DeepSeek AI", version: "0.2.2-rc.5" });
  const status = () => detect(["deepseek-desktop"], config)[0].status;
  assert.equal(status(), "DETECTED_UNVERIFIED");
  put(join(home, "resources/app.asar"), "dsh-skill-filesystem dsh-tool-skill");
  assert.equal(status(), "INSTALLED_SUPPORTED");
  config.env.DSH_HOME = join(home, "otra");
  assert.equal(plan(["deepseek-desktop"], ["global"], home, config).targets.size, 0);
  app.vendor = "Otro";
  assert.equal(status(), "DETECTED_UNVERIFIED");
});

test("rutas agrupadas, separación CLI y escritorio en los tres sistemas simulados", t => {
  const { config, home, app } = fixture(t);
  const names = [["Grok Build", "SpaceXAI"], ["Antigravity", "Google"], ["Kimi Code", "Moonshot"]];
  config.inventory = () => names.map(([name, vendor]) => ({ ...app, name, vendor, version: "2.38.0" }));
  const ids = ["grok-build", "antigravity-desktop", "kimi-desktop", "kimi-cli"];
  for (const platform of ["win32", "darwin", "linux"]) {
    const p = plan(ids, ["global", "proyecto"], join(home, "p"), { ...config, platform });
    assert.equal(p.targets.size, 3);
    assert.equal(p.targets.get(join(home, "p/.agents/skills", LOOP)).length, 3);
    assert.equal(p.results.at(-1).status, "NOT_INSTALLED");
  }
});

test("CLI ausente, ambigua, rota, versión indeterminada y segunda candidata válida", t => {
  const home = temp(t);
  const other = join(home, "otra");
  const env = { PATH: [home, other].join(delimiter) };
  const config = { platform: "linux", env, execute: () => "2.0.0" };
  const probe = () => detect(["codex-cli"], config)[0].status;
  assert.equal(probe(), "NOT_INSTALLED");
  put(join(home, "codex"));
  assert.equal(probe(), "DETECTED_UNVERIFIED");
  config.execute = () => { throw Error("EACCES"); };
  assert.equal(probe(), "DETECTION_FAILED");
  config.execute = () => "codex-cli 0.30.0";
  assert.equal(probe(), "DETECTED_UNVERIFIED");
  config.execute = () => "codex-cli nightly";
  assert.equal(probe(), "DETECTED_UNVERIFIED");
  put(join(other, "codex"));
  config.execute = path => path.startsWith(other) ? "codex-cli 0.177.4" : "otro";
  assert.equal(probe(), "INSTALLED_SUPPORTED");
  assert.equal(detect(["codex-cli"], { ...config, project: home, execute: assert.fail })[0].status, "NOT_INSTALLED");
});

test("las CLI con versión numérica necesitan además ayuda identificable", t => {
  const home = temp(t);
  for (const cmd of ["agy", "kimi"]) put(join(home, cmd));
  const config = { platform: "linux", env: { PATH: home }, execute: () => "2.10.0" };
  const check = () => detect(["kimi-cli", "antigravity-cli"], config).map(r => r.status);
  assert.deepEqual(check(), ["DETECTED_UNVERIFIED", "DETECTED_UNVERIFIED"]);
  config.execute = (path, args) => args[0] === "--version" ? "2.10.0" :
    path.endsWith("kimi") ? "Kimi Code CLI" : "Usage of agy: --disable-slash-commands --prompt-interactive";
  assert.deepEqual(check(), ["INSTALLED_SUPPORTED", "INSTALLED_SUPPORTED"]);
});

function copy(from, to, ctx) {
  if (!ctx.dryRun) {
    mkdirSync(dirname(to), { recursive: true });
    copyFileSync(from, to);
  }
}

test("simulación, copia completa, idempotencia, conflicto y reemplazo", async t => {
  const dir = temp(t);
  const target = join(dir, LOOP);
  const main = join(target, "SKILL.md");
  assert.equal(await deploy(target, { dryRun: true }, copy), "Simulada");
  assert.deepEqual(readdirSync(dir), []);
  assert.match(await deploy(target, {}, copy), /Instalada y verificada/);
  assert.equal(read(main), read(join(source, "SKILL.md")));
  assert.match(await deploy(target, {}, assert.fail), /Ya instalada/);
  put(main, "personalizado");
  assert.match(await deploy(target, {}, assert.fail), /conflicto/);
  assert.equal(read(main), "personalizado");
  await deploy(target, { force: true }, copy);
  assert.equal(read(main), read(join(source, "SKILL.md")));
});

test("permisos, destino inválido, escritura incompleta y enlaces se rechazan", async t => {
  const dir = temp(t);
  const target = join(dir, LOOP);
  await assert.rejects(deploy(target, {}, () => { throw Error("EACCES"); }), /EACCES/);
  await assert.rejects(deploy(target, {}, () => {}), /verificación/);
  await assert.rejects(deploy(put(target), {}, copy), /no válido/);
  const link = join(dir, "enlace");
  symlinkSync(dir, link, "junction");
  await assert.rejects(deploy(join(link, LOOP), { force: true }, copy), /no válido/);
});

function invoke(dir, args, env = {}) {
  const run = spawnSync(process.execPath, [entry, "--local", "--no-install", "--yes", ...args], {
    cwd: dir, encoding: "utf8", env: { ...Object.fromEntries(Object.entries(process.env).filter(([k]) => !env.PATH || k.toUpperCase() !== "PATH")), HOME: dir, USERPROFILE: dir, ...env }
  });
  assert.equal(run.status, 0, run.stdout + run.stderr);
  return run.stdout;
}

test("entrada histórica con --all conserva las siete skills y excluye la nueva", t => {
  const dir = temp(t);
  invoke(dir, ["--all", "--envs=claude"], { CLAUDE_CONFIG_DIR: join(dir, ".claude") });
  const installed = readdirSync(join(dir, ".claude/skills"));
  assert.equal(installed.length, 7);
  assert.ok(!installed.includes(LOOP));
  const empty = temp(t);
  invoke(empty, ["--skills=" + LOOP, "--envs=claude,cursor,junie,antigravity", "--force"]);
  assert.deepEqual(readdirSync(empty), []);
});

test("entrada real con CLI simulada y --dir con espacios", t => {
  const dir = temp(t);
  const project = temp(t);
  const bin = temp(t);
  const args = ["--skills=" + LOOP, "--envs=codex-cli", "--dir=" + project];
  const win = process.platform === "win32";
  for (const name of ["git", "npm", "npx", "node"]) {
    if (win) put(join(bin, name + ".cmd"), "@echo 22.0.0\r\n");
    else put(join(bin, name), "#!/bin/sh\necho 22.0.0\n");
  }
  const env = { PATH: win ? bin + delimiter + join(process.env.SystemRoot, "System32") : bin };
  assert.match(invoke(dir, args, env), /NOT_INSTALLED/);
  assert.deepEqual(readdirSync(project), []);
  if (win) {
    put(join(bin, "codex.cmd"), "@exit /b 1");
    const root = join(bin, "node_modules/@openai/codex");
    put(join(root, "package.json"), JSON.stringify({ name: "@openai/codex", bin: { codex: "bin/codex.js" } }));
    put(join(root, "bin/codex.js"), 'console.log("codex-cli 0.177.4")');
  } else put(join(bin, "codex"), "#!/bin/sh\necho codex-cli 0.177.4\n");
  assert.match(invoke(dir, [...args, "--dry-run"], env), /Simulada/);
  assert.deepEqual(readdirSync(project), []);
  assert.match(invoke(dir, args, env), /Instalada y verificada/);
  assert.ok(existsSync(join(project, ".agents/skills", LOOP, "SKILL.md")));
  assert.match(invoke(dir, args, env), /Ya instalada/);
  const result = invoke(dir, ["--skills=" + [LOOP, AUDIT, MULTI].join(","), ...args.slice(1)], env);
  assert.match(result, /Ya instalada/);
  assert.match(result, /Instalada y verificada/);
  assert.ok(existsSync(join(project, ".agents/skills", AUDIT, "scripts/puntuar.mjs")));
  assert.ok(existsSync(join(project, ".agents/skills", MULTI, "assets/planificacion.md")));
  assert.deepEqual(readdirSync(dir), []);
});

const pass = { revision: "r1", result: "PASS", evidence: "prueba A, salida 0" };
function record() {
  const data = parse(template);
  for (const name in data.gates) data.gates[name] = { ...pass };
  return data;
}
function complete(task) {
  task.status = "COMPLETED";
  Object.assign(task.criteria[0], pass);
}
const run = data => evaluate(data, "r1");
test("todo verificado y cierre integrado pendiente", () => {
  const data = record();
  complete(data.tasks[0]);
  assert.equal(run(data).status, "COMPLETED");
  data.gates.integrations.result = "SKIPPED";
  assert.deepEqual(run(data), { action: "VERIFY_PHASE", pending: ["integrations"] });
});
test("una tarea incompleta", () => assert.deepEqual(run(record()), { action: "INSPECT", task: "T1" }));
test("dependencias en orden inverso, ciclo y tarea independiente", () => {
  const data = record();
  const t1 = data.tasks[0];
  data.tasks.unshift({ ...t1, id: "T2", depends: ["T1"] });
  assert.equal(run(data).task, "T1");
  complete(t1);
  assert.equal(run(data).task, "T2");
  t1.depends = ["T2"];
  assert.equal(run(data).status, "BLOCKED");
  data.tasks.push({ ...t1, id: "T3", status: "PENDING", depends: [] });
  assert.equal(run(data).task, "T3");
});
const failure = { problem: "P", signature: "F", change: "prueba A", outcome: "2 fallos", progress: false };
test("fallo, corrección y verificación exitosa", () => {
  const data = record();
  const t = data.tasks[0];
  t.status = "COMPLETED";
  Object.assign(t.criteria[0], pass, { result: "FAIL" });
  assert.equal(run(data).action, "REVALIDATE");
  t.attempts.push({ ...failure, progress: true, outcome: "0 fallos" });
  t.status = "VERIFYING";
  assert.equal(run(data).action, "VERIFY");
  complete(t);
  assert.equal(run(data).status, "COMPLETED");
});
test("sin progreso se reevalúa la estrategia, con umbral configurable y por problema", () => {
  const data = record();
  const attempts = data.tasks[0].attempts;
  attempts.push(failure, { ...failure, problem: "Q" }, failure);
  assert.equal(run(data).action, "INSPECT");
  data.threshold = 2;
  assert.deepEqual(run(data).problems, ["P"]);
  data.threshold = 3;
  attempts.push({ ...failure });
  assert.equal(run(data).action, "REASSESS");
  attempts.at(-1).review = "Aislar la dependencia";
  assert.equal(run(data).action, "INSPECT");
  attempts.push(failure, failure, { ...failure, progress: true, outcome: "1 fallo" });
  assert.equal(run(data).action, "INSPECT");
});
test("bloqueo concreto y salida parcial acordada", () => {
  const data = record();
  const t = data.tasks[0];
  t.status = "BLOCKED";
  t.issues.push("Falta autorización");
  assert.equal(run(data).status, "BLOCKED");
  const other = record().tasks[0];
  other.id = "T2";
  data.tasks.push(other);
  assert.equal(run(data).task, "T2");
  complete(other);
  assert.equal(run(data).status, "BLOCKED");
  data.stop = "PARTIALLY_COMPLETED";
  assert.equal(run(data).status, "PARTIALLY_COMPLETED");
});
test("interrupción y reanudación desde disco", t => {
  const data = record();
  data.tasks[0].status = "VERIFYING";
  data.stop = "INTERRUPTED";
  const path = put(join(temp(t), "avance.md"), "```json\n" + JSON.stringify(data) + "\n```\n");
  const restored = parse(read(path));
  assert.equal(run(restored).status, "INTERRUPTED");
  restored.stop = null;
  assert.equal(run(restored).action, "VERIFY");
});
test("evidencia obsoleta invalida dependientes y no permite cierre", () => {
  const data = record();
  complete(data.tasks[0]);
  data.tasks.unshift({ ...data.tasks[0], id: "T2", depends: ["T1"] });
  assert.deepEqual(evaluate(data, "r2"), { action: "REVALIDATE", task: "T1" });
});
test("criterios ausentes, registro vacío o tarea duplicada", () => {
  const data = record();
  data.tasks[0].criteria = [];
  assert.ok(run(data).blocked[0].missingCriteria);
  data.tasks.push(data.tasks[0]);
  assert.throws(() => run(data));
  assert.throws(() => parse(""));
});
