<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# Select

Lista desplegable nativa (`<select>`) con etiqueta, ayuda, advertencia y error. Para
listas largas, con búsqueda o con datos del servidor, usa Autocomplete.

```tsx
import { Select } from "@rubenpazch/ui";
```

- **Usar cuando:** Elegir una opción entre una lista corta y conocida.
- **Evitar cuando:** Listas largas o con búsqueda: usa Autocomplete.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/formularios-select--docs>

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
const [moneda, setMoneda] = useState("PEN");
return (
  <Select
    label="Moneda"
    value={moneda}
    onChange={setMoneda}
    options={[
      { value: "PEN", label: "Soles" },
      { value: "USD", label: "Dólares" },
    ]}
  />
);
```

## Props

| Prop          | Tipo                                                      | Req. | Por defecto | Descripción                                                                                                                                      |
| ------------- | --------------------------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `onChange`    | `(value: string) => void`                                 | sí   |             | Recibe el `value` de la opción elegida, no el evento.                                                                                            |
| `options`     | `SelectOption[]`                                          | sí   |             | Opciones `{ value, label }`, en el orden en que se muestran.                                                                                     |
| `value`       | `string`                                                  | sí   |             | `value` de la opción elegida; "" muestra el `placeholder`.                                                                                       |
| `aria-label`  | `string`                                                  |      |             | Nombre accesible cuando no hay `label` visible (p. ej. en una fila o una celda donde la columna ya dice qué es). Con `label`, manda la etiqueta. |
| `className`   | `string`                                                  |      |             |                                                                                                                                                  |
| `disabled`    | `boolean`                                                 |      | `false`     |                                                                                                                                                  |
| `error`       | `string`                                                  |      |             |                                                                                                                                                  |
| `hint`        | `string`                                                  |      |             | Texto de ayuda bajo el campo.                                                                                                                    |
| `id`          | `string`                                                  |      |             |                                                                                                                                                  |
| `label`       | `string`                                                  |      |             |                                                                                                                                                  |
| `labelAction` | `ReactNode`                                               |      |             | Contenido junto a la etiqueta, a la derecha: un botón de ayuda ("?"), un enlace… No va dentro del `<label>`.                                     |
| `name`        | `string`                                                  |      |             |                                                                                                                                                  |
| `onBlur`      | `(event: FocusEvent<HTMLSelectElement, Element>) => void` |      |             |                                                                                                                                                  |
| `onFocus`     | `(event: FocusEvent<HTMLSelectElement, Element>) => void` |      |             |                                                                                                                                                  |
| `placeholder` | `string`                                                  |      |             |                                                                                                                                                  |
| `required`    | `boolean`                                                 |      | `false`     |                                                                                                                                                  |
| `size`        | `"sm" \| "md" \| "lg" \| "small" \| "medium" \| "large"`  |      |             | Tamaño: sm (en filas compactas, p. ej. dentro de un panel), md (por defecto) o lg; también small, medium, large.                                 |
| `warning`     | `string`                                                  |      |             | Advertencia que no bloquea el envío; no se muestra si hay `error`.                                                                               |

**Tipos de `@rubenpazch/select`**

- `SelectOption`: Una opción de `Select`.
  - `value: string` — Valor que recibe la app al elegirla.
  - `label: string`
- `SelectSize` = `SizeProp`
