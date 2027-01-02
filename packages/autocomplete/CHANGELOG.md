# @rubenpazch/autocomplete

## 5.6.13

### Patch Changes

- Updated dependencies [11df3e0]
  - @rubenpazch/shared@5.17.0
  - @rubenpazch/icons@7.1.2

## 5.6.12

### Patch Changes

- Updated dependencies [2aa25d0]
  - @rubenpazch/icons@7.1.1
  - @rubenpazch/tokens@0.10.1
  - @rubenpazch/loading-spinner@4.1.9

## 5.6.11

### Patch Changes

- 4f1b36c: Sistema de diseño: todos los componentes usan solo tokens, y `docs/SISTEMA-DE-DISENO.md` dice cuál va en cada caso.

  - Tokens nuevos: `--lb-font-size-2xs`, un `--lb-line-height-*` por tamaño, medios pasos de espacio (`0-5`, `1-5`, `2-5`), `--lb-duration-*`, `--lb-ease`, `--lb-z-*`, `--lb-focus-ring*` y `--lb-opacity-disabled`.
  - **Cambia cómo se ve:** `h1`…`h6` con `base.css` (y `--lb-font-size-h1`…`h6`) miden lo mismo que `<Heading level>`: un paso menos, en semibold. El título de `PageHeader` pasa a semibold.
  - **Cambia cómo se ve:** los campos comparten un solo halo de foco, lo deshabilitado una sola opacidad, y `Button` `contained` y los paneles flotantes usan las sombras de la librería.
  - `DateInput` y `DatePicker`: a pantalla completa en el celular, los días y el título usaban un token que no existía; ahora miden 16 px.
  - `@rubenpazch/shared` ya no agrega a cada app sus variables antiguas (`--bs-*`, `--primary`, `--white`…). Quien las use puede importar `@rubenpazch/shared/styles`.

  **Una ficha por componente.** El paquete trae `docs/llms.txt` (índice corto) y `docs/componentes/<Nombre>.md`
  (cuándo usarlo, ejemplo, props y tipos). Se publican también en <https://ui.lbyte.pe/llms.txt>, y cada página
  del Storybook dice cuándo usar el componente y si está obsoleto. `AGENTS.md` trae el bloque para copiar en el
  `CLAUDE.md` de cada app.

- Updated dependencies [c90b109]
- Updated dependencies [4f1b36c]
  - @rubenpazch/icons@7.1.0
  - @rubenpazch/tokens@0.10.0
  - @rubenpazch/shared@5.16.0
  - @rubenpazch/loading-spinner@4.1.8

## 5.6.10

### Patch Changes

- 5dc03a7: Los campos dicen cuándo cambian lo que se escribió:

  - `NumericUpPicker` y `MoneyInput`: al ajustar a `min`/`max` avisan qué se escribió y a cuánto se cambió.
  - `DateInput`: si lo escrito no es una fecha o no cumple `minDate`/`maxDate`, vuelve la anterior y lo dice.
  - `DateInput` y `DatePicker`: borrar el texto borra la fecha; antes el campo quedaba vacío y la app conservaba la anterior.
  - `DateInput`: en escritorio, un clic en el campo abría el calendario y lo cerraba al instante; ahora queda abierto.
  - `DateInput`: el título del mes abre la lista de años y meses; nueva prop `readOnly`.
  - `DatePicker`: la vista de meses mostraba el año anterior al pasar de diciembre a enero.
  - Textos de ejemplo en cursiva y más claros (`--lb-color-placeholder`, `--lb-font-style-placeholder`) para que no parezcan un dato escrito.
  - Obsoletos, siguen funcionando: `DatePicker` (usa `DateInput`) y `NumericPicker` (usa `MoneyInput` o `NumericUpPicker`).

- Updated dependencies [5dc03a7]
  - @rubenpazch/tokens@0.9.0
  - @rubenpazch/shared@5.15.0
  - @rubenpazch/loading-spinner@4.1.7
  - @rubenpazch/icons@7.0.1

