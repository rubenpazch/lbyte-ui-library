# IdentificationInput

Generated component package.

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Tipo y número de documento peruano (DNI, CE, pasaporte) con validación de longitud y formato.

- **Usar cuando:** Registrar el documento de identidad de una persona en Perú.
- **Evitar cuando:** Otros países o identificadores que no son documentos de identidad.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/identification-input
```

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
const [tipo, setTipo] = useState<"dni" | "ce" | "passport" | null>("dni");
const [numero, setNumero] = useState("");
return (
  <IdentificationInput
    documentType={tipo}
    onDocumentTypeChange={setTipo}
    identificationNumber={numero}
    onIdentificationNumberChange={setNumero}
  />
);
```

## IdentificationInput

Tipo y número de documento peruano (DNI, CE, RUC o pasaporte), con la longitud y el formato de cada uno.
El `ref` apunta al campo del número de documento.

| Prop                           | Tipo                                             | Req. | Por defecto | Descripción                                                                                                                             |
| ------------------------------ | ------------------------------------------------ | ---- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `documentType`                 | `null \| "dni" \| "ce" \| "passport"`            | sí   |             | Tipo de documento elegido: "dni", "ce" (carné de extranjería), "passport" o null.                                                       |
| `identificationNumber`         | `string`                                         | sí   |             | Número del documento.                                                                                                                   |
| `onDocumentTypeChange`         | `(type: PeruIdentificationType \| null) => void` | sí   |             | Recibe el nuevo tipo. Al cambiarlo, el número se vacía (llama a `onIdentificationNumberChange("")`).                                    |
| `onIdentificationNumberChange` | `(value: string) => void`                        | sí   |             | Recibe el número ya limpio según el tipo: solo dígitos (DNI) o letras y dígitos en mayúsculas, recortado al largo máximo del documento. |
| `className`                    | `string`                                         |      | ``          |                                                                                                                                         |
| `disabled`                     | `boolean`                                        |      | `false`     |                                                                                                                                         |
| `documentTypeError`            | `string`                                         |      |             | Error del campo de tipo de documento.                                                                                                   |
| `id`                           | `string`                                         |      |             | Prefijo de los ids de ambos campos.                                                                                                     |
| `identificationNumberError`    | `string`                                         |      |             | Error del campo de número (p. ej. "El DNI debe tener 8 dígitos").                                                                       |
| `labels`                       | `Partial<IdentificationInputLabels>`             |      |             | Textos de la interfaz; por defecto en español.                                                                                          |
| `name`                         | `string`                                         |      |             | `name` del campo de número (el tipo usa `${name}-tipo`).                                                                                |
| `required`                     | `boolean`                                        |      | `false`     |                                                                                                                                         |

**Otras exportaciones de `@rubenpazch/identification-input`**

- `DEFAULT_IDENTIFICATION_LABELS`: Textos en castellano (los del diccionario `es`). Con `UiLocaleProvider` cambian solos.

<!-- catalogo:fin -->
