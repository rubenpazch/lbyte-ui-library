#!/usr/bin/env node
/**
 * diseno:artefacto — arma los archivos del artefacto «Design System» de claude.ai desde el código.
 *
 *   pnpm diseno:artefacto <carpeta>
 *
 * Todo sale de la librería: los valores de tokens.css (calculados en el navegador, porque varios se
 * derivan de la marca), la guía de packages/ui/docs/SISTEMA-DE-DISENO.md, el catálogo y las muestras
 * de packages/ui/ejemplos/muestras.tsx. Escribe <carpeta>/project/… y <carpeta>/capturas/ para
 * revisarlo antes de publicarlo. Falla si una muestra da error.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(AQUI, "../..");
const UI = path.join(RAIZ, "packages/ui");
const destino = process.argv[2] && path.resolve(process.argv[2]);
if (!destino) {
  console.error("Uso: pnpm diseno:artefacto <carpeta>");
  process.exit(2);
}
const deStorybook = createRequire(
  path.join(RAIZ, "apps/storybook/package.json"),
);
const esbuild = createRequire(path.join(RAIZ, "package.json"))("esbuild");
const { chromium } = deStorybook("@playwright/test");

const leer = (f) => fs.readFileSync(path.join(RAIZ, f), "utf8");
const escribir = (f, contenido) => {
  const ruta = path.join(destino, "project", f);
  fs.mkdirSync(path.dirname(ruta), { recursive: true });
  fs.writeFileSync(ruta, contenido);
};
fs.rmSync(path.join(destino, "project"), { recursive: true, force: true });
fs.mkdirSync(path.join(destino, "capturas"), { recursive: true });

const NS = "LbyteUI";
const catalogo = JSON.parse(leer("packages/ui/docs/catalogo.json"));
const version = JSON.parse(leer("packages/ui/package.json")).version;
const commit = execFileSync("git", ["rev-parse", "--short", "HEAD"], {
  cwd: RAIZ,
  encoding: "utf8",
}).trim();

// ---------------------------------------------------------------- React y la librería
const alias = {};
for (const dir of fs.readdirSync(path.join(RAIZ, "packages"))) {
  const pkg = path.join(RAIZ, "packages", dir, "package.json");
  const src = path.join(RAIZ, "packages", dir, "src/index.ts");
  if (fs.existsSync(pkg) && fs.existsSync(src))
    alias[JSON.parse(fs.readFileSync(pkg, "utf8")).name] = src;
}
const comun = {
  bundle: true,
  // Sin acortar nombres: con `.a`, `.lg`… las clases chocarían con las de la página que lo use.
  minifyWhitespace: true,
  minifySyntax: true,
  write: false,
  format: "iife",
  target: "es2020",
  define: { "process.env.NODE_ENV": '"production"' },
  legalComments: "none",
  logLevel: "error",
};
// Un archivo no puede llevar estas secuencias: quien lo incruste en un <script> lo cerraría antes.
const seguro = (js) =>
  js.replace(/<\/script/gi, "<\\/script").replace(/<!--/g, "\\x3C!--");

const react = await esbuild.build({
  ...comun,
  stdin: {
    resolveDir: UI,
    contents: `
      import * as React from "react";
      import * as Dom from "react-dom";
      import * as Cliente from "react-dom/client";
      import * as Jsx from "react/jsx-runtime";
      window.React = { ...React, __jsx: Jsx };
      window.ReactDOM = { ...Dom, ...Cliente };`,
  },
});
escribir("components/lib/react.js", seguro(react.outputFiles[0].text));
const versionReact = createRequire(path.join(UI, "package.json"))(
  "react/package.json",
).version;

const reactGlobal = {
  name: "react-global",
  setup(b) {
    const mapa = {
      react: "window.React",
      "react-dom": "window.ReactDOM",
      "react-dom/client": "window.ReactDOM",
      "react/jsx-runtime": "window.React.__jsx",
    };
    b.onResolve({ filter: /^react(-dom)?(\/.*)?$/ }, (a) => ({
      path: a.path,
      namespace: "react-global",
    }));
    b.onLoad({ filter: /.*/, namespace: "react-global" }, (a) => ({
      contents: `module.exports = ${mapa[a.path]};`,
    }));
  },
};
const lib = await esbuild.build({
  ...comun,
  alias,
  jsx: "automatic",
  outdir: "/salida",
  plugins: [reactGlobal],
  stdin: {
    resolveDir: UI,
    loader: "tsx",
    contents: `
      import { createRoot } from "react-dom/client";
      import * as Ui from "./src";
      import { MUESTRAS } from "./ejemplos/muestras";
      function mostrar(nombre, nodo) {
        const { Ver } = MUESTRAS[nombre];
        createRoot(nodo).render(<Ui.ToastProvider><Ver /></Ui.ToastProvider>);
      }
      window.${NS} = { ...Ui, mostrar, muestras: Object.fromEntries(
        Object.entries(MUESTRAS).map(([k, v]) => [k, { alto: v.alto ?? 0, ancho: v.ancho }])) };`,
  },
});
const salida = (ext) => lib.outputFiles.find((f) => f.path.endsWith(ext)).text;

