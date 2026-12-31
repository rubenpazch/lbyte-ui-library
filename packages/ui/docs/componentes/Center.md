<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# Center

Centra a sus hijos en horizontal, en vertical o en ambos ejes (p. ej. una tarjeta de login en
medio de la pantalla). Los hijos se apilan en columna.

```tsx
import { Center } from "@rubenpazch/ui";
```

- **Usar cuando:** Ubicar y alinear bloques de una pantalla: apilar secciones (Stack), barras de botones o filtros (Inline + Spacer), centrar un login (Center minHeight="screen"), tableros y listas de tarjetas (Grid), el ancho de la página (Container).
- **Evitar cuando:** Para filas de campos de formulario usa FormRow y para el pie de botones FormActions; para la estructura con menú lateral y encabezado usa AppShell.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/maquetación-flex--docs>

Del mismo paquete: [Flex](Flex.md), [Stack](Stack.md), [Inline](Inline.md), [Spacer](Spacer.md), [Grid](Grid.md), [GridItem](GridItem.md), [Container](Container.md), [Divider](Divider.md).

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

| Prop         | Tipo                                                                                                               | Req. | Por defecto | Descripción                                                                                                                                  |
| ------------ | ------------------------------------------------------------------------------------------------------------------ | ---- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `as`         | `keyof IntrinsicElements`                                                                                          |      | `div`       | Etiqueta HTML que se renderiza (`div` por defecto; `main` para una pantalla completa).                                                       |
| `axis`       | `"both" \| "horizontal" \| "vertical"`                                                                             |      | `both`      | En qué eje centra: `both` (por defecto), `horizontal` o `vertical`.                                                                          |
| `centerText` | `boolean`                                                                                                          |      | `false`     | Centra también el texto.                                                                                                                     |
| `gap`        | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, Space>>`               |      |             | Espacio entre hijos (se apilan en vertical).                                                                                                 |
| `minHeight`  | `string`                                                                                                           |      |             | Alto mínimo, para que el centrado vertical tenga espacio: `screen` (alto de la ventana), `full` (alto del padre) o un valor CSS (`"20rem"`). |
| `padding`    | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, Space>>`               |      |             | Espacio interno en los cuatro lados (escala `--lb-space-*`).                                                                                 |
| `paddingX`   | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, Space>>`               |      |             | Espacio interno a izquierda y derecha.                                                                                                       |
| `paddingY`   | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, Space>>`               |      |             | Espacio interno arriba y abajo.                                                                                                              |
| `ref`        | `null \| (instance: HTMLElement \| null) => void \| (() => VoidOrUndefinedOnly) \| RefObject<HTMLElement \| null>` |      |             | Referencia al elemento del DOM.                                                                                                              |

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
