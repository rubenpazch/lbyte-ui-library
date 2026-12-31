<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# FormRow

Fila de campos en columnas que se apilan en móvil.

```tsx
import { FormRow } from "@rubenpazch/ui";
```

- **Usar cuando:** Armar formularios: FormRow para poner campos lado a lado, FormActions para Cancelar/Guardar, FormField para controles propios o de terceros.
- **Evitar cuando:** Con componentes de la librería (TextInput, Select…) no hace falta FormField: ya traen etiqueta y mensajes.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/formularios-formfield--docs>

Del mismo paquete: [FormField](FormField.md), [FormActions](FormActions.md).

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

| Prop      | Tipo               | Req. | Por defecto | Descripción                                                       |
| --------- | ------------------ | ---- | ----------- | ----------------------------------------------------------------- |
| `columns` | `1 \| 2 \| 3 \| 4` |      | `2`         | Columnas en pantallas anchas (en móvil siempre 1). Por defecto 2. |

**Tipos de `@rubenpazch/form-field`**

- `FormFieldControlProps`: Atributos que FormField pasa al control (id y ARIA).
  - `id: string`
  - `name?: string`
  - `required?: boolean`
  - `disabled?: boolean`
  - `aria-invalid?: true` — Presente solo si el campo tiene error.
  - `aria-describedby?: string`
  - `aria-required?: true` — Presente solo si el campo es obligatorio.
