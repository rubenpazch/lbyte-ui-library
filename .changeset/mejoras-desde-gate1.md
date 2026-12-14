---
"@rubenpazch/ui": minor
"@rubenpazch/tree-view": minor
"@rubenpazch/code-parts": minor
"@rubenpazch/info-tip": minor
"@rubenpazch/icons": minor
"@rubenpazch/tooltip": minor
"@rubenpazch/select": minor
"@rubenpazch/shared": minor
"@rubenpazch/autocomplete": patch
---

Mejoras pedidas desde Gate 1:

- **Nuevos** `TreeView` (árbol con líneas guía y acciones por nodo), `CodeParts` (un código con cada parte en su color) e `InfoTip` (icono ⓘ o ⚠ con su explicación en un tooltip), traídos de gate1-ui.
- **Iconos:** `ArrowLeftIcon` y `ArrowRightIcon` estaban cambiados; ahora cada uno apunta a donde dice su nombre. Si una app los usaba al revés para compensar, debe intercambiarlos. Nuevo `UtensilsIcon` (restaurantes y comidas).
- **Autocomplete:** la lista se desplaza solo cuando la opción se marca con el teclado (con el mouse, desplazarla bajo el puntero hacía que el clic cayera en otra opción), y presionar una opción ya no le quita el foco al campo: un clic lento la elige igual. Arregla también `TimeInput`.
- **Select:** acepta `aria-label`, para usarlo sin etiqueta visible en una fila o una celda.
- **Tooltip:** `tone="warning"` y el texto largo se ajusta aunque el tooltip esté dentro de algo que no corta líneas.