// ---------------------------------------------------------------- tokens
const TEMAS = [
  { id: "light", name: "Claro", theme: "light", contrast: "normal" },
  { id: "dark", name: "Oscuro", theme: "dark", contrast: "normal" },
  {
    id: "light-contrast",
    name: "Claro, alto contraste",
    theme: "light",
    contrast: "more",
  },
  {
    id: "dark-contrast",
    name: "Oscuro, alto contraste",
    theme: "dark",
    contrast: "more",
  },
];
const tokensCss = leer("packages/tokens/src/tokens.css");
const nombres = [
  ...new Set(
    [
      ...tokensCss
        .replace(/\/\*[\s\S]*?\*\//g, "")
        .matchAll(/--(lb-[\w-]+)\s*:/g),
    ].map((m) => m[1]),
  ),
];
const navegador = await chromium.launch();
const pagina = await navegador.newPage({
  viewport: { width: 960, height: 700 },
  reducedMotion: "reduce",
});
await pagina.setContent(`<style>${tokensCss}</style><p></p>`);
const valores = {};
for (const t of TEMAS)
  valores[t.id] = await pagina.evaluate(
    ([lista, tema]) => {
      const raiz = document.documentElement;
      raiz.dataset.theme = tema.theme;
      raiz.dataset.contrast = tema.contrast;
      const p = document.querySelector("p");
      const lienzo = document.createElement("canvas").getContext("2d");
      const hex = (color) => {
        lienzo.clearRect(0, 0, 1, 1);
        lienzo.fillStyle = color;
        lienzo.fillRect(0, 0, 1, 1);
        const [r, g, b] = lienzo.getImageData(0, 0, 1, 1).data;
        return `#${[r, g, b].map((n) => n.toString(16).padStart(2, "0")).join("")}`;
      };
      const estilo = getComputedStyle(raiz);
      return Object.fromEntries(
        lista.map((n) => {
          const crudo = estilo.getPropertyValue(`--${n}`).trim();
          if (!n.startsWith("lb-color-")) return [n, crudo];
          if (/\/\s*0?\.\d+\)$/.test(crudo)) return [n, crudo];
          p.style.color = `var(--${n})`;
          return [n, hex(getComputedStyle(p).color)];
        }),
      );
    },
    [nombres, TEMAS.find((x) => x.id === t.id)],
  );
const claro = valores.light;
const porTema = (n) =>
  Object.fromEntries(TEMAS.map((t) => [t.id, valores[t.id][n]]));

