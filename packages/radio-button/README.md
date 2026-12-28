# RadioButton

Generated component package.

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

RadioButton y RadioGroup accesibles con variantes y validación.

- **Usar cuando:** Elegir una sola opción entre pocas (2 a 6) visibles a la vez.
- **Evitar cuando:** Muchas opciones: usa Select o Autocomplete.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/radio-button
```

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

## RadioButton

Una opción de radio con etiqueta y descripción. Para un grupo de opciones usa RadioGroup,
que arma las opciones, la etiqueta, el error y el rol radiogroup.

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

## RadioGroup

Grupo de opciones excluyentes (radiogroup accesible) con etiqueta, ayuda y error. Úsalo
para 2 a 5 opciones visibles; con más, usa Select o Autocomplete.

| Prop                | Tipo                                                           | Req. | Por defecto | Descripción                                                                                                                                 |
| ------------------- | -------------------------------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`              | `string`                                                       | sí   |             | `name` común de los radios del grupo.                                                                                                       |
| `onChange`          | `(value: string) => void`                                      | sí   |             | Recibe el `value` de la opción elegida.                                                                                                     |
| `options`           | `RadioOption[]`                                                | sí   |             | Opciones `{ label, value, description?, disabled? }`.                                                                                       |
| `bordered`          | `boolean`                                                      |      | `false`     | Encierra las opciones en un recuadro (fieldset), con `borderLabel` como leyenda.                                                            |
| `borderLabel`       | `string`                                                       |      |             | Leyenda del recuadro (con `bordered`); sin etiqueta de grupo, es su nombre accesible.                                                       |
| `className`         | `string`                                                       |      | ``          |                                                                                                                                             |
| `disabled`          | `boolean`                                                      |      | `false`     |                                                                                                                                             |
| `error`             | `string`                                                       |      |             |                                                                                                                                             |
| `groupLabel`        | `string`                                                       |      |             | Etiqueta del grupo, sobre las opciones (igual que `label`; tiene prioridad).                                                                |
| `hint`              | `string`                                                       |      |             | Texto de ayuda bajo el grupo.                                                                                                               |
| `id`                | `string`                                                       |      |             |                                                                                                                                             |
| `label`             | `string`                                                       |      |             | Etiqueta del grupo (alias de `groupLabel`).                                                                                                 |
| `labels`            | `Partial<{ selected: string; none: string; }>`                 |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`. |
| `orientation`       | `"horizontal" \| "vertical"`                                   |      | `vertical`  | Opciones una debajo de otra (vertical, por defecto) o en fila (horizontal).                                                                 |
| `required`          | `boolean`                                                      |      | `false`     |                                                                                                                                             |
| `selectedLabelText` | `string`                                                       |      |             | Texto antes de la opción elegida; equivale a `labels.selected`.                                                                             |
| `showSelectedLabel` | `boolean`                                                      |      | `false`     | Muestra bajo el grupo la opción elegida ("Seleccionado: Efectivo").                                                                         |
| `size`              | `"sm" \| "md" \| "lg"`                                         |      | `md`        | Tamaño de las opciones: sm, md (por defecto) o lg.                                                                                          |
| `value`             | `string`                                                       |      |             | `value` de la opción elegida (controlado); undefined si ninguna.                                                                            |
| `variant`           | `"default" \| "primary" \| "success" \| "warning" \| "danger"` |      | `default`   | Color de la opción elegida: default, primary, success, warning o danger.                                                                    |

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

<!-- catalogo:fin -->
