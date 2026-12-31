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
| `boundaryCount`      | `number`                                                       |      | `1`         | Páginas siempre visibles al inicio y al final.                                                                                   |
| `compactOnMobile`    | `boolean`                                                      |      | `false`     | En pantallas angostas (< 640 px) oculta los números y muestra solo anterior/siguiente con el indicador "3 / 10".                 |
| `count`              | `number`                                                       |      | `1`         | Total de páginas.                                                                                                                |
| `defaultPage`        | `number`                                                       |      | `1`         | Página inicial si no se controla con `page`.                                                                                     |
| `disabled`           | `boolean`                                                      |      | `false`     | Deshabilita la paginación.                                                                                                       |
| `hideNextButton`     | `boolean`                                                      |      | `false`     | Oculta el botón de página siguiente.                                                                                             |
| `hidePrevButton`     | `boolean`                                                      |      | `false`     | Oculta el botón de página anterior.                                                                                              |
| `hideWhenSinglePage` | `boolean`                                                      |      | `false`     | No muestra nada cuando hay una sola página (o ninguna).                                                                          |
| `labels`             | `Partial<PaginationLabels>`                                    |      |             | Textos de la interfaz; por defecto en español.                                                                                   |
| `onChange`           | `(event: ChangeEvent<unknown, Element>, page: number) => void` |      |             | Al cambiar de página, estilo MUI: (evento, página). Se mantiene por compatibilidad.                                              |
| `onPageChange`       | `(page: number) => void`                                       |      |             | Al cambiar de página (recibe solo el número). Preferido sobre onChange.                                                          |
| `page`               | `number`                                                       |      |             | Página actual (empieza en 1).                                                                                                    |
| `pageSize`           | `number`                                                       |      |             | Registros por página, para calcular el rango del resumen.                                                                        |
| `renderItem`         | `(item: PaginationItemType) => ReactNode`                      |      |             | Dibuja cada elemento a tu manera.                                                                                                |
| `shape`              | `"rounded" \| "circular"`                                      |      | `rounded`   | Forma de los botones.                                                                                                            |
| `showFirstButton`    | `boolean`                                                      |      | `false`     | Muestra el botón de primera página.                                                                                              |
| `showLastButton`     | `boolean`                                                      |      | `false`     | Muestra el botón de última página.                                                                                               |
| `siblingCount`       | `number`                                                       |      | `1`         | Páginas visibles a cada lado de la actual.                                                                                       |
| `size`               | `"small" \| "medium" \| "large" \| "sm" \| "md" \| "lg"`       |      | `medium`    | Tamaño de los botones.                                                                                                           |
| `totalCount`         | `number`                                                       |      |             | Total de registros. Muestra un resumen junto a la paginación: "Mostrando 1–50 de 230" si se indica `pageSize`, o "230 en total". |
| `variant`            | `"text" \| "outlined"`                                         |      | `text`      | Aspecto: texto, borde o relleno.                                                                                                 |

## PaginationItem

Un botón de Pagination (número, "…", anterior, siguiente, primera o última). Pagination
los arma sola; úsalo directo solo para armar una paginación a medida.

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

<!-- catalogo:fin -->
