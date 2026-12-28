# Pagination

Generated component package.

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Paginación con variantes, tamaños y formas; incluye PaginationItem.

- **Usar cuando:** Listados paginados en el servidor (tablas, resultados de búsqueda).
- **Evitar cuando:** Pocas páginas que caben en una sola vista.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/pagination
```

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

## Pagination

Navegación entre páginas de una lista o tabla: anterior/siguiente, números con "…" y,
opcionalmente, primera/última. Controlada (`page` + `onPageChange`) o no (`defaultPage`).

| Prop                 | Tipo                                                           | Req. | Por defecto | Descripción                                                                                                                      |
| -------------------- | -------------------------------------------------------------- | ---- | ----------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `aria-label`         | `string`                                                       |      |             | Nombre accesible de la navegación (por defecto "Paginación").                                                                    |
| `boundaryCount`      | `number`                                                       |      | `1`         | Number of always visible pages at the beginning and end                                                                          |
| `compactOnMobile`    | `boolean`                                                      |      | `false`     | En pantallas angostas (< 640 px) oculta los números y muestra solo anterior/siguiente con el indicador "3 / 10".                 |
| `count`              | `number`                                                       |      | `1`         | Total number of pages                                                                                                            |
| `defaultPage`        | `number`                                                       |      | `1`         | Default page if uncontrolled                                                                                                     |
| `disabled`           | `boolean`                                                      |      | `false`     | If true, the component is disabled                                                                                               |
| `hideNextButton`     | `boolean`                                                      |      | `false`     | If true, hide the next-page button                                                                                               |
| `hidePrevButton`     | `boolean`                                                      |      | `false`     | If true, hide the previous-page button                                                                                           |
| `hideWhenSinglePage` | `boolean`                                                      |      | `false`     | No muestra nada cuando hay una sola página (o ninguna).                                                                          |
| `labels`             | `Partial<PaginationLabels>`                                    |      |             | Textos de la interfaz; por defecto en español.                                                                                   |
| `onChange`           | `(event: ChangeEvent<unknown, Element>, page: number) => void` |      |             | Al cambiar de página, estilo MUI: (evento, página). Se mantiene por compatibilidad.                                              |
| `onPageChange`       | `(page: number) => void`                                       |      |             | Al cambiar de página (recibe solo el número). Preferido sobre onChange.                                                          |
| `page`               | `number`                                                       |      |             | The current page (1-based)                                                                                                       |
| `pageSize`           | `number`                                                       |      |             | Registros por página, para calcular el rango del resumen.                                                                        |
| `renderItem`         | `(item: PaginationItemType) => ReactNode`                      |      |             | Custom render function for items                                                                                                 |
| `shape`              | `"rounded" \| "circular"`                                      |      | `rounded`   | The shape of the pagination items                                                                                                |
| `showFirstButton`    | `boolean`                                                      |      | `false`     | If true, show the first-page button                                                                                              |
| `showLastButton`     | `boolean`                                                      |      | `false`     | If true, show the last-page button                                                                                               |
| `siblingCount`       | `number`                                                       |      | `1`         | Number of always visible pages before and after the current page                                                                 |
| `size`               | `"small" \| "medium" \| "large" \| "sm" \| "md" \| "lg"`       |      | `medium`    | The size of the pagination component                                                                                             |
| `totalCount`         | `number`                                                       |      |             | Total de registros. Muestra un resumen junto a la paginación: "Mostrando 1–50 de 230" si se indica `pageSize`, o "230 en total". |
| `variant`            | `"text" \| "outlined"`                                         |      | `text`      | The variant to use                                                                                                               |

## PaginationItem

Un botón de Pagination (número, "…", anterior, siguiente, primera o última). Pagination
los arma sola; úsalo directo solo para armar una paginación a medida.

| Prop       | Tipo                                                                                                                                                                     | Req. | Por defecto | Descripción                                                                               |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---- | ----------- | ----------------------------------------------------------------------------------------- |
| `page`     | `number`                                                                                                                                                                 | sí   |             | The page number                                                                           |
| `type`     | `"page" \| "next" \| "previous" \| "first" \| "last" \| "start-ellipsis" \| "end-ellipsis"`                                                                              | sí   |             | The type of pagination item                                                               |
| `labels`   | `Partial<{ label: string; first: string; last: string; next: string; previous: string; page: string; summaryRange: string; summaryTotal: string; mobilePage: string; }>` |      |             | Textos (por defecto, los del idioma activo): `first`, `last`, `next`, `previous`, `page`. |
| `selected` | `boolean`                                                                                                                                                                |      | `false`     | If true, the item is selected/active                                                      |
| `shape`    | `"rounded" \| "circular"`                                                                                                                                                |      | `rounded`   | The shape of the pagination items                                                         |
| `size`     | `"small" \| "medium" \| "large" \| "sm" \| "md" \| "lg"`                                                                                                                 |      | `medium`    | The size of the component                                                                 |
| `variant`  | `"text" \| "outlined"`                                                                                                                                                   |      | `text`      | The variant to use                                                                        |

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

<!-- catalogo:fin -->