const PALETA = {
  emerald: "correcto",
  amber: "atención",
  red: "error",
  blue: "información",
  violet: "categorías",
  indigo: "categorías",
  orange: "categorías",
  pink: "categorías",
};
const USO = {
  brand:
    "La marca de la app: lo único que cambia cada una. Todo lo primary se deriva de aquí.",
  primary:
    "Acción principal, enlaces y lo elegido. Encima, lb-color-primary-foreground.",
  "primary-hover": "Relleno primary con el puntero encima.",
  "primary-foreground": "Texto e iconos sobre lb-color-primary.",
  "primary-subtle":
    "Fondo de lo elegido: opción de menú, fila, día. Texto encima: lb-color-primary-strong.",
  "primary-border": "Borde sobre lb-color-primary-subtle.",
  "primary-accent": "Punto, icono o borde marcado del color principal.",
  "primary-strong": "Texto sobre lb-color-primary-subtle.",
  background: "Fondo de página, tarjeta, campo y modal.",
  foreground: "Texto sobre background, muted y neutral-50.",
  muted: "Fondo apagado: cabecera de tabla, zona secundaria, deshabilitado.",
  "muted-foreground":
    "Texto secundario y ayuda, sobre background, neutral-50 y muted.",
  placeholder:
    "Texto de ejemplo de un campo vacío, en cursiva, sobre background.",
  border:
    "Bordes y líneas divisorias. Es decorativo: no marca por sí solo un control.",
  ring: "Contorno de foco de 2 px y halo de los campos.",
  link: "Enlaces dentro de un texto.",
  "link-hover": "Enlace con el puntero encima.",
  overlay: "Velo detrás de modales y cajones.",
  media: "Fondo siempre oscuro, en cualquier tema: visor de fotos.",
  "on-dark": "Texto e iconos sobre lb-color-media o sobre una foto.",
  success: "Relleno de «correcto». Encima, lb-color-success-foreground.",
  warning: "Relleno de «atención». Encima, lb-color-warning-foreground.",
  danger:
    "Relleno de error o de una acción destructiva. Encima, lb-color-danger-foreground.",
  info: "Relleno de información. Encima, lb-color-info-foreground.",
};
const usoColor = (n) => {
  if (USO[n]) return USO[n];
  const [, base, parte] = /^(\w+)-(.+)$/.exec(n);
  if (parte === "foreground") return `Texto e iconos sobre lb-color-${base}.`;
  if (base === "neutral")
    return "Escala neutra. Prefiere los nombres por papel (foreground, muted, border). En oscuro se invierte.";
  return {
    subtle: `Fondo suave de ${PALETA[base]}. Texto encima: lb-color-${base}-strong.`,
    border: `Borde sobre lb-color-${base}-subtle.`,
    accent: `Punto o icono de ${PALETA[base]}. No es para texto.`,
    strong: `Texto de ${PALETA[base]} sobre lb-color-${base}-subtle o background.`,
  }[parte];
};
// Primero lo que se usa por su papel; las escalas, al final.
const ORDEN = [
  /^(brand|primary)/,
  /^(background|foreground|muted|placeholder|border|ring|link|overlay|media|on-dark)/,
  /^(success|warning|danger|info)/,
  /^(emerald|amber|red|blue)-/,
  /^(violet|indigo|orange|pink)-/,
  /^neutral-/,
];
const colores = nombres
  .filter((n) => n.startsWith("lb-color-"))
  .map((n) => n.slice(9))
  .sort((a, b) => {
    const g = (x) => ORDEN.findIndex((r) => r.test(x));
    return g(a) - g(b);
  });

const px = (v) => `${parseFloat(v) * (v.endsWith("rem") ? 16 : 1)}px`;
const lista = (prefijo, uso, valor = (n) => claro[n]) =>
  nombres
    .filter((n) => n.startsWith(prefijo))
    .map((n) => ({
      name: n,
      value: valor(n),
      usage: typeof uso === "function" ? uso(n.slice(prefijo.length)) : uso,
    }));
