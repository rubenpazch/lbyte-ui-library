<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# Grid

Grilla de columnas: fija (`columns`) o automática (`minItemWidth`). Para tableros, listas de
tarjetas y formularios de varias columnas.

```tsx
import { Grid } from "@rubenpazch/ui";
```

- **Usar cuando:** Ubicar y alinear bloques de una pantalla: apilar secciones (Stack), barras de botones o filtros (Inline + Spacer), centrar un login (Center minHeight="screen"), tableros y listas de tarjetas (Grid), el ancho de la página (Container).
- **Evitar cuando:** Para filas de campos de formulario usa FormRow y para el pie de botones FormActions; para la estructura con menú lateral y encabezado usa AppShell.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/maquetación-flex--docs>

Del mismo paquete: [Flex](Flex.md), [Stack](Stack.md), [Inline](Inline.md), [Spacer](Spacer.md), [GridItem](GridItem.md), [Center](Center.md), [Container](Container.md), [Divider](Divider.md).

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<Stack gap={6}>
  <Inline>
    <Heading level={1}>Clientes</Heading>
    <Spacer />
    <Button variant="contained">Nuevo</Button>
  </Inline>
  {contenido}
</Stack>
```

## Props

| Prop           | Tipo                                                                                                                        | Req. | Por defecto | Descripción                                                                                                                                 |
| -------------- | --------------------------------------------------------------------------------------------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `align`        | `"center" \| "start" \| "end" \| "stretch" \| "baseline" \| Partial<Record<LayoutBreakpoint, Align>>`                       |      |             | Alineación vertical del contenido de cada celda.                                                                                            |
| `as`           | `keyof IntrinsicElements`                                                                                                   |      | `div`       | Etiqueta HTML que se renderiza (`div` por defecto; `ul` para listas de tarjetas).                                                           |
| `autoMode`     | `"fill" \| "fit"`                                                                                                           |      | `fill`      | Con `minItemWidth`: `fill` deja huecos vacíos al final; `fit` estira las celdas para llenar la fila.                                        |
| `columns`      | `1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 7 \| 9 \| 11 \| Partial<Record<LayoutBreakpoint, GridColumns>>`             |      |             | Número de columnas iguales (1 a 12). Por punto de quiebre: `{ base: 1, md: 2, lg: 4 }`.                                                     |
| `gap`          | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, Space>>`                        |      | `4`         | Espacio entre celdas. Por defecto 4.                                                                                                        |
| `hide`         | `boolean \| Partial<Record<LayoutBreakpoint, boolean>>`                                                                     |      |             | Oculta la grilla (útil por punto de quiebre).                                                                                               |
| `justifyItems` | `"center" \| "start" \| "end" \| "stretch" \| Partial<Record<LayoutBreakpoint, "center" \| "start" \| "end" \| "stretch">>` |      |             | Alineación horizontal del contenido de cada celda.                                                                                          |
| `minItemWidth` | `string`                                                                                                                    |      |             | Ancho mínimo de cada celda (`"16rem"`, `"240px"`): crea tantas columnas como quepan, sin puntos de quiebre. Si se usa, `columns` se ignora. |
| `padding`      | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, Space>>`                        |      |             | Espacio interno en los cuatro lados (escala `--lb-space-*`).                                                                                |
| `paddingX`     | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, Space>>`                        |      |             | Espacio interno a izquierda y derecha.                                                                                                      |
| `paddingY`     | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, Space>>`                        |      |             | Espacio interno arriba y abajo.                                                                                                             |
| `ref`          | `null \| (instance: HTMLElement \| null) => void \| (() => VoidOrUndefinedOnly) \| RefObject<HTMLElement \| null>`          |      |             | Referencia al elemento del DOM.                                                                                                             |

**Tipos de `@rubenpazch/layout`**

- `GridColumns` = `1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12`
- `ContainerSize` = `"sm" | "md" | "lg" | "xl" | "2xl" | "full"`
- `Responsive` = `T | Partial<Record<LayoutBreakpoint, T>>`: Un valor fijo o un valor por punto de quiebre (mobile first): `gap={4}` o `gap={{ base: 2, md: 6 }}`.
- `LayoutBreakpoint` = `"base" | "sm" | "md" | "lg" | "xl"`: Puntos de quiebre (ancho mínimo): sm 640px, md 768px, lg 1024px, xl 1280px.
- `Space` = `0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16`: Escala de espacios: corresponde a los tokens `--lb-space-*`.
- `Align` = `"start" | "center" | "end" | "stretch" | "baseline"`: Alineación en el eje cruzado (vertical en una fila, horizontal en una columna).
- `Justify` = `"start" | "center" | "end" | "between" | "around" | "evenly"`: Distribución en el eje principal.
- `Direction` = `"row" | "column" | "row-reverse" | "column-reverse"`
- `LayoutElement` = `keyof React.JSX.IntrinsicElements`: Etiqueta HTML que se renderiza (`div` por defecto).
- `PaddingProps`: Espaciado interno, común a todos los contenedores de maquetación.
  - `padding?: Responsive<Space>` — Espacio interno en los cuatro lados (escala `--lb-space-*`).
  - `paddingX?: Responsive<Space>` — Espacio interno a izquierda y derecha.
  - `paddingY?: Responsive<Space>` — Espacio interno arriba y abajo.