## 5.6.9

### Patch Changes

- 88f75a6: En las apps que no cargan `reset.css`, `TextInput`, `Autocomplete`, `NumericPicker` e `IconButton` mostraban el fondo del navegador: un gris fuera del tema en oscuro, y un círculo gris con borde en los botones de icono. `Button` con `disableElevation` muestra el foco del teclado, también en los días del calendario de `DateInput`.

## 5.6.8

### Patch Changes

- be44d1d: Instalación más ligera, `open` en todos los diálogos y menos movimiento para quien lo pide.

  - **Retirado `MaterialIcon`** y sus fuentes: ninguna app lo usaba y cada instalación descargaba 16 MB. Usa los iconos SVG.
  - **`open`** también en `Drawer`, `ConfirmationDialog` y `OverlayLoader`, como en `Modal`. `isOpen` y `visible` siguen funcionando.
  - **Movimiento reducido**: los componentes que se desplazan, rebotan o giran respetan `prefers-reduced-motion`.

- Updated dependencies [be44d1d]
  - @rubenpazch/icons@7.0.0
  - @rubenpazch/shared@5.14.0
  - @rubenpazch/loading-spinner@4.1.6

## 5.6.7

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
  - @rubenpazch/icons@6.10.2
  - @rubenpazch/loading-spinner@4.1.5
  - @rubenpazch/shared@5.13.0
  - @rubenpazch/tokens@0.8.0

## 5.6.6

### Patch Changes

- ff9e062: Contexto para agentes al día: el catálogo (`docs/COMPONENTES.md` y `catalogo.json`) explica también los tipos que arma la app (`DataTableColumn`, `SidebarItem`, `TreeNode`…), campo por campo, y las funciones y hooks con su firma. La guía `AGENTS.md` nombra todos los componentes vigentes, `reset.css`, los iconos, los obsoletos y cómo buscar en el catálogo.
- Updated dependencies [ff9e062]
  - @rubenpazch/icons@6.10.1
  - @rubenpazch/shared@5.12.1
  - @rubenpazch/tokens@0.7.1
  - @rubenpazch/loading-spinner@4.1.4

## 5.6.5

### Patch Changes

- Updated dependencies [3a954da]
  - @rubenpazch/icons@6.10.0

## 5.6.4

### Patch Changes

- Updated dependencies [929bdd8]
  - @rubenpazch/tokens@0.7.0
  - @rubenpazch/icons@6.9.1
  - @rubenpazch/loading-spinner@4.1.3

## 5.6.3

### Patch Changes

- Updated dependencies [5f90d9d]
  - @rubenpazch/icons@6.9.0

## 5.6.2

### Patch Changes

- Updated dependencies [8d23a94]
- Updated dependencies [4cc92b4]
  - @rubenpazch/icons@6.8.0
  - @rubenpazch/shared@5.12.0

## 5.6.1

### Patch Changes

- 7027f87: DateInput, DatePicker (y con ellos DateRangePicker), Tooltip, InfoTip y la ayuda de IconButton se ven completos dentro de un Modal, un Drawer o cualquier contenedor que recorta, y junto a los bordes de la pantalla: pasan al lado donde caben. Escape cierra una capa a la vez: primero el calendario, después la ventana que lo contiene. `@rubenpazch/shared` trae `useFloatingPanel`, para colocar un panel junto a su elemento y por encima de todo. Los paquetes que llevaban adentro una copia de IconButton, Button o Tooltip ahora usan la publicada.
- Updated dependencies [7027f87]
  - @rubenpazch/shared@5.11.0
  - @rubenpazch/icons@6.7.1

## 5.6.0

### Minor Changes

- 82b9155: Autocomplete: la lista se ve completa dentro de un Modal, un Drawer, una tabla o cualquier contenedor con desplazamiento, y queda sobre barras fijas y otros elementos. Se abre hacia el lado donde cabe, sigue a su campo al desplazar y se cierra si el campo deja de verse. Con muchas opciones se desplaza con el mouse (antes solo con el teclado), y Escape cierra la lista sin cerrar la ventana que la contiene. TimeInput e IdentificationInput ya no llevan adentro una copia propia de Autocomplete.

