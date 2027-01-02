---
"@rubenpazch/toast": minor
"@rubenpazch/app-shell": minor
"@rubenpazch/ui": minor
---

Los avisos de `useToast()` dentro de `AppShell` salen en una franja de borde a borde sobre la cabecera, los paneles y los diálogos: ya no empujan el contenido, no tapan el menú y no se imprimen. En el celular, el botón del aviso baja de línea. Para un layout propio, `<ToastRegion variant="band" />` con `--lb-page-left`. Las apps que lo resolvían por su cuenta pueden quitar su copia.
