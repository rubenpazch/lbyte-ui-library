#!/usr/bin/env node
/**
 * Comprueba, ANTES de publicar el primero, que npm dejará publicar todos los paquetes con versión
 * nueva. Sin esto, un paquete sin Trusted Publisher corta la publicación a la mitad.
 *
 *   node scripts/permisos-publicacion.mjs           # falla si falta alguno (lo usa `pnpm release`)
 *   node scripts/permisos-publicacion.mjs --aviso   # revisa todos y solo avisa
 *
 * Pide a npm la misma credencial temporal que usa `npm publish` y la descarta: no publica nada.
 * Solo funciona en GitHub Actions con `id-token: write`; fuera de ahí, o con token, no hace nada.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const REGISTRO = "https://registry.npmjs.org";
const soloAviso = process.argv.includes("--aviso");
const {
  ACTIONS_ID_TOKEN_REQUEST_URL: url,
  ACTIONS_ID_TOKEN_REQUEST_TOKEN: clave,
  NPM_TOKEN,
} = process.env;

if (NPM_TOKEN || !url || !clave) {
  console.log(
    "Permisos de npm: no se publica por OIDC aquí, no hay qué revisar.",
  );
  process.exit(0);
}

const pedir = (destino, opciones = {}) =>
  fetch(destino, { signal: AbortSignal.timeout(20_000), ...opciones });
const ruta = (nombre) => nombre.replace("/", "%2f");

async function identidad() {
  const destino = new URL(url);
  destino.searchParams.set("audience", "npm:registry.npmjs.org");
  const r = await pedir(destino, {
    headers: { Authorization: `Bearer ${clave}` },
  });
  if (!r.ok) throw new Error(`GitHub no dio la identidad (${r.status})`);
  return (await r.json()).value;
}

/** Devuelve el problema del paquete, o null si se puede publicar (o no hay nada que publicar). */
async function revisar({ name, version }) {
  const datos = await pedir(`${REGISTRO}/${ruta(name)}`, {
    headers: { Accept: "application/vnd.npm.install-v1+json" },
  });
  if (datos.status === 404)
    return "no existe en npm: publícalo una vez a mano (docs/PUBLICAR.md)";
  if (!datos.ok) return `npm respondió ${datos.status} al consultarlo`;
  if (!soloAviso && (await datos.json()).versions?.[version]) return null;
  const permiso = await pedir(
    `${REGISTRO}/-/npm/v1/oidc/token/exchange/package/${ruta(name)}`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${await identidad()}` },
    },
  );
  return permiso.ok ? null : `sin Trusted Publisher (${permiso.status})`;
}

const paquetes = fs
  .readdirSync(path.join(RAIZ, "packages"))
  .map((d) => path.join(RAIZ, "packages", d, "package.json"))
  .filter((f) => fs.existsSync(f))
  .map((f) => JSON.parse(fs.readFileSync(f, "utf8")))
  .filter((p) => !p.private);

const problemas = [];
const cola = [...paquetes];
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let p = cola.shift(); p; p = cola.shift()) {
      const problema = await revisar(p).catch((e) => e.message);
      if (problema) problemas.push(`${p.name}: ${problema}`);
    }
  }),
);

if (!problemas.length) {
  console.log(
    `Permisos de npm: ${paquetes.length} paquetes revisados, todo bien.`,
  );
  process.exit(0);
}
const arreglo =
  "Arréglalo con `npm login --auth-type=web` y `pnpm trusted-publishing`, y relanza el Release.";
for (const p of problemas.sort())
  console.log(`::${soloAviso ? "warning" : "error"}::${p}`);
console.log(
  soloAviso
    ? `No integres "chore: version packages" todavía. ${arreglo}`
    : `No se publicó ningún paquete. ${arreglo}`,
);
process.exit(soloAviso ? 0 : 1);
