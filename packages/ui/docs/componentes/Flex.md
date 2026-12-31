<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# Flex

Contenedor flexible: alinea y distribuye a sus hijos en fila o en columna solo con props
(sin escribir CSS). Base de Stack (vertical) e Inline (horizontal).

```tsx
import { Flex } from "@rubenpazch/ui";
```

- **Usar cuando:** Ubicar y alinear bloques de una pantalla: apilar secciones (Stack), barras de botones o filtros (Inline + Spacer), centrar un login (Center minHeight="screen"), tableros y listas de tarjetas (Grid), el ancho de la página (Container).
- **Evitar cuando:** Para filas de campos de formulario usa FormRow y para el pie de botones FormActions; para la estructura con menú lateral y encabezado usa AppShell.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/maquetación-flex--docs>

Del mismo paquete: [Stack](Stack.md), [Inline](Inline.md), [Spacer](Spacer.md), [Grid](Grid.md), [GridItem](GridItem.md), [Center](Center.md), [Container](Container.md), [Divider](Divider.md).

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

| Prop        | Tipo                                                                                                               | Req. | Por defecto | Descripción                                                                                                                             |
| ----------- | ------------------------------------------------------------------------------------------------------------------ | ---- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `align`     | `"center" \| "start" \| "end" \| "stretch" \| "baseline" \| Partial<Record<LayoutBreakpoint, Align>>`              |      |             | Alineación en el eje cruzado: en una fila es la vertical, en una columna la horizontal.                                                 |
| `as`        | `keyof IntrinsicElements`                                                                                          |      | `div`       | Etiqueta HTML que se renderiza: `div` (por defecto), `section`, `ul`, `nav`, `header`…                                                  |
| `direction` | `"row" \| "column" \| "row-reverse" \| "column-reverse" \| Partial<Record<LayoutBreakpoint, Direction>>`           |      |             | Dirección de los hijos: `row` (horizontal) o `column` (vertical). Acepta valores por punto de quiebre: `{ base: "column", md: "row" }`. |
| `gap`       | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, Space>>`               |      |             | Espacio entre hijos (escala `--lb-space-*`: 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16).                                                        |
| `grow`      | `boolean`                                                                                                          |      | `false`     | Ocupa el espacio libre cuando está dentro de otro Flex/Stack/Inline.                                                                    |
| `hide`      | `boolean \| Partial<Record<LayoutBreakpoint, boolean>>`                                                            |      |             | Oculta el contenedor (útil por punto de quiebre: `hide={{ base: true, md: false }}`).                                                   |
| `inline`    | `boolean`                                                                                                          |      | `false`     | Se comporta como elemento en línea (`inline-flex`).                                                                                     |
| `justify`   | `"center" \| "start" \| "end" \| "between" \| "around" \| "evenly" \| Partial<Record<LayoutBreakpoint, Justify>>`  |      |             | Distribución en el eje principal: `start`, `center`, `end`, `between`, `around`, `evenly`.                                              |
| `padding`   | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, Space>>`               |      |             | Espacio interno en los cuatro lados (escala `--lb-space-*`).                                                                            |
| `paddingX`  | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, Space>>`               |      |             | Espacio interno a izquierda y derecha.                                                                                                  |
| `paddingY`  | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, Space>>`               |      |             | Espacio interno arriba y abajo.                                                                                                         |
| `ref`       | `null \| (instance: HTMLElement \| null) => void \| (() => VoidOrUndefinedOnly) \| RefObject<HTMLElement \| null>` |      |             | Referencia al elemento del DOM.                                                                                                         |
| `wrap`      | `boolean \| "wrap" \| "nowrap" \| "wrap-reverse" \| Partial<Record<LayoutBreakpoint, Wrap>>`                       |      |             | Permite que los hijos pasen a la siguiente línea. `true` = `wrap`.                                                                      |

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
