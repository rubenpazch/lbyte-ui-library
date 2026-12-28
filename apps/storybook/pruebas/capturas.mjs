/**
 * Compara cómo se ven las historias de dos Storybook ya construidos (antes y después de un cambio).
 *
 *   node pruebas/capturas.mjs <storybook-antes> <storybook-después> [filtro]
 *
 * No hay imágenes guardadas en el repo: las dos versiones se capturan en la misma máquina, así las
 * fuentes y el suavizado del sistema no cuentan como diferencia. Escribe `capturas/index.html` con
 * antes, después y lo que cambió. Un cambio visual no es un error: solo falla si una historia que
 * existía ya no se puede abrir.
 */
import { appendFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { cpus } from "node:os";
import { extname, join, normalize, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";

const [antes, despues, filtro = ""] = process.argv.slice(2);
if (!antes || !despues) {
  console.error(
    "Uso: capturas.mjs <storybook-antes> <storybook-después> [filtro]",
  );
  process.exit(2);
}
const salida = fileURLToPath(new URL("../capturas", import.meta.url));
const TIPOS = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
};
const TEMAS = ["light", "dark"];
/** Hora fija: los calendarios y las fechas relativas salen iguales en las dos versiones. */
const AHORA = new Date("2026-03-18T15:00:00Z");
/** Menos píxeles que esto es ruido del navegador, no un cambio. */
const RUIDO = 12;

const servidores = [];
async function servir(carpeta) {
  const raiz = resolve(carpeta);
  const servidor = createServer(async (req, res) => {
    const ruta = normalize(
      decodeURIComponent(new URL(req.url, "http://x").pathname),
    );
    try {
      const cuerpo = await readFile(join(raiz, ruta));
      res
        .writeHead(200, {
          "content-type": TIPOS[extname(ruta)] ?? "application/octet-stream",
        })
        .end(cuerpo);
    } catch {
      res.writeHead(404).end();
    }
  });
  await new Promise((ok) => servidor.listen(0, "127.0.0.1", ok));
  servidores.push(servidor);
  const { entries } = JSON.parse(
    await readFile(join(raiz, "index.json"), "utf8"),
  );
  return {
    base: `http://127.0.0.1:${servidor.address().port}`,
    historias: new Map(
      Object.values(entries)
        .filter((e) => e.type === "story" && e.id.includes(filtro))
        .map((e) => [e.id, `${e.title} / ${e.name}`]),
    ),
  };
}

async function capturar(pagina, base, id) {
  await pagina.goto(
    `${base}/iframe.html?id=${id}&viewMode=story&globals=a11y.manual:!true`,
  );
  await pagina.waitForFunction(
    () =>
      document.body.classList.contains("sb-show-main") &&
      !document.body.classList.contains("sb-show-preparing-story") &&
      (document.querySelector("#storybook-root")?.childNodes.length ||
        document.querySelector('[role="dialog"]')),
    undefined,
    { timeout: 10_000 },
  );
  await pagina.addStyleTag({
    content:
      "*,*::before,*::after{transition:none!important;animation:none!important;caret-color:transparent!important}",
  });
  await pagina.evaluate(() => document.fonts.ready);
  const fotos = {};
  for (const tema of TEMAS) {
    await pagina.evaluate((t) => {
      document.documentElement.dataset.theme = t;
      return new Promise((ok) =>
        requestAnimationFrame(() => requestAnimationFrame(ok)),
      );
    }, tema);
    fotos[tema] = await pagina.screenshot({ fullPage: true });
  }
  return fotos;
}

/** Píxeles distintos y la imagen que los marca; un cambio de tamaño también cuenta. */
function comparar(a, b) {
  if (a.equals(b)) return { pixeles: 0 };
  const [x, y] = [PNG.sync.read(a), PNG.sync.read(b)];
  const width = Math.max(x.width, y.width);
  const height = Math.max(x.height, y.height);
  const lienzo = (img) => {
    const p = new PNG({ width, height });
    PNG.bitblt(img, p, 0, 0, img.width, img.height, 0, 0);
    return p;
  };
  const marca = new PNG({ width, height });
  const pixeles = pixelmatch(
    lienzo(x).data,
    lienzo(y).data,
    marca.data,
    width,
    height,
    { threshold: 0.05 },
  );
  return { pixeles, marca };
}

const [viejo, nuevo] = [await servir(antes), await servir(despues)];
const nuevas = [...nuevo.historias.keys()].filter(
  (id) => !viejo.historias.has(id),
);
const quitadas = [...viejo.historias.keys()].filter(
  (id) => !nuevo.historias.has(id),
);
const cola = [...nuevo.historias.keys()].filter((id) =>
  viejo.historias.has(id),
);
const total = cola.length;
const cambios = [];
const errores = [];
await rm(salida, { recursive: true, force: true });
await mkdir(salida, { recursive: true });
const navegador = await chromium.launch();

async function trabajar() {
  const contexto = await navegador.newContext({
    reducedMotion: "reduce",
    viewport: { width: 1000, height: 640 },
    locale: "es-PE",
    timezoneId: "America/Lima",
  });
  await contexto.clock.setFixedTime(AHORA);
  const pagina = await contexto.newPage();
  for (let id = cola.shift(); id; id = cola.shift()) {
    try {
      let distintos = TEMAS;
      let a, b;
      // Lo que sale distinto se repite: una historia a medio cargar no es un cambio.
      for (let intento = 0; intento < 2 && distintos.length; intento++) {
        a = await capturar(pagina, viejo.base, id);
        b = await capturar(pagina, nuevo.base, id);
        distintos = TEMAS.filter((t) => comparar(a[t], b[t]).pixeles > RUIDO);
      }
      for (const tema of distintos) {
        const { pixeles, marca } = comparar(a[tema], b[tema]);
        const nombre = `${id}.${tema}`;
        await Promise.all([
          writeFile(join(salida, `${nombre}.antes.png`), a[tema]),
          writeFile(join(salida, `${nombre}.despues.png`), b[tema]),
          writeFile(join(salida, `${nombre}.marca.png`), PNG.sync.write(marca)),
        ]);
        cambios.push({ id, tema, pixeles, nombre });
      }
    } catch (error) {
      errores.push(`${id}: ${error.message.split("\n")[0]}`);
    }
  }
  await contexto.close();
}
await Promise.all(
  Array.from({ length: Math.max(2, Math.min(8, cpus().length - 2)) }, trabajar),
);
await navegador.close();
for (const s of servidores) s.close();

cambios.sort((x, y) => x.nombre.localeCompare(y.nombre));
const html = (t) =>
  String(t).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const lista = (titulo, ids, de) =>
  ids.length
    ? `<h2>${titulo} (${ids.length})</h2><ul>${ids.map((id) => `<li>${html(de.get(id))}</li>`).join("")}</ul>`
    : "";
const resumen = `${total} historias comparadas en claro y oscuro · ${new Set(cambios.map((c) => c.id)).size} cambiaron · ${nuevas.length} nuevas · ${quitadas.length} quitadas · ${errores.length} errores`;
await writeFile(
  join(salida, "index.html"),
  `<!doctype html><html lang="es"><meta charset="utf-8"><title>Capturas</title>
<style>body{font:14px system-ui;margin:24px;color:#0f172a}figure{margin:0}section{border-top:1px solid #cbd5e1;padding:16px 0}
div{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}img{width:100%;border:1px solid #cbd5e1}</style>
<h1>Antes y después</h1><p>${resumen}</p>${lista("Nuevas", nuevas, nuevo.historias)}${lista("Quitadas", quitadas, viejo.historias)}
${errores.length ? `<h2>Errores</h2><pre>${html(errores.join("\n"))}</pre>` : ""}
${cambios
  .map(
    (c) =>
      `<section><h3>${html(nuevo.historias.get(c.id))} · ${c.tema === "dark" ? "oscuro" : "claro"} · ${c.pixeles} px</h3><div>${[
        ["antes", "Antes"],
        ["despues", "Después"],
        ["marca", "Qué cambió"],
      ]
        .map(
          ([s, t]) =>
            `<figure><figcaption>${t}</figcaption><img loading="lazy" src="${encodeURIComponent(`${c.nombre}.${s}.png`)}" alt=""></figure>`,
        )
        .join("")}</div></section>`,
  )
  .join("\n")}</html>`,
);

const grupos = new Map();
for (const c of cambios) {
  const componente = nuevo.historias.get(c.id).split(" / ")[0];
  grupos.set(componente, (grupos.get(componente) ?? new Set()).add(c.id));
}
const texto = [
  resumen,
  ...[...grupos].map(([g, ids]) => `- ${g}: ${ids.size}`),
  ...errores.map((e) => `- ERROR ${e}`),
].join("\n");
console.log(texto);
if (process.env.GITHUB_STEP_SUMMARY)
  await appendFile(
    process.env.GITHUB_STEP_SUMMARY,
    `### Capturas antes y después\n\n${texto}\n\nImágenes: artefacto \`capturas\` de esta ejecución (abre \`index.html\`).\n`,
  );
process.exit(errores.length ? 1 : 0);
