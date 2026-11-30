---
"@rubenpazch/drawer": minor
"@rubenpazch/select": minor
"@rubenpazch/ui": minor
---

Traído de optica (fase 2b de su migración):

- `Drawer`: `keepMounted` conserva el contenido mientras está cerrado (oculto con `aria-hidden` e `inert`, fuera del teclado): lo escrito o elegido dentro sigue ahí al volver a abrirlo. Por defecto se sigue quitando al cerrar.
- `Drawer`: cada drawer se nombra con su propio título (antes todos usaban `id="drawer-title"` y, con dos abiertos, el segundo tomaba el nombre del primero). El botón de cerrar es `type="button"`: dentro de un formulario ya no lo envía.
- `Select`: `size` (`sm`, `md` por defecto, `lg`; también `small`, `medium`, `large`) para filas compactas, como el método de pago dentro de un panel.
