---
"@rubenpazch/tokens": minor
"@rubenpazch/shared": minor
"@rubenpazch/autocomplete": minor
"@rubenpazch/date-input": minor
"@rubenpazch/money-input": minor
"@rubenpazch/phone-input": minor
"@rubenpazch/textarea": minor
"@rubenpazch/icon-button": minor
"@rubenpazch/numeric-up-picker": minor
"@rubenpazch/select": minor
"@rubenpazch/ui": minor
---

Campos de formulario alineados en tres tamaños. Todo campo del mismo tamaño mide lo mismo (tokens `--lb-control-height-sm|md|lg`: 34, 44 y 56 px, borde incluido) y su etiqueta es la misma (14 px, separada `--lb-control-label-gap`), así que en una fila las etiquetas y las cajas quedan alineadas, sea cual sea el componente. Historia "Formularios/Tamaños alineados".

- `size` (`sm`, `md` por defecto, `lg`) nuevo en Autocomplete, DateInput, MoneyInput, PhoneInput y Textarea.
- Autocomplete: `aria-label` para usarlo sin etiqueta visible (una celda de tabla); con texto libre (`freeSolo`) no abre una lista vacía.
- IconButton: tamaño `lg` (48 px).
- NumericUpPicker: md pasa de 48 a 44 px y lg de 64 a 56 px; la etiqueta ya no cambia con el tamaño; en sm el botón "+" ya no se sale de la caja.
- DateInput y MoneyInput pasan de 39 a 44 px en md, como TextInput y Select.
- Tokens: `controlHeight` en `tokens.ts` y `h-lb-control-sm|md|lg` en el puente de Tailwind.
