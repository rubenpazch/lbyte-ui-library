# Lbyte UI Library - Monorepo

Librería de componentes React de Lbyte. Monorepo con **pnpm workspaces**, **Turborepo**, **Rollup**,
**Storybook** y **Changesets**. Cada componente se publica como paquete npm (`@rubenpazch/<nombre>`)
y todos juntos en **`@rubenpazch/ui`**, que es lo que instalan las apps.

## Usar en una app

```bash
npm install @rubenpazch/ui
```

```css
/* en el CSS global de la app (app/globals.css) */
@import "@rubenpazch/ui/tokens.css";
@import "@rubenpazch/ui/reset.css";
@import "@rubenpazch/ui/base.css";
```

```tsx
import { Button, TextInput, CheckIcon } from "@rubenpazch/ui";

<Button variant="contained" startIcon={<CheckIcon size="sm" />}>
  Guardar
</Button>;
```

**Idioma.** Sin configurar nada, los textos están en castellano y los números y fechas con
formato peruano. Para inglés, envuelve la app una vez (cambia textos, `aria-label`, calendario,
países y formatos de todos los componentes):

```tsx
import { UiLocaleProvider } from "@rubenpazch/ui";

<UiLocaleProvider locale="en">
  <App />
</UiLocaleProvider>;
```

Un texto puntual se cambia con la prop `labels` del componente. Detalle en
[packages/ui/AGENTS.md](packages/ui/AGENTS.md) ("Textos e idioma") y
[docs/textos-e-idiomas.md](docs/textos-e-idiomas.md).

- **Catálogo** de componentes, cuándo usar cada uno y sus props:
  [packages/ui/docs/COMPONENTES.md](packages/ui/docs/COMPONENTES.md) (generado).
- **Reglas de uso** (Next.js, estilos con tokens, textos e idioma, qué hacer si falta un componente):
  [packages/ui/AGENTS.md](packages/ui/AGENTS.md). Viaja dentro del paquete npm, así que cada app
  (y cualquier agente de IA que trabaje en ella) lo tiene en `node_modules/@rubenpazch/ui/`.

## Estructura

```
packages/<componente>/   un paquete por componente (src, estilos, historias, pruebas)
packages/tokens/         tokens de diseño --lb-* (tokens.css, reset.css, base.css)
packages/shared/         utilidades internas + idioma (UiLocaleProvider, diccionarios src/i18n/es.ts y en.ts)
packages/ui/             @rubenpazch/ui: reexporta todo + documentación (generado)
apps/storybook/          Storybook de toda la librería (selector de idioma en la barra)
tooling/                 configuración compartida de TypeScript y ESLint
scripts/                 generate-package.js (paquete nuevo), catalogo.mjs (catálogo e índice),
                         textos-check.mjs (pnpm textos:check: ningún texto escrito en un componente)
docs/                    documentación interna: idiomas, mejoras traídas de optica, publicación
```

La documentación interna (`docs/`) tiene su índice en [AGENTS.md](AGENTS.md#documentación-interna-docs).

## Desarrollo

Requisitos: **Node.js 24** (`.nvmrc`) y **pnpm 10**.

```bash
pnpm install
pnpm build              # todos los paquetes (Turborepo + Rollup)
pnpm test               # Jest en todos los paquetes
pnpm storybook          # http://localhost:6006
pnpm catalogo           # regenera @rubenpazch/ui, el catálogo y los README
pnpm catalogo:check     # lo que corre el CI: falla si el catálogo está desactualizado
```

**Agregar o cambiar un componente:** ver [AGENTS.md](AGENTS.md) (`pnpm generate-package <nombre>`,
bloque `lbyte` en su `package.json`, `pnpm catalogo`, `pnpm changeset`).

## Storybook

Publicado en **https://ui.lbyte.pe**. Se actualiza solo cuando `release.yml` publica una versión
nueva en npm (o a mano: Actions → "Storybook (ui.lbyte.pe)" → Run workflow). Configuración del
servidor en el encabezado de `.github/workflows/storybook.yml` (Environment `storybook`).

## Publicación

Con Changesets y GitHub Actions (`release.yml`): al integrar en `main` se abre el PR
"chore: version packages"; al integrar ese PR se publica en npm. Ver [RELEASE.md](RELEASE.md).

## Stack

React 19 · TypeScript 6 · CSS Modules + tokens · Rollup · Turborepo · pnpm · Storybook ·
Jest + Testing Library · Changesets.

## Licencia

MIT © Ruben Paz Chuspe
