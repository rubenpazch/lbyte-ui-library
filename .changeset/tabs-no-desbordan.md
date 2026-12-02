---
"@rubenpazch/tabs": patch
"@rubenpazch/ui": patch
---

`Tabs` ya no ensancha la página en pantallas angostas:

- Horizontales: si las pestañas no caben, la fila se desliza de lado (las pestañas no se encogen). Antes la fila hacía la página más ancha que la pantalla; en un celular eso corre todo de lado y los toques caen en otro lugar.
- Verticales: la columna de pestañas toma su ancho natural y el contenido se queda con el resto (`min-width: 0`), así una tabla ancha se ajusta a su columna en vez de empujar el diseño. Antes la columna tenía `width: 100%` y solo el ancho del contenido la contenía.

Traído de optica (fase 2e): «Configurar Categorías» con trece tipos de categoría.