const USO_ESPACIO = {
  0: "Sin espacio.",
  1: "Entre dos líneas que son un solo dato.",
  2: "Icono y texto, etiqueta y campo, botones de una fila.",
  3: "Interior de celdas y opciones.",
  4: "Entre campos de un formulario.",
  5: "Interior de una tarjeta.",
  6: "Entre bloques de una pantalla.",
  8: "Entre grupos de bloques.",
  10: "Aire alrededor de un estado vacío.",
  12: "Entre secciones de una página pública.",
  16: "Entre secciones de una página pública, en pantallas grandes.",
};
const USO_RADIO = {
  sm: "Casillas y resaltados dentro de un control.",
  md: "Botones, campos y opciones.",
  lg: "Tarjetas y paneles desplegables.",
  xl: "Modales.",
  "2xl": "Bloques grandes de una página pública.",
  full: "Chips, insignias, interruptores y avatares.",
};
const PAPELES = [
  [
    "titulo-portada",
    "3xl",
    600,
    "Atención sin colas",
    "Página pública. <Heading level={1}>.",
  ],
  [
    "titulo-pagina",
    "2xl",
    600,
    "Recetas de marzo",
    "Título de una pantalla del panel. PageHeader.",
  ],
  [
    "titulo-seccion",
    "xl",
    600,
    "Datos del paciente",
    "Sección dentro de una página. <Heading level={3}>.",
  ],
  [
    "titulo-modal",
    "lg",
    600,
    "Anular la venta",
    "Modal y Drawer lo ponen solos.",
  ],
  [
    "titulo-tarjeta",
    "md",
    600,
    "Caja de hoy",
    "CardHeader y EmptyState lo ponen solos.",
  ],
  [
    "cifra",
    "2xl",
    600,
    "S/ 1,284.50",
    "Un número que se mira de lejos. Con cifras del mismo ancho.",
  ],
  [
    "lectura",
    "md",
    400,
    "La orden queda lista en tres días hábiles.",
    "Párrafos largos.",
  ],
  [
    "interfaz",
    "sm",
    400,
    "Ana Quispe tiene 2 recetas activas.",
    "El texto normal de un panel: tablas, campos, tarjetas.",
  ],
  [
    "etiqueta",
    "sm",
    500,
    "Fecha de entrega",
    "Etiqueta de campo, botón y pestaña.",
  ],
  [
    "ayuda",
    "xs",
    400,
    "Ocho dígitos, sin puntos",
    "Ayuda y error de un campo, dato secundario.",
  ],
  [
    "rotulo",
    "xs",
    600,
    "VENCIMIENTO",
    "Cabecera de tabla y rótulo de grupo, en mayúsculas.",
  ],
  [
    "contador",
    "2xs",
    500,
    "12 nuevos",
    "Contadores y texto bajo un icono. Nunca frases.",
  ],
];
const estilo = (name, t, fontWeight, sample, usage, extra) => ({
  name,
  fontSize: px(claro[`lb-font-size-${t}`]),
  lineHeight: Number(claro[`lb-line-height-${t}`]),
  fontWeight,
  sample,
  usage: `${usage} (lb-font-size-${t})`,
  ...extra,
});
const ESCALA = [
  "2xs",
  "xs",
  "sm",
  "md",
  "lg",
  "xl",
  "2xl",
  "3xl",
  "4xl",
  "5xl",
];
const familia = (n) => claro[n].replace(/\s+/g, " ");
const tokens = {
  name: "Lbyte UI",
  version: 1,
  meta: {
    source: "github",
    repo: "rubenpazch/lbyte-ui-library",
    ref: commit,
    package: "packages/ui",
    release: version,
  },
  color: {
    themes: TEMAS.map(({ id, name }) => ({ id, name })),
    tokens: colores.map((n) => ({
      name: `lb-color-${n}`,
      value: porTema(`lb-color-${n}`),
      usage: usoColor(n),
    })),
  },
  type: {
    fonts: [],
    families: { sans: familia("lb-font-sans"), mono: familia("lb-font-mono") },
    groups: [
      {
        name: "Papeles",
        family: "sans",
        styles: PAPELES.map(([n, t, w, s, u]) =>
          estilo(
            n,
            t,
            w,
            s,
            u,
            n === "rotulo" ? { letterSpacing: "0.04em" } : {},
          ),
        ),
      },
      {
        name: "Escala",
        family: "sans",
        styles: ESCALA.map((t) =>
          estilo(`escala-${t}`, t, 400, "Receta 218", "Paso de la escala"),
        ),
      },
      {
        name: "Códigos",
        family: "mono",
        styles: [
          estilo("codigo", "sm", 400, "PE-10DAFFPEW-27", "Códigos y claves"),
        ],
      },
    ],
  },
  spacing: {
    tokens: lista(
      "lb-space-",
      (k) => USO_ESPACIO[k] ?? "Medio paso: solo dentro de un control pequeño.",
      (n) => (claro[n] === "0" ? "0px" : px(claro[n])),
    ).sort((a, b) => parseFloat(a.value) - parseFloat(b.value)),
  },
  radius: {
    tokens: lista(
      "lb-radius-",
      (k) => USO_RADIO[k],
      (n) => px(claro[n]),
    ),
  },
  shadow: {
    tokens: lista(
      "lb-shadow-",
      (k) =>
        ({
          sm: "Tarjetas y botones en reposo.",
          md: "Lo mismo con el puntero encima.",
          lg: "Lo que flota: listas, calendarios, menús, modales y toasts.",
        })[k],
      porTema,
    ),
  },
  controlHeight: {
    note: "Alto de todos los campos, borde incluido.",
    tokens: lista(
      "lb-control-height-",
      (k) =>
        ({
          sm: "Filas compactas y tablas.",
          md: "Por defecto.",
          lg: "Formularios cortos y pantallas táctiles.",
        })[k],
      (n) => px(claro[n]),
    ),
  },
  zIndex: {
    note: "Capas, de abajo hacia arriba.",
    tokens: lista(
      "lb-z-",
      (k) =>
        ({
          header: "Cabecera fija.",
          nav: "Menú lateral y barra inferior.",
          banner: "Aviso fijo de la página.",
          panel: "Cajón y listas desplegables.",
          "skip-link": "Enlace «ir al contenido».",
          modal: "Modal y visor de fotos.",
          menu: "Menú de acciones.",
          tooltip: "Tooltip.",
          toast: "Toast.",
          blocking: "Velo que bloquea la pantalla.",
        })[k],
    ),
  },
  opacity: {
    tokens: lista(
      "lb-opacity-",
      "Todo control deshabilitado, con cursor not-allowed.",
    ),
  },
};
escribir("tokens.json", JSON.stringify(tokens, null, 2));