## 5.5.2

### Patch Changes

- 3b2b974: Mejoras pedidas desde Gate 1:

  - **Nuevos** `TreeView` (árbol con líneas guía y acciones por nodo), `CodeParts` (un código con cada parte en su color) e `InfoTip` (icono ⓘ o ⚠ con su explicación en un tooltip), traídos de gate1-ui.
  - **Iconos:** `ArrowLeftIcon` y `ArrowRightIcon` estaban cambiados; ahora cada uno apunta a donde dice su nombre. Si una app los usaba al revés para compensar, debe intercambiarlos. Nuevo `UtensilsIcon` (restaurantes y comidas).
  - **Autocomplete:** la lista se desplaza solo cuando la opción se marca con el teclado (con el mouse, desplazarla bajo el puntero hacía que el clic cayera en otra opción), y presionar una opción ya no le quita el foco al campo: un clic lento la elige igual. Arregla también `TimeInput`.
  - **Select:** acepta `aria-label`, para usarlo sin etiqueta visible en una fila o una celda.
  - **Tooltip:** `tone="warning"` y el texto largo se ajusta aunque el tooltip esté dentro de algo que no corta líneas.

- Updated dependencies [3b2b974]
  - @rubenpazch/icons@6.7.0
  - @rubenpazch/shared@5.10.0

## 5.5.1

### Patch Changes

- 952f223: Documentación para agentes: JSDoc en todos los componentes y en las props con significado propio (catálogo `docs/catalogo.json`, `COMPONENTES.md` y README de cada paquete). Los componentes obsoletos se marcan con `obsoleto: true` en el catálogo, y las constantes (`DEFAULT_*_LABELS`, `PHONE_COUNTRIES`, `TURNSTILE_SCRIPT`) ya no aparecen como componentes.
- Updated dependencies [952f223]
  - @rubenpazch/loading-spinner@4.1.2

## 5.5.0

### Minor Changes

- c608944: Campos de formulario alineados en tres tamaños. Todo campo del mismo tamaño mide lo mismo (tokens `--lb-control-height-sm|md|lg`: 34, 44 y 56 px, borde incluido) y su etiqueta es la misma (14 px, separada `--lb-control-label-gap`), así que en una fila las etiquetas y las cajas quedan alineadas, sea cual sea el componente. Historia "Formularios/Tamaños alineados".

  - `size` (`sm`, `md` por defecto, `lg`) nuevo en Autocomplete, DateInput, MoneyInput, PhoneInput y Textarea.
  - Autocomplete: `aria-label` para usarlo sin etiqueta visible (una celda de tabla); con texto libre (`freeSolo`) no abre una lista vacía.
  - IconButton: tamaño `lg` (48 px).
  - NumericUpPicker: md pasa de 48 a 44 px y lg de 64 a 56 px; la etiqueta ya no cambia con el tamaño; en sm el botón "+" ya no se sale de la caja.
  - DateInput y MoneyInput pasan de 39 a 44 px en md, como TextInput y Select.
  - Tokens: `controlHeight` en `tokens.ts` y `h-lb-control-sm|md|lg` en el puente de Tailwind.

### Patch Changes

- Updated dependencies [f18f271]
- Updated dependencies [c608944]
  - @rubenpazch/shared@5.9.0
  - @rubenpazch/tokens@0.6.0
  - @rubenpazch/icons@6.6.6
  - @rubenpazch/loading-spinner@4.1.1

## 5.4.4

### Patch Changes

- Updated dependencies [7ae3d92]
  - @rubenpazch/shared@5.8.0
  - @rubenpazch/icons@6.6.5

## 5.4.3

### Patch Changes

- Updated dependencies [c06d102]
  - @rubenpazch/shared@5.7.0
  - @rubenpazch/icons@6.6.4

