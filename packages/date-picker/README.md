# DatePicker

Generated component package.

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Selector de fecha con calendario desplegable.

- **Usar cuando:** Elegir una fecha cercana o explorando el calendario (citas, vencimientos).
- **Evitar cuando:** Fechas lejanas que el usuario conoce de memoria: usa DateInput.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/date-picker
```

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
const [fecha, setFecha] = useState(""); // "2026-12-31"
return (
  <DatePicker label="Fecha de nacimiento" value={fecha} onChange={setFecha} />
);
```

## DatePicker

Selector de fecha con calendario (días, meses y años). Devuelve ISO `AAAA-MM-DD` en hora local.

| Prop                | Tipo                     | Req. | Por defecto | Descripción                                                                                                                        |
| ------------------- | ------------------------ | ---- | ----------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `onChange`          | `(date: string) => void` | sí   |             | Recibe la fecha en ISO "YYYY-MM-DD", o "" al borrarla.                                                                             |
| `value`             | `string`                 | sí   |             | Fecha en ISO "YYYY-MM-DD", o "" si está vacía.                                                                                     |
| `className`         | `string`                 |      | ``          |                                                                                                                                    |
| `disabled`          | `boolean`                |      | `false`     |                                                                                                                                    |
| `error`             | `string`                 |      |             |                                                                                                                                    |
| `hint`              | `string`                 |      |             |                                                                                                                                    |
| `id`                | `string`                 |      |             | id del input; si no se pasa se genera uno (la etiqueta se asocia sola).                                                            |
| `label`             | `string`                 |      |             |                                                                                                                                    |
| `labels`            | `enum`                   |      |             | Textos de la interfaz; por defecto en el idioma de `locale` o del proveedor.                                                       |
| `locale`            | `string`                 |      |             | Idioma y formato: `es` (día/mes) o `en` (mes/día). Por defecto, el de `UiLocaleProvider` (sin proveedor, `es-PE`).                 |
| `maxDate`           | `string`                 |      |             | Última fecha que se puede elegir ("YYYY-MM-DD"); las posteriores quedan deshabilitadas.                                            |
| `minDate`           | `string`                 |      |             | Primera fecha que se puede elegir ("YYYY-MM-DD"); las anteriores quedan deshabilitadas.                                            |
| `mobileFullScreen`  | `boolean`                |      | `true`      | En pantallas pequeñas (< 640 px) el calendario se abre a pantalla completa y vuelve al campo al elegir la fecha. Por defecto true. |
| `name`              | `string`                 |      |             | name del input.                                                                                                                    |
| `openCalendarLabel` | `string`                 |      |             | Texto del botón que abre el calendario (accesibilidad). @deprecated Usa `labels.openCalendar`.                                     |
| `placeholder`       | `string`                 |      |             |                                                                                                                                    |
| `readOnly`          | `boolean`                |      | `false`     |                                                                                                                                    |
| `required`          | `boolean`                |      | `false`     |                                                                                                                                    |

<!-- catalogo:fin -->
