---
"@rubenpazch/shared": minor
"@rubenpazch/ui": minor
"@rubenpazch/date-input": minor
"@rubenpazch/date-picker": minor
"@rubenpazch/tooltip": minor
"@rubenpazch/icon-button": minor
"@rubenpazch/autocomplete": patch
"@rubenpazch/drawer": patch
"@rubenpazch/info-tip": patch
"@rubenpazch/patient-details": patch
"@rubenpazch/prescription-card": patch
"@rubenpazch/tree-view": patch
---

DateInput, DatePicker (y con ellos DateRangePicker), Tooltip, InfoTip y la ayuda de IconButton se ven completos dentro de un Modal, un Drawer o cualquier contenedor que recorta, y junto a los bordes de la pantalla: pasan al lado donde caben. Escape cierra una capa a la vez: primero el calendario, después la ventana que lo contiene. `@rubenpazch/shared` trae `useFloatingPanel`, para colocar un panel junto a su elemento y por encima de todo. Los paquetes que llevaban adentro una copia de IconButton, Button o Tooltip ahora usan la publicada.