## 5.4.2

### Patch Changes

- Updated dependencies [5f9a2be]
  - @rubenpazch/shared@5.6.0
  - @rubenpazch/icons@6.6.3

## 5.4.1

### Patch Changes

- Updated dependencies [9de54f9]
  - @rubenpazch/shared@5.5.0
  - @rubenpazch/icons@6.6.2

## 5.4.0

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
  - @rubenpazch/icons@6.6.1

## 5.3.2

### Patch Changes

- Updated dependencies [fc7b185]
  - @rubenpazch/icons@6.6.0

## 5.3.1

### Patch Changes

- Updated dependencies [01f5b31]
  - @rubenpazch/icons@6.5.0

## 5.3.0

### Minor Changes

- 0d3e5f0: `Autocomplete`: `freeSolo`, texto libre con sugerencias. El valor es lo escrito (`onChange(texto)` en cada cambio) y las opciones ayudan a completarlo. Escape, Tab y salir del campo no borran lo escrito; al volver se sigue editando. Útil para un destinatario que puede ser un usuario de la lista o un nombre externo.

## 5.2.0

### Minor Changes

- c735699: - `Select` y `Autocomplete`: `labelAction`, contenido junto a la etiqueta (botón de ayuda, enlace), igual que en `TextInput`.
  - Los paquetes que no exportaban sus tipos ahora los exportan (`ButtonProps`, `DateInputProps`, `AutocompleteOption`, `DrawerProps`…), y `@rubenpazch/ui` los reexporta.

## 5.1.4

### Patch Changes

- Updated dependencies [f747c04]
- Updated dependencies [7e356fa]
  - @rubenpazch/shared@5.3.0
  - @rubenpazch/loading-spinner@4.1.0
  - @rubenpazch/icons@6.4.1

## 5.1.3

### Patch Changes

- 1a4b995: Tema por marca: nuevos tokens `--lb-color-primary-subtle`, `-border`, `-accent` y `-strong`, derivados de `--lb-color-primary` con `color-mix` (también en modo oscuro). Los componentes los usan en lugar de `--lb-color-blue-*` para los tonos del color principal, así que basta con redefinir `--lb-color-primary` para cambiar la marca de toda la interfaz. Las variantes `info` siguen en azul.
- Updated dependencies [1a4b995]
  - @rubenpazch/tokens@0.5.0
  - @rubenpazch/loading-spinner@4.0.3

## 5.1.2

### Patch Changes

- Updated dependencies [0eeab3b]
  - @rubenpazch/icons@6.4.0

## 5.1.1

### Patch Changes

- Updated dependencies [0d27db1]
  - @rubenpazch/icons@6.3.0

## 5.1.0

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
  - @rubenpazch/icons@6.2.0
  - @rubenpazch/loading-spinner@4.0.2

## 5.0.1

### Patch Changes

- c2188cd: Nuevo paquete `@rubenpazch/ui` que reexporta todos los componentes (marcado `"use client"`) e incluye su documentación para personas y agentes de IA (`AGENTS.md`, `docs/COMPONENTES.md`, `docs/catalogo.json`). `@rubenpazch/tokens` agrega `tailwind.css` (puente de los tokens hacia Tailwind 4). Cada paquete trae un README con su uso y sus props, generado por `pnpm catalogo`.
- Updated dependencies [c2188cd]
  - @rubenpazch/icons@6.1.1
  - @rubenpazch/loading-spinner@4.0.1
  - @rubenpazch/tokens@0.3.0

## 5.0.0

### Major Changes

