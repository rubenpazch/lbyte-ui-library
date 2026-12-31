# Chip

A flexible and accessible Chip component inspired by Material UI.

## Installation

```bash
pnpm add @rubenpazch/chip
```

## Usage

```tsx
import Chip from "@rubenpazch/chip";

function MyComponent() {
  return <Chip label="Active" color="primary" />;
}
```

## Props

- **label**: React.ReactNode - Content displayed inside the chip
- **variant**: "filled" | "outlined" | "soft" - Visual style
- **color**: "default" | "primary" | "success" | "warning" | "error" | "info" - Color theme
- **size**: "sm" | "md" - Size of the chip
- **icon**: React.ReactNode - Icon rendered before the label
- **avatar**: React.ReactNode - Avatar or custom element shown at the start
- **onDelete**: (event) => void - Callback fired when delete icon is clicked
- **deleteIcon**: React.ReactNode - Custom delete icon element
- **clickable**: boolean - Whether the chip behaves like a button
- **disabled**: boolean - Disabled state
- **selected**: boolean - Selected/pressed state

## Examples

### Basic Chip

```tsx
<Chip label="Active" />
```

### Deletable Chip

```tsx
<Chip label="React" onDelete={() => {}} />
```

### Clickable Chip

```tsx
<Chip label="Click me" clickable onClick={() => alert("Clicked!")} />
```

### With Icon

```tsx
import { CheckIcon } from "@rubenpazch/icons";
<Chip label="Completed" icon={<CheckIcon />} color="success" />;
```

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Chip/etiqueta con variantes, icono y acción de borrar.

- **Usar cuando:** Estados, etiquetas, filtros activos o valores seleccionados que se pueden quitar.
- **Evitar cuando:** Acciones principales: usa Button.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/chip
```

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<Chip
  label="Ciudad: Cusco"
  color="primary"
  variant="soft"
  onDelete={() => abrir("ciudad")}
/>
```

## Chip

Etiqueta compacta: un estado, un filtro o un valor elegido. Puede ser clicable (`clickable`,
`selected` para alternar) y eliminable (`onDelete` muestra el botón ×).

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

<!-- catalogo:fin -->
