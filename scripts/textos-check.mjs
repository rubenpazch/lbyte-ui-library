#!/usr/bin/env node
/**
 * textos:check — falla si un componente tiene texto visible escrito en el código.
 *
 *   pnpm textos:check            lista los hallazgos y sale con 1 si hay alguno
 *   pnpm textos:check --json     los mismos hallazgos en JSON
 *
 * Todo texto que ve o escucha el usuario vive en los diccionarios de
 * packages/shared/src/i18n/ (es y en) y se cambia con `labels` o con el proveedor
 * <UiLocaleProvider>. Este script recorre packages/<paquete>/src/*.tsx (sin historias ni
 * pruebas) con el compilador de TypeScript y marca:
 *
 *   1. Texto dentro del JSX:                 <p>Cargando…</p>
 *   2. Atributos de texto con un literal:    aria-label="Cerrar", title, placeholder, alt…
 *   3. Valores por defecto de props de texto: closeLabel = "Cerrar"
 *   4. Propiedades de texto con un literal:  { close: "Cerrar" } (fuera de los diccionarios)
 *   5. Formatos con idioma fijo:             new Intl.NumberFormat("es-PE"), toLocaleString("es")
 *   6. Otros literales que parecen frase:    const titulo = es ? "Elegir fecha" : "Select date"
 *
 * Una línea que de verdad no es texto para el usuario (un nombre de evento, un ejemplo de
 * código) se excluye con el comentario `// textos:permitido` en la misma línea o en la anterior.
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const ts = require("typescript");

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PAQUETES = path.join(RAIZ, "packages");
// Paquetes sin interfaz propia o que son la fuente de los textos
const OMITIR_PAQUETES = new Set(["shared", "tokens", "ui", "icons"]);

const ATRIBUTOS_TEXTO = new Set([
  "aria-label",
  "aria-description",
  "aria-roledescription",
  "aria-valuetext",
  "aria-placeholder",
  "title",
  "placeholder",
  "alt",
  "label",
]);
// Nombres de props/propiedades que llevan texto para el usuario
const NOMBRE_TEXTO =
  /(label|text|title|placeholder|message|caption|hint|description|aria)$/i;
// Un literal "parece texto" si tiene letras y no es un identificador técnico
const PARECE_TEXTO = (valor) =>
  /\p{L}/u.test(valor) &&
  !/^[a-z][a-zA-Z0-9]*$/.test(valor) && // camelCase/valor técnico: "primary", "md"
  !/^[a-z0-9]+(-[a-z0-9]+)+$/.test(valor) && // kebab-case: "image-viewer"
  !/^(https?:|\/|\.|#|data:|blob:)/.test(valor) &&
  !/^[MmLlHhVvCcSsQqTtAaZz][\d\s.,\-MmLlHhVvCcSsQqTtAaZz]*$/.test(valor); // trazo SVG
const LOCALE_FIJO = /^[a-z]{2}(-[A-Z]{2})?$/;

const listarFuentes = () => {
  const archivos = [];
  for (const paquete of fs.readdirSync(PAQUETES)) {
    if (OMITIR_PAQUETES.has(paquete)) continue;
    const src = path.join(PAQUETES, paquete, "src");
    if (!fs.existsSync(src)) continue;
    const recorrer = (dir) => {
      for (const entrada of fs.readdirSync(dir, { withFileTypes: true })) {
        const ruta = path.join(dir, entrada.name);
        if (entrada.isDirectory()) {
          // demo/: ayudas de las historias, no se publican
          if (entrada.name !== "demo") recorrer(ruta);
        } else if (
          /\.tsx?$/.test(entrada.name) &&
          !/\.(test|d)\.tsx?$/.test(entrada.name) &&
          !/\.stories\./.test(entrada.name) &&
          !/(^|\/)(a11y|setupTests)\./.test(entrada.name)
        )
          archivos.push(ruta);
      }
    };
    recorrer(src);
  }
  return archivos.sort();
};

const nombreDe = (nodo) => {
  if (!nodo) return "";
  if (ts.isIdentifier(nodo) || ts.isStringLiteral(nodo)) return nodo.text;
  if (ts.isJsxNamespacedName?.(nodo))
    return `${nodo.namespace.text}:${nodo.name.text}`;
  return nodo.getText?.() ?? "";
};

const literal = (nodo) =>
  nodo && (ts.isStringLiteral(nodo) || ts.isNoSubstitutionTemplateLiteral(nodo))
    ? nodo.text
    : null;

// Textos (literales y plantillas) dentro de una expresión: cond ? "A" : `Página ${n}`
const textosEn = (expr) => {
  const textos = [];
  const recorrer = (nodo) => {
    if (!nodo) return;
    if (ts.isStringLiteral(nodo) || ts.isNoSubstitutionTemplateLiteral(nodo)) {
      textos.push({ nodo, texto: nodo.text });
      return;
    }
    if (ts.isTemplateExpression(nodo)) {
      const texto =
        nodo.head.text +
        nodo.templateSpans.map((s) => "{}" + s.literal.text).join("");
      textos.push({ nodo, texto });
    }
    // No entrar a llamadas de formato ni a funciones: sus argumentos no son texto visible.
    // Tampoco a JSX anidado: el recorrido principal ya revisa sus textos y atributos.
    if (
      ts.isCallExpression(nodo) ||
      ts.isArrowFunction(nodo) ||
      ts.isJsxElement(nodo) ||
      ts.isJsxSelfClosingElement(nodo) ||
      ts.isJsxFragment(nodo)
    )
      return;
    // En `cond ? a : b` la condición no se muestra; en `x === "PEN"` tampoco
    if (ts.isConditionalExpression(nodo)) {
      recorrer(nodo.whenTrue);
      recorrer(nodo.whenFalse);
      return;
    }
    if (
      ts.isBinaryExpression(nodo) &&
      [
        ts.SyntaxKind.EqualsEqualsEqualsToken,
        ts.SyntaxKind.ExclamationEqualsEqualsToken,
        ts.SyntaxKind.EqualsEqualsToken,
        ts.SyntaxKind.ExclamationEqualsToken,
      ].includes(nodo.operatorToken.kind)
    )
      return;
    ts.forEachChild(nodo, recorrer);
  };
  recorrer(expr);
  return textos;
};

const revisar = (archivo) => {
  const codigo = fs.readFileSync(archivo, "utf8");
  const lineas = codigo.split("\n");
  const fuente = ts.createSourceFile(
    archivo,
    codigo,
    ts.ScriptTarget.Latest,
    true,
    archivo.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );
  const hallazgos = [];
  const agregar = (nodo, tipo, texto) => {
    const { line } = fuente.getLineAndCharacterOfPosition(nodo.getStart());
    const permitido = [lineas[line], lineas[line - 1] ?? ""].some((l) =>
      l.includes("textos:permitido"),
    );
    if (permitido) return;
    hallazgos.push({
      archivo: path.relative(RAIZ, archivo),
      linea: line + 1,
      tipo,
      texto: texto.trim().replace(/\s+/g, " ").slice(0, 80),
    });
  };

  const visitar = (nodo) => {
    // 1. Texto en el JSX
    if (ts.isJsxText(nodo)) {
      const texto = nodo.text.trim();
      if (texto && /\p{L}/u.test(texto)) agregar(nodo, "jsx", texto);
    }
    // 2. Atributos de texto con un literal (o {"literal"})
    if (ts.isJsxAttribute(nodo)) {
      const nombre = nombreDe(nodo.name);
      let valor = literal(nodo.initializer);
      if (
        valor === null &&
        nodo.initializer &&
        ts.isJsxExpression(nodo.initializer)
      )
        valor = literal(nodo.initializer.expression);
      const esTexto = ATRIBUTOS_TEXTO.has(nombre) || NOMBRE_TEXTO.test(nombre);
      if (valor !== null && esTexto && PARECE_TEXTO(valor))
        agregar(nodo, "atributo", `${nombre}="${valor}"`);
      else if (
        esTexto &&
        nodo.initializer &&
        ts.isJsxExpression(nodo.initializer)
      )
        for (const t of textosEn(nodo.initializer.expression))
          if (PARECE_TEXTO(t.texto))
            agregar(t.nodo, "atributo", `${nombre}: "${t.texto}"`);
    }
    // 1b. Textos dentro de una expresión hija del JSX: {valor || "Ninguno"}
    if (
      ts.isJsxExpression(nodo) &&
      nodo.expression &&
      (ts.isJsxElement(nodo.parent) || ts.isJsxFragment(nodo.parent))
    ) {
      for (const t of textosEn(nodo.expression))
        if (PARECE_TEXTO(t.texto) && /^\p{Lu}|[\s…áéíóúñ]/u.test(t.texto))
          agregar(t.nodo, "jsx", t.texto);
    }
    // 3. Valores por defecto de props de texto: { closeLabel = "Cerrar" }
    if (
      (ts.isBindingElement(nodo) || ts.isParameter(nodo)) &&
      nodo.initializer
    ) {
      const nombre = nombreDe(nodo.propertyName ?? nodo.name);
      const valor = literal(nodo.initializer);
      if (valor !== null && NOMBRE_TEXTO.test(nombre) && PARECE_TEXTO(valor))
        agregar(nodo, "por-defecto", `${nombre} = "${valor}"`);
      else if (
        NOMBRE_TEXTO.test(nombre) &&
        ts.isArrowFunction(nodo.initializer)
      )
        for (const t of textosEn(nodo.initializer.body))
          if (PARECE_TEXTO(t.texto))
            agregar(t.nodo, "por-defecto", `${nombre} = (…) => "${t.texto}"`);
    }
    // 4. Propiedades de texto con un literal: { close: "Cerrar" }
    if (ts.isPropertyAssignment(nodo)) {
      const valor = literal(nodo.initializer);
      const nombre = nombreDe(nodo.name);
      if (
        valor !== null &&
        PARECE_TEXTO(valor) &&
        (/[\s…¿¡áéíóúñÁÉÍÓÚÑ]/u.test(valor) ||
          /^\p{Lu}\p{Ll}+$/u.test(valor)) &&
        !/^(className|style|d|viewBox|role|type|variant|color|size)$/.test(
          nombre,
        )
      )
        agregar(nodo, "propiedad", `${nombre}: "${valor}"`);
    }
    // 5. Formatos con idioma fijo
    if (ts.isNewExpression(nodo) || ts.isCallExpression(nodo)) {
      const llamado = nodo.expression.getText(fuente);
      const primero = literal(nodo.arguments?.[0]);
      if (
        primero !== null &&
        LOCALE_FIJO.test(primero) &&
        /(Intl\.|toLocale)/.test(llamado)
      )
        agregar(nodo, "formato", `${llamado}("${primero}")`);
    }
    // 6. Cualquier otro literal que parece una frase o lleva letras del castellano
    //    (textos guardados en variables: const titulo = es ? "Elegir fecha" : "Select date")
    if (
      (ts.isStringLiteral(nodo) || ts.isNoSubstitutionTemplateLiteral(nodo)) &&
      !ts.isImportDeclaration(nodo.parent) &&
      !ts.isExportDeclaration(nodo.parent) &&
      !ts.isLiteralTypeNode(nodo.parent) &&
      PARECE_TEXTO(nodo.text) &&
      (/[áéíóúñÁÉÍÓÚÑ¿¡…]/u.test(nodo.text) ||
        /^\p{Lu}\p{Ll}+( \p{Ll}+)+[.:]?$/u.test(nodo.text))
    )
      agregar(nodo, "literal", nodo.text);
    ts.forEachChild(nodo, visitar);
  };
  visitar(fuente);
  return hallazgos;
};

const vistos = new Set();
const hallazgos = listarFuentes()
  .flatMap(revisar)
  .filter((h) => {
    const clave = `${h.archivo}:${h.linea}`; // un hallazgo por línea
    if (vistos.has(clave)) return false;
    vistos.add(clave);
    return true;
  });

if (process.argv.includes("--json")) {
  console.log(JSON.stringify(hallazgos, null, 2));
} else if (hallazgos.length) {
  for (const h of hallazgos)
    console.log(`${h.archivo}:${h.linea}  [${h.tipo}]  ${h.texto}`);
  const paquetes = new Set(hallazgos.map((h) => h.archivo.split("/")[1]));
  console.log(
    `\n✗ ${hallazgos.length} textos escritos en el código, en ${paquetes.size} paquetes.` +
      "\n  Llévalos al diccionario (packages/shared/src/i18n) y léelos con useUiMessages()." +
      "\n  Si una línea no es texto para el usuario, márcala con // textos:permitido",
  );
} else {
  console.log("✓ Sin textos escritos en el código de los componentes.");
}
process.exit(hallazgos.length ? 1 : 0);
