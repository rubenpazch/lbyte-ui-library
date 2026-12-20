---
"@rubenpazch/textarea": minor
"@rubenpazch/icons": minor
"@rubenpazch/sidebar-user": minor
"@rubenpazch/app-shell": minor
"@rubenpazch/shared": minor
"@rubenpazch/ui": minor
---

- Textarea crece con el texto por defecto: se lee completo, sin barra de desplazamiento. `maxRows` pone un tope opcional y `autoResize={false}` vuelve al área nativa de alto fijo. También se vuelve a medir al cambiar el ancho.
- Iconos nuevos: `PurchaseOrderIcon` (nota de pedido), `WorkOrderIcon` (orden de trabajo) y `PrintedTicketIcon` (ticket de la ticketera).
- SidebarUser: `onOpenProfile` convierte el avatar y el nombre en un botón al perfil ("Ver mi perfil").
- AppShell: sin `title` ni `headerActions`, la cabecera se oculta en tablet y escritorio; en celular queda solo el ☰ (y nada si hay barra inferior).
