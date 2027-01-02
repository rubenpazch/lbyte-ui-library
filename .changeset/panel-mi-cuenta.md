---
"@rubenpazch/shared": minor
"@rubenpazch/sidebar": patch
"@rubenpazch/sidebar-user": minor
"@rubenpazch/ui": minor
---

`SidebarUser` con `panel`: el pie del menú queda en una sola fila y abre al lado el panel «Mi cuenta», con el perfil, el tema y el alto contraste (si la app usa `UiThemeProvider`), las opciones de la app (`menuItems`, `panelContent`) y «Cerrar sesión». Sin `panel`, todo sigue igual. Nuevo hook `useOptionalUiTheme`, que devuelve `null` si no hay proveedor.

Corregido: con el menú contraído, el nombre accesible de la fila coincide con lo que se ve, y el foco de un diálogo ya no cae en una opción no elegida. En el menú de color (`tone="solid"`) con tema oscuro, la marca se apaga hacia el color de la página y la opción activa es un velo, no un bloque blanco. Con alto contraste, cualquier color de marca llega a 7:1 con su texto.
