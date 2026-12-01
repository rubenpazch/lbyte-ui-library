---
"@rubenpazch/drawer": patch
"@rubenpazch/ui": patch
---

`Drawer`: al abrirse ya no le quita el foco a un campo de adentro que ya lo tiene. Antes enfocaba su panel dos cuadros después de abrir; si en ese momento el usuario ya estaba en un campo con el texto seleccionado, el campo perdía el foco y lo que escribía entraba en otro lugar. En optica, un adelanto de 70 se guardaba como 700 y luego como el total. Si el foco está fuera del panel, se sigue enfocando el panel como antes.
