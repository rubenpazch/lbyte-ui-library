# @rubenpazch/data-table

## 0.3.13

### Patch Changes

- Updated dependencies [11df3e0]
  - @rubenpazch/shared@5.17.0
  - @rubenpazch/empty-state@0.1.19
  - @rubenpazch/skeleton@0.1.19

## 0.3.12

### Patch Changes

- Updated dependencies [2aa25d0]
  - @rubenpazch/tokens@0.10.1
  - @rubenpazch/empty-state@0.1.18
  - @rubenpazch/skeleton@0.1.18

## 0.3.11

### Patch Changes

- Updated dependencies [c90b109]
- Updated dependencies [4f1b36c]
  - @rubenpazch/tokens@0.10.0
  - @rubenpazch/shared@5.16.0
  - @rubenpazch/empty-state@0.1.17
  - @rubenpazch/skeleton@0.1.17

## 0.3.10

### Patch Changes

- Updated dependencies [5dc03a7]
  - @rubenpazch/tokens@0.9.0
  - @rubenpazch/shared@5.15.0
  - @rubenpazch/empty-state@0.1.16
  - @rubenpazch/skeleton@0.1.16

## 0.3.9

### Patch Changes

- Updated dependencies [be44d1d]
  - @rubenpazch/shared@5.14.0
  - @rubenpazch/empty-state@0.1.15
  - @rubenpazch/skeleton@0.1.15

## 0.3.8

### Patch Changes

