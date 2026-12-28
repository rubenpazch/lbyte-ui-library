# @rubenpazch/time-input

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Hora (HH:MM) con lista desplegable de horas cada pocos minutos, filtrada mientras se escribe.

- **Usar cuando:** Pedir una hora del día: la de un servicio, una cita, una salida. Acepta también valores fijos que no son hora ("Several").
- **Evitar cuando:** Fecha con hora o rangos: usa DateInput o DateRangePicker; una duración: usa NumericUpPicker.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/time-input
```

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
const [hora, setHora] = useState("09:30");
return <TimeInput label="Hora de recojo" value={hora} onChange={setHora} />;
```

## TimeInput

Hora con lista desplegable: se escribe ("830", "17:45") o se elige de la lista de horas cada
`step` minutos, que se filtra mientras se escribe. Acepta también valores que no son una hora
(`extraOptions`, como "Several"). Al salir del campo deja la hora como "HH:MM".

| Prop           | Tipo                                                     | Req. | Por defecto | Descripción                                                                                                         |
| -------------- | -------------------------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------- |
| `onChange`     | `(value: string) => void`                                | sí   |             | Recibe lo escrito o elegido; al salir del campo, la hora ya normalizada ("830" → "08:30").                          |
| `value`        | `string`                                                 | sí   |             | Hora "HH:MM" (24 h), uno de `extraOptions` o "" (vacío). Lo escrito se respeta tal cual.                            |
| `aria-label`   | `string`                                                 |      |             | Nombre accesible cuando no hay `label` visible (una celda de tabla).                                                |
| `className`    | `string`                                                 |      |             |                                                                                                                     |
| `disabled`     | `boolean`                                                |      | `false`     |                                                                                                                     |
| `error`        | `string`                                                 |      |             |                                                                                                                     |
| `extraOptions` | `string[]`                                               |      | `[]`        | Valores que no son una hora y también se aceptan ("Several", "Varios"): van primero en la lista y no se normalizan. |
| `hint`         | `string`                                                 |      |             |                                                                                                                     |
| `id`           | `string`                                                 |      |             |                                                                                                                     |
| `label`        | `string`                                                 |      |             |                                                                                                                     |
| `labels`       | `Partial<{ placeholder: string; }>`                      |      |             | Textos de la interfaz; por defecto, los del idioma activo (`UiLocaleProvider`).                                     |
| `max`          | `string`                                                 |      | `23:59`     | Última hora de la lista (por defecto "23:59").                                                                      |
| `min`          | `string`                                                 |      | `00:00`     | Primera hora de la lista (por defecto "00:00").                                                                     |
| `name`         | `string`                                                 |      |             |                                                                                                                     |
| `onBlur`       | `() => void`                                             |      |             | Al salir del campo, después de normalizar.                                                                          |
| `readOnly`     | `boolean`                                                |      | `false`     |                                                                                                                     |
| `required`     | `boolean`                                                |      | `false`     |                                                                                                                     |
| `size`         | `"sm" \| "md" \| "lg" \| "small" \| "medium" \| "large"` |      |             | `sm` (filas compactas, tablas), `md` (por defecto) o `lg`: mide lo mismo que los demás campos.                      |
| `step`         | `number`                                                 |      | `15`        | Minutos entre las horas de la lista (por defecto 15).                                                               |
| `warning`      | `string`                                                 |      |             |                                                                                                                     |

**Otras exportaciones de `@rubenpazch/time-input`**

- `normalizeTime(text: string): string`: Lo escrito como hora "HH:MM" cuando no hay duda: "8" → "08:00", "830" → "08:30", "8:30", "8.30" y "8h30" → "08:30", "1745" → "17:45". Lo demás se devuelve tal cual (la app decide si es un error).

<!-- catalogo:fin -->
