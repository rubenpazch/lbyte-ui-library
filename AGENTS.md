# Instrucciones para agentes — lbyte-ui-library

Monorepo de la librería de componentes de Lbyte (pnpm + Turborepo + Rollup + Changesets).
Las apps la consumen como **un solo paquete: `@rubenpazch/ui`**.

- ¿Vas a **usar** la librería en una app? Lee [packages/ui/AGENTS.md](packages/ui/AGENTS.md).
- ¿Vas a **agregar o cambiar** un componente? Sigue este archivo.

## Mapa

```
packages/<nombre>/      un paquete npm por componente (@rubenpazch/<nombre>)
  src/<Comp>.tsx        componente + tipos (JSDoc en cada prop)
  src/<Comp>.module.css estilos con CSS Modules, solo tokens --lb-*
  src/<Comp>.stories.tsx historias de Storybook
  src/<Comp>.test.tsx   pruebas (Jest + Testing Library)
  package.json          incluye el bloque "lbyte" (categoría y uso) para el catálogo
packages/tokens/        tokens de diseño (tokens.css, base.css, tailwind.css generado)
packages/shared/        utilidades internas (classList, tipos)
packages/ui/            paquete paraguas @rubenpazch/ui (index y docs GENERADOS)
apps/storybook/         Storybook de toda la librería
scripts/catalogo.mjs    genera el índice de ui, el catálogo, los README y el puente Tailwind
scripts/generate-package.js  crea un paquete nuevo con todo lo necesario
scripts/textos-check.mjs     pnpm textos:check: falla si un componente tiene texto escrito en el código
docs/                   documentación interna (no se publica en npm)
```

## Documentación interna (`docs/`)

| Documento                                                      | De qué trata                                                                                                                                     |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| [docs/temas-y-accesibilidad.md](docs/temas-y-accesibilidad.md) | Claro, oscuro y alto contraste; qué se mide en el navegador y cómo corregirlo                                                                    |
| [docs/PUBLICAR.md](docs/PUBLICAR.md)                           | Cómo se publica en npm                                                                                                                           |
| [docs/textos-e-idiomas.md](docs/textos-e-idiomas.md)           | Textos fijos e idiomas: problemas, medición con `textos:check`, propuesta del proveedor `es`/`en` y su estado                                    |
| [docs/mejoras-desde-optica.md](docs/mejoras-desde-optica.md)   | Qué se trajo de optica en 0.16.0 (ImageUpload, InfoRow, Select, Pagination, ImageViewer, PhoneInput), qué no y por qué, y los obsoletos de salud |

Antes de cambiar un componente, revisa si alguno de estos documentos lo menciona.

## Agregar un componente

```bash
pnpm generate-package <nombre-en-kebab>      # p. ej. pnpm generate-package data-table
pnpm install
```

Luego, en `packages/<nombre>/`:

1. `src/<Comp>.tsx`: implementación. **Documenta cada prop con `/** … */`** y el componente con
   un comentario arriba: de ahí sale el catálogo que leen las apps. Exporta el componente como
   `default` (se publicará con el nombre del archivo) y exporta sus tipos (`<Comp>Props`…).
2. `src/<Comp>.module.css`: solo tokens (`var(--lb-color-*)`, `var(--lb-space-*)`,
   `var(--lb-radius-*)`…). Nada de hex, px sueltos ni clases de Tailwind.
3. Historias de cada variante y estado; pruebas de comportamiento y accesibilidad.
4. `package.json` → bloque `lbyte`:
   - `categoria`: `maquetacion`, `acciones`, `formularios`, `navegacion`, `retroalimentacion`, `presentacion`,
     `datos`, `iconos`, `salud` o `base`.
   - `resumen`, `usarCuando`, `evitarCuando` (en español; en `evitarCuando` nombra la alternativa).
5. `packages/ui/AGENTS.md` → una fila en "Qué usar para cada cosa": es lo primero que lee un agente
   en una app, y `catalogo:check` falla si no nombra el componente.
6. `pnpm catalogo` — lo agrega a `@rubenpazch/ui`, a `packages/ui/docs/` y a su README.
7. `pnpm test && pnpm build`.
8. `pnpm changeset` — `minor` para el paquete nuevo **y** para `@rubenpazch/ui`.

## Cambiar un componente

- Cambios de props → actualiza JSDoc, historias y pruebas, y corre `pnpm catalogo`.
- Cambio que rompe compatibilidad → `major` en el changeset y explica la migración.
- Un nombre exportado no se puede repetir entre paquetes (el catálogo falla si pasa).

## Reglas

- **Ningún texto en el JSX ni en el código del componente.** Todo texto que se ve o se anuncia
  (`aria-label`, `title`, `placeholder`, mensajes) vive en los diccionarios
  `packages/shared/src/i18n/es.ts` y `en.ts` (una sección por componente; TypeScript exige las
  mismas claves en los dos) y se lee con `useUiMessages("<seccion>", labels)`.
- Cada componente con textos acepta `labels?: Partial<UiMessages["<seccion>"]>`. Los textos con
  datos usan marcadores `{nombre}` y `formatMessage`. Números, fechas y orden alfabético usan
  `useUiLocale().intlLocale`, nunca un `"es-PE"` escrito a mano.
- `pnpm textos:check` corre en el CI y falla si queda un texto escrito en el código. Si una línea de
  verdad no es para el usuario (un error para quien programa), márcala con `// textos:permitido`.
  Detalle: [docs/textos-e-idiomas.md](docs/textos-e-idiomas.md).
- **Colores por su papel, no por su tono**, para que sirvan en los cuatro temas: texto sobre un fondo suave
  → `-strong`; bordes → `-accent`/`-border`; relleno → `--lb-color-<estado>` con su `-foreground`.
  Nunca `white`, `black` ni opacidad para apagar texto. `pnpm auditoria` lo mide en el navegador.
- Todo lo que se toca mide al menos 24 px.
- Paquete nuevo: agrega su ejemplo en `packages/ui/ejemplos/ejemplos.tsx`; `catalogo:check` lo exige.
- Accesibilidad: roles y `aria-*`, foco visible (`--lb-color-ring`), navegable con teclado.
- Sin dependencias nuevas sin necesidad: cada una la instalan todas las apps.
- No edites a mano lo generado: `packages/ui/src/index.ts`, `packages/ui/docs/*`,
  `packages/tokens/src/tailwind.css` ni la sección entre `<!-- catalogo:inicio -->` y
  `<!-- catalogo:fin -->` de los README.
- `pnpm catalogo:check` corre en el CI: falla si olvidaste `pnpm catalogo` o el bloque `lbyte`,
  si un componente no tiene comentario `/** … */` o si una prop no tiene JSDoc. Solo se libran las
  props que se entienden por el nombre (`className`, `id`, `name`, `disabled`, `label`, `hint`,
  `error`…: lista `PROPS_OBVIAS` en `scripts/catalogo.mjs`) y las de un componente `@deprecated`,
  que solo necesita decir que es obsoleto y qué usar en su lugar. También exige JSDoc en las
  funciones y hooks exportados y en los tipos que arma la app (`DataTableColumn`, `TreeNode`…), con
  cada campo; en los `…Labels` y en las uniones de valores basta el nombre.

## Publicación

Changesets: al integrar en `main`, el workflow abre (o actualiza) el PR "chore: version packages";
al integrar ese PR se publica en npm. Nunca publiques a mano.
