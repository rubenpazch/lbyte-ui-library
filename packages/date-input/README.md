# DateInput

Generated component package.

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Campo de fecha con formato local, mínimo/máximo, ayuda y error.

- **Usar cuando:** Ingresar una fecha escribiéndola (fecha de nacimiento, fecha de documento).
- **Evitar cuando:** Un periodo desde/hasta: usa DateRangePicker.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/date-input
```

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
const [fecha, setFecha] = useState(""); // "2026-12-31"
return <DateInput label="Fecha de entrega" value={fecha} onChange={setFecha} />;
```

## DateInput

Campo de fecha con calendario desplegable. Se escribe en el formato del idioma
(DD/MM/AAAA en español) y devuelve siempre ISO `AAAA-MM-DD`, en hora local. El título del mes
abre la lista de años y meses, para llegar rápido a una fecha lejana. Si lo escrito no es una
fecha o está fuera de `minDate`/`maxDate`, vuelve la anterior y el campo lo dice.

| Prop               | Tipo                                                     | Req. | Por defecto | Descripción                                                                                                                        |
| ------------------ | -------------------------------------------------------- | ---- | ----------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `onChange`         | `(date: string) => void`                                 | sí   |             | Recibe la fecha en ISO `AAAA-MM-DD` (o "" al limpiar).                                                                             |
| `value`            | `string`                                                 | sí   |             | Fecha en formato ISO `AAAA-MM-DD`, o cadena vacía.                                                                                 |
| `className`        | `string`                                                 |      | ``          | Clase extra para el contenedor.                                                                                                    |
| `disabled`         | `boolean`                                                |      | `false`     | Campo deshabilitado.                                                                                                               |
| `error`            | `string`                                                 |      |             | Mensaje de error; marca el campo como inválido.                                                                                    |
| `hint`             | `string`                                                 |      |             | Texto de ayuda.                                                                                                                    |
| `id`               | `string`                                                 |      |             | id del input; si no se pasa se genera uno (la etiqueta se asocia sola).                                                            |
| `label`            | `string`                                                 |      |             | Etiqueta visible.                                                                                                                  |
| `labels`           | `Partial<DateInputLabels>`                               |      |             | Textos del calendario; por defecto en el idioma de `locale` o del proveedor.                                                       |
| `locale`           | `string`                                                 |      |             | Idioma y formato: `es` (día/mes) o `en` (mes/día). Por defecto, el de `UiLocaleProvider` (sin proveedor, `es-PE`).                 |
| `maxDate`          | `string`                                                 |      |             | Fecha máxima seleccionable (ISO).                                                                                                  |
| `minDate`          | `string`                                                 |      |             | Fecha mínima seleccionable (ISO).                                                                                                  |
| `mobileFullScreen` | `boolean`                                                |      | `true`      | En pantallas pequeñas (< 640 px) el calendario se abre a pantalla completa y vuelve al campo al elegir la fecha. Por defecto true. |
| `name`             | `string`                                                 |      |             | name del input (formularios nativos, react-hook-form…).                                                                            |
| `placeholder`      | `string`                                                 |      |             | Por defecto el formato del idioma: "DD/MM/AAAA" en español.                                                                        |
| `readOnly`         | `boolean`                                                |      | `false`     | Se ve la fecha, pero no se puede cambiar ni abrir el calendario.                                                                   |
| `required`         | `boolean`                                                |      | `false`     | Campo obligatorio.                                                                                                                 |
| `size`             | `"sm" \| "md" \| "lg" \| "small" \| "medium" \| "large"` |      |             | Tamaño: `sm` (filas compactas, tablas), `md` (por defecto) o `lg`. Mide lo mismo que TextInput y Select del mismo tamaño.          |

**Tipos de `@rubenpazch/date-input`**

- `DateInputLabels`: Textos del calendario (accesibilidad y botones). Claves: `openCalendar`, `previousMonth`, `nextMonth`, `today`, `clear`, `calendar`, `close`, `chooseMonth`, `previousYear`, `nextYear`, `previousYears`, `nextYears`, `invalid`, `outOfRange`, `belowMin`, `aboveMax`.

<!-- catalogo:fin -->
