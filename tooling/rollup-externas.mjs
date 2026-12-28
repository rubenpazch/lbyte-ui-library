import { readFileSync } from "node:fs";
import path from "node:path";

/**
 * `external` de Rollup para un paquete: React y todo lo que declara en `dependencies` (incluidos
 * otros @rubenpazch/*) se importa, no se copia dentro del paquete.
 *
 * Con una lista escrita a mano se olvidaban paquetes y quedaban copias de Button, Select o los
 * iconos dentro de otros: pesaban doble y sus estilos viejos pisaban a los nuevos en las apps.
 */
const { dependencies = {} } = JSON.parse(
  readFileSync(path.resolve("./package.json"), "utf8"),
);
const deps = Object.keys(dependencies);

export const externas = (id) =>
  /^react(-dom)?(\/|$)/.test(id) ||
  deps.some((d) => id === d || id.startsWith(`${d}/`));
