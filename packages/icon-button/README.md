# IconButton

Generated component package.

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Botón de solo icono con variantes, formas, tooltip y etiqueta accesible.

- **Usar cuando:** Acciones compactas en tablas, barras de herramientas o tarjetas (editar, borrar, cerrar).
- **Evitar cuando:** Acciones principales con texto: usa Button.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/icon-button
```

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<IconButton
  icon={<TrashIcon />}
  aria-label="Eliminar cliente"
  tooltip="Eliminar"
  variant="danger"
  quiet
/>
```

## IconButton

Botón con icono, solo o con texto. Solo con icono necesita `aria-label` o `tooltip` (y conviene un
`tooltip`). Para un botón de texto con icono opcional, Button suele ser mejor opción.

| Prop               | Tipo                                                                                                                    | Req. | Por defecto | Descripción                                                                                                                                              |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------- | ---- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `icon`             | `ReactNode`                                                                                                             | sí   |             | El icono (p. ej. `<TrashIcon />` de @rubenpazch /icons).                                                                                                 |
| `children`         | `ReactNode`                                                                                                             |      |             | Texto visible junto al icono; tiene prioridad sobre `label`.                                                                                             |
| `filled`           | `boolean`                                                                                                               |      | `false`     | Fondo lleno del color de `variant`; por defecto es contorno.                                                                                             |
| `focusStyleType`   | `"filled" \| "outline" \| "underline"`                                                                                  |      | `filled`    | Cómo se marca el foco del teclado: filled (anillo, por defecto), outline o underline.                                                                    |
| `focusTriggerType` | `"self" \| "sibling" \| "parent" \| "grandparent"`                                                                      |      | `self`      | Solo pone `data-focus-trigger` en el botón, para estilos de la app (p. ej. resaltar el contenedor). La librería no le da estilo.                         |
| `iconPosition`     | `"start" \| "end"`                                                                                                      |      | `start`     | Con texto: el icono va antes (start, por defecto) o después (end) del texto.                                                                             |
| `inverted`         | `boolean`                                                                                                               |      | `false`     | Invierte `filled`: el contorno pasa a lleno y viceversa.                                                                                                 |
| `label`            | `ReactNode`                                                                                                             |      |             | Texto visible junto al icono (igual que `children`). Sin texto, el botón es solo icono y necesita `aria-label`.                                          |
| `labelPosition`    | `"start" \| "end" \| "top" \| "bottom"`                                                                                 |      |             | Lado del texto respecto al icono: end (derecha), start (izquierda), top (encima) o bottom (debajo). Si no se pasa, lo decide `iconPosition`.             |
| `linkStyle`        | `boolean`                                                                                                               |      | `false`     | Aspecto de enlace: subraya al pasar el ratón.                                                                                                            |
| `quiet`            | `boolean`                                                                                                               |      | `false`     | Sin fondo ni borde, solo el icono en color (acciones secundarias en tablas y tarjetas).                                                                  |
| `shape`            | `"rounded" \| "square"`                                                                                                 |      | `rounded`   | Forma del botón solo con icono: rounded (círculo, por defecto) o square. Con texto no aplica.                                                            |
| `size`             | `"small" \| "medium" \| "large" \| "sm" \| "md" \| "lg"`                                                                |      | `medium`    | Tamaño: sm/small, md/medium (por defecto) o lg/large.                                                                                                    |
| `tooltip`          | `ReactNode`                                                                                                             |      |             | Texto que aparece al pasar el ratón o enfocar el botón. Si es texto y el botón es solo icono, también es su nombre accesible cuando no hay `aria-label`. |
| `tooltipPosition`  | `"top" \| "bottom" \| "left" \| "right"`                                                                                |      | `top`       | Lado del tooltip: top (por defecto), bottom, left o right.                                                                                               |
| `variant`          | `"default" \| "secondary" \| "black" \| "gradient-green" \| "solid-green" \| "blue" \| "pink" \| "warning" \| "danger"` |      | `default`   | Color: default (primario), secondary, black, gradient-green, solid-green, blue, pink, warning o danger.                                                  |

**Tipos de `@rubenpazch/icon-button`**

- `IconButtonVariant` = `"default" | "secondary" | "black" | "gradient-green" | "solid-green" | "blue" | "pink" | "warning" | "danger"`
- `IconButtonSize` = `"small" | "medium" | "large" | "sm" | "md" | "lg"`: Tamaño: sm o md (estándar); también small o medium.
- `IconButtonShape` = `"rounded" | "square"`
- `IconButtonFocusStyle` = `"filled" | "outline" | "underline"`
- `IconButtonFocusTrigger` = `"self" | "sibling" | "parent" | "grandparent"`
- `IconPosition` = `"start" | "end"`
- `LabelPosition` = `"start" | "end" | "top" | "bottom"`
- `TooltipPosition` = `"top" | "bottom" | "left" | "right"`

<!-- catalogo:fin -->
