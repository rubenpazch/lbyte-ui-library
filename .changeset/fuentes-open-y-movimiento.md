---
"@rubenpazch/icons": major
"@rubenpazch/shared": minor
"@rubenpazch/ui": minor
"@rubenpazch/drawer": minor
"@rubenpazch/confirmation-dialog": minor
"@rubenpazch/overlay-loader": minor
"@rubenpazch/filters": patch
"@rubenpazch/autocomplete": patch
"@rubenpazch/button": patch
"@rubenpazch/chip": patch
"@rubenpazch/draggable-list": patch
"@rubenpazch/loading-spinner": patch
"@rubenpazch/stepper": patch
"@rubenpazch/tabs": patch
"@rubenpazch/toast": patch
---

Instalación más ligera, `open` en todos los diálogos y menos movimiento para quien lo pide.

- **Retirado `MaterialIcon`** y sus fuentes: ninguna app lo usaba y cada instalación descargaba 16 MB. Usa los iconos SVG.
- **`open`** también en `Drawer`, `ConfirmationDialog` y `OverlayLoader`, como en `Modal`. `isOpen` y `visible` siguen funcionando.
- **Movimiento reducido**: los componentes que se desplazan, rebotan o giran respetan `prefers-reduced-motion`.
