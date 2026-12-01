---
"@rubenpazch/button": patch
"@rubenpazch/ui": patch
---

`Button`: con `fullWidth`, un texto largo baja de línea dentro del botón en vez de salirse. Antes el texto no se cortaba nunca (`white-space: nowrap`) y, en un celular, un botón de ancho completo con un texto largo ensanchaba la página: todo se corría de lado, incluso los diálogos fijos, y los toques caían en otro lugar. En optica, «+ Agregar nueva cotización (reposición): copia lunas y montura» hacía que «Aceptar Presupuesto» no se pudiera pulsar en el celular. Los botones sin `fullWidth` no cambian.
