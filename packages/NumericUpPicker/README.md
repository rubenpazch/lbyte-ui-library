# NumericUpPicker

Generated component package.

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Campo numérico con botones +/-, signo opcional, solo enteros, ayuda, advertencia y error.

- **Usar cuando:** Ajustar un valor por pasos (cantidades, graduaciones con signo).
- **Evitar cuando:** Montos de dinero: usa NumericPicker.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/numeric-up-picker
```

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
const [esfera, setEsfera] = useState("-1.25");
return (
  <NumericUpPicker
    label="Esfera"
    value={esfera}
    onChange={setEsfera}
    min={-20}
    max={20}
    step={0.25}
    showSign
  />
);
```

## NumericUpPicker

Campo numérico con botones − y +, signo opcional, solo enteros, ayuda, advertencia y error.

| Prop              | Tipo                                                                                                                      | Req. | Por defecto | Descripción                                                                                                                                                                                                                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------- | ---- | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `onChange`        | `(value: string) => void`                                                                                                 | sí   |             | Recibe el valor como texto. Los botones y las flechas entregan el número con 2 decimales ("12.50") o entero con `integerOnly`; al salir del campo se ajusta a `min`/`max`.                                                                                                                     |
| `value`           | `string \| number`                                                                                                        | sí   |             | Valor actual; "" si está vacío. Mientras se escribe puede ser parcial ("-", "1.").                                                                                                                                                                                                             |
| `alwaysNegative`  | `boolean`                                                                                                                 |      | `false`     | El valor siempre es negativo: el "-" se pone solo y `min`/`max` se comparan por valor absoluto (p. ej. el cilindro de una receta).                                                                                                                                                             |
| `clampOnBlur`     | `boolean`                                                                                                                 |      | `true`      | Al salir del campo, ajustar a `min`/`max` lo que se escribió (por defecto true). Con false el número se queda como se escribió y, si está fuera del rango, el campo se marca con error y dice el límite: úsalo en montos y cantidades, donde cambiar el número en silencio es peor que avisar. |
| `className`       | `string`                                                                                                                  |      | ``          |                                                                                                                                                                                                                                                                                                |
| `clearable`       | `boolean`                                                                                                                 |      | `false`     | Muestra un botón × para vaciar el campo cuando tiene valor.                                                                                                                                                                                                                                    |
| `defaultToZero`   | `boolean`                                                                                                                 |      | `false`     | Con el campo vacío, + y − empiezan desde 0. Por defecto, + empieza en `min` y − en `max`.                                                                                                                                                                                                      |
| `disabled`        | `boolean`                                                                                                                 |      | `false`     |                                                                                                                                                                                                                                                                                                |
| `error`           | `string`                                                                                                                  |      |             |                                                                                                                                                                                                                                                                                                |
| `hint`            | `string`                                                                                                                  |      |             |                                                                                                                                                                                                                                                                                                |
| `id`              | `string`                                                                                                                  |      |             | id del input; si no se pasa se genera uno.                                                                                                                                                                                                                                                     |
| `integerOnly`     | `boolean`                                                                                                                 |      | `false`     | Solo enteros, sin decimales (cantidades, unidades).                                                                                                                                                                                                                                            |
| `label`           | `string`                                                                                                                  |      |             |                                                                                                                                                                                                                                                                                                |
| `labels`          | `Partial<{ increase: string; decrease: string; clear: string; outOfRange: string; belowMin: string; aboveMax: string; }>` |      |             | Textos (por defecto, los del idioma activo): `decrease`, `increase`, `clear`.                                                                                                                                                                                                                  |
| `max`             | `number`                                                                                                                  |      |             | Valor máximo: los botones no suben de aquí y al salir del campo se ajusta.                                                                                                                                                                                                                     |
| `min`             | `number`                                                                                                                  |      |             | Valor mínimo: los botones no bajan de aquí y al salir del campo se ajusta.                                                                                                                                                                                                                     |
| `name`            | `string`                                                                                                                  |      |             | name del input.                                                                                                                                                                                                                                                                                |
| `onBlur`          | `() => void`                                                                                                              |      |             |                                                                                                                                                                                                                                                                                                |
| `onClear`         | `() => void`                                                                                                              |      |             | Se llama después de vaciar el campo con el botón × (además de `onChange("")`).                                                                                                                                                                                                                 |
| `onFocus`         | `() => void`                                                                                                              |      |             |                                                                                                                                                                                                                                                                                                |
| `placeholder`     | `string`                                                                                                                  |      |             |                                                                                                                                                                                                                                                                                                |
| `required`        | `boolean`                                                                                                                 |      | `false`     |                                                                                                                                                                                                                                                                                                |
| `showSign`        | `boolean`                                                                                                                 |      | `false`     | Muestra siempre el signo: "+1.25" además de "-1.25" (p. ej. graduaciones).                                                                                                                                                                                                                     |
| `size`            | `"sm" \| "md" \| "lg" \| "small" \| "medium" \| "large"`                                                                  |      | `md`        | Tamaño: sm, md (por defecto) o lg.                                                                                                                                                                                                                                                             |
| `step`            | `number`                                                                                                                  |      | `0.01`      | Cuánto suman o restan los botones y las flechas ↑ ↓ (por defecto 0.01).                                                                                                                                                                                                                        |
| `useMinAsDefault` | `boolean`                                                                                                                 |      | `false`     | Campo obligatorio que queda vacío al salir: con true se rellena con `min` solo si el usuario llegó a enfocarlo; con false (por defecto) se rellena con `min` siempre.                                                                                                                          |
| `warning`         | `string`                                                                                                                  |      |             |                                                                                                                                                                                                                                                                                                |

**Tipos de `@rubenpazch/numeric-up-picker`**

- `NumericUpPickerSize` = `SizeProp`: Tamaño: `sm`, `md`, `lg` (también acepta los nombres antiguos small, medium, large).

<!-- catalogo:fin -->
