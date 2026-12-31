<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# Chip

Etiqueta compacta: un estado, un filtro o un valor elegido. Puede ser clicable (`clickable`,
`selected` para alternar) y eliminable (`onDelete` muestra el botón ×).

```tsx
import { Chip } from "@rubenpazch/ui";
```

- **Usar cuando:** Estados, etiquetas, filtros activos o valores seleccionados que se pueden quitar.
- **Evitar cuando:** Acciones principales: usa Button.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/presentación-chip--docs>

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<Chip
  label="Ciudad: Cusco"
  color="primary"
  variant="soft"
  onDelete={() => abrir("ciudad")}
/>
```

## Props

| Prop              | Tipo                                                                    | Req. | Por defecto | Descripción                                                                                                                                 |
| ----------------- | ----------------------------------------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `avatar`          | `ReactNode`                                                             |      |             | Avatar u otro elemento al inicio.                                                                                                           |
| `clickable`       | `boolean`                                                               |      | `false`     | El chip se puede pulsar, como un botón.                                                                                                     |
| `color`           | `"default" \| "primary" \| "success" \| "warning" \| "error" \| "info"` |      | `default`   | Color del chip.                                                                                                                             |
| `component`       | `ElementType<any, keyof IntrinsicElements>`                             |      |             | Elemento o componente raíz.                                                                                                                 |
| `deleteAriaLabel` | `string`                                                                |      |             | Texto accesible del botón de quitar. @deprecated Usa `labels.delete`.                                                                       |
| `deleteIcon`      | `ReactNode`                                                             |      |             | Custom delete icon element                                                                                                                  |
| `disabled`        | `boolean`                                                               |      | `false`     | Disabled state                                                                                                                              |
| `icon`            | `ReactNode`                                                             |      |             | Icono antes del texto.                                                                                                                      |
| `label`           | `ReactNode`                                                             |      |             | Contenido del chip.                                                                                                                         |
| `labels`          | `Partial<{ delete: string; }>`                                          |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`. |
| `onDelete`        | `(event: MouseEvent<HTMLButtonElement, MouseEvent>) => void`            |      |             | Se llama al pulsar el botón de quitar; si se pasa, el botón aparece.                                                                        |
| `selected`        | `boolean`                                                               |      | `false`     | Marca el chip como elegido.                                                                                                                 |
| `size`            | `"sm" \| "md"`                                                          |      | `md`        | Chip size                                                                                                                                   |
| `variant`         | `"filled" \| "outlined" \| "soft"`                                      |      | `filled`    | Aspecto: relleno, borde o tono suave.                                                                                                       |

**Tipos de `@rubenpazch/chip`**

- `ChipVariant` = `"filled" | "outlined" | "soft"`
- `ChipColor` = `"default" | "primary" | "success" | "warning" | "error" | "info"`
- `ChipSize` = `"sm" | "md"`
