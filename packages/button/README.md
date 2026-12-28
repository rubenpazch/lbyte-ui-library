# @rubenpazch/button

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Botón con variantes text/contained/outlined, colores, tamaños, estado de carga e iconos; puede renderizar un enlace (href).

- **Usar cuando:** Cualquier acción principal o secundaria: guardar, enviar, cancelar, navegar con apariencia de botón.
- **Evitar cuando:** Acciones de solo icono: usa IconButton.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/button
```

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<Inline gap={2}>
  <Button variant="contained" onClick={guardar}>
    Guardar
  </Button>
  <Button variant="outlined">Cancelar</Button>
</Inline>
```

## Button

Botón de acción con variantes (contained, outlined, text), colores y tamaños.
Muestra un spinner y se desactiva con `loading`; con `component="a"` y `href` es un enlace.
Para un botón solo con icono usa IconButton.

| Prop               | Tipo                                                                      | Req. | Por defecto | Descripción                                                                                                                                                |
| ------------------ | ------------------------------------------------------------------------- | ---- | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `color`            | `"primary" \| "secondary" \| "success" \| "error" \| "warning" \| "info"` |      |             | Button color theme                                                                                                                                         |
| `component`        | `"button" \| "a"`                                                         |      |             | Elemento que se dibuja: "button" (por defecto) o "a" para un enlace con aspecto de botón. Elemento que se dibuja: "a" para un enlace con aspecto de botón. |
| `disabled`         | `boolean`                                                                 |      |             | Disabled state                                                                                                                                             |
| `disableElevation` | `boolean`                                                                 |      |             | Disable elevation/shadow effects                                                                                                                           |
| `endIcon`          | `ReactNode`                                                               |      |             | Icon to display after text                                                                                                                                 |
| `fullWidth`        | `boolean`                                                                 |      |             | Whether the button should take full width                                                                                                                  |
| `href`             | `string`                                                                  |      |             | Solo con `component="a"`: destino del enlace. Destino del enlace (con `component="a"`).                                                                    |
| `loading`          | `boolean`                                                                 |      |             | Loading state with spinner                                                                                                                                 |
| `size`             | `"small" \| "medium" \| "large" \| "sm" \| "md" \| "lg"`                  |      |             | Tamaño: sm, md (por defecto) o lg; también small, medium, large.                                                                                           |
| `startIcon`        | `ReactNode`                                                               |      |             | Icon to display before text                                                                                                                                |
| `variant`          | `"text" \| "contained" \| "outlined"`                                     |      |             | Button variant style                                                                                                                                       |

**Tipos de `@rubenpazch/button`**

- `ButtonVariant` = `"text" | "contained" | "outlined"`
- `ButtonColor` = `"primary" | "secondary" | "success" | "error" | "warning" | "info"`
- `ButtonSize` = `"small" | "medium" | "large"`
- `ButtonSizeProp` = `ButtonSize | "sm" | "md" | "lg"`: Tamaño aceptado en la prop: sm/md/lg (estándar) o small/medium/large.

<!-- catalogo:fin -->
