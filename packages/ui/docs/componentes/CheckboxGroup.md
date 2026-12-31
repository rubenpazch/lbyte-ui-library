<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# CheckboxGroup

Grupo de casillas con título (`fieldset`/`legend`), ayuda y error: para elegir varias
opciones de una lista corta (permisos, días, especialidades).

```tsx
import { CheckboxGroup } from "@rubenpazch/ui";
```

- **Usar cuando:** Opciones sí/no (CheckboxInput) o elegir varias opciones de una lista corta: permisos, días, especialidades (CheckboxGroup).
- **Evitar cuando:** Elegir una sola opción entre varias: usa RadioGroup. Listas largas o con búsqueda: usa Autocomplete. Activar/desactivar algo al instante: usa Switch.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/formularios-checkboxgroup--docs>

Del mismo paquete: [CheckboxInput](CheckboxInput.md).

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

| Prop          | Tipo                                                           | Req. | Por defecto | Descripción                                                                                                                                   |
| ------------- | -------------------------------------------------------------- | ---- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`       | `string`                                                       | sí   |             | Título del grupo (se muestra como `<legend>` del `<fieldset>`).                                                                               |
| `onChange`    | `(value: string[]) => void`                                    | sí   |             | Recibe la nueva lista de valores marcados (en el orden de `options`).                                                                         |
| `options`     | `CheckboxOption[]`                                             | sí   |             | Opciones del grupo.                                                                                                                           |
| `value`       | `string[]`                                                     | sí   |             | Valores marcados.                                                                                                                             |
| `className`   | `string`                                                       |      |             | Clase extra del contenedor.                                                                                                                   |
| `columns`     | `2 \| 3 \| 4`                                                  |      |             | Columnas en pantallas desde 640px (en móvil siempre 1). Ignora `orientation`.                                                                 |
| `disabled`    | `boolean`                                                      |      | `false`     | Deshabilita todo el grupo.                                                                                                                    |
| `error`       | `string`                                                       |      |             | Mensaje de error del grupo.                                                                                                                   |
| `hideLabel`   | `boolean`                                                      |      | `false`     | Ocultar el título visualmente (sigue disponible para lectores de pantalla).                                                                   |
| `hint`        | `string`                                                       |      |             | Texto de ayuda bajo el título.                                                                                                                |
| `id`          | `string`                                                       |      |             | id del fieldset; si no se pasa se genera uno.                                                                                                 |
| `labels`      | `Partial<{ selectAll: string; }>`                              |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`.   |
| `maxSelected` | `number`                                                       |      |             | Máximo de opciones marcadas: al llegar, las demás se deshabilitan.                                                                            |
| `name`        | `string`                                                       |      |             | name de cada casilla (formularios nativos: se envía una vez por valor marcado).                                                               |
| `orientation` | `"horizontal" \| "vertical"`                                   |      | `vertical`  | `vertical` (por defecto) o `horizontal` (se ajusta a la siguiente línea).                                                                     |
| `required`    | `boolean`                                                      |      | `false`     | Marca el grupo como obligatorio (muestra *); la validación "al menos uno" va en `error`.                                                      |
| `selectAll`   | `boolean \| string`                                            |      | `false`     | Agrega una casilla "Seleccionar todos" (queda indeterminada si hay algunas marcadas). `true` usa el texto por defecto; un texto lo reemplaza. |
| `size`        | `"sm" \| "md" \| "lg"`                                         |      | `md`        | Tamaño de las casillas.                                                                                                                       |
| `variant`     | `"default" \| "primary" \| "success" \| "warning" \| "danger"` |      | `primary`   | Color de las casillas marcadas.                                                                                                               |

**Tipos de `@rubenpazch/checkbox-input`**

- `CheckboxInputNativeProps` = `Omit< React.InputHTMLAttributes<HTMLInputElement>, | "id" | "name" | "value" | "checked" | "defaultChecked" | "onChange" | "disabled" | "className" | "required" | "size" | "type" >`: Atributos nativos del <input> que se pasan tal cual (aria-_, data-_, autoFocus, form…).
- `CheckboxOption`: Una casilla de `CheckboxGroup`.
  - `label: string` — Texto visible de la casilla.
  - `value: string` — Valor que se agrega a la lista al marcarla.
  - `description?: string` — Texto secundario bajo la etiqueta.
  - `disabled?: boolean` — Deshabilita solo esta casilla.
