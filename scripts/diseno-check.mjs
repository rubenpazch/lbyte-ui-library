#!/usr/bin/env node
/**
 * diseno:check — falla si un componente se sale del sistema de diseño.
 *
 *   pnpm diseno:check          lista los hallazgos y sale con 1 si hay alguno
 *   pnpm diseno:check --json   los mismos hallazgos en JSON
 *
 * Revisa packages/<paquete>/src/**\/*.css y packages/tokens/src/tokens.ts:
 *
 *   1. Token que no existe:  var(--lb-font-size-base). El navegador lo ignora sin avisar.
 *   2. Valor suelto donde hay token: tamaño, peso y familia de letra, interlineado en rem, radios,
 *      sombras, espacios en rem, duraciones, capas (z-index > 10) y opacidad de :disabled.
 *   3. Color escrito a mano: hexadecimal, rgb(), white, black.
 *   4. tokens.ts con un valor distinto del de tokens.css.
 *
 * Qué token corresponde a cada caso: packages/ui/docs/SISTEMA-DE-DISENO.md.
 * Una excepción de verdad lleva el comentario `diseno:permitido` en su línea o en la anterior, con
 * el motivo.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PAQUETES = path.join(RAIZ, "packages");
// shared/src/styles.css: variables antiguas; ningún componente las usa y solo se cargan a pedido.
const OMITIR = new Set(["packages/shared/src/styles.css"]);

const sinComentarios = (css) =>
  css.replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, " "));
const tokensCss = sinComentarios(
  fs.readFileSync(path.join(PAQUETES, "tokens/src/tokens.css"), "utf8"),
);
const TOKENS = new Set(
  [...tokensCss.matchAll(/(--lb-[\w-]+)\s*:/g)].map((m) => m[1]),
);

/** Valores sueltos por propiedad: [propiedad, valor prohibido, qué usar]. */
const REGLAS = [
  [/^font-size$/, /\d(rem|px)\b/, "--lb-font-size-*"],
  [/^font-weight$/, /\d|bold|normal/, "--lb-font-weight-*"],
  [/^font-family$/, /^(?!var\(|inherit)/, "--lb-font-sans o --lb-font-mono"],
  [/^line-height$/, /\d(rem|px)\b/, "--lb-line-height-* (el del tamaño)"],
  [
    /^border(-\w+-\w+)?-radius$/,
    /(?<![\w-]|- )\d*\.?\d+(rem|px)/,
    "--lb-radius-*",
  ],
  [/^box-shadow$/, /rgba?\(|#|\d(px|rem)\s+[1-9]\d*px/, "--lb-shadow-*"],
  [
    /^(padding|margin|gap|row-gap|column-gap)(-|$)/,
    /(?<![\w.-])-?(0?\.125|0?\.25|0?\.375|0?\.5|0?\.625|0?\.75|1|1\.25|1\.5|2|2\.5|3|4)rem/,
    "--lb-space-*",
  ],
  [/^transition(-duration)?$/, /\d(ms|s)\b/, "--lb-duration-* y --lb-ease"],
  [/^z-index$/, /^(1[1-9]|[2-9]\d|\d{3,})$/, "--lb-z-*"],
];
const COLOR = /#[0-9a-f]{3,8}\b|\brgba?\(|(?<![\w-])(white|black)(?![\w-])/i;

const hallazgos = [];
const archivosCss = fs
  .globSync("packages/*/src/**/*.css", { cwd: RAIZ })
  .map((f) => f.split(path.sep).join("/"))
  .filter((f) => !f.startsWith("packages/tokens/") && !OMITIR.has(f))
  .sort();

for (const archivo of archivosCss) {
  const original = fs.readFileSync(path.join(RAIZ, archivo), "utf8");
  const lineas = original.split("\n");
  const css = sinComentarios(original);
  // Variables --lb-* propias: las pone el componente en style, o las declara en su hoja.
  const carpeta = path.dirname(path.join(RAIZ, archivo));
  const propias = fs
    .readdirSync(carpeta)
    .filter((f) => /\.(tsx?|css)$/.test(f))
    .map((f) => fs.readFileSync(path.join(carpeta, f), "utf8"))
    .join("\n");
  const agregar = (indice, regla, texto) => {
    const n = css.slice(0, indice).split("\n").length;
    if (
      [lineas[n - 1], lineas[n - 2] ?? ""].some((l) =>
        l.includes("diseno:permitido"),
      )
    )
      return;
    hallazgos.push({
      archivo,
      linea: n,
      regla,
      texto: texto.replace(/\s+/g, " ").trim().slice(0, 90),
    });
  };

  for (const m of css.matchAll(/var\(\s*(--lb-[\w-]+)\s*(,)?/g)) {
    const [, nombre, respaldo] = m;
    if (TOKENS.has(nombre)) {
      if (respaldo)
        agregar(m.index, "respaldo de más", `${nombre} ya tiene valor`);
    } else if (
      !new RegExp(`["']?${nombre}["']?\\s*\\]?\\s*:`).test(propias) &&
      !respaldo &&
      !nombre.startsWith("--lb-anchor-") // las pone useFloatingPanel (shared)
    )
      agregar(m.index, "token que no existe", nombre);
  }

  for (const m of css.matchAll(/(?<=[;{]\s*)(--)?([a-z-]+)\s*:\s*([^;{}]+)/g)) {
    const [, variable, propiedad, crudo] = m;
    const valor = crudo.replace(/\s+/g, " ").trim();
    const suelto = valor.replace(/var\([^()]*\)/g, "var()");
    if (COLOR.test(suelto) && !/^(mask|-webkit-mask)/.test(propiedad))
      agregar(m.index, "usa --lb-color-*", `${propiedad}: ${valor}`);
    if (variable) continue;
    for (const [prop, prohibido, usar] of REGLAS)
      if (prop.test(propiedad) && prohibido.test(suelto) && valor !== "none")
        agregar(m.index, `usa ${usar}`, `${propiedad}: ${valor}`);
  }

  for (const m of css.matchAll(
    /([^{}]*(?:disabled|Disabled)[^{}]*)\{([^{}]*)\}/g,
  )) {
    const o = /(?<![\w-])opacity:\s*(0?\.\d+)/.exec(m[2]);
    if (o && !/:not\([^)]*disabled/i.test(m[1]))
      agregar(
        m.index + m[1].length + 1 + o.index,
        "usa --lb-opacity-disabled",
        o[0],
      );
  }
}

// ------------------------------------------------------- tokens.ts igual a tokens.css
const TS = "packages/tokens/src/tokens.ts";
const { tokens } = await import(path.join(RAIZ, TS));
const raiz = {};
for (const bloque of tokensCss.matchAll(
  /(?<=^|\})\s*(:root[^{]*)\{([^{}]*)\}/g,
))
  for (const d of bloque[2].matchAll(/(--lb-[\w-]+)\s*:\s*([^;]+);/g))
    raiz[d[1]] ??= d[2].replace(/\s+/g, " ").trim();
const resolver = (valor) => {
  const alias = /^var\((--lb-[\w-]+)\)$/.exec(valor ?? "");
  return alias ? resolver(raiz[alias[1]]) : valor;
};
const PREFIJO = {
  fontFamily: "font",
  fontSize: "font-size",
  fontWeight: "font-weight",
  lineHeight: "line-height",
  letterSpacing: "letter-spacing",
  controlHeight: "control-height",
  zIndex: "z",
};
const kebab = (s) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
const comparar = (ruta, valor) => {
  if (valor && typeof valor === "object") {
    for (const [k, v] of Object.entries(valor)) comparar([...ruta, k], v);
    return;
  }
  const [grupo, ...resto] = ruta;
  // color.accent.blue.subtle → --lb-color-blue-subtle
  const partes =
    grupo === "color" && resto[0] === "accent" ? resto.slice(1) : resto;
  const nombre = `--lb-${[PREFIJO[grupo] ?? grupo, ...partes.map(kebab)].join("-")}`;
  const css = resolver(raiz[nombre]);
  const igual = (a) => String(a).replace(/\s+/g, " ").toLowerCase();
  // color-mix(): tokens.ts guarda el resultado, que aquí no se calcula.
  if (css?.startsWith("color-mix(")) return;
  if (css === undefined || igual(css) !== igual(valor))
    hallazgos.push({
      archivo: TS,
      linea: 1,
      regla: "distinto de tokens.css",
      texto: `${ruta.join(".")} = ${valor}, ${nombre} = ${css ?? "(no existe)"}`,
    });
};
comparar([], tokens);

if (process.argv.includes("--json")) {
  console.log(JSON.stringify(hallazgos, null, 2));
} else if (hallazgos.length) {
  for (const h of hallazgos)
    console.log(`${h.archivo}:${h.linea}  [${h.regla}]  ${h.texto}`);
  console.log(
    `\n✗ ${hallazgos.length} valores fuera del sistema de diseño.` +
      "\n  Qué token usar: packages/ui/docs/SISTEMA-DE-DISENO.md." +
      "\n  Si es una excepción de verdad: /* diseno:permitido: motivo */",
  );
} else {
  console.log(
    `✓ ${archivosCss.length} hojas de estilo usan solo tokens que existen.`,
  );
}
process.exit(hallazgos.length ? 1 : 0);
