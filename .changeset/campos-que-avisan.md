---
"@rubenpazch/tokens": minor
"@rubenpazch/shared": minor
"@rubenpazch/date-input": minor
"@rubenpazch/numeric-up-picker": minor
"@rubenpazch/money-input": minor
"@rubenpazch/date-picker": patch
"@rubenpazch/numeric-picker": patch
"@rubenpazch/text-input": patch
"@rubenpazch/textarea": patch
"@rubenpazch/autocomplete": patch
"@rubenpazch/ui": minor
---

Los campos dicen cuándo cambian lo que se escribió:

- `NumericUpPicker` y `MoneyInput`: al ajustar a `min`/`max` avisan qué se escribió y a cuánto se cambió.
- `DateInput`: si lo escrito no es una fecha o no cumple `minDate`/`maxDate`, vuelve la anterior y lo dice.
- `DateInput` y `DatePicker`: borrar el texto borra la fecha; antes el campo quedaba vacío y la app conservaba la anterior.
- `DateInput`: en escritorio, un clic en el campo abría el calendario y lo cerraba al instante; ahora queda abierto.
- `DateInput`: el título del mes abre la lista de años y meses; nueva prop `readOnly`.
- `DatePicker`: la vista de meses mostraba el año anterior al pasar de diciembre a enero.
- Textos de ejemplo en cursiva y más claros (`--lb-color-placeholder`, `--lb-font-style-placeholder`) para que no parezcan un dato escrito.
- Obsoletos, siguen funcionando: `DatePicker` (usa `DateInput`) y `NumericPicker` (usa `MoneyInput` o `NumericUpPicker`).