// Lo que tokens.json no puede decir (letra suelta, movimiento, anillos de foco) va en bundle.css.
const enJson = new Set(
  Object.entries(tokens)
    .filter(([, v]) => v?.tokens)
    .flatMap(([, v]) => v.tokens.map((t) => t.name)),
);
const resto = nombres.filter((n) => !enJson.has(n));
const crudos = Object.fromEntries(
  resto.map((n) => [
    n,
    new RegExp(`--${n}:\\s*([^;]+);`).exec(tokensCss)[1].replace(/\s+/g, " "),
  ]),
);
const css = `/* ${"Lbyte UI"} ${version}: tokens que no están en tokens.json, reset, base y componentes. */
:root, [data-theme] {
${resto.map((n) => `  --${n}: ${crudos[n]};`).join("\n")}
}
[data-theme="dark"], [data-theme="dark-contrast"] { color-scheme: dark; }
${leer("packages/tokens/src/reset.css")}
${leer("packages/tokens/src/base.css")}
${salida(".css")}`;
escribir("components/bundle.css", css);

// ---------------------------------------------------------------- componentes
const js = salida(".js");
await pagina.setContent("<div></div>");
await pagina.addScriptTag({ content: react.outputFiles[0].text });
await pagina.addScriptTag({ content: js });
const muestras = await pagina.evaluate((ns) => window[ns].muestras, NS);
const deComponente = new Map();
for (const p of catalogo.paquetes)
  for (const c of p.componentes) deComponente.set(c.nombre, { ...c, p });

const principales = Object.keys(muestras).filter((n) => deComponente.has(n));
const cabecera = JSON.stringify({
  format: 4,
  namespace: NS,
  components: principales.map((name) => ({ name })),
});
escribir(
  "components/bundle.js",
  `/* @ds-bundle: ${cabecera} */\n${seguro(js)}`,
);

const ejemplos = Object.fromEntries(
  [
    ...leer("packages/ui/ejemplos/ejemplos.tsx").matchAll(
      /\/\/ #region (\S+)\n([\s\S]*?)\n\s*\/\/ #endregion/g,
    ),
  ].map(([, k, v]) => {
    const sangria = Math.min(
      ...v
        .split("\n")
        .filter(Boolean)
        .map((l) => /^ */.exec(l)[0].length),
    );
    return [
      k,
      v
        .split("\n")
        .map((l) => l.slice(sangria))
        .join("\n"),
    ];
  }),
);
const celda = (s) =>
  String(s ?? "")
    .replace(/\s+/g, " ")
    .replace(/\|/g, "\\|")
    .trim();