- 60502b4: Tema oscuro completo, alto contraste y usabilidad.

  - **Temas**: `UiThemeProvider`, `useUiTheme` y `applyStoredTheme`. Modo oscuro en todos los componentes, alto contraste (WCAG AAA) y modo de contraste de Windows. Nada cambia de tema si la app no lo activa.
  - **Marca**: nuevo token `--lb-color-brand`; en oscuro y alto contraste el color primario se deriva de él.
  - **Montos**: `MoneyInput` y `NumericUpPicker` aceptan `clampOnBlur={false}`: un valor fuera de rango se marca con error en vez de cambiarse en silencio (#99). `MoneyInput` vuelve a seleccionar el monto al enfocar: escribir 700 sobre 70 daba 70,700.
  - **Se ve distinto en claro**: verde, naranja y celeste son más oscuros para que el texto blanco se lea (4.5:1), y los textos secundarios también. Los colores de `Avatar` cambian por lo mismo.
  - **Tocar y foco**: botones × de 24 px, foco visible en `IconButton`, `NumericUpPicker`, casillas y opciones.
  - **Empaquetado**: ningún paquete lleva ya copias de otros (iconos, `Button`, `Select`…).
  - **IconButton**: `labelPosition` ahora funciona.
  - **Retirados**: `PrescriptionCard`, `PrescriptionEyeCard`, `PatientDetails` y `PatientSearch`, obsoletos desde 0.16.0.

- Updated dependencies [60502b4]
  - @rubenpazch/empty-state@0.1.14
  - @rubenpazch/shared@5.13.0
  - @rubenpazch/skeleton@0.1.14
  - @rubenpazch/tokens@0.8.0

## 0.3.7

### Patch Changes

- ff9e062: Contexto para agentes al día: el catálogo (`docs/COMPONENTES.md` y `catalogo.json`) explica también los tipos que arma la app (`DataTableColumn`, `SidebarItem`, `TreeNode`…), campo por campo, y las funciones y hooks con su firma. La guía `AGENTS.md` nombra todos los componentes vigentes, `reset.css`, los iconos, los obsoletos y cómo buscar en el catálogo.
- Updated dependencies [ff9e062]
  - @rubenpazch/shared@5.12.1
  - @rubenpazch/tokens@0.7.1
  - @rubenpazch/empty-state@0.1.13
  - @rubenpazch/skeleton@0.1.13

## 0.3.6

### Patch Changes

- Updated dependencies [929bdd8]
  - @rubenpazch/tokens@0.7.0
  - @rubenpazch/empty-state@0.1.12
  - @rubenpazch/skeleton@0.1.12

## 0.3.5

### Patch Changes

- Updated dependencies [8d23a94]
  - @rubenpazch/shared@5.12.0
  - @rubenpazch/empty-state@0.1.11
  - @rubenpazch/skeleton@0.1.11

## 0.3.4

### Patch Changes

- Updated dependencies [7027f87]
  - @rubenpazch/shared@5.11.0
  - @rubenpazch/empty-state@0.1.10
  - @rubenpazch/skeleton@0.1.10

## 0.3.3

### Patch Changes

- Updated dependencies [3b2b974]
  - @rubenpazch/shared@5.10.0
  - @rubenpazch/empty-state@0.1.9
  - @rubenpazch/skeleton@0.1.9

## 0.3.2

### Patch Changes

- Updated dependencies [f18f271]
- Updated dependencies [c608944]
  - @rubenpazch/shared@5.9.0
  - @rubenpazch/tokens@0.6.0
  - @rubenpazch/empty-state@0.1.8
  - @rubenpazch/skeleton@0.1.8

## 0.3.1

### Patch Changes

- Updated dependencies [7ae3d92]
  - @rubenpazch/shared@5.8.0
  - @rubenpazch/empty-state@0.1.7
  - @rubenpazch/skeleton@0.1.7

## 0.3.0

### Minor Changes

- 65a7600: DataTable: `nowrap` deja cada celda en una sola línea (con scroll horizontal si no cabe). Junto con `dense`, filas compactas en vertical.

## 0.2.3

### Patch Changes

- Updated dependencies [c06d102]
  - @rubenpazch/shared@5.7.0
  - @rubenpazch/empty-state@0.1.6
  - @rubenpazch/skeleton@0.1.6

## 0.2.2

### Patch Changes

- Updated dependencies [5f9a2be]
  - @rubenpazch/shared@5.6.0
  - @rubenpazch/empty-state@0.1.5
  - @rubenpazch/skeleton@0.1.5

## 0.2.1

### Patch Changes

- Updated dependencies [9de54f9]
  - @rubenpazch/shared@5.5.0
  - @rubenpazch/empty-state@0.1.4
  - @rubenpazch/skeleton@0.1.4

## 0.2.0

### Minor Changes

- 53d9644: **Idiomas: `UiLocaleProvider` (castellano e inglés).** Una app entera cambia de idioma con un solo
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

### Patch Changes

- Updated dependencies [53d9644]
  - @rubenpazch/shared@5.4.0
  - @rubenpazch/empty-state@0.1.3
  - @rubenpazch/skeleton@0.1.3

## 0.1.2

### Patch Changes

- Updated dependencies [f747c04]
  - @rubenpazch/shared@5.3.0
  - @rubenpazch/empty-state@0.1.2
  - @rubenpazch/skeleton@0.1.2

## 0.1.1

### Patch Changes

- 1a4b995: Tema por marca: nuevos tokens `--lb-color-primary-subtle`, `-border`, `-accent` y `-strong`, derivados de `--lb-color-primary` con `color-mix` (también en modo oscuro). Los componentes los usan en lugar de `--lb-color-blue-*` para los tonos del color principal, así que basta con redefinir `--lb-color-primary` para cambiar la marca de toda la interfaz. Las variantes `info` siguen en azul.
- Updated dependencies [1a4b995]
  - @rubenpazch/tokens@0.5.0
  - @rubenpazch/empty-state@0.1.1
  - @rubenpazch/skeleton@0.1.1

## 0.1.0

### Minor Changes

- d0f0768: Accesibilidad, español por defecto, API común y 19 componentes nuevos.

  **Componentes nuevos:** Modal, Alert, Badge, Card, EmptyState, Skeleton, ProgressBar, Textarea, Switch, MoneyInput (+ formatMoney), SegmentedControl, FormField (+ FormRow, FormActions), Tooltip, Menu, PageHeader, MonthNavigator, DataTable, Sidebar (barra vertical colapsable y cajón en móvil) y AppShell.

  **Correcciones:**

  - NumericPicker no dejaba escribir números de más de un dígito.
  - DateInput: en español no se podía escribir la fecha y en Perú mostraba el día anterior (UTC); "Hoy" elegía mal la fecha al navegar a otro mes.
  - CheckboxInput generaba un id nuevo en cada render.
  - NumericUpPicker mostraba el error con el icono de éxito; TextInput no mostraba `warning`.
  - 59 iconos dependían de Tailwind para tener tamaño.

  **Accesibilidad:** etiquetas asociadas e `aria-invalid`/`aria-describedby` en todos los campos; ConfirmationDialog es un `alertdialog` (Escape, foco retenido); Tabs usa el patrón tablist; Autocomplete el patrón combobox; Stepper y Pagination marcan el paso/página actual.

  **API (sin romper):** `size` acepta `sm`/`md`/`lg` además de `small`/`medium`/`large`; `id`, `name` y `ref` en los campos; `Pagination.onPageChange(page)`.

  **Cambio de valores por defecto:** textos en español, `DateInput`/`DatePicker` con `locale="es"` (DD/MM/AAAA). Para el comportamiento anterior pasa `locale="en"` y los textos con sus props (`labels`, `confirmText`…).

### Patch Changes

- Updated dependencies [d0f0768]
  - @rubenpazch/shared@5.2.0
  - @rubenpazch/tokens@0.4.0
  - @rubenpazch/empty-state@0.1.0
  - @rubenpazch/skeleton@0.1.0
