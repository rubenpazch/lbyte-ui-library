<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# PageHeader

Cabecera de página: migas, volver, título h1, subtítulo y acciones.

```tsx
import { PageHeader } from "@rubenpazch/ui";
```

- **Usar cuando:** Arriba de cada página del panel, dentro de AppShell.
- **Evitar cuando:** Títulos de secciones dentro de una página: usa un h2 o CardHeader.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/navegación-pageheader--docs>

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<PageHeader
  title="Clientes"
  breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Clientes" }]}
  actions={<Button variant="contained">Nuevo</Button>}
/>
```

## Props

| Prop            | Tipo                                                                                                | Req. | Por defecto | Descripción                                                                                                                                 |
| --------------- | --------------------------------------------------------------------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `title`         | `ReactNode`                                                                                         | sí   |             | Título de la página (se renderiza como h1).                                                                                                 |
| `actions`       | `ReactNode`                                                                                         |      |             | Acciones a la derecha (botones). En móvil pasan abajo.                                                                                      |
| `back`          | `{ label?: string \| undefined; href?: string \| undefined; onClick?: (() => void) \| undefined; }` |      |             | Enlace o acción "Volver".                                                                                                                   |
| `breadcrumbs`   | `Breadcrumb[]`                                                                                      |      |             | Migas de pan: Inicio / Convocatorias / Editar.                                                                                              |
| `children`      | `ReactNode`                                                                                         |      |             | Contenido extra bajo el título (filtros, pestañas).                                                                                         |
| `className`     | `string`                                                                                            |      |             | Clase extra.                                                                                                                                |
| `labels`        | `Partial<{ breadcrumbs: string; back: string; }>`                                                   |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`. |
| `linkComponent` | `ElementType<any, keyof IntrinsicElements>`                                                         |      | `a`         | Componente de enlace (p. ej. Link de Next.js). Por defecto <a>.                                                                             |
| `subtitle`      | `ReactNode`                                                                                         |      |             | Texto secundario bajo el título.                                                                                                            |

**Tipos de `@rubenpazch/page-header`**

- `Breadcrumb`: Una miga de `PageHeader`.
  - `label: React.ReactNode`
  - `href?: string` — Enlace; el último (página actual) normalmente no lo lleva.
