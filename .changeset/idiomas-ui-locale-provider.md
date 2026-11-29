---
"@rubenpazch/alert": minor
"@rubenpazch/app-shell": minor
"@rubenpazch/auth-gate": minor
"@rubenpazch/autocomplete": minor
"@rubenpazch/bottom-navigation": minor
"@rubenpazch/checkbox-input": minor
"@rubenpazch/chip": minor
"@rubenpazch/confirmation-dialog": minor
"@rubenpazch/data-table": minor
"@rubenpazch/date-input": minor
"@rubenpazch/date-picker": minor
"@rubenpazch/date-range-picker": minor
"@rubenpazch/description-list": minor
"@rubenpazch/drawer": minor
"@rubenpazch/file-upload": minor
"@rubenpazch/identification-input": minor
"@rubenpazch/image-upload": minor
"@rubenpazch/image-viewer": minor
"@rubenpazch/menu": minor
"@rubenpazch/modal": minor
"@rubenpazch/money-input": minor
"@rubenpazch/month-navigator": minor
"@rubenpazch/numeric-picker": minor
"@rubenpazch/numeric-up-picker": minor
"@rubenpazch/overlay-loader": minor
"@rubenpazch/page-header": minor
"@rubenpazch/pagination": minor
"@rubenpazch/phone-input": minor
"@rubenpazch/pin-input": minor
"@rubenpazch/radio-button": minor
"@rubenpazch/shared": minor
"@rubenpazch/sidebar": minor
"@rubenpazch/stepper": minor
"@rubenpazch/tabs": minor
"@rubenpazch/text-input": minor
"@rubenpazch/timeline": minor
"@rubenpazch/toast": minor
"@rubenpazch/turnstile": minor
"@rubenpazch/ui": minor
"@rubenpazch/user-card": minor
---

**Idiomas: `UiLocaleProvider` (castellano e inglés).** Una app entera cambia de idioma con un solo
proveedor, sin pasar textos componente por componente:

```tsx
import { UiLocaleProvider } from "@rubenpazch/ui";

<UiLocaleProvider locale="en">
  <App />
</UiLocaleProvider>;
```

- Cambia los textos visibles y accesibles de los 38 componentes con texto propio, y el formato de
  números, fechas y orden alfabético (`es-PE` / `en-US`; `intlLocale` lo ajusta). Días y meses del
  calendario salen de `Intl`; los países de `PhoneInput`, de `Intl.DisplayNames`.
- `messages` cambia un texto para toda la app; la prop `labels` (nueva en todos los componentes con
  texto) lo cambia en un uso. Tipos: `UiMessages`; diccionarios: `uiMessagesEs`, `uiMessagesEn`.
- **Sin proveedor todo sigue en castellano**, como antes. Arreglados los 13 textos que no se podían
  cambiar (migas de `PageHeader`, menú lateral de `AppShell` → nuevo `sidebarLabels`, `DataTable`,
  botones de `Pagination`, `RadioGroup`, `MoneyInput`) y los formatos fijos (`Pagination` usaba
  `"es-PE"` en su resumen).
- Obsoletas (siguen funcionando): `closeLabel` (Alert, Drawer, Modal), `closeAriaLabel` (Toast),
  `deleteAriaLabel` (Chip), `passwordToggleLabels` (TextInput; ahora acepta solo `show` o `hide`) y
  `openCalendarLabel` (DatePicker): usa `labels`.
- Cambios visibles: `ToastProvider` anuncia "Cerrar notificación" (antes "Cerrar mensaje");
  `IdentificationInput` muestra las ayudas de cada documento en castellano (antes en inglés:
  "Enter 8 digits"); `DatePicker` abrevia septiembre "Set" en `es-PE`. `PHONE_COUNTRIES` ya no trae
  `name` (sale del idioma; `name` sigue aceptándose para cambiarlo) y se exporta `countryName`.
- Nuevo `pnpm textos:check` en el CI: falla si un componente tiene texto escrito en el código.
  Detalle en `docs/textos-e-idiomas.md`.
