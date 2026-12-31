<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# FormActions

Pie de formulario con los botones (Cancelar / Guardar).

```tsx
import { FormActions } from "@rubenpazch/ui";
```

- **Usar cuando:** Armar formularios: FormRow para poner campos lado a lado, FormActions para Cancelar/Guardar, FormField para controles propios o de terceros.
- **Evitar cuando:** Con componentes de la librería (TextInput, Select…) no hace falta FormField: ya traen etiqueta y mensajes.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/formularios-formfield--docs>

Del mismo paquete: [FormField](FormField.md), [FormRow](FormRow.md).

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

| Prop     | Tipo                                        | Req. | Por defecto | Descripción                                                            |
| -------- | ------------------------------------------- | ---- | ----------- | ---------------------------------------------------------------------- |
| `align`  | `"start" \| "end" \| "between" \| "center"` |      | `end`       | Alineación de los botones: end (por defecto), start, between o center. |
| `sticky` | `boolean`                                   |      | `false`     | Fija el pie al fondo de la pantalla en formularios largos.             |

**Tipos de `@rubenpazch/form-field`**

- `FormFieldControlProps`: Atributos que FormField pasa al control (id y ARIA).
  - `id: string`
  - `name?: string`
  - `required?: boolean`
  - `disabled?: boolean`
  - `aria-invalid?: true` — Presente solo si el campo tiene error.
  - `aria-describedby?: string`
  - `aria-required?: true` — Presente solo si el campo es obligatorio.