const hermanos = (p, nombre) =>
  p.componentes.filter((c) => c.nombre !== nombre && !c.obsoleto);

// Los que necesitan una clave, un servidor o una foto no se pueden dibujar aquí: solo llevan su ficha.
const sinMuestra = [...deComponente.values()].filter(
  (c) =>
    c.p.categoria !== "iconos" &&
    !c.obsoleto &&
    !principales.some((n) => deComponente.get(n).p === c.p),
);
for (const nombre of [...principales, ...sinMuestra.map((c) => c.nombre)]) {
  const { p, descripcion, props } = deComponente.get(nombre);
  const carpeta = p.carpeta.split("/")[1];
  const utiles = props.filter((x) => !/@deprecated/.test(x.descripcion ?? ""));
  escribir(
    `components/${nombre}/README.md`,
    [
      `# ${nombre}`,
      descripcion.replace(/\s+/g, " "),
      `- **Usar cuando:** ${p.usarCuando}\n- **Evitar cuando:** ${p.evitarCuando}`,
      hermanos(p, nombre).length &&
        `Va con: ${hermanos(p, nombre)
          .map((c) => `\`${c.nombre}\``)
          .join(", ")}.`,
      ejemplos[carpeta] && `\`\`\`tsx\n${ejemplos[carpeta]}\n\`\`\``,
      `| Prop | Tipo | Por defecto | Para qué |\n| --- | --- | --- | --- |\n${utiles
        .map(
          (x) =>
            `| \`${x.nombre}\`${x.requerido ? " (obligatoria)" : ""} | \`${celda(x.tipo)}\` | ${x.porDefecto ? `\`${celda(x.porDefecto)}\`` : ""} | ${celda(x.descripcion)} |`,
        )
        .join("\n")}`,
    ]
      .filter(Boolean)
      .join("\n\n") + "\n",
  );
}
escribir(
  "components/index.d.ts",
  `import type * as React from "react";\n\n${[...deComponente.values()]
    .filter((c) => c.p.categoria !== "iconos" && !c.obsoleto)
    .map(
      (c) =>
        `export interface ${c.nombre}Props {\n${c.props
          .map(
            (x) =>
              `  /** ${celda(x.descripcion).replace(/\*\//g, "* /")} */\n  ${JSON.stringify(x.nombre)}${x.requerido ? "" : "?"}: ${x.tipo.replace(/\s+/g, " ")};`,
          )
          .join(
            "\n",
          )}\n}\nexport declare function ${c.nombre}(props: ${c.nombre}Props): React.ReactElement;`,
    )
    .join("\n\n")}\n`,
);

