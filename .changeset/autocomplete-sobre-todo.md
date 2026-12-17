---
"@rubenpazch/autocomplete": minor
"@rubenpazch/ui": minor
"@rubenpazch/time-input": patch
"@rubenpazch/identification-input": patch
---

Autocomplete: la lista se ve completa dentro de un Modal, un Drawer, una tabla o cualquier contenedor con desplazamiento, y queda sobre barras fijas y otros elementos. Se abre hacia el lado donde cabe, sigue a su campo al desplazar y se cierra si el campo deja de verse. Con muchas opciones se desplaza con el mouse (antes solo con el teclado), y Escape cierra la lista sin cerrar la ventana que la contiene. TimeInput e IdentificationInput ya no llevan adentro una copia propia de Autocomplete.
