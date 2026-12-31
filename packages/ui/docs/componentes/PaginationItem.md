<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# PaginationItem

Un botón de Pagination (número, "…", anterior, siguiente, primera o última). Pagination
los arma sola; úsalo directo solo para armar una paginación a medida.

```tsx
import { PaginationItem } from "@rubenpazch/ui";
```

- **Usar cuando:** Listados paginados en el servidor (tablas, resultados de búsqueda).
- **Evitar cuando:** Pocas páginas que caben en una sola vista.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/navegación-pagination--docs>

Del mismo paquete: [Pagination](Pagination.md).

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
const [pagina, setPagina] = useState(1);
return (
  <Pagination
    page={pagina}
    count={8}
    onPageChange={setPagina}
    totalCount={230}
    pageSize={30}
  />
);
```

## Props

| Prop       | Tipo                                                                                                                                                                     | Req. | Por defecto | Descripción                                                                               |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---- | ----------- | ----------------------------------------------------------------------------------------- |
| `page`     | `number`                                                                                                                                                                 | sí   |             | Número de página.                                                                         |
| `type`     | `"page" \| "next" \| "previous" \| "first" \| "last" \| "start-ellipsis" \| "end-ellipsis"`                                                                              | sí   |             | Qué es el elemento: página, flecha o puntos suspensivos.                                  |
| `labels`   | `Partial<{ label: string; first: string; last: string; next: string; previous: string; page: string; summaryRange: string; summaryTotal: string; mobilePage: string; }>` |      |             | Textos (por defecto, los del idioma activo): `first`, `last`, `next`, `previous`, `page`. |
| `selected` | `boolean`                                                                                                                                                                |      | `false`     | Es la página actual.                                                                      |
| `shape`    | `"rounded" \| "circular"`                                                                                                                                                |      | `rounded`   | Forma de los botones.                                                                     |
| `size`     | `"small" \| "medium" \| "large" \| "sm" \| "md" \| "lg"`                                                                                                                 |      | `medium`    | Tamaño del botón.                                                                         |
| `variant`  | `"text" \| "outlined"`                                                                                                                                                   |      | `text`      | Aspecto: texto, borde o relleno.                                                          |

**Tipos de `@rubenpazch/pagination`**

- `PaginationShape` = `"rounded" | "circular"`
- `PaginationSize` = `"small" | "medium" | "large" | "sm" | "md" | "lg"`: Tamaño: sm, md, lg (estándar) o small, medium, large.
- `PaginationVariant` = `"text" | "outlined"`
- `PaginationItemType`: Datos de un botón de la paginación.
  - `page: number` — Página a la que lleva.
  - `type: "page" | "first" | "last" | "next" | "previous" | "start-ellipsis" | "end-ellipsis"` — Qué botón es: un número (`page`), un salto o los puntos suspensivos.
  - `selected: boolean` — Es la página actual.
  - `disabled: boolean`
  - `onClick: (event: React.MouseEvent<HTMLButtonElement>) => void` — Al hacer clic.
- `PaginationLabels`: Textos de `Pagination`. Claves: `label`, `first`, `last`, `next`, `previous`, `page`, `summaryRange`, `summaryTotal`, `mobilePage`.
