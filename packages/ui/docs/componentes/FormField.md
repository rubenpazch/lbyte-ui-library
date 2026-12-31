<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# FormField

Envoltorio de campo: etiqueta, ayuda, advertencia y error asociados a cualquier control
(nativo o de terceros). Los componentes de la librería ya lo traen; úsalo para controles propios.

```tsx
import { FormField } from "@rubenpazch/ui";
```

- **Usar cuando:** Armar formularios: FormRow para poner campos lado a lado, FormActions para Cancelar/Guardar, FormField para controles propios o de terceros.
- **Evitar cuando:** Con componentes de la librería (TextInput, Select…) no hace falta FormField: ya traen etiqueta y mensajes.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/formularios-formfield--docs>

Del mismo paquete: [FormRow](FormRow.md), [FormActions](FormActions.md).

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<>
  <FormRow>
    <FormField label="Color" hint="El de la montura">
      <input type="color" />
    </FormField>
  </FormRow>
  <FormActions>
    <Button variant="contained">Guardar</Button>
  </FormActions>
</>
```

## Props

| Prop        | Tipo        | Req. | Por defecto | Descripción                                                                                                                                                                   |
| ----------- | ----------- | ---- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`  | `ReactNode` | sí   |             | El control. Puede ser un elemento (`<input />`, `<select>`) al que se le agregan id y ARIA, o una función que recibe esos atributos: `{(props) => <MiControl {...props} />}`. |
| `className` | `string`    |      |             | Clase extra para el contenedor (márgenes, ancho).                                                                                                                             |
| `disabled`  | `boolean`   |      | `false`     | Campo deshabilitado.                                                                                                                                                          |
| `error`     | `string`    |      |             | Mensaje de error; marca el campo como inválido.                                                                                                                               |
| `hint`      | `string`    |      |             | Texto de ayuda bajo el campo.                                                                                                                                                 |
| `id`        | `string`    |      |             | id del control. Si no se pasa, se genera uno.                                                                                                                                 |
| `label`     | `string`    |      |             | Etiqueta visible del campo (se asocia al control para lectores de pantalla).                                                                                                  |
| `name`      | `string`    |      |             | name del control (formularios nativos y librerías de formularios).                                                                                                            |
| `required`  | `boolean`   |      | `false`     | Campo obligatorio: muestra * y marca el control como requerido.                                                                                                               |
| `warning`   | `string`    |      |             | Advertencia (no bloquea).                                                                                                                                                     |

**Tipos de `@rubenpazch/form-field`**

- `FormFieldControlProps`: Atributos que FormField pasa al control (id y ARIA).
  - `id: string`
  - `name?: string`
  - `required?: boolean`
  - `disabled?: boolean`
  - `aria-invalid?: true` — Presente solo si el campo tiene error.
  - `aria-describedby?: string`
  - `aria-required?: true` — Presente solo si el campo es obligatorio.
