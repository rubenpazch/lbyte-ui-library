<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# DatePicker

> **Obsoleto.** Usa `DateInput`: tiene lo mismo (también saltar de año y `readOnly`), tamaños y avisos. No lo uses en código nuevo.

Selector de fecha con calendario (días, meses y años). Devuelve ISO `AAAA-MM-DD` en hora local.

```tsx
import { DatePicker } from "@rubenpazch/ui";
```

- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/formularios-datepicker--docs>

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
const [fecha, setFecha] = useState(""); // "2026-12-31"
return (
  <DatePicker label="Fecha de nacimiento" value={fecha} onChange={setFecha} />
);
```

## Props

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
