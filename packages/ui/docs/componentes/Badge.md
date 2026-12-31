<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# Badge

Insignia de estado o categoría: "Pagado", "Vencido", "Borrador", "3 nuevos".

```tsx
import { Badge } from "@rubenpazch/ui";
```

- **Usar cuando:** Mostrar el estado de un registro en tablas, tarjetas o detalles; contadores pequeños.
- **Evitar cuando:** Algo que se puede quitar o filtrar: usa Chip.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/presentación-badge--docs>

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<Badge color="success">Pagado</Badge>
```

## Props

| Prop         | Tipo                                                                                                       | Req. | Por defecto | Descripción                                                                           |
| ------------ | ---------------------------------------------------------------------------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------- |
| `children`   | `ReactNode`                                                                                                | sí   |             | Texto del badge.                                                                      |
| `aria-label` | `string`                                                                                                   |      |             | Texto para lectores de pantalla si el visible no basta (p. ej. "Estado: vencido").    |
| `className`  | `string`                                                                                                   |      |             | Clase extra.                                                                          |
| `color`      | `"neutral" \| "primary" \| "success" \| "warning" \| "danger" \| "info" \| "violet" \| "orange" \| "pink"` |      | `neutral`   | Color según el significado: success (pagado), warning (por vencer), danger (vencido)… |
| `dot`        | `boolean`                                                                                                  |      | `false`     | Muestra un punto de color antes del texto.                                            |
| `size`       | `"sm" \| "md"`                                                                                             |      | `sm`        | sm (por defecto) o md.                                                                |
| `variant`    | `"soft" \| "solid" \| "outline"`                                                                           |      | `soft`      | soft (fondo suave, por defecto), solid o outline.                                     |

**Tipos de `@rubenpazch/badge`**

- `BadgeColor` = `"neutral" | "primary" | "success" | "warning" | "danger" | "info" | "violet" | "orange" | "pink"`
- `BadgeVariant` = `"soft" | "solid" | "outline"`
