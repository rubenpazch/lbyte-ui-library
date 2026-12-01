---
"@rubenpazch/image-viewer": patch
"@rubenpazch/ui": patch
---

`ImageViewer`: al volver a una imagen ya vista ya no reaparece el zoom que tenía. La vista guardaba la imagen a la que pertenecía: de ida y vuelta sin hacer zoom en la otra, recuperaba el zoom anterior (y `+` seguía desde ahí). Ahora cada cambio de imagen empieza al 100 %, también con `index` controlado.