const html = (nombre, alto) => {
  const p = deComponente.get(nombre)?.p;
  const grupo = p
    ? catalogo.categorias[p.categoria].replace(/ \(.*/, "")
    : "Iconos";
  return `<!-- @dsCard group="${grupo}" height=${alto}${muestras[nombre].ancho ? ` width=${muestras[nombre].ancho}` : ""}${p ? "" : ' page subtitle="Se importan por nombre: BusIcon, UserIcon…"'} -->
<!doctype html>
<html lang="es">
<head><meta charset="utf-8"><title>${nombre}</title>
<style>#raiz { padding: var(--lb-space-4); box-sizing: border-box;${muestras[nombre].alto ? ` min-height: ${alto}px;` : ""} }</style></head>
<body>
<div id="raiz"></div>
<script>${NS}.mostrar("${nombre}", document.getElementById("raiz"));</script>
</body>
</html>
`;
};

// Se dibuja cada muestra como lo hará el artefacto: mide su alto, guarda la captura y junta errores.
const cssTokens = TEMAS.map(
  (t, i) =>
    `${i ? "" : ":root, "}[data-theme="${t.id}"] {${tokens.color.tokens.map((c) => `--${c.name}: ${c.value[t.id]};`).join("")}${tokens.shadow.tokens.map((c) => `--${c.name}: ${c.value[t.id]};`).join("")}}`,
)
  .concat(
    `:root {${["spacing", "radius", "controlHeight", "zIndex", "opacity"].flatMap((k) => tokens[k].tokens.map((c) => `--${c.name}: ${c.value};`)).join("")}--font-sans: ${tokens.type.families.sans};}`,
  )
  .join("\n");
const errores = [];
async function dibujar(nombre, documento, temas, alto, ancho = 960) {
  const pag = await navegador.newPage({
    viewport: { width: ancho, height: alto || 200 },
    reducedMotion: "reduce",
  });
  pag.on("pageerror", (e) => errores.push(`${nombre}: ${e.message}`));
  pag.on("console", (m) => {
    if (m.type() === "error") errores.push(`${nombre}: ${m.text()}`);
  });
  const carga = `<style>${cssTokens}</style><style>${css}</style><script>${seguro(react.outputFiles[0].text)}</script><script>${seguro(js)}</script>`;
  // Un origen real: con about:blank no hay localStorage, y en el artefacto sí.
  await pag.route("http://muestra.local/", (r) =>
    r.fulfill({
      contentType: "text/html",
      body: documento.replace("<style>", () => `${carga}<style>`),
    }),
  );
  await pag.goto("http://muestra.local/");
  await pag.waitForTimeout(80);
  for (const t of temas) {
    await pag.evaluate(
      (id) => (document.documentElement.dataset.theme = id),
      t,
    );
    await pag.waitForTimeout(350); // que termine la transición de colores
    await pag.screenshot({
      path: path.join(destino, "capturas", `${nombre}.${t}.png`),
      fullPage: true,
    });
  }
  const medido = await pag.evaluate(() => {
    const r = document.querySelector("#raiz");
    return r ? Math.ceil(r.getBoundingClientRect().height) : 0;
  });
  await pag.close();
  return medido;
}
const cola = Object.keys(muestras);
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let n = cola.shift(); n; n = cola.shift()) {
      const { alto: fijo, ancho } = muestras[n];
      const medido = await dibujar(
        n,
        html(n, fijo || 120),
        ["light", "dark"],
        fijo,
        ancho,
      );
      if (medido < 40) errores.push(`${n}: sale vacío (${medido} px)`);
      escribir(
        `components/${n}/preview.html`,
        html(n, Math.min(4000, fijo || Math.max(56, medido))),
      );
    }
  }),
);
const portada = fs.readFileSync(path.join(AQUI, "portada.html"), "utf8");
escribir("components/Cover/preview.html", portada);
await dibujar(
  "Cover",
  portada,
  TEMAS.map((t) => t.id),
  304,
);
await navegador.close();

// ---------------------------------------------------------------- guía e índice
const guia = leer("packages/ui/docs/SISTEMA-DE-DISENO.md").replace(
  /^[\s\S]*?(?=\n## Reglas)/,
  "",
);
escribir(
  "README.md",
  fs
    .readFileSync(path.join(AQUI, "introduccion.md"), "utf8")
    .replaceAll("{version}", version)
    .replaceAll("{componentes}", String(principales.length))
    .trim() +
    "\n" +
    guia,
);
const ahora = new Date().toISOString();
escribir(
  "design-system.json",
  JSON.stringify(
    {
      v: 3,
      layout: "files",
      createdOnFiles: { v: 1, at: ahora },
      title: "Lbyte UI",
      namespace: NS,
      libraries: [
        {
          name: "react",
          version: versionReact,
          global: "React",
          file: "components/lib/react.js",
        },
      ],
      sections: {},
      groups: [],
      assetGroups: {},
      blobs: {},
      docs: { readme: "project/README.md", sections: [] },
      lastChange: {
        by: "Claude",
        at: ahora,
        via: `GitHub · rubenpazch/lbyte-ui-library@${commit}`,
        note: `Generado con pnpm diseno:artefacto desde @rubenpazch/ui ${version}`,
      },
    },
    null,
    2,
  ),
);
console.log(
  `${principales.length} componentes, ${colores.length} colores en ${TEMAS.length} temas → ${destino}/project`,
);
if (sinMuestra.length)
  console.log(`Sin muestra: ${sinMuestra.map((c) => c.nombre).join(", ")}`);
if (errores.length) {
  console.error(`✗ ${[...new Set(errores)].join("\n✗ ")}`);
  process.exit(1);
}
