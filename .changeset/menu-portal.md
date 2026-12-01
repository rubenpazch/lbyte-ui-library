---
"@rubenpazch/menu": minor
"@rubenpazch/ui": minor
---

`Menu`: el panel se abre en un portal (`document.body`, posición fija) junto al botón. Traído de optica (fase 2e de su migración), donde su `ActionMenu` local ya lo hacía y ahora lo reemplaza este `Menu`. Antes el panel iba dentro del botón con `position: absolute`: una tarjeta con `overflow: hidden` (la de recetas en optica) lo recortaba, y cerca del borde inferior de la ventana se abría fuera de la pantalla.

- `align="end"` (por defecto) alinea el borde derecho del panel con el del botón; `"start"`, los izquierdos. Siempre queda dentro de la ventana, a 8 px de los bordes.
- Si abajo no cabe y arriba hay más lugar, se abre hacia arriba. Se mide antes de pintar: aparece ya en su lugar, sin saltos.
- Sigue al botón al desplazar cualquier contenedor o cambiar el tamaño de la ventana, y se cierra si el botón sale de la vista (optica lo cerraba con cualquier desplazamiento).
- Queda sobre `Drawer` (z-index 50) y `Modal` (1000) con el mismo z-index de siempre (1050). Escape dentro del menú cierra solo el menú, ya no también el `Drawer` o `Modal` que lo contiene. Tab cierra el menú y devuelve el foco al botón, para que el orden de Tab siga desde ahí y no desde el final de la página.
- Sin cambios en las props. Seguro con SSR: el portal se monta después del primer render.
