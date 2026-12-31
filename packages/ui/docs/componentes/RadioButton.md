<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# RadioButton

Una opción de radio con etiqueta y descripción. Para un grupo de opciones usa RadioGroup,
que arma las opciones, la etiqueta, el error y el rol radiogroup.

```tsx
import { RadioButton } from "@rubenpazch/ui";
```

- **Usar cuando:** Elegir una sola opción entre pocas (2 a 6) visibles a la vez.
- **Evitar cuando:** Muchas opciones: usa Select o Autocomplete.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/formularios-radiobutton--docs>

Del mismo paquete: [RadioGroup](RadioGroup.md).

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
const [turno, setTurno] = useState("am");
return (
  <RadioGroup
    label="Turno"
    name="turno"
    value={turno}
    onChange={setTurno}
    options={[
      { value: "am", label: "Mañana" },
      { value: "pm", label: "Tarde" },
    ]}
  />
);
```

## Props

| Prop          | Tipo                                                           | Req. | Por defecto | Descripción                                                              |
| ------------- | -------------------------------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------ |
| `label`       | `string`                                                       | sí   |             |                                                                          |
| `name`        | `string`                                                       | sí   |             |                                                                          |
| `value`       | `string`                                                       | sí   |             | Valor de esta opción; es lo que recibe `onChange` al elegirla.           |
| `checked`     | `boolean`                                                      |      | `false`     | Elegida o no (controlado).                                               |
| `className`   | `string`                                                       |      | ``          |                                                                          |
| `description` | `string`                                                       |      |             | Texto de ayuda bajo la etiqueta; se asocia con aria-describedby.         |
| `disabled`    | `boolean`                                                      |      | `false`     |                                                                          |
| `error`       | `string`                                                       |      |             |                                                                          |
| `id`          | `string`                                                       |      |             |                                                                          |
| `onChange`    | `(value: string) => void`                                      |      |             | Recibe el `value` de esta opción al elegirla, no el evento.              |
| `required`    | `boolean`                                                      |      | `false`     |                                                                          |
| `size`        | `"sm" \| "md" \| "lg"`                                         |      | `md`        | Tamaño del círculo y del texto: sm, md (por defecto) o lg.               |
| `variant`     | `"default" \| "primary" \| "success" \| "warning" \| "danger"` |      | `default`   | Color de la opción elegida: default, primary, success, warning o danger. |

**Tipos de `@rubenpazch/radio-button`**

- `RadioButtonNativeProps` = `Omit< React.InputHTMLAttributes<HTMLInputElement>, | "id" | "name" | "value" | "checked" | "defaultChecked" | "onChange" | "disabled" | "className" | "required" | "size" | "type" >`: Atributos nativos del <input> que se pasan tal cual (aria-_, data-_, autoFocus, form…).
- `RadioSize` = `"sm" | "md" | "lg"`
- `RadioVariant` = `"default" | "primary" | "success" | "warning" | "danger"`
- `RadioOption`: Una opción de `RadioGroup`.
  - `label: string`
  - `value: string` — Valor que recibe la app al elegirla.
  - `description?: string` — Segunda línea con más detalle.
  - `disabled?: boolean`
- `RadioGroupOrientation` = `"vertical" | "horizontal"`
