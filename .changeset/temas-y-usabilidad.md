---
"@rubenpazch/numeric-picker": patch
"@rubenpazch/numeric-up-picker": minor
"@rubenpazch/alert": patch
"@rubenpazch/app-shell": patch
"@rubenpazch/auth-gate": patch
"@rubenpazch/autocomplete": patch
"@rubenpazch/avatar": patch
"@rubenpazch/badge": patch
"@rubenpazch/bottom-navigation": patch
"@rubenpazch/breadcrumbs": patch
"@rubenpazch/button": patch
"@rubenpazch/card": patch
"@rubenpazch/checkbox-input": patch
"@rubenpazch/chip": patch
"@rubenpazch/code-parts": patch
"@rubenpazch/collapsible": patch
"@rubenpazch/confirmation-dialog": patch
"@rubenpazch/data-table": patch
"@rubenpazch/date-input": patch
"@rubenpazch/date-picker": patch
"@rubenpazch/date-range-picker": patch
"@rubenpazch/density-toggle": patch
"@rubenpazch/description-list": patch
"@rubenpazch/draggable-list": patch
"@rubenpazch/drawer": patch
"@rubenpazch/empty-state": patch
"@rubenpazch/file-upload": patch
"@rubenpazch/filters": patch
"@rubenpazch/form-field": patch
"@rubenpazch/icon-button": minor
"@rubenpazch/icons": patch
"@rubenpazch/identification-input": patch
"@rubenpazch/image-upload": patch
"@rubenpazch/image-viewer": patch
"@rubenpazch/info-row": patch
"@rubenpazch/info-tip": patch
"@rubenpazch/layout": patch
"@rubenpazch/list": patch
"@rubenpazch/loading-spinner": patch
"@rubenpazch/menu": patch
"@rubenpazch/modal": patch
"@rubenpazch/money-input": minor
"@rubenpazch/month-navigator": patch
"@rubenpazch/overlay-loader": patch
"@rubenpazch/page-header": patch
"@rubenpazch/pagination": patch
"@rubenpazch/phone-input": patch
"@rubenpazch/pin-input": patch
"@rubenpazch/progress-bar": patch
"@rubenpazch/radio-button": patch
"@rubenpazch/segmented-control": patch
"@rubenpazch/select": patch
"@rubenpazch/shared": minor
"@rubenpazch/sidebar": patch
"@rubenpazch/sidebar-user": patch
"@rubenpazch/skeleton": patch
"@rubenpazch/stepper": patch
"@rubenpazch/switch": patch
"@rubenpazch/tabs": patch
"@rubenpazch/text": patch
"@rubenpazch/text-input": patch
"@rubenpazch/textarea": patch
"@rubenpazch/time-input": patch
"@rubenpazch/timeline": patch
"@rubenpazch/toast": patch
"@rubenpazch/tokens": minor
"@rubenpazch/tooltip": patch
"@rubenpazch/tree-view": patch
"@rubenpazch/turnstile": patch
"@rubenpazch/ui": minor
"@rubenpazch/user-card": patch
---

Tema oscuro completo, alto contraste y usabilidad.

- **Temas**: `UiThemeProvider`, `useUiTheme` y `applyStoredTheme`. Modo oscuro en todos los componentes, alto contraste (WCAG AAA) y modo de contraste de Windows. Nada cambia de tema si la app no lo activa.
- **Marca**: nuevo token `--lb-color-brand`; en oscuro y alto contraste el color primario se deriva de él.
- **Montos**: `MoneyInput` y `NumericUpPicker` aceptan `clampOnBlur={false}`: un valor fuera de rango se marca con error en vez de cambiarse en silencio (#99). `MoneyInput` vuelve a seleccionar el monto al enfocar: escribir 700 sobre 70 daba 70,700.
- **Se ve distinto en claro**: verde, naranja y celeste son más oscuros para que el texto blanco se lea (4.5:1), y los textos secundarios también. Los colores de `Avatar` cambian por lo mismo.
- **Tocar y foco**: botones × de 24 px, foco visible en `IconButton`, `NumericUpPicker`, casillas y opciones.
- **Empaquetado**: ningún paquete lleva ya copias de otros (iconos, `Button`, `Select`…).
- **IconButton**: `labelPosition` ahora funciona.
- **Retirados**: `PrescriptionCard`, `PrescriptionEyeCard`, `PatientDetails` y `PatientSearch`, obsoletos desde 0.16.0.
