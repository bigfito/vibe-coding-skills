// Copyright (c) 2026 Adolfo Orozco <bigfito@gmail.com>
// Licencia MIT. Cálculo local sin modificar el proyecto ni emitir un veredicto.
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

export const pesos = Object.freeze({
  exactitud: 20, codigo: 20, consistencia: 15, cobertura: 15,
  diagramas: 10, trazabilidad: 10, editorial: 5, mantenibilidad: 5,
});

function banda(n) {
  if (n >= 95) return "Excellent";
  if (n >= 85) return "Very Good";
  if (n >= 70) return "Acceptable with Improvements";
  if (n >= 50) return "Significant Remediation Required";
  return "Not Ready";
}

export function puntuar(datos) {
  if (!datos || typeof datos !== "object" || Array.isArray(datos) ||
      Object.keys(datos).some(k => !Object.hasOwn(pesos, k))) throw Error("Dimensiones inválidas");
  const dimensiones = {};
  let suma = 0, pesoAplicable = 0, incompleta = false;
  for (const [clave, peso] of Object.entries(pesos)) {
    const filas = Object.hasOwn(datos, clave) ? datos[clave] : [];
    if (!Array.isArray(filas)) throw Error("Se esperaba una lista en " + clave);
    const conteo = { PASS: 0, FAIL: 0, PENDING: 0, NA: 0 };
    const vistos = new Set();
    for (const fila of filas) {
      if (![fila?.criterio, fila?.evidencia].every(s => typeof s === "string" && s.trim()) ||
          typeof fila.resultado !== "string" || !Object.hasOwn(conteo, fila.resultado))
        throw Error("Falta criterio, resultado válido o evidencia en " + clave);
      const id = fila.criterio.trim().toLowerCase();
      if (vistos.has(id)) throw Error("Criterio duplicado en " + clave);
      vistos.add(id);
      conteo[fila.resultado]++;
    }
    const total = conteo.PASS + conteo.FAIL;
    let nota;
    if (!filas.length || conteo.PENDING) {
      nota = "NOT ASSESSED";
      incompleta = true;
    } else if (!total) {
      nota = "NOT APPLICABLE";
    } else {
      nota = 100 * conteo.PASS / total;
      suma += peso * nota;
      pesoAplicable += peso;
    }
    dimensiones[clave] = { peso, ...conteo, nota };
  }
  const global = incompleta || !pesoAplicable ? null : suma / pesoAplicable;
  return { dimensiones, pesoAplicable, global, banda: global === null ? null : banda(global) };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (!process.argv[2]) throw Error("Indica un archivo JSON de criterios");
    console.log(JSON.stringify(puntuar(JSON.parse(readFileSync(process.argv[2], "utf8"))), null, 2));
  } catch (error) {
    console.error(error instanceof SyntaxError ? "JSON inválido" : error.message);
    process.exitCode = 1;
  }
}
