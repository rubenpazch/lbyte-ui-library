---
"@rubenpazch/text-input": patch
"@rubenpazch/autocomplete": patch
"@rubenpazch/numeric-picker": patch
"@rubenpazch/icon-button": patch
"@rubenpazch/date-input": patch
"@rubenpazch/button": patch
"@rubenpazch/ui": patch
---

En las apps que no cargan `reset.css`, `TextInput`, `Autocomplete`, `NumericPicker` e `IconButton` mostraban el fondo del navegador: un gris fuera del tema en oscuro, y un círculo gris con borde en los botones de icono. `Button` con `disableElevation` muestra el foco del teclado, también en los días del calendario de `DateInput`.