- Design tokens rollout + toolchain upgrade.

  **Cambios que rompen compatibilidad (major):**

  - Los siguientes paquetes ahora declaran `@rubenpazch/tokens` como **peer dependency** y basan sus colores en los design tokens `--lb-*`: `toast`, `chip`, `draggable-list`, `loading-spinner`, `tabs`, `confirmation-dialog`, `stepper`, `autocomplete`, `date-input`, `date-picker`, `image-upload`, `numeric-picker`, `numeric-up-picker`, `patient-search`. Las apps consumidoras deben instalar `@rubenpazch/tokens` e importar `@rubenpazch/tokens/tokens.css` una vez para que los componentes rendericen con los colores correctos.

  **Otros cambios (minor):**

  - Migración completa de colores hardcodeados a design tokens `--lb-*` en todos los componentes; limpieza de hex residual en `avatar`, `checkbox-input`, `drawer`, `icon-button`, `patient-details`, `radio-button`, `text-input`.
  - Fix en `overlay-loader`: se corrigen nombres de tokens inexistentes (`--lb-color-accent-*`) que forzaban el uso del fallback hex.
  - Actualización de todo el toolchain a las últimas versiones (Storybook 10, Jest 30, Vite 8, turbo, testing-library, dnd-kit, etc.), con `typescript` fijado a 6.0.3, `eslint` a 9 y los presets de Babel a 7 por compatibilidad del ecosistema. Node de desarrollo elevado a 24 (`.nvmrc`, CI).
  - Se elimina el tooling muerto de Tailwind (`@tailwindcss/postcss`) del build de `button` y `text-input`.

### Patch Changes

- Updated dependencies
  - @rubenpazch/loading-spinner@4.0.0
  - @rubenpazch/icons@6.1.0
  - @rubenpazch/tokens@0.2.0

## 4.0.0

### Major Changes

- Migración de Tailwind a CSS Modules con centralización de colores en design tokens.

  **Cambios que rompen compatibilidad (breaking):**
  - Los colores dejan de venir de utilidades de Tailwind y ahora se basan en los design tokens `--lb-*` provistos por el nuevo paquete `@rubenpazch/tokens`. Las apps consumidoras deben importar los tokens para que los componentes se rendericen con los colores correctos.
  - `RadioGroup` y `Autocomplete` eliminan las últimas clases utilitarias de Tailwind (`w-4 h-4`) en favor de CSS Modules.
  - Se elimina el tooling muerto de Tailwind (`@tailwindcss/postcss`) de la configuración de build de `button` y `text-input`.

  **Otros cambios:**
  - Reescritura de estilos a CSS Modules co-localizados en `autocomplete`, `avatar`, `button`, `checkbox-input`, `chip`, `drawer`, `icon-button`, `info-row`, `pagination`, `patient-details`, `prescription-card`, `prescription-eye-card`, `text-input` y `toast`.
  - `text-input`: mejoras en el componente y en su suite de pruebas.
  - `icons`: limpieza de imports no usados y ajustes menores en pruebas y stories.
  - Cada paquete afectado declara ahora su dependencia en los design tokens.

### Patch Changes

- Updated dependencies
  - @rubenpazch/icons@6.0.0

## 3.0.3

### Patch Changes

- Updated dependencies [dd69442]
  - @rubenpazch/icons@5.0.0

## 3.0.2

### Patch Changes

- @rubenpazch/icons@4.0.2

## 3.0.1

### Patch Changes

- Updated dependencies
  - @rubenpazch/icons@4.0.1

## 3.0.0

### Major Changes

- css modules

### Patch Changes

- Updated dependencies
  - @rubenpazch/loading-spinner@3.0.0
  - @rubenpazch/icons@4.0.0

## 2.0.5

### Patch Changes

- Updated dependencies
  - @rubenpazch/icons@3.0.4

## 2.0.4

### Patch Changes

- Updated dependencies
  - @rubenpazch/icons@3.0.3

## 2.0.3

### Patch Changes

- Updated dependencies
  - @rubenpazch/icons@3.0.2

## 2.0.2

### Patch Changes

- Updated dependencies [8157049]
  - @rubenpazch/icons@3.0.1

## 2.0.1

### Patch Changes

- 2759cb0: update

## 2.0.0

### Major Changes

- update compilation file

### Patch Changes

- Updated dependencies
  - @rubenpazch/icons@3.0.0
  - @rubenpazch/loading-spinner@2.0.0
