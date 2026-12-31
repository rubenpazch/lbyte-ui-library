<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# CheckboxInput

Casilla de verificación con etiqueta, descripción y error.

```tsx
import { CheckboxInput } from "@rubenpazch/ui";
```

- **Usar cuando:** Opciones sí/no (CheckboxInput) o elegir varias opciones de una lista corta: permisos, días, especialidades (CheckboxGroup).
- **Evitar cuando:** Elegir una sola opción entre varias: usa RadioGroup. Listas largas o con búsqueda: usa Autocomplete. Activar/desactivar algo al instante: usa Switch.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/formularios-checkboxinput--docs>

Del mismo paquete: [CheckboxGroup](CheckboxGroup.md).

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
const [acepto, setAcepto] = useState(false);
const [dias, setDias] = useState<string[]>(["lun"]);
return (
  <Stack gap={4}>
    <CheckboxInput
      label="Acepto las condiciones"
      checked={acepto}
      onChange={setAcepto}
    />
    <CheckboxGroup
      label="Días de atención"
      value={dias}
      onChange={setDias}
      options={[
        { value: "lun", label: "Lunes" },
        { value: "mar", label: "Martes" },
      ]}
    />
  </Stack>
);
```

## Props

| Prop            | Tipo                                                           | Req. | Por defecto | Descripción                                                                                                                 |
| --------------- | -------------------------------------------------------------- | ---- | ----------- | --------------------------------------------------------------------------------------------------------------------------- |
| `label`         | `string`                                                       | sí   |             |                                                                                                                             |
| `checked`       | `boolean`                                                      |      | `false`     | Marcado o no (controlado).                                                                                                  |
| `className`     | `string`                                                       |      | ``          |                                                                                                                             |
| `description`   | `string`                                                       |      |             | Texto de ayuda bajo la etiqueta; se asocia al input con aria-describedby.                                                   |
| `disabled`      | `boolean`                                                      |      | `false`     |                                                                                                                             |
| `error`         | `string`                                                       |      |             |                                                                                                                             |
| `id`            | `string`                                                       |      |             | id del input; si no se pasa se genera uno estable.                                                                          |
| `indeterminate` | `boolean`                                                      |      | `false`     | Estado intermedio ("algunos marcados"), p. ej. en un "seleccionar todo" de una tabla. Se anuncia como aria-checked="mixed". |
| `name`          | `string`                                                       |      |             | name del input (formularios nativos, react-hook-form…).                                                                     |
| `onChange`      | `(checked: boolean) => void`                                   |      |             | Recibe el nuevo estado (true = marcado), no el evento.                                                                      |
| `required`      | `boolean`                                                      |      | `false`     |                                                                                                                             |
| `size`          | `"sm" \| "md" \| "lg"`                                         |      | `md`        | Tamaño de la casilla y del texto: sm, md (por defecto) o lg.                                                                |
| `value`         | `string`                                                       |      |             | Valor enviado con el formulario cuando está marcado.                                                                        |
| `variant`       | `"default" \| "primary" \| "success" \| "warning" \| "danger"` |      | `default`   | Color de la casilla marcada: default, primary, success, warning o danger.                                                   |

**Tipos de `@rubenpazch/checkbox-input`**

- `CheckboxInputNativeProps` = `Omit< React.InputHTMLAttributes<HTMLInputElement>, | "id" | "name" | "value" | "checked" | "defaultChecked" | "onChange" | "disabled" | "className" | "required" | "size" | "type" >`: Atributos nativos del <input> que se pasan tal cual (aria-_, data-_, autoFocus, form…).
- `CheckboxOption`: Una casilla de `CheckboxGroup`.
  - `label: string` — Texto visible de la casilla.
  - `value: string` — Valor que se agrega a la lista al marcarla.
  - `description?: string` — Texto secundario bajo la etiqueta.
  - `disabled?: boolean` — Deshabilita solo esta casilla.
