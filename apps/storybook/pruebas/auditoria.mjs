/**
 * Audita con axe TODAS las historias de Storybook, en un navegador real, con cada tema.
 *
 *   pnpm --filter @rubenpazch/storybook build-storybook
 *   pnpm --filter @rubenpazch/storybook auditoria [filtro]      # filtro: parte del id de la historia
 *
 * Falla si un elemento de la librería no cumple el contraste (WCAG AA; AAA en alto contraste) o el
 * tamaño mínimo para tocar (24 px). jsdom no calcula colores ni medidas: por eso no basta jest-axe.
 */
import { createServer } from "node:http";
import { readFile, writeFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { cpus } from "node:os";
import { chromium } from "@playwright/test";
import { createRequire } from "node:module";

const axeJs = createRequire(import.meta.url).resolve("axe-core/axe.min.js");

const raiz = fileURLToPath(new URL("../storybook-static", import.meta.url));
const filtro = process.argv[2] ?? "";
const TIPOS = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
};
const TEMAS = [
  { nombre: "claro", theme: "light", contrast: "normal" },
  { nombre: "oscuro", theme: "dark", contrast: "normal" },
  { nombre: "claro+contraste", theme: "light", contrast: "more" },
  { nombre: "oscuro+contraste", theme: "dark", contrast: "more" },
];

/**
 * Excepciones aceptadas, con su razón. Sidebar "solid" pinta la barra del color exacto que elige la
 * marca y usa texto blanco desde 3:1 (documentado en su prop `toneColor`).
 */
const esExcepcion = (h) =>
  h.historia.includes("navegación-sidebar") &&
  !h.tema.includes("contraste") &&
  h.detalle.startsWith("#ffffff sobre #ec6820");

const servidor = createServer(async (req, res) => {
  const ruta = normalize(
    decodeURIComponent(new URL(req.url, "http://x").pathname),
  );
  try {
    const cuerpo = await readFile(join(raiz, ruta));
    res.writeHead(200, {
      "content-type": TIPOS[extname(ruta)] ?? "application/octet-stream",
    });
    res.end(cuerpo);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((ok) => servidor.listen(0, "127.0.0.1", ok));
const base = `http://127.0.0.1:${servidor.address().port}`;

const indice = JSON.parse(await readFile(join(raiz, "index.json"), "utf8"));
const cola = Object.values(indice.entries).filter(
  (e) => e.type === "story" && e.id.includes(filtro),
);
const total = cola.length;
const hallazgos = [];
const errores = [];
const navegador = await chromium.launch();

async function trabajar() {
  const contexto = await navegador.newContext({ reducedMotion: "reduce" });
  const pagina = await contexto.newPage();
  for (let historia = cola.shift(); historia; historia = cola.shift()) {
    try {
      await pagina.goto(
        `${base}/iframe.html?id=${historia.id}&viewMode=story&globals=a11y.manual:!true`,
      );
      await pagina.waitForFunction(
        () =>
          document.body.classList.contains("sb-show-main") &&
          !document.body.classList.contains("sb-show-preparing-story") &&
          // Un modal se dibuja fuera de la raíz: también cuenta.
          (document.querySelector("#storybook-root")?.childNodes.length ||
            document.querySelector('[role="dialog"]')),
        undefined,
        { timeout: 10_000 },
      );
      await pagina.addStyleTag({
        content:
          "*,*::before,*::after{transition:none!important;animation:none!important}",
      });
      // Un axe propio: el de addon-a11y puede estar corriendo a la vez y no admite dos análisis.
      await pagina.addScriptTag({ path: axeJs });
      await pagina.evaluate(() => (window.axeAuditoria = window.axe));
      for (const tema of TEMAS) {
        await pagina.evaluate(({ theme, contrast }) => {
          document.documentElement.dataset.theme = theme;
          document.documentElement.dataset.contrast = contrast;
        }, tema);
        const reglas = [
          tema.contrast === "more"
            ? "color-contrast-enhanced"
            : "color-contrast",
          ...(tema.nombre === "claro" ? ["target-size"] : []),
        ];
        const { violations } = await pagina.evaluate(
          (values) =>
            window.axeAuditoria.run(document, {
              runOnly: { type: "rule", values },
              resultTypes: ["violations"],
            }),
          reglas,
        );
        for (const v of violations)
          for (const nodo of v.nodes) {
            const selector = nodo.target.flat().join(" ");
            // Las clases de la librería (CSS Modules) llevan guion bajo: _boton_1a2b3. El resto es
            // decorado de la historia y no hace fallar la auditoría.
            const deLibreria = await pagina
              .locator(selector)
              .first()
              .evaluate((el) => {
                // WCAG 1.4.3 no pide contraste a lo desactivado.
                if (
                  el.closest(
                    '[aria-disabled="true"], [data-disabled]:not([data-disabled="false"]), :disabled, [inert], [aria-busy="true"]',
                  )
                )
                  return false;
                const clase = el.getAttribute("class") ?? "";
                if (/(^|\s)_\w+_\w+/.test(clase)) return true;
                return (
                  !clase &&
                  !el.getAttribute("style") &&
                  !!el.closest('[class*="_"]')
                );
              })
              .catch(() => false);
            const d = nodo.any[0]?.data ?? {};
            hallazgos.push({
              historia: historia.id,
              tema: tema.nombre,
              regla: v.id,
              deLibreria,
              html: nodo.html.slice(0, 160),
              detalle:
                v.id === "target-size"
                  ? `${d.width}x${d.height}`
                  : `${d.fgColor} sobre ${d.bgColor} = ${d.contrastRatio}`,
            });
          }
      }
    } catch (error) {
      errores.push(`${historia.id}: ${error.message.split("\n")[0]}`);
    }
  }
  await contexto.close();
}
await Promise.all(
  Array.from({ length: Math.max(2, Math.min(8, cpus().length - 2)) }, trabajar),
);
await navegador.close();
servidor.close();

await writeFile(
  fileURLToPath(new URL("../auditoria.json", import.meta.url)),
  JSON.stringify(hallazgos, null, 1),
);
const aceptados = hallazgos.filter((h) => h.deLibreria && esExcepcion(h));
const propios = hallazgos.filter((h) => h.deLibreria && !esExcepcion(h));
const grupos = new Map();
for (const h of propios) {
  const clase = h.html.match(/_\w+_\w+/)?.[0] ?? h.html.slice(0, 40);
  const clave = [
    h.historia.split("--")[0],
    h.tema,
    h.regla,
    clase,
    h.detalle,
  ].join(" | ");
  grupos.set(clave, (grupos.get(clave) ?? 0) + 1);
}
for (const [clave, n] of [...grupos].sort()) console.log(`${n}× ${clave}`);
for (const e of errores) console.log(`ERROR ${e}`);
console.log(
  `\n${total} historias × ${TEMAS.length} temas · ${propios.length} fallos de la librería · ${aceptados.length} aceptados · ` +
    `${hallazgos.length - propios.length - aceptados.length} del decorado de las historias · ${errores.length} errores`,
);
process.exit(propios.length || errores.length ? 1 : 0);
