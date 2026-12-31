<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# SegmentedControl

Selector de una opción entre pocas, como botones unidos (role="radiogroup"). Se mueve con
las flechas del teclado. Ej.: Personal | Empresa, Mes | Año.

```tsx
import { SegmentedControl } from "@rubenpazch/ui";
```

- **Usar cuando:** Cambiar la vista o un filtro con 2 a 5 opciones cortas, siempre visibles.
- **Evitar cuando:** Opciones largas o dentro de un formulario con etiqueta: usa RadioGroup. Muchas opciones: usa Select.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/formularios-segmentedcontrol--docs>

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
const { theme, setTheme } = useUiTheme();
return (
  <SegmentedControl
    aria-label="Tema"
    value={theme}
    onChange={setTheme}
    options={[
      { value: "light", label: "Claro" },
      { value: "dark", label: "Oscuro" },
      { value: "system", label: "Sistema" },
    ]}
  />
);
```

## Props

| Prop         | Tipo                   | Req. | Por defecto | Descripción                                    |
| ------------ | ---------------------- | ---- | ----------- | ---------------------------------------------- |
| `aria-label` | `string`               | sí   |             | Nombre accesible del grupo: "Ámbito", "Vista". |
| `onChange`   | `(value: T) => void`   | sí   |             | Recibe el valor elegido.                       |
| `options`    | `SegmentedOption<T>[]` | sí   |             | Opciones (2 a 5 funcionan mejor).              |
| `value`      | `string`               | sí   |             | Valor seleccionado.                            |
| `className`  | `string`               |      |             | Clase extra.                                   |
| `fullWidth`  | `boolean`              |      | `false`     | Ocupa todo el ancho.                           |
| `size`       | `"sm" \| "md"`         |      | `md`        | sm o md (por defecto).                         |

**Tipos de `@rubenpazch/segmented-control`**

- `SegmentedOption`: Una opción de `SegmentedControl`.
  - `value: T` — Valor que recibe `onChange` al elegirla.
  - `label: React.ReactNode`
  - `icon?: React.ReactNode` — Icono opcional antes del texto.
  - `disabled?: boolean`
