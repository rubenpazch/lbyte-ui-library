# @rubenpazch/ui

## 0.48.0

### Minor Changes

- 11df3e0: Los avisos de `useToast()` dentro de `AppShell` salen en una franja de borde a borde sobre la cabecera, los paneles y los diálogos: ya no empujan el contenido, no tapan el menú y no se imprimen. En el celular, el botón del aviso baja de línea. Para un layout propio, `<ToastRegion variant="band" />` con `--lb-page-left`. Las apps que lo resolvían por su cuenta pueden quitar su copia.
- 11df3e0: La barra inferior del celular se ve como el menú lateral: sigue su color (`sidebarTone`, `sidebarColor`), marca igual la opción activa y usa la misma insignia. Suelta, acepta `tone` y `toneColor`. Además, el menú abierto desde «Más» queda por encima de ella: antes la barra tapaba su pie (la persona y «Cerrar sesión»). Con más de 4 secciones en `bottomNav`, `AppShell` muestra las 4 primeras y «Más».
- 11df3e0: `SidebarUser` con `panel`: el pie del menú queda en una sola fila y abre al lado el panel «Mi cuenta», con el perfil, el tema y el alto contraste (si la app usa `UiThemeProvider`), las opciones de la app (`menuItems`, `panelContent`) y «Cerrar sesión». Sin `panel`, todo sigue igual. Nuevo hook `useOptionalUiTheme`, que devuelve `null` si no hay proveedor.

  Corregido: con el menú contraído, el nombre accesible de la fila coincide con lo que se ve, y el foco de un diálogo ya no cae en una opción no elegida. En el menú de color (`tone="solid"`) con tema oscuro, la marca se apaga hacia el color de la página y la opción activa es un velo, no un bloque blanco. Con alto contraste, cualquier color de marca llega a 7:1 con su texto.

### Patch Changes

- Updated dependencies [11df3e0]
- Updated dependencies [11df3e0]
- Updated dependencies [11df3e0]
  - @rubenpazch/toast@4.3.0
  - @rubenpazch/app-shell@0.13.0
  - @rubenpazch/bottom-navigation@0.3.0
  - @rubenpazch/sidebar@0.8.0
  - @rubenpazch/shared@5.17.0
  - @rubenpazch/sidebar-user@0.5.0
  - @rubenpazch/numeric-picker@5.2.17
  - @rubenpazch/numeric-up-picker@6.5.3
  - @rubenpazch/alert@0.3.16
  - @rubenpazch/auth-gate@0.3.17
  - @rubenpazch/autocomplete@5.6.13
  - @rubenpazch/badge@0.1.19
  - @rubenpazch/breadcrumbs@0.1.17
  - @rubenpazch/button@6.2.25
  - @rubenpazch/card@0.2.12
  - @rubenpazch/checkbox-input@3.5.19
  - @rubenpazch/chip@4.1.19
  - @rubenpazch/code-parts@1.1.10
  - @rubenpazch/collapsible@0.1.17
  - @rubenpazch/confirmation-dialog@3.3.5
  - @rubenpazch/data-table@0.3.13
  - @rubenpazch/date-input@3.6.3
  - @rubenpazch/date-picker@3.4.13
  - @rubenpazch/date-range-picker@0.2.23
  - @rubenpazch/density-toggle@1.1.12
  - @rubenpazch/description-list@0.2.17
  - @rubenpazch/draggable-list@3.1.12
  - @rubenpazch/drawer@4.6.4
  - @rubenpazch/empty-state@0.1.19
  - @rubenpazch/file-upload@0.3.15
  - @rubenpazch/filters@0.2.16
  - @rubenpazch/form-field@0.1.19
  - @rubenpazch/icon-button@4.7.2
  - @rubenpazch/icons@7.1.2
  - @rubenpazch/identification-input@2.2.16
  - @rubenpazch/image-upload@3.3.17
  - @rubenpazch/image-viewer@1.2.18
  - @rubenpazch/info-tip@1.1.12
  - @rubenpazch/layout@0.2.8
  - @rubenpazch/list@0.2.13
  - @rubenpazch/menu@0.3.16
  - @rubenpazch/modal@0.2.16
  - @rubenpazch/money-input@0.5.3
  - @rubenpazch/month-navigator@0.2.16
  - @rubenpazch/overlay-loader@1.3.4
  - @rubenpazch/page-header@0.2.16
  - @rubenpazch/pagination@3.4.19
  - @rubenpazch/phone-input@1.4.12
  - @rubenpazch/pin-input@0.2.16
  - @rubenpazch/progress-bar@0.1.19
  - @rubenpazch/radio-button@4.4.17
  - @rubenpazch/segmented-control@0.1.19
  - @rubenpazch/select@1.7.10
  - @rubenpazch/skeleton@0.1.19
  - @rubenpazch/stepper@4.2.17
  - @rubenpazch/switch@0.1.19
  - @rubenpazch/tabs@3.3.18
  - @rubenpazch/text@1.1.8
  - @rubenpazch/text-input@6.9.15
  - @rubenpazch/textarea@0.3.8
  - @rubenpazch/time-input@0.1.12
  - @rubenpazch/timeline@0.2.17
  - @rubenpazch/tooltip@0.3.9
  - @rubenpazch/tree-view@1.1.11
  - @rubenpazch/turnstile@0.2.17
  - @rubenpazch/user-card@0.2.18

## 0.47.1

### Patch Changes

- 2aa25d0: La librería deja de mencionar Tailwind: guías, ejemplos y Storybook usan solo los tokens `var(--lb-*)`. Los iconos ya no llevan clases de tamaño (`w-5 h-5`); miden lo mismo por su `width` y `height`. `tailwind.css` queda como obsoleto para las apps que aún lo importan.
- Updated dependencies [2aa25d0]
  - @rubenpazch/icons@7.1.1
  - @rubenpazch/tokens@0.10.1
  - @rubenpazch/toast@4.2.18
  - @rubenpazch/numeric-up-picker@6.5.2
  - @rubenpazch/autocomplete@5.6.12
  - @rubenpazch/bottom-navigation@0.2.15
  - @rubenpazch/breadcrumbs@0.1.16
  - @rubenpazch/chip@4.1.18
  - @rubenpazch/date-input@3.6.2
  - @rubenpazch/date-picker@3.4.12
  - @rubenpazch/drawer@4.6.3
  - @rubenpazch/file-upload@0.3.14
  - @rubenpazch/filters@0.2.15
  - @rubenpazch/info-tip@1.1.11
  - @rubenpazch/pagination@3.4.18
  - @rubenpazch/text-input@6.9.14
  - @rubenpazch/tree-view@1.1.10
  - @rubenpazch/numeric-picker@5.2.16
  - @rubenpazch/alert@0.3.15
  - @rubenpazch/app-shell@0.12.7
  - @rubenpazch/auth-gate@0.3.16
  - @rubenpazch/avatar@3.1.11
  - @rubenpazch/badge@0.1.18
  - @rubenpazch/button@6.2.24
  - @rubenpazch/card@0.2.11
  - @rubenpazch/checkbox-input@3.5.18
  - @rubenpazch/code-parts@1.1.9
  - @rubenpazch/collapsible@0.1.16
  - @rubenpazch/confirmation-dialog@3.3.4
  - @rubenpazch/data-table@0.3.12
  - @rubenpazch/date-range-picker@0.2.22
  - @rubenpazch/density-toggle@1.1.11
  - @rubenpazch/description-list@0.2.16
  - @rubenpazch/draggable-list@3.1.11
  - @rubenpazch/empty-state@0.1.18
  - @rubenpazch/form-field@0.1.18
  - @rubenpazch/icon-button@4.7.1
  - @rubenpazch/image-upload@3.3.16
  - @rubenpazch/image-viewer@1.2.17
  - @rubenpazch/info-row@3.1.8
  - @rubenpazch/layout@0.2.7
  - @rubenpazch/list@0.2.12
  - @rubenpazch/loading-spinner@4.1.9
  - @rubenpazch/menu@0.3.15
  - @rubenpazch/modal@0.2.15
  - @rubenpazch/money-input@0.5.2
  - @rubenpazch/month-navigator@0.2.15
  - @rubenpazch/overlay-loader@1.3.3
  - @rubenpazch/page-header@0.2.15
  - @rubenpazch/phone-input@1.4.11
  - @rubenpazch/pin-input@0.2.15
  - @rubenpazch/progress-bar@0.1.18
  - @rubenpazch/radio-button@4.4.16
  - @rubenpazch/segmented-control@0.1.18
  - @rubenpazch/select@1.7.9
  - @rubenpazch/sidebar@0.7.6
  - @rubenpazch/sidebar-user@0.4.6
  - @rubenpazch/skeleton@0.1.18
  - @rubenpazch/stepper@4.2.16
  - @rubenpazch/switch@0.1.18
  - @rubenpazch/tabs@3.3.17
  - @rubenpazch/text@1.1.7
  - @rubenpazch/textarea@0.3.7
  - @rubenpazch/time-input@0.1.11
  - @rubenpazch/timeline@0.2.16
  - @rubenpazch/tooltip@0.3.8
  - @rubenpazch/turnstile@0.2.16
  - @rubenpazch/user-card@0.2.17

## 0.47.0

### Minor Changes

- c90b109: - Todos los iconos aceptan `title`; sin él son decorativos (`aria-hidden`).
  - `IconButton` solo con icono usa el texto de `tooltip` como nombre accesible si no hay `aria-label`.
  - `Chip` que se pulsa y se quita: dos botones hermanos, no uno dentro de otro.
  - `PhoneInput`: `onBlur` y `onFocus` también en el selector de país.
  - Descripciones de props e iconos en castellano.
  - `data-theme="light"` en un contenedor lo deja claro también dentro de una app en oscuro.
  - `Sidebar` y `AppShell`: con rutas `#/`, "Inicio" ya no queda marcado en todas las pantallas; en `AppShell`, "Más" se marca cuando la pantalla no está en la barra inferior.
  - `AppShell`: recetas para Next.js y React Router en su README, y una historia por caso.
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

### Patch Changes

- Updated dependencies [c90b109]
- Updated dependencies [4f1b36c]
  - @rubenpazch/icons@7.1.0
  - @rubenpazch/icon-button@4.7.0
  - @rubenpazch/chip@4.1.17
  - @rubenpazch/phone-input@1.4.10
  - @rubenpazch/avatar@3.1.10
  - @rubenpazch/button@6.2.23
  - @rubenpazch/drawer@4.6.2
  - @rubenpazch/pagination@3.4.17
  - @rubenpazch/tabs@3.3.16
  - @rubenpazch/overlay-loader@1.3.2
  - @rubenpazch/text-input@6.9.13
  - @rubenpazch/tokens@0.10.0
  - @rubenpazch/sidebar@0.7.5
  - @rubenpazch/app-shell@0.12.6
  - @rubenpazch/shared@5.16.0
  - @rubenpazch/auth-gate@0.3.15
  - @rubenpazch/autocomplete@5.6.11
  - @rubenpazch/badge@0.1.17
  - @rubenpazch/bottom-navigation@0.2.14
  - @rubenpazch/breadcrumbs@0.1.15
  - @rubenpazch/card@0.2.10
  - @rubenpazch/checkbox-input@3.5.17
  - @rubenpazch/collapsible@0.1.15
  - @rubenpazch/date-input@3.6.1
  - @rubenpazch/date-picker@3.4.11
  - @rubenpazch/date-range-picker@0.2.21
  - @rubenpazch/description-list@0.2.15
  - @rubenpazch/draggable-list@3.1.10
  - @rubenpazch/file-upload@0.3.13
  - @rubenpazch/form-field@0.1.17
  - @rubenpazch/identification-input@2.2.15
  - @rubenpazch/image-upload@3.3.15
  - @rubenpazch/image-viewer@1.2.16
  - @rubenpazch/info-row@3.1.7
  - @rubenpazch/list@0.2.11
  - @rubenpazch/loading-spinner@4.1.8
  - @rubenpazch/menu@0.3.14
  - @rubenpazch/modal@0.2.14
  - @rubenpazch/money-input@0.5.1
  - @rubenpazch/month-navigator@0.2.14
  - @rubenpazch/numeric-picker@5.2.15
  - @rubenpazch/numeric-up-picker@6.5.1
  - @rubenpazch/page-header@0.2.14
  - @rubenpazch/pin-input@0.2.14
  - @rubenpazch/progress-bar@0.1.17
  - @rubenpazch/radio-button@4.4.15
  - @rubenpazch/segmented-control@0.1.17
  - @rubenpazch/select@1.7.8
  - @rubenpazch/sidebar-user@0.4.5
  - @rubenpazch/stepper@4.2.15
  - @rubenpazch/switch@0.1.17
  - @rubenpazch/text@1.1.6
  - @rubenpazch/textarea@0.3.6
  - @rubenpazch/toast@4.2.17
  - @rubenpazch/tooltip@0.3.7
  - @rubenpazch/tree-view@1.1.9
  - @rubenpazch/user-card@0.2.16
  - @rubenpazch/filters@0.2.14
  - @rubenpazch/info-tip@1.1.10
  - @rubenpazch/confirmation-dialog@3.3.3
  - @rubenpazch/timeline@0.2.15
  - @rubenpazch/turnstile@0.2.15
  - @rubenpazch/alert@0.3.14
  - @rubenpazch/code-parts@1.1.8
  - @rubenpazch/data-table@0.3.11
  - @rubenpazch/density-toggle@1.1.10
  - @rubenpazch/empty-state@0.1.17
  - @rubenpazch/layout@0.2.6
  - @rubenpazch/skeleton@0.1.17
  - @rubenpazch/time-input@0.1.10

## 0.46.0

### Minor Changes

- 5dc03a7: Los campos dicen cuándo cambian lo que se escribió:

  - `NumericUpPicker` y `MoneyInput`: al ajustar a `min`/`max` avisan qué se escribió y a cuánto se cambió.
  - `DateInput`: si lo escrito no es una fecha o no cumple `minDate`/`maxDate`, vuelve la anterior y lo dice.
  - `DateInput` y `DatePicker`: borrar el texto borra la fecha; antes el campo quedaba vacío y la app conservaba la anterior.
  - `DateInput`: en escritorio, un clic en el campo abría el calendario y lo cerraba al instante; ahora queda abierto.
  - `DateInput`: el título del mes abre la lista de años y meses; nueva prop `readOnly`.
  - `DatePicker`: la vista de meses mostraba el año anterior al pasar de diciembre a enero.
  - Textos de ejemplo en cursiva y más claros (`--lb-color-placeholder`, `--lb-font-style-placeholder`) para que no parezcan un dato escrito.
  - Obsoletos, siguen funcionando: `DatePicker` (usa `DateInput`) y `NumericPicker` (usa `MoneyInput` o `NumericUpPicker`).

### Patch Changes

- Updated dependencies [5dc03a7]
  - @rubenpazch/tokens@0.9.0
  - @rubenpazch/shared@5.15.0
  - @rubenpazch/date-input@3.6.0
  - @rubenpazch/numeric-up-picker@6.5.0
  - @rubenpazch/money-input@0.5.0
  - @rubenpazch/date-picker@3.4.10
  - @rubenpazch/numeric-picker@5.2.14
  - @rubenpazch/text-input@6.9.12
  - @rubenpazch/textarea@0.3.5
  - @rubenpazch/autocomplete@5.6.10
  - @rubenpazch/alert@0.3.13
  - @rubenpazch/app-shell@0.12.5
  - @rubenpazch/auth-gate@0.3.14
  - @rubenpazch/avatar@3.1.9
  - @rubenpazch/badge@0.1.16
  - @rubenpazch/bottom-navigation@0.2.13
  - @rubenpazch/breadcrumbs@0.1.14
  - @rubenpazch/button@6.2.22
  - @rubenpazch/card@0.2.9
  - @rubenpazch/checkbox-input@3.5.16
  - @rubenpazch/chip@4.1.16
  - @rubenpazch/code-parts@1.1.7
  - @rubenpazch/collapsible@0.1.14
  - @rubenpazch/confirmation-dialog@3.3.2
  - @rubenpazch/data-table@0.3.10
  - @rubenpazch/date-range-picker@0.2.20
  - @rubenpazch/density-toggle@1.1.9
  - @rubenpazch/description-list@0.2.14
  - @rubenpazch/draggable-list@3.1.9
  - @rubenpazch/drawer@4.6.1
  - @rubenpazch/empty-state@0.1.16
  - @rubenpazch/file-upload@0.3.12
  - @rubenpazch/filters@0.2.13
  - @rubenpazch/form-field@0.1.16
  - @rubenpazch/icon-button@4.6.3
  - @rubenpazch/image-upload@3.3.14
  - @rubenpazch/image-viewer@1.2.15
  - @rubenpazch/info-row@3.1.6
  - @rubenpazch/info-tip@1.1.9
  - @rubenpazch/layout@0.2.5
  - @rubenpazch/list@0.2.10
  - @rubenpazch/loading-spinner@4.1.7
  - @rubenpazch/menu@0.3.13
  - @rubenpazch/modal@0.2.13
  - @rubenpazch/month-navigator@0.2.13
  - @rubenpazch/overlay-loader@1.3.1
  - @rubenpazch/page-header@0.2.13
  - @rubenpazch/pagination@3.4.16
  - @rubenpazch/phone-input@1.4.9
  - @rubenpazch/pin-input@0.2.13
  - @rubenpazch/progress-bar@0.1.16
  - @rubenpazch/radio-button@4.4.14
  - @rubenpazch/segmented-control@0.1.16
  - @rubenpazch/select@1.7.7
  - @rubenpazch/sidebar@0.7.4
  - @rubenpazch/sidebar-user@0.4.4
  - @rubenpazch/skeleton@0.1.16
  - @rubenpazch/stepper@4.2.14
  - @rubenpazch/switch@0.1.16
  - @rubenpazch/tabs@3.3.15
  - @rubenpazch/text@1.1.5
  - @rubenpazch/time-input@0.1.9
  - @rubenpazch/timeline@0.2.14
  - @rubenpazch/toast@4.2.16
  - @rubenpazch/tooltip@0.3.6
  - @rubenpazch/tree-view@1.1.8
  - @rubenpazch/turnstile@0.2.14
  - @rubenpazch/user-card@0.2.15
  - @rubenpazch/icons@7.0.1
  - @rubenpazch/identification-input@2.2.14

## 0.45.1

### Patch Changes

- 88f75a6: En las apps que no cargan `reset.css`, `TextInput`, `Autocomplete`, `NumericPicker` e `IconButton` mostraban el fondo del navegador: un gris fuera del tema en oscuro, y un círculo gris con borde en los botones de icono. `Button` con `disableElevation` muestra el foco del teclado, también en los días del calendario de `DateInput`.
- Updated dependencies [88f75a6]
  - @rubenpazch/text-input@6.9.11
  - @rubenpazch/autocomplete@5.6.9
  - @rubenpazch/numeric-picker@5.2.13
  - @rubenpazch/icon-button@4.6.2
  - @rubenpazch/date-input@3.5.8
  - @rubenpazch/button@6.2.21
  - @rubenpazch/date-picker@3.4.9
  - @rubenpazch/tree-view@1.1.7
  - @rubenpazch/date-range-picker@0.2.19
  - @rubenpazch/checkbox-input@3.5.15
  - @rubenpazch/confirmation-dialog@3.3.1
  - @rubenpazch/filters@0.2.12

## 0.45.0

### Minor Changes

- be44d1d: Instalación más ligera, `open` en todos los diálogos y menos movimiento para quien lo pide.

  - **Retirado `MaterialIcon`** y sus fuentes: ninguna app lo usaba y cada instalación descargaba 16 MB. Usa los iconos SVG.
  - **`open`** también en `Drawer`, `ConfirmationDialog` y `OverlayLoader`, como en `Modal`. `isOpen` y `visible` siguen funcionando.
  - **Movimiento reducido**: los componentes que se desplazan, rebotan o giran respetan `prefers-reduced-motion`.

### Patch Changes

- Updated dependencies [be44d1d]
  - @rubenpazch/icons@7.0.0
  - @rubenpazch/shared@5.14.0
  - @rubenpazch/drawer@4.6.0
  - @rubenpazch/confirmation-dialog@3.3.0
  - @rubenpazch/overlay-loader@1.3.0
  - @rubenpazch/filters@0.2.11
  - @rubenpazch/autocomplete@5.6.8
  - @rubenpazch/button@6.2.20
  - @rubenpazch/chip@4.1.15
  - @rubenpazch/draggable-list@3.1.8
  - @rubenpazch/loading-spinner@4.1.6
  - @rubenpazch/stepper@4.2.13
  - @rubenpazch/tabs@3.3.14
  - @rubenpazch/toast@4.2.15
  - @rubenpazch/numeric-up-picker@6.4.1
  - @rubenpazch/bottom-navigation@0.2.12
  - @rubenpazch/breadcrumbs@0.1.13
  - @rubenpazch/date-input@3.5.7
  - @rubenpazch/date-picker@3.4.8
  - @rubenpazch/file-upload@0.3.11
  - @rubenpazch/image-upload@3.3.13
  - @rubenpazch/image-viewer@1.2.14
  - @rubenpazch/info-tip@1.1.8
  - @rubenpazch/pagination@3.4.15
  - @rubenpazch/phone-input@1.4.8
  - @rubenpazch/text-input@6.9.10
  - @rubenpazch/tree-view@1.1.6
  - @rubenpazch/numeric-picker@5.2.12
  - @rubenpazch/alert@0.3.12
  - @rubenpazch/app-shell@0.12.4
  - @rubenpazch/auth-gate@0.3.13
  - @rubenpazch/badge@0.1.15
  - @rubenpazch/card@0.2.8
  - @rubenpazch/checkbox-input@3.5.14
  - @rubenpazch/code-parts@1.1.6
  - @rubenpazch/collapsible@0.1.13
  - @rubenpazch/data-table@0.3.9
  - @rubenpazch/date-range-picker@0.2.18
  - @rubenpazch/density-toggle@1.1.8
  - @rubenpazch/description-list@0.2.13
  - @rubenpazch/empty-state@0.1.15
  - @rubenpazch/form-field@0.1.15
  - @rubenpazch/icon-button@4.6.1
  - @rubenpazch/identification-input@2.2.13
  - @rubenpazch/layout@0.2.4
  - @rubenpazch/list@0.2.9
  - @rubenpazch/menu@0.3.12
  - @rubenpazch/modal@0.2.12
  - @rubenpazch/money-input@0.4.1
  - @rubenpazch/month-navigator@0.2.12
  - @rubenpazch/page-header@0.2.12
  - @rubenpazch/pin-input@0.2.12
  - @rubenpazch/progress-bar@0.1.15
  - @rubenpazch/radio-button@4.4.13
  - @rubenpazch/segmented-control@0.1.15
  - @rubenpazch/select@1.7.6
  - @rubenpazch/sidebar@0.7.3
  - @rubenpazch/sidebar-user@0.4.3
  - @rubenpazch/skeleton@0.1.15
  - @rubenpazch/switch@0.1.15
  - @rubenpazch/text@1.1.4
  - @rubenpazch/textarea@0.3.4
  - @rubenpazch/time-input@0.1.8
  - @rubenpazch/timeline@0.2.13
  - @rubenpazch/tooltip@0.3.5
  - @rubenpazch/turnstile@0.2.13
  - @rubenpazch/user-card@0.2.14

## 0.44.0

### Minor Changes

- 60502b4: Tema oscuro completo, alto contraste y usabilidad.

  - **Temas**: `UiThemeProvider`, `useUiTheme` y `applyStoredTheme`. Modo oscuro en todos los componentes, alto contraste (WCAG AAA) y modo de contraste de Windows. Nada cambia de tema si la app no lo activa.
  - **Marca**: nuevo token `--lb-color-brand`; en oscuro y alto contraste el color primario se deriva de él.
  - **Montos**: `MoneyInput` y `NumericUpPicker` aceptan `clampOnBlur={false}`: un valor fuera de rango se marca con error en vez de cambiarse en silencio (#99). `MoneyInput` vuelve a seleccionar el monto al enfocar: escribir 700 sobre 70 daba 70,700.
  - **Se ve distinto en claro**: verde, naranja y celeste son más oscuros para que el texto blanco se lea (4.5:1), y los textos secundarios también. Los colores de `Avatar` cambian por lo mismo.
  - **Tocar y foco**: botones × de 24 px, foco visible en `IconButton`, `NumericUpPicker`, casillas y opciones.
  - **Empaquetado**: ningún paquete lleva ya copias de otros (iconos, `Button`, `Select`…).
  - **IconButton**: `labelPosition` ahora funciona.
  - **Retirados**: `PrescriptionCard`, `PrescriptionEyeCard`, `PatientDetails` y `PatientSearch`, obsoletos desde 0.16.0.

### Patch Changes

- Updated dependencies [60502b4]
  - @rubenpazch/numeric-picker@5.2.11
  - @rubenpazch/numeric-up-picker@6.4.0
  - @rubenpazch/alert@0.3.11
  - @rubenpazch/app-shell@0.12.3
  - @rubenpazch/auth-gate@0.3.12
  - @rubenpazch/autocomplete@5.6.7
  - @rubenpazch/avatar@3.1.8
  - @rubenpazch/badge@0.1.14
  - @rubenpazch/bottom-navigation@0.2.11
  - @rubenpazch/breadcrumbs@0.1.12
  - @rubenpazch/button@6.2.19
  - @rubenpazch/card@0.2.7
  - @rubenpazch/checkbox-input@3.5.13
  - @rubenpazch/chip@4.1.14
  - @rubenpazch/code-parts@1.1.5
  - @rubenpazch/collapsible@0.1.12
  - @rubenpazch/confirmation-dialog@3.2.13
  - @rubenpazch/data-table@0.3.8
  - @rubenpazch/date-input@3.5.6
  - @rubenpazch/date-picker@3.4.7
  - @rubenpazch/date-range-picker@0.2.17
  - @rubenpazch/density-toggle@1.1.7
  - @rubenpazch/description-list@0.2.12
  - @rubenpazch/draggable-list@3.1.7
  - @rubenpazch/drawer@4.5.11
  - @rubenpazch/empty-state@0.1.14
  - @rubenpazch/file-upload@0.3.10
  - @rubenpazch/filters@0.2.10
  - @rubenpazch/form-field@0.1.14
  - @rubenpazch/icon-button@4.6.0
  - @rubenpazch/icons@6.10.2
  - @rubenpazch/identification-input@2.2.12
  - @rubenpazch/image-upload@3.3.12
  - @rubenpazch/image-viewer@1.2.13
  - @rubenpazch/info-row@3.1.5
  - @rubenpazch/info-tip@1.1.7
  - @rubenpazch/layout@0.2.3
  - @rubenpazch/list@0.2.8
  - @rubenpazch/loading-spinner@4.1.5
  - @rubenpazch/menu@0.3.11
  - @rubenpazch/modal@0.2.11
  - @rubenpazch/money-input@0.4.0
  - @rubenpazch/month-navigator@0.2.11
  - @rubenpazch/overlay-loader@1.2.11
  - @rubenpazch/page-header@0.2.11
  - @rubenpazch/pagination@3.4.14
  - @rubenpazch/phone-input@1.4.7
  - @rubenpazch/pin-input@0.2.11
  - @rubenpazch/progress-bar@0.1.14
  - @rubenpazch/radio-button@4.4.12
  - @rubenpazch/segmented-control@0.1.14
  - @rubenpazch/select@1.7.5
  - @rubenpazch/shared@5.13.0
  - @rubenpazch/sidebar@0.7.2
  - @rubenpazch/sidebar-user@0.4.2
  - @rubenpazch/skeleton@0.1.14
  - @rubenpazch/stepper@4.2.12
  - @rubenpazch/switch@0.1.14
  - @rubenpazch/tabs@3.3.13
  - @rubenpazch/text@1.1.3
  - @rubenpazch/text-input@6.9.9
  - @rubenpazch/textarea@0.3.3
  - @rubenpazch/time-input@0.1.7
  - @rubenpazch/timeline@0.2.12
  - @rubenpazch/toast@4.2.14
  - @rubenpazch/tokens@0.8.0
  - @rubenpazch/tooltip@0.3.4
  - @rubenpazch/tree-view@1.1.5
  - @rubenpazch/turnstile@0.2.12
  - @rubenpazch/user-card@0.2.13

## 0.43.1

### Patch Changes

- ff9e062: Contexto para agentes al día: el catálogo (`docs/COMPONENTES.md` y `catalogo.json`) explica también los tipos que arma la app (`DataTableColumn`, `SidebarItem`, `TreeNode`…), campo por campo, y las funciones y hooks con su firma. La guía `AGENTS.md` nombra todos los componentes vigentes, `reset.css`, los iconos, los obsoletos y cómo buscar en el catálogo.
- Updated dependencies [ff9e062]
  - @rubenpazch/auth-gate@0.3.11
  - @rubenpazch/autocomplete@5.6.6
  - @rubenpazch/bottom-navigation@0.2.10
  - @rubenpazch/breadcrumbs@0.1.11
  - @rubenpazch/checkbox-input@3.5.12
  - @rubenpazch/data-table@0.3.7
  - @rubenpazch/date-range-picker@0.2.16
  - @rubenpazch/density-toggle@1.1.6
  - @rubenpazch/description-list@0.2.11
  - @rubenpazch/file-upload@0.3.9
  - @rubenpazch/form-field@0.1.13
  - @rubenpazch/icons@6.10.1
  - @rubenpazch/image-upload@3.3.11
  - @rubenpazch/image-viewer@1.2.12
  - @rubenpazch/menu@0.3.10
  - @rubenpazch/page-header@0.2.10
  - @rubenpazch/pagination@3.4.13
  - @rubenpazch/phone-input@1.4.6
  - @rubenpazch/radio-button@4.4.11
  - @rubenpazch/segmented-control@0.1.13
  - @rubenpazch/select@1.7.4
  - @rubenpazch/shared@5.12.1
  - @rubenpazch/sidebar@0.7.1
  - @rubenpazch/tabs@3.3.12
  - @rubenpazch/text@1.1.2
  - @rubenpazch/timeline@0.2.11
  - @rubenpazch/toast@4.2.13
  - @rubenpazch/tokens@0.7.1
  - @rubenpazch/turnstile@0.2.11
  - @rubenpazch/app-shell@0.12.2
  - @rubenpazch/prescription-eye-card@3.0.24
  - @rubenpazch/numeric-up-picker@6.3.8
  - @rubenpazch/chip@4.1.13
  - @rubenpazch/date-input@3.5.5
  - @rubenpazch/date-picker@3.4.6
  - @rubenpazch/drawer@4.5.10
  - @rubenpazch/filters@0.2.9
  - @rubenpazch/info-tip@1.1.6
  - @rubenpazch/patient-search@3.0.22
  - @rubenpazch/text-input@6.9.8
  - @rubenpazch/tree-view@1.1.4
  - @rubenpazch/sidebar-user@0.4.1
  - @rubenpazch/user-card@0.2.12
  - @rubenpazch/numeric-picker@5.2.10
  - @rubenpazch/alert@0.3.10
  - @rubenpazch/badge@0.1.13
  - @rubenpazch/button@6.2.18
  - @rubenpazch/card@0.2.6
  - @rubenpazch/code-parts@1.1.4
  - @rubenpazch/collapsible@0.1.11
  - @rubenpazch/confirmation-dialog@3.2.12
  - @rubenpazch/draggable-list@3.1.6
  - @rubenpazch/empty-state@0.1.13
  - @rubenpazch/icon-button@4.5.3
  - @rubenpazch/identification-input@2.2.11
  - @rubenpazch/layout@0.2.2
  - @rubenpazch/list@0.2.7
  - @rubenpazch/modal@0.2.10
  - @rubenpazch/money-input@0.3.5
  - @rubenpazch/month-navigator@0.2.10
  - @rubenpazch/overlay-loader@1.2.10
  - @rubenpazch/pin-input@0.2.10
  - @rubenpazch/progress-bar@0.1.13
  - @rubenpazch/skeleton@0.1.13
  - @rubenpazch/stepper@4.2.11
  - @rubenpazch/switch@0.1.13
  - @rubenpazch/textarea@0.3.2
  - @rubenpazch/time-input@0.1.6
  - @rubenpazch/tooltip@0.3.3
  - @rubenpazch/avatar@3.1.7
  - @rubenpazch/info-row@3.1.4
  - @rubenpazch/loading-spinner@4.1.4
  - @rubenpazch/patient-details@3.1.10
  - @rubenpazch/prescription-card@3.0.11

## 0.43.0

### Minor Changes

- 3a954da: Iconos para los menús de operación: BusIcon (transporte), TrainIcon, LuggageIcon (programas o viajes), SkylineIcon (ciudades), ServiceBellIcon (servicios), HandshakeIcon (proveedores), TeamIcon (personal), CircleUserIcon (mi cuenta), TemplateIcon (plantillas), FileUpIcon (importar) y StepsIcon (bitácora).

### Patch Changes

- Updated dependencies [3a954da]
  - @rubenpazch/icons@6.10.0
  - @rubenpazch/numeric-up-picker@6.3.7
  - @rubenpazch/autocomplete@5.6.5
  - @rubenpazch/breadcrumbs@0.1.10
  - @rubenpazch/chip@4.1.12
  - @rubenpazch/date-input@3.5.4
  - @rubenpazch/date-picker@3.4.5
  - @rubenpazch/drawer@4.5.9
  - @rubenpazch/file-upload@0.3.8
  - @rubenpazch/filters@0.2.8
  - @rubenpazch/info-tip@1.1.5
  - @rubenpazch/pagination@3.4.12
  - @rubenpazch/patient-search@3.0.21
  - @rubenpazch/text-input@6.9.7
  - @rubenpazch/toast@4.2.12
  - @rubenpazch/date-range-picker@0.2.15
  - @rubenpazch/app-shell@0.12.1

## 0.42.0

### Minor Changes

- b3aff6c: Sidebar y AppShell: un solo grupo del menú abierto a la vez. Abrir otro cierra el anterior, también entre `sections` y `bottomSections`, y al ir a una página de otro grupo se abre el suyo.

  Con `collapsePosition="top"` y la barra colapsada, el botón queda a la altura del logo, sobre el borde, y no debajo de él.

- 47c7a75: Pie del menú: `bottomSections` y el usuario forman un solo grupo, sin línea entre los dos, y en SidebarUser «Cerrar sesión» queda aparte, tras una línea y más espacio, para no tocarlo por accidente. En el celular, el pie y la cabecera del cajón ya no se encogen si la barra quedó colapsada en escritorio.

### Patch Changes

- adaabbd: DatePicker: al abrir el calendario se ven el día elegido y el de hoy (también el mes y el año). Los estilos de Button los tapaban según el orden de las hojas de estilo.
- Updated dependencies [adaabbd]
- Updated dependencies [b3aff6c]
- Updated dependencies [47c7a75]
  - @rubenpazch/date-picker@3.4.4
  - @rubenpazch/sidebar@0.7.0
  - @rubenpazch/app-shell@0.12.0
  - @rubenpazch/sidebar-user@0.4.0

## 0.41.0

### Minor Changes

- 929bdd8: reset.css: el reset de elementos que da el preflight de Tailwind, para las apps sin Tailwind (en la capa `lb-reset`, así todo estilo sin capa le gana). SpinnerIcon gira y se atenúa dentro del propio SVG, sin `animate-spin` ni `opacity-*` de Tailwind.

### Patch Changes

- Updated dependencies [929bdd8]
  - @rubenpazch/tokens@0.7.0
  - @rubenpazch/icons@6.9.1
  - @rubenpazch/numeric-picker@5.2.9
  - @rubenpazch/numeric-up-picker@6.3.6
  - @rubenpazch/alert@0.3.9
  - @rubenpazch/app-shell@0.11.1
  - @rubenpazch/auth-gate@0.3.10
  - @rubenpazch/autocomplete@5.6.4
  - @rubenpazch/avatar@3.1.6
  - @rubenpazch/badge@0.1.12
  - @rubenpazch/bottom-navigation@0.2.9
  - @rubenpazch/breadcrumbs@0.1.9
  - @rubenpazch/button@6.2.17
  - @rubenpazch/card@0.2.5
  - @rubenpazch/checkbox-input@3.5.11
  - @rubenpazch/chip@4.1.11
  - @rubenpazch/code-parts@1.1.3
  - @rubenpazch/collapsible@0.1.10
  - @rubenpazch/confirmation-dialog@3.2.11
  - @rubenpazch/data-table@0.3.6
  - @rubenpazch/date-input@3.5.3
  - @rubenpazch/date-picker@3.4.3
  - @rubenpazch/date-range-picker@0.2.14
  - @rubenpazch/density-toggle@1.1.5
  - @rubenpazch/description-list@0.2.10
  - @rubenpazch/draggable-list@3.1.5
  - @rubenpazch/drawer@4.5.8
  - @rubenpazch/empty-state@0.1.12
  - @rubenpazch/file-upload@0.3.7
  - @rubenpazch/filters@0.2.7
  - @rubenpazch/form-field@0.1.12
  - @rubenpazch/icon-button@4.5.2
  - @rubenpazch/image-upload@3.3.10
  - @rubenpazch/image-viewer@1.2.11
  - @rubenpazch/info-row@3.1.3
  - @rubenpazch/info-tip@1.1.4
  - @rubenpazch/layout@0.2.1
  - @rubenpazch/list@0.2.6
  - @rubenpazch/loading-spinner@4.1.3
  - @rubenpazch/menu@0.3.9
  - @rubenpazch/modal@0.2.9
  - @rubenpazch/money-input@0.3.4
  - @rubenpazch/month-navigator@0.2.9
  - @rubenpazch/overlay-loader@1.2.9
  - @rubenpazch/page-header@0.2.9
  - @rubenpazch/pagination@3.4.11
  - @rubenpazch/patient-details@3.1.9
  - @rubenpazch/patient-search@3.0.20
  - @rubenpazch/phone-input@1.4.5
  - @rubenpazch/pin-input@0.2.9
  - @rubenpazch/prescription-card@3.0.10
  - @rubenpazch/prescription-eye-card@3.0.23
  - @rubenpazch/progress-bar@0.1.12
  - @rubenpazch/radio-button@4.4.10
  - @rubenpazch/segmented-control@0.1.12
  - @rubenpazch/select@1.7.3
  - @rubenpazch/sidebar@0.6.1
  - @rubenpazch/sidebar-user@0.3.1
  - @rubenpazch/skeleton@0.1.12
  - @rubenpazch/stepper@4.2.10
  - @rubenpazch/switch@0.1.12
  - @rubenpazch/tabs@3.3.11
  - @rubenpazch/text@1.1.1
  - @rubenpazch/text-input@6.9.6
  - @rubenpazch/textarea@0.3.1
  - @rubenpazch/time-input@0.1.5
  - @rubenpazch/timeline@0.2.10
  - @rubenpazch/toast@4.2.11
  - @rubenpazch/tooltip@0.3.2
  - @rubenpazch/tree-view@1.1.3
  - @rubenpazch/turnstile@0.2.10
  - @rubenpazch/user-card@0.2.11

## 0.40.0

### Minor Changes

- a98f028: Fondo del menú lateral con el color de la marca. `Sidebar` recibe `tone` (`default`, `subtle` o `solid`) y `toneColor`; `AppShell`, `sidebarTone` y `sidebarColor`. Textos, iconos, opción activa y pie (`SidebarUser`) se ajustan solos; en `solid`, el texto es blanco u oscuro según el contraste. Además, con poca altura (un teléfono echado) el menú se desplaza entero, y abrir un grupo de `bottomSections` ya no tapa las opciones.

### Patch Changes

- Updated dependencies [a98f028]
  - @rubenpazch/sidebar@0.6.0
  - @rubenpazch/app-shell@0.11.0

## 0.39.0

### Minor Changes

- 86ad003: Opciones de la persona en el menú lateral. `Sidebar` y `AppShell` reciben `bottomSections`: secciones fijas al fondo de la barra, separadas por una línea, con el mismo aspecto, estado activo y modo colapsado que `sections` (arriba se desplaza, abajo queda a la vista). `SidebarUser` recibe `menuItems`: toda la fila (avatar, nombre y dato) abre un menú, hacia arriba si está al pie, con esas opciones y «Cerrar sesión» al final, en rojo; contraído, lo abre el avatar.

### Patch Changes

- Updated dependencies [86ad003]
  - @rubenpazch/sidebar@0.5.0
  - @rubenpazch/sidebar-user@0.3.0
  - @rubenpazch/app-shell@0.10.0

## 0.38.0

### Minor Changes

- 5f90d9d: Texto sin clases: `Text` (párrafos, rótulos y montos) y `Heading` (h1…h6) con tamaño (también por punto de quiebre), peso, color según su papel (`muted`, `danger`, `link`, `onColor`…), mayúsculas de rótulo, truncado, `lineClamp`, cortes de línea, cifras alineadas y monoespaciada; sin márgenes. El interlineado de cada tamaño es el de Tailwind, para que una app que migra no cambie de altura. `VisuallyHidden` para texto que solo leen los lectores de pantalla. En la maquetación, `Divider`: línea separadora horizontal o vertical, con espacio a los lados y discontinua. Ícono nuevo: `SadFaceIcon` (página no encontrada).

### Patch Changes

- Updated dependencies [5f90d9d]
  - @rubenpazch/text@1.1.0
  - @rubenpazch/layout@0.2.0
  - @rubenpazch/icons@6.9.0
  - @rubenpazch/numeric-up-picker@6.3.5
  - @rubenpazch/autocomplete@5.6.3
  - @rubenpazch/breadcrumbs@0.1.8
  - @rubenpazch/chip@4.1.10
  - @rubenpazch/date-input@3.5.2
  - @rubenpazch/date-picker@3.4.2
  - @rubenpazch/drawer@4.5.7
  - @rubenpazch/file-upload@0.3.6
  - @rubenpazch/filters@0.2.6
  - @rubenpazch/info-tip@1.1.3
  - @rubenpazch/pagination@3.4.10
  - @rubenpazch/patient-search@3.0.19
  - @rubenpazch/text-input@6.9.5
  - @rubenpazch/toast@4.2.10
  - @rubenpazch/date-range-picker@0.2.13
  - @rubenpazch/app-shell@0.9.1

## 0.37.0

### Minor Changes

- 8d23a94: - Textarea crece con el texto por defecto: se lee completo, sin barra de desplazamiento. `maxRows` pone un tope opcional y `autoResize={false}` vuelve al área nativa de alto fijo. También se vuelve a medir al cambiar el ancho.
  - Iconos nuevos: `PurchaseOrderIcon` (nota de pedido), `WorkOrderIcon` (orden de trabajo) y `PrintedTicketIcon` (ticket de la ticketera).
  - SidebarUser: `onOpenProfile` convierte el avatar y el nombre en un botón al perfil ("Ver mi perfil").
  - AppShell: sin `title` ni `headerActions`, la cabecera se oculta en tablet y escritorio; en celular queda solo el ☰ (y nada si hay barra inferior).

### Patch Changes

- 4cc92b4: `ChevronIcon` gira dentro del propio SVG y ya no depende de clases de Tailwind. En las apps que no generaban `rotate-90`, `-rotate-90` y `rotate-180`, todas las flechas con `direction` quedaban hacia abajo: anterior/siguiente de Pagination, las de ImageViewer y «Más información» de PatientDetails. En Pagination, además, las flechas son de línea: su CSS ya no las rellena.
- Updated dependencies [8d23a94]
- Updated dependencies [4cc92b4]
  - @rubenpazch/textarea@0.3.0
  - @rubenpazch/icons@6.8.0
  - @rubenpazch/sidebar-user@0.2.0
  - @rubenpazch/app-shell@0.9.0
  - @rubenpazch/shared@5.12.0
  - @rubenpazch/pagination@3.4.9
  - @rubenpazch/image-viewer@1.2.10
  - @rubenpazch/patient-details@3.1.8
  - @rubenpazch/numeric-up-picker@6.3.4
  - @rubenpazch/autocomplete@5.6.2
  - @rubenpazch/bottom-navigation@0.2.8
  - @rubenpazch/breadcrumbs@0.1.7
  - @rubenpazch/chip@4.1.9
  - @rubenpazch/date-input@3.5.1
  - @rubenpazch/date-picker@3.4.1
  - @rubenpazch/drawer@4.5.6
  - @rubenpazch/file-upload@0.3.5
  - @rubenpazch/filters@0.2.5
  - @rubenpazch/info-tip@1.1.2
  - @rubenpazch/patient-search@3.0.18
  - @rubenpazch/text-input@6.9.4
  - @rubenpazch/toast@4.2.9
  - @rubenpazch/tree-view@1.1.2
  - @rubenpazch/numeric-picker@5.2.8
  - @rubenpazch/alert@0.3.8
  - @rubenpazch/auth-gate@0.3.9
  - @rubenpazch/badge@0.1.11
  - @rubenpazch/button@6.2.16
  - @rubenpazch/card@0.2.4
  - @rubenpazch/checkbox-input@3.5.10
  - @rubenpazch/code-parts@1.1.2
  - @rubenpazch/collapsible@0.1.9
  - @rubenpazch/confirmation-dialog@3.2.10
  - @rubenpazch/data-table@0.3.5
  - @rubenpazch/date-range-picker@0.2.12
  - @rubenpazch/density-toggle@1.1.4
  - @rubenpazch/description-list@0.2.9
  - @rubenpazch/draggable-list@3.1.4
  - @rubenpazch/empty-state@0.1.11
  - @rubenpazch/form-field@0.1.11
  - @rubenpazch/icon-button@4.5.1
  - @rubenpazch/identification-input@2.2.10
  - @rubenpazch/image-upload@3.3.9
  - @rubenpazch/layout@0.1.9
  - @rubenpazch/list@0.2.5
  - @rubenpazch/menu@0.3.8
  - @rubenpazch/modal@0.2.8
  - @rubenpazch/money-input@0.3.3
  - @rubenpazch/month-navigator@0.2.8
  - @rubenpazch/overlay-loader@1.2.8
  - @rubenpazch/page-header@0.2.8
  - @rubenpazch/phone-input@1.4.4
  - @rubenpazch/pin-input@0.2.8
  - @rubenpazch/progress-bar@0.1.11
  - @rubenpazch/radio-button@4.4.9
  - @rubenpazch/segmented-control@0.1.11
  - @rubenpazch/select@1.7.2
  - @rubenpazch/sidebar@0.4.6
  - @rubenpazch/skeleton@0.1.11
  - @rubenpazch/stepper@4.2.9
  - @rubenpazch/switch@0.1.11
  - @rubenpazch/tabs@3.3.10
  - @rubenpazch/time-input@0.1.4
  - @rubenpazch/timeline@0.2.9
  - @rubenpazch/tooltip@0.3.1
  - @rubenpazch/turnstile@0.2.9
  - @rubenpazch/user-card@0.2.10
  - @rubenpazch/prescription-eye-card@3.0.22

## 0.36.0

### Minor Changes

- 7027f87: DateInput, DatePicker (y con ellos DateRangePicker), Tooltip, InfoTip y la ayuda de IconButton se ven completos dentro de un Modal, un Drawer o cualquier contenedor que recorta, y junto a los bordes de la pantalla: pasan al lado donde caben. Escape cierra una capa a la vez: primero el calendario, después la ventana que lo contiene. `@rubenpazch/shared` trae `useFloatingPanel`, para colocar un panel junto a su elemento y por encima de todo. Los paquetes que llevaban adentro una copia de IconButton, Button o Tooltip ahora usan la publicada.

### Patch Changes

- Updated dependencies [7027f87]
  - @rubenpazch/shared@5.11.0
  - @rubenpazch/date-input@3.5.0
  - @rubenpazch/date-picker@3.4.0
  - @rubenpazch/tooltip@0.3.0
  - @rubenpazch/icon-button@4.5.0
  - @rubenpazch/autocomplete@5.6.1
  - @rubenpazch/drawer@4.5.5
  - @rubenpazch/info-tip@1.1.1
  - @rubenpazch/patient-details@3.1.7
  - @rubenpazch/prescription-card@3.0.9
  - @rubenpazch/tree-view@1.1.1
  - @rubenpazch/numeric-picker@5.2.7
  - @rubenpazch/numeric-up-picker@6.3.3
  - @rubenpazch/alert@0.3.7
  - @rubenpazch/app-shell@0.8.6
  - @rubenpazch/auth-gate@0.3.8
  - @rubenpazch/badge@0.1.10
  - @rubenpazch/bottom-navigation@0.2.7
  - @rubenpazch/breadcrumbs@0.1.6
  - @rubenpazch/button@6.2.15
  - @rubenpazch/card@0.2.3
  - @rubenpazch/checkbox-input@3.5.9
  - @rubenpazch/chip@4.1.8
  - @rubenpazch/code-parts@1.1.1
  - @rubenpazch/collapsible@0.1.8
  - @rubenpazch/confirmation-dialog@3.2.9
  - @rubenpazch/data-table@0.3.4
  - @rubenpazch/date-range-picker@0.2.11
  - @rubenpazch/density-toggle@1.1.3
  - @rubenpazch/description-list@0.2.8
  - @rubenpazch/draggable-list@3.1.3
  - @rubenpazch/empty-state@0.1.10
  - @rubenpazch/file-upload@0.3.4
  - @rubenpazch/filters@0.2.4
  - @rubenpazch/form-field@0.1.10
  - @rubenpazch/icons@6.7.1
  - @rubenpazch/identification-input@2.2.9
  - @rubenpazch/image-upload@3.3.8
  - @rubenpazch/image-viewer@1.2.9
  - @rubenpazch/layout@0.1.8
  - @rubenpazch/list@0.2.4
  - @rubenpazch/menu@0.3.7
  - @rubenpazch/modal@0.2.7
  - @rubenpazch/money-input@0.3.2
  - @rubenpazch/month-navigator@0.2.7
  - @rubenpazch/overlay-loader@1.2.7
  - @rubenpazch/page-header@0.2.7
  - @rubenpazch/pagination@3.4.8
  - @rubenpazch/phone-input@1.4.3
  - @rubenpazch/pin-input@0.2.7
  - @rubenpazch/progress-bar@0.1.10
  - @rubenpazch/radio-button@4.4.8
  - @rubenpazch/segmented-control@0.1.10
  - @rubenpazch/select@1.7.1
  - @rubenpazch/sidebar@0.4.5
  - @rubenpazch/sidebar-user@0.1.5
  - @rubenpazch/skeleton@0.1.10
  - @rubenpazch/stepper@4.2.8
  - @rubenpazch/switch@0.1.10
  - @rubenpazch/tabs@3.3.9
  - @rubenpazch/text-input@6.9.3
  - @rubenpazch/textarea@0.2.2
  - @rubenpazch/time-input@0.1.3
  - @rubenpazch/timeline@0.2.8
  - @rubenpazch/toast@4.2.8
  - @rubenpazch/turnstile@0.2.8
  - @rubenpazch/user-card@0.2.9
  - @rubenpazch/prescription-eye-card@3.0.21
  - @rubenpazch/patient-search@3.0.17

## 0.35.0

### Minor Changes

- 82b9155: Autocomplete: la lista se ve completa dentro de un Modal, un Drawer, una tabla o cualquier contenedor con desplazamiento, y queda sobre barras fijas y otros elementos. Se abre hacia el lado donde cabe, sigue a su campo al desplazar y se cierra si el campo deja de verse. Con muchas opciones se desplaza con el mouse (antes solo con el teclado), y Escape cierra la lista sin cerrar la ventana que la contiene. TimeInput e IdentificationInput ya no llevan adentro una copia propia de Autocomplete.

### Patch Changes

- Updated dependencies [82b9155]
  - @rubenpazch/autocomplete@5.6.0
  - @rubenpazch/time-input@0.1.2
  - @rubenpazch/identification-input@2.2.8

## 0.34.0

### Minor Changes

- 3b2b974: Mejoras pedidas desde Gate 1:

  - **Nuevos** `TreeView` (árbol con líneas guía y acciones por nodo), `CodeParts` (un código con cada parte en su color) e `InfoTip` (icono ⓘ o ⚠ con su explicación en un tooltip), traídos de gate1-ui.
  - **Iconos:** `ArrowLeftIcon` y `ArrowRightIcon` estaban cambiados; ahora cada uno apunta a donde dice su nombre. Si una app los usaba al revés para compensar, debe intercambiarlos. Nuevo `UtensilsIcon` (restaurantes y comidas).
  - **Autocomplete:** la lista se desplaza solo cuando la opción se marca con el teclado (con el mouse, desplazarla bajo el puntero hacía que el clic cayera en otra opción), y presionar una opción ya no le quita el foco al campo: un clic lento la elige igual. Arregla también `TimeInput`.
  - **Select:** acepta `aria-label`, para usarlo sin etiqueta visible en una fila o una celda.
  - **Tooltip:** `tone="warning"` y el texto largo se ajusta aunque el tooltip esté dentro de algo que no corta líneas.

### Patch Changes

- Updated dependencies [3b2b974]
  - @rubenpazch/tree-view@1.1.0
  - @rubenpazch/code-parts@1.1.0
  - @rubenpazch/info-tip@1.1.0
  - @rubenpazch/icons@6.7.0
  - @rubenpazch/tooltip@0.2.0
  - @rubenpazch/select@1.7.0
  - @rubenpazch/shared@5.10.0
  - @rubenpazch/autocomplete@5.5.2
  - @rubenpazch/numeric-up-picker@6.3.2
  - @rubenpazch/bottom-navigation@0.2.6
  - @rubenpazch/breadcrumbs@0.1.5
  - @rubenpazch/chip@4.1.7
  - @rubenpazch/date-input@3.4.2
  - @rubenpazch/date-picker@3.3.10
  - @rubenpazch/drawer@4.5.4
  - @rubenpazch/file-upload@0.3.3
  - @rubenpazch/filters@0.2.3
  - @rubenpazch/pagination@3.4.7
  - @rubenpazch/patient-search@3.0.16
  - @rubenpazch/text-input@6.9.2
  - @rubenpazch/toast@4.2.7
  - @rubenpazch/numeric-picker@5.2.6
  - @rubenpazch/alert@0.3.6
  - @rubenpazch/app-shell@0.8.5
  - @rubenpazch/auth-gate@0.3.7
  - @rubenpazch/badge@0.1.9
  - @rubenpazch/button@6.2.14
  - @rubenpazch/card@0.2.2
  - @rubenpazch/checkbox-input@3.5.8
  - @rubenpazch/collapsible@0.1.7
  - @rubenpazch/confirmation-dialog@3.2.8
  - @rubenpazch/data-table@0.3.3
  - @rubenpazch/date-range-picker@0.2.10
  - @rubenpazch/density-toggle@1.1.2
  - @rubenpazch/description-list@0.2.7
  - @rubenpazch/draggable-list@3.1.2
  - @rubenpazch/empty-state@0.1.9
  - @rubenpazch/form-field@0.1.9
  - @rubenpazch/icon-button@4.4.2
  - @rubenpazch/identification-input@2.2.7
  - @rubenpazch/image-upload@3.3.7
  - @rubenpazch/image-viewer@1.2.8
  - @rubenpazch/layout@0.1.7
  - @rubenpazch/list@0.2.3
  - @rubenpazch/menu@0.3.6
  - @rubenpazch/modal@0.2.6
  - @rubenpazch/money-input@0.3.1
  - @rubenpazch/month-navigator@0.2.6
  - @rubenpazch/overlay-loader@1.2.6
  - @rubenpazch/page-header@0.2.6
  - @rubenpazch/phone-input@1.4.2
  - @rubenpazch/pin-input@0.2.6
  - @rubenpazch/progress-bar@0.1.9
  - @rubenpazch/radio-button@4.4.7
  - @rubenpazch/segmented-control@0.1.9
  - @rubenpazch/sidebar@0.4.4
  - @rubenpazch/sidebar-user@0.1.4
  - @rubenpazch/skeleton@0.1.9
  - @rubenpazch/stepper@4.2.7
  - @rubenpazch/switch@0.1.9
  - @rubenpazch/tabs@3.3.8
  - @rubenpazch/textarea@0.2.1
  - @rubenpazch/time-input@0.1.1
  - @rubenpazch/timeline@0.2.7
  - @rubenpazch/turnstile@0.2.7
  - @rubenpazch/user-card@0.2.8
  - @rubenpazch/prescription-eye-card@3.0.20

## 0.33.1

### Patch Changes

- 952f223: Documentación para agentes: JSDoc en todos los componentes y en las props con significado propio (catálogo `docs/catalogo.json`, `COMPONENTES.md` y README de cada paquete). Los componentes obsoletos se marcan con `obsoleto: true` en el catálogo, y las constantes (`DEFAULT_*_LABELS`, `PHONE_COUNTRIES`, `TURNSTILE_SCRIPT`) ya no aparecen como componentes.
- Updated dependencies [952f223]
  - @rubenpazch/auth-gate@0.3.6
  - @rubenpazch/autocomplete@5.5.1
  - @rubenpazch/avatar@3.1.5
  - @rubenpazch/button@6.2.13
  - @rubenpazch/checkbox-input@3.5.7
  - @rubenpazch/chip@4.1.6
  - @rubenpazch/date-picker@3.3.9
  - @rubenpazch/date-range-picker@0.2.9
  - @rubenpazch/description-list@0.2.6
  - @rubenpazch/draggable-list@3.1.1
  - @rubenpazch/drawer@4.5.3
  - @rubenpazch/file-upload@0.3.2
  - @rubenpazch/icon-button@4.4.1
  - @rubenpazch/identification-input@2.2.6
  - @rubenpazch/image-upload@3.3.6
  - @rubenpazch/image-viewer@1.2.7
  - @rubenpazch/info-row@3.1.2
  - @rubenpazch/loading-spinner@4.1.2
  - @rubenpazch/numeric-up-picker@6.3.1
  - @rubenpazch/pagination@3.4.6
  - @rubenpazch/patient-details@3.1.6
  - @rubenpazch/patient-search@3.0.15
  - @rubenpazch/phone-input@1.4.1
  - @rubenpazch/prescription-card@3.0.8
  - @rubenpazch/prescription-eye-card@3.0.19
  - @rubenpazch/radio-button@4.4.6
  - @rubenpazch/select@1.6.1
  - @rubenpazch/stepper@4.2.6
  - @rubenpazch/tabs@3.3.7
  - @rubenpazch/text-input@6.9.1
  - @rubenpazch/timeline@0.2.6
  - @rubenpazch/toast@4.2.6
  - @rubenpazch/turnstile@0.2.6
  - @rubenpazch/user-card@0.2.7
  - @rubenpazch/confirmation-dialog@3.2.7
  - @rubenpazch/date-input@3.4.1
  - @rubenpazch/filters@0.2.2
  - @rubenpazch/app-shell@0.8.4

## 0.33.0

### Minor Changes

- f18f271: DraggableList: `handle` agrega un asa al inicio de cada elemento y solo ella lo mueve (ratón, o Espacio y flechas), así los campos y botones del elemento funcionan normal. `getItemLabel` nombra cada asa ("Mover «Visita a Pisac»"); textos en `draggableList` de los diccionarios.
- c608944: Campos de formulario alineados en tres tamaños. Todo campo del mismo tamaño mide lo mismo (tokens `--lb-control-height-sm|md|lg`: 34, 44 y 56 px, borde incluido) y su etiqueta es la misma (14 px, separada `--lb-control-label-gap`), así que en una fila las etiquetas y las cajas quedan alineadas, sea cual sea el componente. Historia "Formularios/Tamaños alineados".

  - `size` (`sm`, `md` por defecto, `lg`) nuevo en Autocomplete, DateInput, MoneyInput, PhoneInput y Textarea.
  - Autocomplete: `aria-label` para usarlo sin etiqueta visible (una celda de tabla); con texto libre (`freeSolo`) no abre una lista vacía.
  - IconButton: tamaño `lg` (48 px).
  - NumericUpPicker: md pasa de 48 a 44 px y lg de 64 a 56 px; la etiqueta ya no cambia con el tamaño; en sm el botón "+" ya no se sale de la caja.
  - DateInput y MoneyInput pasan de 39 a 44 px en md, como TextInput y Select.
  - Tokens: `controlHeight` en `tokens.ts` y `h-lb-control-sm|md|lg` en el puente de Tailwind.

- e051c7c: TextInput: prop `size` (`sm`, `md` por defecto, `lg`; también `small`, `medium`, `large`), con la misma altura que todo campo del mismo tamaño (ver form-control-sizes). `sm` es para filas compactas: varios campos en una línea, tablas y paneles.
- c608944: TimeInput nuevo: hora "HH:MM" con lista desplegable de horas cada `step` minutos (15 por defecto, entre `min` y `max`) que se filtra mientras se escribe ("8" → 08:00, 08:15…; "83" → 08:30…). Se escribe libre y al salir queda normalizada ("830" → "08:30"); acepta valores que no son hora (`extraOptions`, como "Several"). Tamaños sm, md y lg, y `aria-label` para usarlo en una celda. También exporta `normalizeTime`.

### Patch Changes

- Updated dependencies [f18f271]
- Updated dependencies [c608944]
- Updated dependencies [e051c7c]
- Updated dependencies [c608944]
  - @rubenpazch/draggable-list@3.1.0
  - @rubenpazch/shared@5.9.0
  - @rubenpazch/tokens@0.6.0
  - @rubenpazch/autocomplete@5.5.0
  - @rubenpazch/date-input@3.4.0
  - @rubenpazch/money-input@0.3.0
  - @rubenpazch/phone-input@1.4.0
  - @rubenpazch/textarea@0.2.0
  - @rubenpazch/icon-button@4.4.0
  - @rubenpazch/numeric-up-picker@6.3.0
  - @rubenpazch/select@1.6.0
  - @rubenpazch/text-input@6.9.0
  - @rubenpazch/time-input@0.1.0
  - @rubenpazch/numeric-picker@5.2.5
  - @rubenpazch/alert@0.3.5
  - @rubenpazch/app-shell@0.8.3
  - @rubenpazch/auth-gate@0.3.5
  - @rubenpazch/badge@0.1.8
  - @rubenpazch/bottom-navigation@0.2.5
  - @rubenpazch/breadcrumbs@0.1.4
  - @rubenpazch/button@6.2.12
  - @rubenpazch/card@0.2.1
  - @rubenpazch/checkbox-input@3.5.6
  - @rubenpazch/chip@4.1.5
  - @rubenpazch/collapsible@0.1.6
  - @rubenpazch/confirmation-dialog@3.2.6
  - @rubenpazch/data-table@0.3.2
  - @rubenpazch/date-picker@3.3.8
  - @rubenpazch/date-range-picker@0.2.8
  - @rubenpazch/density-toggle@1.1.1
  - @rubenpazch/description-list@0.2.5
  - @rubenpazch/drawer@4.5.2
  - @rubenpazch/empty-state@0.1.8
  - @rubenpazch/file-upload@0.3.1
  - @rubenpazch/filters@0.2.1
  - @rubenpazch/form-field@0.1.8
  - @rubenpazch/icons@6.6.6
  - @rubenpazch/identification-input@2.2.5
  - @rubenpazch/image-upload@3.3.5
  - @rubenpazch/image-viewer@1.2.6
  - @rubenpazch/layout@0.1.6
  - @rubenpazch/list@0.2.2
  - @rubenpazch/menu@0.3.5
  - @rubenpazch/modal@0.2.5
  - @rubenpazch/month-navigator@0.2.5
  - @rubenpazch/overlay-loader@1.2.5
  - @rubenpazch/page-header@0.2.5
  - @rubenpazch/pagination@3.4.5
  - @rubenpazch/pin-input@0.2.5
  - @rubenpazch/progress-bar@0.1.8
  - @rubenpazch/radio-button@4.4.5
  - @rubenpazch/segmented-control@0.1.8
  - @rubenpazch/sidebar@0.4.3
  - @rubenpazch/sidebar-user@0.1.3
  - @rubenpazch/skeleton@0.1.8
  - @rubenpazch/stepper@4.2.5
  - @rubenpazch/switch@0.1.8
  - @rubenpazch/tabs@3.3.6
  - @rubenpazch/timeline@0.2.5
  - @rubenpazch/toast@4.2.5
  - @rubenpazch/tooltip@0.1.8
  - @rubenpazch/turnstile@0.2.5
  - @rubenpazch/user-card@0.2.6
  - @rubenpazch/avatar@3.1.4
  - @rubenpazch/info-row@3.1.1
  - @rubenpazch/loading-spinner@4.1.1
  - @rubenpazch/patient-details@3.1.5
  - @rubenpazch/patient-search@3.0.14
  - @rubenpazch/prescription-card@3.0.7
  - @rubenpazch/prescription-eye-card@3.0.18

## 0.32.0

### Minor Changes

- cb64ba5: FileUpload: `showFileList={false}` no muestra su lista de archivos, para pantallas que ya muestran cada archivo a su manera con su propio botón para quitarlo (no se repite).

### Patch Changes

- Updated dependencies [cb64ba5]
  - @rubenpazch/file-upload@0.3.0

## 0.31.0

### Minor Changes

- 7ede472: Card: `overflow="visible"` deja salir lo que se despliega dentro (calendario de un DateInput, tooltips, menús), que con el recorte de las esquinas (`hidden`, por defecto) quedaba oculto.

### Patch Changes

- Updated dependencies [7ede472]
  - @rubenpazch/card@0.2.0

## 0.30.0

### Minor Changes

- bcc06a4: IconButton: variante `danger` (rojo) para acciones o estados con errores, junto a `solid-green` (bien) y `warning` (avisos).

### Patch Changes

- Updated dependencies [bcc06a4]
  - @rubenpazch/icon-button@4.3.0
  - @rubenpazch/date-input@3.3.7
  - @rubenpazch/date-picker@3.3.7
  - @rubenpazch/date-range-picker@0.2.7

## 0.29.0

### Minor Changes

- 7ae3d92: DensityToggle (nuevo): Cómoda | Compacta con icono y texto, la opción activa resaltada, para la densidad de una tabla (compacta = DataTable `dense` + `nowrap`). Filters: `trailing` pone controles al final de la misma fila, a la derecha. Select: misma separación entre etiqueta y campo que TextInput, para que queden alineados en una fila.

### Patch Changes

- Updated dependencies [7ae3d92]
  - @rubenpazch/density-toggle@1.1.0
  - @rubenpazch/filters@0.2.0
  - @rubenpazch/select@1.5.4
  - @rubenpazch/shared@5.8.0
  - @rubenpazch/numeric-picker@5.2.4
  - @rubenpazch/numeric-up-picker@6.2.4
  - @rubenpazch/alert@0.3.4
  - @rubenpazch/app-shell@0.8.2
  - @rubenpazch/auth-gate@0.3.4
  - @rubenpazch/autocomplete@5.4.4
  - @rubenpazch/badge@0.1.7
  - @rubenpazch/bottom-navigation@0.2.4
  - @rubenpazch/breadcrumbs@0.1.3
  - @rubenpazch/button@6.2.11
  - @rubenpazch/card@0.1.7
  - @rubenpazch/checkbox-input@3.5.5
  - @rubenpazch/chip@4.1.4
  - @rubenpazch/collapsible@0.1.5
  - @rubenpazch/confirmation-dialog@3.2.5
  - @rubenpazch/data-table@0.3.1
  - @rubenpazch/date-input@3.3.6
  - @rubenpazch/date-picker@3.3.6
  - @rubenpazch/date-range-picker@0.2.6
  - @rubenpazch/description-list@0.2.4
  - @rubenpazch/drawer@4.5.1
  - @rubenpazch/empty-state@0.1.7
  - @rubenpazch/file-upload@0.2.4
  - @rubenpazch/form-field@0.1.7
  - @rubenpazch/icon-button@4.2.8
  - @rubenpazch/icons@6.6.5
  - @rubenpazch/identification-input@2.2.4
  - @rubenpazch/image-upload@3.3.4
  - @rubenpazch/image-viewer@1.2.5
  - @rubenpazch/layout@0.1.5
  - @rubenpazch/list@0.2.1
  - @rubenpazch/menu@0.3.4
  - @rubenpazch/modal@0.2.4
  - @rubenpazch/money-input@0.2.4
  - @rubenpazch/month-navigator@0.2.4
  - @rubenpazch/overlay-loader@1.2.4
  - @rubenpazch/page-header@0.2.4
  - @rubenpazch/pagination@3.4.4
  - @rubenpazch/phone-input@1.3.4
  - @rubenpazch/pin-input@0.2.4
  - @rubenpazch/progress-bar@0.1.7
  - @rubenpazch/radio-button@4.4.4
  - @rubenpazch/segmented-control@0.1.7
  - @rubenpazch/sidebar@0.4.2
  - @rubenpazch/sidebar-user@0.1.2
  - @rubenpazch/skeleton@0.1.7
  - @rubenpazch/stepper@4.2.4
  - @rubenpazch/switch@0.1.7
  - @rubenpazch/tabs@3.3.5
  - @rubenpazch/text-input@6.8.4
  - @rubenpazch/textarea@0.1.7
  - @rubenpazch/timeline@0.2.4
  - @rubenpazch/toast@4.2.4
  - @rubenpazch/tooltip@0.1.7
  - @rubenpazch/turnstile@0.2.4
  - @rubenpazch/user-card@0.2.5
  - @rubenpazch/prescription-eye-card@3.0.17
  - @rubenpazch/patient-search@3.0.13

## 0.28.0

### Minor Changes

- 65a7600: DataTable: `nowrap` deja cada celda en una sola línea (con scroll horizontal si no cabe). Junto con `dense`, filas compactas en vertical.

### Patch Changes

- Updated dependencies [65a7600]
  - @rubenpazch/data-table@0.3.0

## 0.27.0

### Minor Changes

- 0ea3b1e: ListItem: `wrap` muestra el título completo en varias líneas en vez de recortarlo con «…» (mensajes o detalles largos, p. ej. en un cajón).

### Patch Changes

- Updated dependencies [0ea3b1e]
  - @rubenpazch/list@0.2.0

## 0.26.0

### Minor Changes

- 7a0bac3: Drawer: `headerActions` pone acciones en la cabecera, en la misma fila que el título y antes del botón de cerrar (p. ej. «Guardar» de un formulario largo, siempre a la vista).

### Patch Changes

- Updated dependencies [7a0bac3]
  - @rubenpazch/drawer@4.5.0
  - @rubenpazch/filters@0.1.2

## 0.25.1

### Patch Changes

- a8e319d: Filters: el cajón es un poco más ancho (`md`) y su pie baja «Listo» de línea si no cabe, para que no se salga del borde junto a «Quitar todos los filtros».
- Updated dependencies [a8e319d]
  - @rubenpazch/filters@0.1.1

## 0.25.0

### Minor Changes

- c06d102: Filters nuevo (`@rubenpazch/filters`): los campos de los filtros van en un cajón que se abre desde la derecha con el botón «Filtros (n)», y la vista solo muestra los filtros aplicados como chips que se quitan uno por uno y «Quitar todos los filtros». `leading` deja a la vista la búsqueda o el agrupar; el cajón puede ser controlado (`open`, `onOpenChange`) para guardarlo en la URL. Textos nuevos `filters` en es y en.

### Patch Changes

- Updated dependencies [c06d102]
  - @rubenpazch/filters@0.1.0
  - @rubenpazch/shared@5.7.0
  - @rubenpazch/numeric-picker@5.2.3
  - @rubenpazch/numeric-up-picker@6.2.3
  - @rubenpazch/alert@0.3.3
  - @rubenpazch/app-shell@0.8.1
  - @rubenpazch/auth-gate@0.3.3
  - @rubenpazch/autocomplete@5.4.3
  - @rubenpazch/badge@0.1.6
  - @rubenpazch/bottom-navigation@0.2.3
  - @rubenpazch/breadcrumbs@0.1.2
  - @rubenpazch/button@6.2.10
  - @rubenpazch/card@0.1.6
  - @rubenpazch/checkbox-input@3.5.4
  - @rubenpazch/chip@4.1.3
  - @rubenpazch/collapsible@0.1.4
  - @rubenpazch/confirmation-dialog@3.2.4
  - @rubenpazch/data-table@0.2.3
  - @rubenpazch/date-input@3.3.5
  - @rubenpazch/date-picker@3.3.5
  - @rubenpazch/date-range-picker@0.2.5
  - @rubenpazch/description-list@0.2.3
  - @rubenpazch/drawer@4.4.4
  - @rubenpazch/empty-state@0.1.6
  - @rubenpazch/file-upload@0.2.3
  - @rubenpazch/form-field@0.1.6
  - @rubenpazch/icon-button@4.2.7
  - @rubenpazch/icons@6.6.4
  - @rubenpazch/identification-input@2.2.3
  - @rubenpazch/image-upload@3.3.3
  - @rubenpazch/image-viewer@1.2.4
  - @rubenpazch/layout@0.1.4
  - @rubenpazch/list@0.1.4
  - @rubenpazch/menu@0.3.3
  - @rubenpazch/modal@0.2.3
  - @rubenpazch/money-input@0.2.3
  - @rubenpazch/month-navigator@0.2.3
  - @rubenpazch/overlay-loader@1.2.3
  - @rubenpazch/page-header@0.2.3
  - @rubenpazch/pagination@3.4.3
  - @rubenpazch/phone-input@1.3.3
  - @rubenpazch/pin-input@0.2.3
  - @rubenpazch/progress-bar@0.1.6
  - @rubenpazch/radio-button@4.4.3
  - @rubenpazch/segmented-control@0.1.6
  - @rubenpazch/select@1.5.3
  - @rubenpazch/sidebar@0.4.1
  - @rubenpazch/sidebar-user@0.1.1
  - @rubenpazch/skeleton@0.1.6
  - @rubenpazch/stepper@4.2.3
  - @rubenpazch/switch@0.1.6
  - @rubenpazch/tabs@3.3.4
  - @rubenpazch/text-input@6.8.3
  - @rubenpazch/textarea@0.1.6
  - @rubenpazch/timeline@0.2.3
  - @rubenpazch/toast@4.2.3
  - @rubenpazch/tooltip@0.1.6
  - @rubenpazch/turnstile@0.2.3
  - @rubenpazch/user-card@0.2.4
  - @rubenpazch/prescription-eye-card@3.0.16
  - @rubenpazch/patient-search@3.0.12

## 0.24.0

### Minor Changes

- d82d8c4: Sidebar y AppShell: `collapsePosition` (`"top"` | `"bottom"`, por defecto `"bottom"`) elige dónde va el botón para colapsar la barra. Con `"top"` queda arriba junto al logo (bajo el logo compacto si la barra está colapsada) y el pie queda solo para el usuario y «Cerrar sesión», sin confundir los dos botones. Sin cambios para quien no lo use.

### Patch Changes

- Updated dependencies [d82d8c4]
  - @rubenpazch/sidebar@0.4.0
  - @rubenpazch/app-shell@0.8.0

## 0.23.0

### Minor Changes

- 5f9a2be: feat(sidebar): el pie sabe si la barra está colapsada, y SidebarUser nuevo

  - `Sidebar.footer` y `AppShell.sidebarFooter` aceptan una función que recibe `{ collapsed }`
    (en el celular siempre `false`: el cajón se abre ancho). Antes el pie no se enteraba y, con la
    barra colapsada, el nombre y el botón «Cerrar sesión» se salían de la barra.
  - `SidebarUser` (paquete `@rubenpazch/sidebar-user`): quién tiene la sesión (avatar o iniciales,
    nombre y rol) y «Cerrar sesión»; colapsado, el avatar y un botón con icono.
    `sidebarFooter={({ collapsed }) => <SidebarUser name="Ana" detail="Admin" collapsed={collapsed} onSignOut={salir} />}`
  - Texto nuevo `sidebar.signOut` en los diccionarios (`es`: «Cerrar sesión», `en`: «Sign out»).

### Patch Changes

- Updated dependencies [5f9a2be]
  - @rubenpazch/sidebar-user@0.1.0
  - @rubenpazch/sidebar@0.3.0
  - @rubenpazch/app-shell@0.7.0
  - @rubenpazch/shared@5.6.0
  - @rubenpazch/numeric-picker@5.2.2
  - @rubenpazch/numeric-up-picker@6.2.2
  - @rubenpazch/alert@0.3.2
  - @rubenpazch/auth-gate@0.3.2
  - @rubenpazch/autocomplete@5.4.2
  - @rubenpazch/badge@0.1.5
  - @rubenpazch/bottom-navigation@0.2.2
  - @rubenpazch/breadcrumbs@0.1.1
  - @rubenpazch/button@6.2.9
  - @rubenpazch/card@0.1.5
  - @rubenpazch/checkbox-input@3.5.3
  - @rubenpazch/chip@4.1.2
  - @rubenpazch/collapsible@0.1.3
  - @rubenpazch/confirmation-dialog@3.2.3
  - @rubenpazch/data-table@0.2.2
  - @rubenpazch/date-input@3.3.4
  - @rubenpazch/date-picker@3.3.4
  - @rubenpazch/date-range-picker@0.2.4
  - @rubenpazch/description-list@0.2.2
  - @rubenpazch/drawer@4.4.3
  - @rubenpazch/empty-state@0.1.5
  - @rubenpazch/file-upload@0.2.2
  - @rubenpazch/form-field@0.1.5
  - @rubenpazch/icon-button@4.2.6
  - @rubenpazch/icons@6.6.3
  - @rubenpazch/identification-input@2.2.2
  - @rubenpazch/image-upload@3.3.2
  - @rubenpazch/image-viewer@1.2.3
  - @rubenpazch/layout@0.1.3
  - @rubenpazch/list@0.1.3
  - @rubenpazch/menu@0.3.2
  - @rubenpazch/modal@0.2.2
  - @rubenpazch/money-input@0.2.2
  - @rubenpazch/month-navigator@0.2.2
  - @rubenpazch/overlay-loader@1.2.2
  - @rubenpazch/page-header@0.2.2
  - @rubenpazch/pagination@3.4.2
  - @rubenpazch/phone-input@1.3.2
  - @rubenpazch/pin-input@0.2.2
  - @rubenpazch/progress-bar@0.1.5
  - @rubenpazch/radio-button@4.4.2
  - @rubenpazch/segmented-control@0.1.5
  - @rubenpazch/select@1.5.2
  - @rubenpazch/skeleton@0.1.5
  - @rubenpazch/stepper@4.2.2
  - @rubenpazch/switch@0.1.5
  - @rubenpazch/tabs@3.3.3
  - @rubenpazch/text-input@6.8.2
  - @rubenpazch/textarea@0.1.5
  - @rubenpazch/timeline@0.2.2
  - @rubenpazch/toast@4.2.2
  - @rubenpazch/tooltip@0.1.5
  - @rubenpazch/turnstile@0.2.2
  - @rubenpazch/user-card@0.2.3
  - @rubenpazch/prescription-eye-card@3.0.15
  - @rubenpazch/patient-search@3.0.11

## 0.22.2

### Patch Changes

- 9c83997: `Tabs` ya no ensancha la página en pantallas angostas:

  - Horizontales: si las pestañas no caben, la fila se desliza de lado (las pestañas no se encogen). Antes la fila hacía la página más ancha que la pantalla; en un celular eso corre todo de lado y los toques caen en otro lugar.
  - Verticales: la columna de pestañas toma su ancho natural y el contenido se queda con el resto (`min-width: 0`), así una tabla ancha se ajusta a su columna en vez de empujar el diseño. Antes la columna tenía `width: 100%` y solo el ancho del contenido la contenía.

  Traído de optica (fase 2e): «Configurar Categorías» con trece tipos de categoría.

- Updated dependencies [9c83997]
  - @rubenpazch/tabs@3.3.2

## 0.22.1

### Patch Changes

- 07bc9e3: `Button`: con `fullWidth`, un texto largo baja de línea dentro del botón en vez de salirse. Antes el texto no se cortaba nunca (`white-space: nowrap`) y, en un celular, un botón de ancho completo con un texto largo ensanchaba la página: todo se corría de lado, incluso los diálogos fijos, y los toques caían en otro lugar. En optica, «+ Agregar nueva cotización (reposición): copia lunas y montura» hacía que «Aceptar Presupuesto» no se pudiera pulsar en el celular. Los botones sin `fullWidth` no cambian.
- Updated dependencies [07bc9e3]
  - @rubenpazch/button@6.2.8
  - @rubenpazch/checkbox-input@3.5.2
  - @rubenpazch/confirmation-dialog@3.2.2
  - @rubenpazch/date-input@3.3.3
  - @rubenpazch/date-picker@3.3.3
  - @rubenpazch/date-range-picker@0.2.3
  - @rubenpazch/prescription-eye-card@3.0.14

## 0.22.0

### Minor Changes

- 9de54f9: Nuevo `Breadcrumbs`: migas de pan sueltas (sin el título h1 de `PageHeader`), pensadas para el `subheader` de `AppShell`. La app arma `items` (el primero es el inicio y el último la página actual, con `aria-current="page"` y nunca enlace); un nivel sin `href` se muestra como texto. Acepta el `Link` del router (`linkComponent`) y no se muestra con un solo nivel.

  En tablet y escritorio (≥ 768 px) se ve la ruta completa. En el teléfono queda en una línea: el inicio como icono (`homeIcon`, por defecto una casa), «…» con los niveles del medio en un menú (Escape, clic fuera o elegir lo cierran), el padre (se corta primero) y la página actual (hasta el 60 % del ancho). `collapse={false}` muestra la ruta completa también en el teléfono. Textos en `es` y `en` (`labels`: `navigation`, `showMore`).

  Traído de optica (fase 2e de su migración): reemplaza su `Breadcrumb` propio; la lógica de la app (de la ruta a los textos, recetas en curso) se queda en optica.

  `@rubenpazch/shared`: sección `breadcrumbs` en los diccionarios `es` y `en` (la usa el paquete nuevo).

### Patch Changes

- Updated dependencies [9de54f9]
  - @rubenpazch/breadcrumbs@0.1.0
  - @rubenpazch/shared@5.5.0
  - @rubenpazch/numeric-picker@5.2.1
  - @rubenpazch/numeric-up-picker@6.2.1
  - @rubenpazch/alert@0.3.1
  - @rubenpazch/app-shell@0.6.1
  - @rubenpazch/auth-gate@0.3.1
  - @rubenpazch/autocomplete@5.4.1
  - @rubenpazch/badge@0.1.4
  - @rubenpazch/bottom-navigation@0.2.1
  - @rubenpazch/button@6.2.7
  - @rubenpazch/card@0.1.4
  - @rubenpazch/checkbox-input@3.5.1
  - @rubenpazch/chip@4.1.1
  - @rubenpazch/collapsible@0.1.2
  - @rubenpazch/confirmation-dialog@3.2.1
  - @rubenpazch/data-table@0.2.1
  - @rubenpazch/date-input@3.3.2
  - @rubenpazch/date-picker@3.3.2
  - @rubenpazch/date-range-picker@0.2.2
  - @rubenpazch/description-list@0.2.1
  - @rubenpazch/drawer@4.4.2
  - @rubenpazch/empty-state@0.1.4
  - @rubenpazch/file-upload@0.2.1
  - @rubenpazch/form-field@0.1.4
  - @rubenpazch/icon-button@4.2.5
  - @rubenpazch/icons@6.6.2
  - @rubenpazch/identification-input@2.2.1
  - @rubenpazch/image-upload@3.3.1
  - @rubenpazch/image-viewer@1.2.2
  - @rubenpazch/layout@0.1.2
  - @rubenpazch/list@0.1.2
  - @rubenpazch/menu@0.3.1
  - @rubenpazch/modal@0.2.1
  - @rubenpazch/money-input@0.2.1
  - @rubenpazch/month-navigator@0.2.1
  - @rubenpazch/overlay-loader@1.2.1
  - @rubenpazch/page-header@0.2.1
  - @rubenpazch/pagination@3.4.1
  - @rubenpazch/phone-input@1.3.1
  - @rubenpazch/pin-input@0.2.1
  - @rubenpazch/progress-bar@0.1.4
  - @rubenpazch/radio-button@4.4.1
  - @rubenpazch/segmented-control@0.1.4
  - @rubenpazch/select@1.5.1
  - @rubenpazch/sidebar@0.2.1
  - @rubenpazch/skeleton@0.1.4
  - @rubenpazch/stepper@4.2.1
  - @rubenpazch/switch@0.1.4
  - @rubenpazch/tabs@3.3.1
  - @rubenpazch/text-input@6.8.1
  - @rubenpazch/textarea@0.1.4
  - @rubenpazch/timeline@0.2.1
  - @rubenpazch/toast@4.2.1
  - @rubenpazch/tooltip@0.1.4
  - @rubenpazch/turnstile@0.2.1
  - @rubenpazch/user-card@0.2.2
  - @rubenpazch/prescription-eye-card@3.0.13
  - @rubenpazch/patient-search@3.0.10

## 0.21.0

### Minor Changes

- bbf377e: `Menu`: el panel se abre en un portal (`document.body`, posición fija) junto al botón. Traído de optica (fase 2e de su migración), donde su `ActionMenu` local ya lo hacía y ahora lo reemplaza este `Menu`. Antes el panel iba dentro del botón con `position: absolute`: una tarjeta con `overflow: hidden` (la de recetas en optica) lo recortaba, y cerca del borde inferior de la ventana se abría fuera de la pantalla.

  - `align="end"` (por defecto) alinea el borde derecho del panel con el del botón; `"start"`, los izquierdos. Siempre queda dentro de la ventana, a 8 px de los bordes.
  - Si abajo no cabe y arriba hay más lugar, se abre hacia arriba. Se mide antes de pintar: aparece ya en su lugar, sin saltos.
  - Sigue al botón al desplazar cualquier contenedor o cambiar el tamaño de la ventana, y se cierra si el botón sale de la vista (optica lo cerraba con cualquier desplazamiento).
  - Queda sobre `Drawer` (z-index 50) y `Modal` (1000) con el mismo z-index de siempre (1050). Escape dentro del menú cierra solo el menú, ya no también el `Drawer` o `Modal` que lo contiene. Tab cierra el menú y devuelve el foco al botón, para que el orden de Tab siga desde ahí y no desde el final de la página.
  - Sin cambios en las props. Seguro con SSR: el portal se monta después del primer render.

### Patch Changes

- Updated dependencies [bbf377e]
  - @rubenpazch/menu@0.3.0
  - @rubenpazch/user-card@0.2.1

## 0.20.1

### Patch Changes

- c9ffda3: `Drawer`: al abrirse ya no le quita el foco a un campo de adentro que ya lo tiene. Antes enfocaba su panel dos cuadros después de abrir; si en ese momento el usuario ya estaba en un campo con el texto seleccionado, el campo perdía el foco y lo que escribía entraba en otro lugar. En optica, un adelanto de 70 se guardaba como 700 y luego como el total. Si el foco está fuera del panel, se sigue enfocando el panel como antes.
- Updated dependencies [c9ffda3]
  - @rubenpazch/drawer@4.4.1

## 0.20.0

### Minor Changes

- 91878b2: `AppShell`: `subheader`, una barra bajo la cabecera que sigue fija al bajar (migas de pan, datos del registro abierto). Ocupa el ancho de la columna del contenido y los mensajes de `useToast()` salen debajo. Traído de optica (fase 2d de su migración): sus migas y la barra de la receta abierta no se iban con el scroll.

### Patch Changes

- Updated dependencies [91878b2]
  - @rubenpazch/app-shell@0.6.0

## 0.19.0

### Minor Changes

- f2de1a1: `PhoneInput`: cada país puede tener `example`, un número de ejemplo (solo dígitos) que se muestra con la máscara como guía en el campo vacío ("912 345 678" en vez de "000 000 000"). Los 9 países por defecto lo traen. Un país sin `example` sigue mostrando la máscara con ceros. Traído de optica (fase 2c de su migración).
- 84ab4cf: Traído de optica (fase 2c de su migración):

  - `CheckboxInput` y `RadioButton` pasan al `<input>` los atributos nativos (`aria-label`, `aria-*`, `data-*`, `autoFocus`, `form`…). Sirve para nombrar una casilla distinto de su texto visible («Usar la nota» → «Usar la nota para la esfera del ojo derecho») y para encontrarla en pruebas. Sus props propios (`id`, `name`, `checked`, `onChange`, la descripción y el error) siguen ganando.
  - `TextInput` respeta el `data-testid` que le pasas; sin él sigue siendo `input-field`.
  - `TextInput` acepta `type="search"`: el campo es un cuadro de búsqueda (`searchbox`) para los lectores de pantalla.
  - `IconButton` solo con icono aplica su `type` (por defecto `button`). Antes no lo ponía y, dentro de un formulario, lo enviaba.

### Patch Changes

- dce2077: `ImageViewer`: al volver a una imagen ya vista ya no reaparece el zoom que tenía. La vista guardaba la imagen a la que pertenecía: de ida y vuelta sin hacer zoom en la otra, recuperaba el zoom anterior (y `+` seguía desde ahí). Ahora cada cambio de imagen empieza al 100 %, también con `index` controlado.
- Updated dependencies [dce2077]
- Updated dependencies [f2de1a1]
- Updated dependencies [84ab4cf]
  - @rubenpazch/image-viewer@1.2.1
  - @rubenpazch/phone-input@1.3.0
  - @rubenpazch/text-input@6.8.0
  - @rubenpazch/checkbox-input@3.5.0
  - @rubenpazch/radio-button@4.4.0
  - @rubenpazch/icon-button@4.2.4
  - @rubenpazch/prescription-eye-card@3.0.12
  - @rubenpazch/date-input@3.3.1
  - @rubenpazch/date-picker@3.3.1
  - @rubenpazch/date-range-picker@0.2.1

## 0.18.0

### Minor Changes

- 418c2df: Traído de optica (fase 2b de su migración):

  - `Drawer`: `keepMounted` conserva el contenido mientras está cerrado (oculto con `aria-hidden` e `inert`, fuera del teclado): lo escrito o elegido dentro sigue ahí al volver a abrirlo. Por defecto se sigue quitando al cerrar.
  - `Drawer`: cada drawer se nombra con su propio título (antes todos usaban `id="drawer-title"` y, con dos abiertos, el segundo tomaba el nombre del primero). El botón de cerrar es `type="button"`: dentro de un formulario ya no lo envía.
  - `Select`: `size` (`sm`, `md` por defecto, `lg`; también `small`, `medium`, `large`) para filas compactas, como el método de pago dentro de un panel.

### Patch Changes

- Updated dependencies [418c2df]
  - @rubenpazch/drawer@4.4.0
  - @rubenpazch/select@1.5.0

## 0.17.0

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
  - @rubenpazch/alert@0.3.0
  - @rubenpazch/app-shell@0.5.0
  - @rubenpazch/auth-gate@0.3.0
  - @rubenpazch/autocomplete@5.4.0
  - @rubenpazch/bottom-navigation@0.2.0
  - @rubenpazch/checkbox-input@3.4.0
  - @rubenpazch/chip@4.1.0
  - @rubenpazch/confirmation-dialog@3.2.0
  - @rubenpazch/data-table@0.2.0
  - @rubenpazch/date-input@3.3.0
  - @rubenpazch/date-picker@3.3.0
  - @rubenpazch/date-range-picker@0.2.0
  - @rubenpazch/description-list@0.2.0
  - @rubenpazch/drawer@4.3.0
  - @rubenpazch/file-upload@0.2.0
  - @rubenpazch/identification-input@2.2.0
  - @rubenpazch/image-upload@3.3.0
  - @rubenpazch/image-viewer@1.2.0
  - @rubenpazch/menu@0.2.0
  - @rubenpazch/modal@0.2.0
  - @rubenpazch/money-input@0.2.0
  - @rubenpazch/month-navigator@0.2.0
  - @rubenpazch/numeric-picker@5.2.0
  - @rubenpazch/numeric-up-picker@6.2.0
  - @rubenpazch/overlay-loader@1.2.0
  - @rubenpazch/page-header@0.2.0
  - @rubenpazch/pagination@3.4.0
  - @rubenpazch/phone-input@1.2.0
  - @rubenpazch/pin-input@0.2.0
  - @rubenpazch/radio-button@4.3.0
  - @rubenpazch/shared@5.4.0
  - @rubenpazch/sidebar@0.2.0
  - @rubenpazch/stepper@4.2.0
  - @rubenpazch/tabs@3.3.0
  - @rubenpazch/text-input@6.7.0
  - @rubenpazch/timeline@0.2.0
  - @rubenpazch/toast@4.2.0
  - @rubenpazch/turnstile@0.2.0
  - @rubenpazch/user-card@0.2.0
  - @rubenpazch/prescription-eye-card@3.0.11
  - @rubenpazch/badge@0.1.3
  - @rubenpazch/button@6.2.6
  - @rubenpazch/card@0.1.3
  - @rubenpazch/collapsible@0.1.1
  - @rubenpazch/empty-state@0.1.3
  - @rubenpazch/form-field@0.1.3
  - @rubenpazch/icon-button@4.2.3
  - @rubenpazch/icons@6.6.1
  - @rubenpazch/layout@0.1.1
  - @rubenpazch/list@0.1.1
  - @rubenpazch/progress-bar@0.1.3
  - @rubenpazch/segmented-control@0.1.3
  - @rubenpazch/skeleton@0.1.3
  - @rubenpazch/switch@0.1.3
  - @rubenpazch/textarea@0.1.3
  - @rubenpazch/tooltip@0.1.3
  - @rubenpazch/patient-search@3.0.9

## 0.16.0

### Minor Changes

- db3c1a2: Dos componentes nuevos, traídos de optica:

  - **ImageViewer** (presentación): visor de imágenes a pantalla completa con zoom por botones,
    rueda, pellizco y doble clic/toque; arrastre cuando está ampliada; paso entre imágenes con
    flechas, teclado o deslizando. Escape cierra sin llegar a lo que está debajo (un Drawer).
    Cada imagen trae su `src`; si aún no está (URL protegida que se resuelve con la sesión), muestra
    "Cargando…", y `status: "error"` o un fallo de carga muestran el aviso. Índice controlado
    (`index` + `onIndexChange`) o no (`initialIndex`). `onDownload` y `onOpenInNewTab` opcionales.
  - **PhoneInput** (formularios): país con prefijo (+51 por defecto) y número que se formatea al
    escribir con la máscara del país; valida los dígitos y muestra el número internacional.
    Exporta `PHONE_COUNTRIES`, `formatPhone`, `isValidPhone` y `phoneDigits` para validar en el envío.

### Patch Changes

- Updated dependencies [db3c1a2]
  - @rubenpazch/image-viewer@1.1.0
  - @rubenpazch/phone-input@1.1.0

## 0.15.0

### Minor Changes

- fc7b185: Mejoras traídas de optica, compatibles con el uso actual:

  - **InfoRow**: `size="responsive"` (chico en el celular, `md` desde 768 px) y
    `compactVerticalPadding`. El layout `horizontal` ahora usa siempre el relleno vertical reducido.
  - **Select**: `warning` (aviso que no bloquea; se oculta si hay `error`), `onBlur` y `onFocus`.
  - **Pagination**: resumen con `totalCount` ("230 en total", o "Mostrando 51–100 de 230" con
    `pageSize`), `compactOnMobile` (en < 640 px solo anterior/siguiente y "3 / 10") y
    `hideWhenSinglePage`. Textos en `labels` (`summaryRange`, `summaryTotal`, `mobilePage`).

- fc7b185: ImageUpload (mejoras traídas de optica):

  - **Avance de la subida**: `onUpload(file, onProgress)` recibe un segundo argumento opcional; si
    quien llama informa la fracción enviada (0..1), se ve una barra con el porcentaje y "Procesando…"
    al llegar al 100 %. Quien ignora `onProgress` sigue viendo el indicador de carga de siempre.
  - **Tomar foto en escritorio** (`allowCameraCapture`, apagado por defecto): abre la cámara del equipo
    con `getUserMedia`, captura y sube la foto. En celulares y tablets no aparece, porque el selector
    de archivos ya ofrece la cámara nativa. Se cierra con Escape y apaga la cámara al cerrar.
  - `currentFileIsPdf` para URLs `blob:` sin extensión y `currentFileName` como nombre de descarga.
  - Textos nuevos en `labels`: `uploadingPercent`, `processing`, `progressLabel`, `takePhoto`,
    `capturePhoto`, `cancelCamera`, `cameraInstructions`, `cameraError`, `cameraCaptureFailed`.

  Icons: nuevo `CameraIcon` (Lucide `camera`).

### Patch Changes

- fc7b185: `PrescriptionCard`, `PrescriptionEyeCard`, `PatientDetails` y `PatientSearch` quedan **obsoletos**
  (`@deprecated` y aviso en el catálogo). Son componentes de negocio que solo usa optica (criterio 0010):
  optica mantiene su propia versión, construida con primitivas de la librería. Siguen funcionando igual;
  se quitarán en una versión mayor.
- Updated dependencies [fc7b185]
- Updated dependencies [fc7b185]
- Updated dependencies [fc7b185]
  - @rubenpazch/info-row@3.1.0
  - @rubenpazch/select@1.4.0
  - @rubenpazch/pagination@3.3.0
  - @rubenpazch/image-upload@3.2.0
  - @rubenpazch/icons@6.6.0
  - @rubenpazch/prescription-card@3.0.6
  - @rubenpazch/prescription-eye-card@3.0.10
  - @rubenpazch/patient-details@3.1.4
  - @rubenpazch/patient-search@3.0.8
  - @rubenpazch/numeric-up-picker@6.1.6
  - @rubenpazch/autocomplete@5.3.2
  - @rubenpazch/chip@4.0.9
  - @rubenpazch/date-input@3.2.4
  - @rubenpazch/date-picker@3.2.4
  - @rubenpazch/drawer@4.2.7
  - @rubenpazch/file-upload@0.1.2
  - @rubenpazch/text-input@6.6.1
  - @rubenpazch/toast@4.1.3
  - @rubenpazch/date-range-picker@0.1.4
  - @rubenpazch/app-shell@0.4.1

## 0.14.0

### Minor Changes

- f9ee217: TextInput: `passwordRules` para validar una contraseña nueva con las reglas de tu backend
  (`{ id, label, test }`). Se muestran como lista bajo el campo desde el inicio, se marcan al
  cumplirse y cuentan para `onValidityChange`. Reemplazan al medidor por composición
  (`showPasswordStrength`), así una frase larga sin mayúsculas ni símbolos puede ser válida.
  `passwordRulesLabels` cambia el título y el estado que leen los lectores de pantalla.
  Sin `passwordRules`, el campo funciona igual que antes.

### Patch Changes

- Updated dependencies [f9ee217]
  - @rubenpazch/text-input@6.6.0

## 0.13.0

### Minor Changes

- 01f5b31: Componentes para la migración de club-ui:

  - `List` + `ListItem`: lista de filas con icono, título, detalle y contenido a la derecha (botón o enlace).
  - `Collapsible`: sección plegable ("Más opciones") sobre `<details>`.
  - `BottomNavigation`: barra inferior del celular con 3 a 5 secciones.
  - `AppShell` acepta `bottomNav`: muestra la barra en el celular y agrega "Más", que abre el menú lateral.
  - Iconos nuevos: `TrophyIcon`, `NewspaperIcon`, `VideoIcon`, `RadioIcon`, `UndoIcon`, `ArrowLeftRightIcon`,
    `IdCardIcon`, `FootballIcon`, `ArrowUpIcon`, `ArrowDownIcon`, `UserIcon`, `RectangleVerticalIcon`.
  - `Chip`: con `selected` y `variant="filled"` el texto ya no queda ilegible (se conserva el relleno).

- 0564acb: Formularios:

  - `TextInput`: `startAddon` y `endAddon`, bloques pegados al campo (texto como "S/" o ".pe", o un
    botón). Un texto pegado se agrega a la descripción accesible del campo.
  - `CheckboxGroup` (en `@rubenpazch/checkbox-input`): grupo de casillas con `fieldset`/`legend`,
    ayuda, error, "Seleccionar todos" (indeterminado), `maxSelected`, `columns` y `name` para
    formularios nativos.
  - Nuevo paquete `@rubenpazch/pin-input`: `PinInput` para códigos OTP o PIN, con avance automático,
    borrar hacia atrás, flechas, pegar el código completo, `autocomplete="one-time-code"`,
    `onComplete`, `mask`, `groupSize` y modo alfanumérico.

- 828856b: Nuevo paquete de maquetación sin CSS: `Flex`, `Stack`, `Inline`, `Center`, `Grid`/`GridItem`,
  `Container` y `Spacer`. Se configuran solo con props (`direction`, `gap`, `align`, `justify`,
  `wrap`, `columns`, `span`, `padding`, `hide`…) y todas aceptan valores por punto de quiebre
  (`{ base, sm, md, lg, xl }`). Nueva categoría del catálogo: `maquetacion`.

### Patch Changes

- Updated dependencies [01f5b31]
- Updated dependencies [0564acb]
- Updated dependencies [828856b]
  - @rubenpazch/list@0.1.0
  - @rubenpazch/collapsible@0.1.0
  - @rubenpazch/bottom-navigation@0.1.0
  - @rubenpazch/app-shell@0.4.0
  - @rubenpazch/icons@6.5.0
  - @rubenpazch/chip@4.0.8
  - @rubenpazch/text-input@6.5.0
  - @rubenpazch/checkbox-input@3.3.0
  - @rubenpazch/pin-input@0.1.0
  - @rubenpazch/layout@0.1.0
  - @rubenpazch/numeric-up-picker@6.1.5
  - @rubenpazch/autocomplete@5.3.1
  - @rubenpazch/date-input@3.2.3
  - @rubenpazch/date-picker@3.2.3
  - @rubenpazch/drawer@4.2.6
  - @rubenpazch/file-upload@0.1.1
  - @rubenpazch/pagination@3.2.5
  - @rubenpazch/patient-search@3.0.7
  - @rubenpazch/toast@4.1.2
  - @rubenpazch/prescription-eye-card@3.0.9
  - @rubenpazch/date-range-picker@0.1.3

## 0.12.1

### Patch Changes

- 8655e6c: `Button`: con `loading` marca `aria-busy="true"` (la acción está en curso; lo anuncian los lectores de pantalla y lo ven las pruebas de transiciones de la decisión 0011).
- Updated dependencies [8655e6c]
  - @rubenpazch/button@6.2.5
  - @rubenpazch/checkbox-input@3.2.5
  - @rubenpazch/confirmation-dialog@3.1.6
  - @rubenpazch/date-input@3.2.2
  - @rubenpazch/date-picker@3.2.2
  - @rubenpazch/date-range-picker@0.1.2
  - @rubenpazch/prescription-eye-card@3.0.8

## 0.12.0

### Minor Changes

- 3552ede: `AuthScreen`: además de la espera, pantallas con mensaje y acción para la sesión (decisión 0011): `description`, `action`, `busy={false}` (sin indicador) y `tone="error"` (se anuncia con `role="alert"`). Sin cambios para el uso actual. Se exportan `AuthGateProps`, `AuthGateLabels` y `AuthScreenProps`.

### Patch Changes

- Updated dependencies [3552ede]
  - @rubenpazch/auth-gate@0.2.0

## 0.11.0

### Minor Changes

- 43f7b4a: `Tabs`: `value` para usarlo **controlado** (la pestaña vive en la URL o en el estado de la app; el componente avisa con `onChange` y no cambia solo). Sin `value` funciona como antes. Se exportan `TabsProps`, `Tab` y `TabOrientation`.

### Patch Changes

- Updated dependencies [43f7b4a]
  - @rubenpazch/tabs@3.2.0

## 0.10.0

### Minor Changes

- 0d3e5f0: `Autocomplete`: `freeSolo`, texto libre con sugerencias. El valor es lo escrito (`onChange(texto)` en cada cambio) y las opciones ayudan a completarlo. Escape, Tab y salir del campo no borran lo escrito; al volver se sigue editando. Útil para un destinatario que puede ser un usuario de la lista o un nombre externo.

### Patch Changes

- Updated dependencies [0d3e5f0]
  - @rubenpazch/autocomplete@5.3.0

## 0.9.0

### Minor Changes

- c735699: - `Select` y `Autocomplete`: `labelAction`, contenido junto a la etiqueta (botón de ayuda, enlace), igual que en `TextInput`.
  - Los paquetes que no exportaban sus tipos ahora los exportan (`ButtonProps`, `DateInputProps`, `AutocompleteOption`, `DrawerProps`…), y `@rubenpazch/ui` los reexporta.

### Patch Changes

- Updated dependencies [c735699]
  - @rubenpazch/select@1.3.0
  - @rubenpazch/autocomplete@5.2.0
  - @rubenpazch/button@6.2.4
  - @rubenpazch/checkbox-input@3.2.4
  - @rubenpazch/chip@4.0.7
  - @rubenpazch/confirmation-dialog@3.1.5
  - @rubenpazch/date-input@3.2.1
  - @rubenpazch/date-picker@3.2.1
  - @rubenpazch/draggable-list@3.0.4
  - @rubenpazch/drawer@4.2.5
  - @rubenpazch/numeric-picker@5.1.3
  - @rubenpazch/prescription-eye-card@3.0.7
  - @rubenpazch/date-range-picker@0.1.1

## 0.8.0

### Minor Changes

- f747c04: Calendario a pantalla completa en celulares (< 640 px) en `DateInput` y `DatePicker`: barra con el nombre del campo y "Cerrar", días más grandes para el dedo, sin teclado virtual (`inputMode="none"`), sin scroll detrás y con el foco dentro; al elegir la fecha se cierra y vuelve al campo. En escritorio no cambia. Se desactiva con `mobileFullScreen={false}`. `shared` suma `useMediaQuery` y `MOBILE_QUERY`.
- 3a87d2e: - `DateRangePicker`: periodo desde/hasta (ISO) con dos `DateInput`, validación del orden y atajos (hoy, últimos 7/30 días, este mes, mes anterior, este año) o propios.
  - `Turnstile`: verificación anti-robots de Cloudflare para formularios públicos; carga el script una sola vez, entrega el token y se reinicia con `resetKey` (sale del `Captcha` de auth-ui).
- 7e356fa: Componentes genéricos para la migración de hal-docs (criterio 0010 de lbyte-contexto):

  - `Timeline`: historial en orden con estado, fecha (`<time>`) y descripción; resalta el evento actual.
  - `DescriptionList`: pares etiqueta/valor (`<dl>`) en 1–3 columnas, con valor por defecto para vacíos.
  - `FileUpload`: uno o varios archivos con arrastrar y soltar, validación de tipo, tamaño, cantidad y duplicados, y lista para quitarlos (`ImageUpload` sigue para una sola imagen).
  - `LoadingSpinner`: `color="primary"` (por defecto) con el nombre correcto; `"blue"` sigue como alias (ya usaba el color de la marca).

- 64222a4: `TextInput`:

  - Con `type="password"` muestra un botón para **ver u ocultar** lo escrito (`aria-pressed`, textos en `passwordToggleLabels`). Activo por defecto; `showPasswordToggle={false}` lo quita.
  - `labelAction`: contenido junto a la etiqueta, a la derecha (botón de ayuda, "¿Olvidaste tu contraseña?"…), fuera del `<label>`.

### Patch Changes

- Updated dependencies [f747c04]
- Updated dependencies [3a87d2e]
- Updated dependencies [7e356fa]
- Updated dependencies [64222a4]
  - @rubenpazch/date-input@3.2.0
  - @rubenpazch/date-picker@3.2.0
  - @rubenpazch/shared@5.3.0
  - @rubenpazch/date-range-picker@0.1.0
  - @rubenpazch/turnstile@0.1.0
  - @rubenpazch/timeline@0.1.0
  - @rubenpazch/description-list@0.1.0
  - @rubenpazch/file-upload@0.1.0
  - @rubenpazch/loading-spinner@4.1.0
  - @rubenpazch/text-input@6.4.0
  - @rubenpazch/numeric-picker@5.1.2
  - @rubenpazch/numeric-up-picker@6.1.4
  - @rubenpazch/alert@0.2.1
  - @rubenpazch/app-shell@0.3.1
  - @rubenpazch/auth-gate@0.1.1
  - @rubenpazch/autocomplete@5.1.4
  - @rubenpazch/badge@0.1.2
  - @rubenpazch/button@6.2.3
  - @rubenpazch/card@0.1.2
  - @rubenpazch/checkbox-input@3.2.3
  - @rubenpazch/chip@4.0.6
  - @rubenpazch/data-table@0.1.2
  - @rubenpazch/empty-state@0.1.2
  - @rubenpazch/form-field@0.1.2
  - @rubenpazch/icon-button@4.2.2
  - @rubenpazch/icons@6.4.1
  - @rubenpazch/menu@0.1.2
  - @rubenpazch/modal@0.1.3
  - @rubenpazch/money-input@0.1.2
  - @rubenpazch/month-navigator@0.1.2
  - @rubenpazch/page-header@0.1.2
  - @rubenpazch/pagination@3.2.4
  - @rubenpazch/progress-bar@0.1.2
  - @rubenpazch/segmented-control@0.1.2
  - @rubenpazch/sidebar@0.1.3
  - @rubenpazch/skeleton@0.1.2
  - @rubenpazch/stepper@4.1.2
  - @rubenpazch/switch@0.1.2
  - @rubenpazch/textarea@0.1.2
  - @rubenpazch/tooltip@0.1.2
  - @rubenpazch/user-card@0.1.1
  - @rubenpazch/confirmation-dialog@3.1.4
  - @rubenpazch/prescription-eye-card@3.0.6
  - @rubenpazch/drawer@4.2.4
  - @rubenpazch/patient-search@3.0.6
  - @rubenpazch/toast@4.1.1

## 0.7.0

### Minor Changes

- c0d9260: Decisión 0006 (sesión y transiciones):

  - Nuevo `AuthGate`: puerta de sesión para la raíz de las apps. Sin token va al login sin pintar nada; con token muestra una pantalla neutra mientras `verify()` (/me) confirma; un 401 posterior (`auth:logout`) oculta la app y va al login.
  - `AppShell`: prop `loading` (y `loadingLabel`) que muestra la carga solo en el contenido al cambiar de pantalla; el menú y la cabecera no cambian.

### Patch Changes

- Updated dependencies [c0d9260]
  - @rubenpazch/auth-gate@0.1.0
  - @rubenpazch/app-shell@0.3.0

## 0.6.0

### Minor Changes

- 9aae9cd: - `ToastProvider` + `useToast()` (`toast.exito`, `error`, `aviso`, `info`): mensajes del servidor dentro de la app como toast bajo la cabecera. Fuera de un proveedor, `useToast()` lanza un error claro (en pantallas públicas el mensaje va en el formulario).
  - `AppShell` incluye `ToastProvider` (prop `toasts={false}` para desactivarlo).
  - Toast: `role="status"` para éxito/info y `role="alert"` para error/aviso (antes todos `alert`).
  - AGENTS.md: regla de **Mensajes** para todas las apps y valores por defecto de `Button` y `TextInput`.
  - `ToastRegion` y `placement="inline"`: `AppShell` muestra los toasts en su bloque fijo bajo la cabecera, solo en la columna del contenido (no tapan el menú ni el contenido; lo empujan).
- 57f6af5: Nuevo `UserCard`: tarjeta reutilizable de una persona (avatar con iniciales, nombre, dato secundario, etiquetas, acciones principales en el pie y secundarias en un menú ⋮).

### Patch Changes

- Updated dependencies [9aae9cd]
- Updated dependencies [57f6af5]
  - @rubenpazch/toast@4.1.0
  - @rubenpazch/app-shell@0.2.0
  - @rubenpazch/user-card@0.1.0

## 0.5.1

### Patch Changes

- Updated dependencies [b1cb9e0]
  - @rubenpazch/button@6.2.2
  - @rubenpazch/alert@0.2.0
  - @rubenpazch/checkbox-input@3.2.2
  - @rubenpazch/confirmation-dialog@3.1.3
  - @rubenpazch/date-input@3.1.4
  - @rubenpazch/date-picker@3.1.4
  - @rubenpazch/prescription-eye-card@3.0.5

## 0.5.0

### Minor Changes

- 1a4b995: Tema por marca: nuevos tokens `--lb-color-primary-subtle`, `-border`, `-accent` y `-strong`, derivados de `--lb-color-primary` con `color-mix` (también en modo oscuro). Los componentes los usan en lugar de `--lb-color-blue-*` para los tonos del color principal, así que basta con redefinir `--lb-color-primary` para cambiar la marca de toda la interfaz. Las variantes `info` siguen en azul.

### Patch Changes

- Updated dependencies [1a4b995]
- Updated dependencies [7ce6522]
  - @rubenpazch/tokens@0.5.0
  - @rubenpazch/autocomplete@5.1.3
  - @rubenpazch/badge@0.1.1
  - @rubenpazch/chip@4.0.5
  - @rubenpazch/data-table@0.1.1
  - @rubenpazch/date-input@3.1.3
  - @rubenpazch/date-picker@3.1.3
  - @rubenpazch/icon-button@4.2.1
  - @rubenpazch/image-upload@3.1.1
  - @rubenpazch/info-row@3.0.4
  - @rubenpazch/money-input@0.1.1
  - @rubenpazch/numeric-picker@5.1.1
  - @rubenpazch/overlay-loader@1.1.4
  - @rubenpazch/patient-details@3.1.3
  - @rubenpazch/patient-search@3.0.5
  - @rubenpazch/prescription-card@3.0.5
  - @rubenpazch/prescription-eye-card@3.0.4
  - @rubenpazch/sidebar@0.1.2
  - @rubenpazch/stepper@4.1.1
  - @rubenpazch/tabs@3.1.1
  - @rubenpazch/textarea@0.1.1
  - @rubenpazch/text-input@6.3.0
  - @rubenpazch/numeric-up-picker@6.1.3
  - @rubenpazch/alert@0.1.1
  - @rubenpazch/app-shell@0.1.2
  - @rubenpazch/avatar@3.1.3
  - @rubenpazch/button@6.2.1
  - @rubenpazch/card@0.1.1
  - @rubenpazch/checkbox-input@3.2.1
  - @rubenpazch/confirmation-dialog@3.1.2
  - @rubenpazch/draggable-list@3.0.3
  - @rubenpazch/drawer@4.2.3
  - @rubenpazch/empty-state@0.1.1
  - @rubenpazch/form-field@0.1.1
  - @rubenpazch/loading-spinner@4.0.3
  - @rubenpazch/menu@0.1.1
  - @rubenpazch/modal@0.1.2
  - @rubenpazch/month-navigator@0.1.1
  - @rubenpazch/page-header@0.1.1
  - @rubenpazch/pagination@3.2.3
  - @rubenpazch/progress-bar@0.1.1
  - @rubenpazch/radio-button@4.2.1
  - @rubenpazch/segmented-control@0.1.1
  - @rubenpazch/select@1.2.1
  - @rubenpazch/skeleton@0.1.1
  - @rubenpazch/switch@0.1.1
  - @rubenpazch/toast@4.0.5
  - @rubenpazch/tooltip@0.1.1

## 0.4.0

### Minor Changes

- 0eeab3b: 41 iconos nuevos (Lucide, ISC): candado, llave, iniciar/cerrar sesión, escudo, huella/passkey, banco, tarjeta, billete, gráficos, empresa, panel, guardar, enviar, QR, celular, Excel, historial, tema claro/oscuro, paleta y más. `pnpm icono:nuevo <Nombre> lucide:<icono>` los toma de lucide-static.

### Patch Changes

- Updated dependencies [0eeab3b]
  - @rubenpazch/icons@6.4.0
  - @rubenpazch/numeric-up-picker@6.1.2
  - @rubenpazch/autocomplete@5.1.2
  - @rubenpazch/chip@4.0.4
  - @rubenpazch/date-input@3.1.2
  - @rubenpazch/date-picker@3.1.2
  - @rubenpazch/drawer@4.2.2
  - @rubenpazch/pagination@3.2.2
  - @rubenpazch/patient-search@3.0.4
  - @rubenpazch/text-input@6.2.2
  - @rubenpazch/toast@4.0.4

## 0.3.0

### Minor Changes

- 4a35192: - `Select`, `RadioGroup`/`RadioButton`, `IdentificationInput` e `ImageUpload` exponen `ref` y aceptan las props comunes de campo (`label`, `hint`, `error`, `required`, `id`, `name`), con `aria-describedby`/`aria-invalid`.
  - `IdentificationInput` e `ImageUpload`: `labels` pasa a ser opcional, con textos en español por defecto (`DEFAULT_IDENTIFICATION_LABELS`, `DEFAULT_IMAGE_UPLOAD_LABELS`).
  - `RadioGroup`: textos por defecto en español ("Seleccionado:", "Ninguno").
  - `DateInput`/`DatePicker`: el campo usa `role="combobox"`, que es lo que permite `aria-expanded` (lo detectó axe).
  - Pruebas automáticas de accesibilidad con jest-axe en 42 componentes.
- 0d27db1: - Iconos: metadatos para la IA (`ICONOS`, `docs/ICONOS.md`), galería única en Storybook y nuevo `ReceiptIcon`.
  - Iconos: se publican como un archivo por icono (`preserveModules`, `sideEffects: false`); importar uno pasa de ~22 KB a ~1,3 KB.
  - Iconos decorativos por defecto (`aria-hidden`): se quitan los `aria-label` fijos en inglés que se sumaban al nombre de los botones.
  - `pnpm icono:nuevo` crea un icono desde un `.svg`.
  - Historias de `Select` y `OverlayLoader`; títulos de Storybook unificados por categoría en español.

### Patch Changes

- Updated dependencies [4a35192]
- Updated dependencies [0d27db1]
  - @rubenpazch/select@1.2.0
  - @rubenpazch/radio-button@4.2.0
  - @rubenpazch/identification-input@2.1.0
  - @rubenpazch/image-upload@3.1.0
  - @rubenpazch/date-input@3.1.1
  - @rubenpazch/date-picker@3.1.1
  - @rubenpazch/modal@0.1.1
  - @rubenpazch/sidebar@0.1.1
  - @rubenpazch/icons@6.3.0
  - @rubenpazch/prescription-card@3.0.4
  - @rubenpazch/overlay-loader@1.1.3
  - @rubenpazch/confirmation-dialog@3.1.1
  - @rubenpazch/app-shell@0.1.1
  - @rubenpazch/numeric-up-picker@6.1.1
  - @rubenpazch/autocomplete@5.1.1
  - @rubenpazch/chip@4.0.3
  - @rubenpazch/drawer@4.2.1
  - @rubenpazch/pagination@3.2.1
  - @rubenpazch/patient-search@3.0.3
  - @rubenpazch/text-input@6.2.1
  - @rubenpazch/toast@4.0.3

## 0.2.0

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
  - @rubenpazch/text-input@6.2.0
  - @rubenpazch/date-input@3.1.0
  - @rubenpazch/date-picker@3.1.0
  - @rubenpazch/numeric-picker@5.1.0
  - @rubenpazch/numeric-up-picker@6.1.0
  - @rubenpazch/checkbox-input@3.2.0
  - @rubenpazch/autocomplete@5.1.0
  - @rubenpazch/confirmation-dialog@3.1.0
  - @rubenpazch/button@6.2.0
  - @rubenpazch/icon-button@4.2.0
  - @rubenpazch/pagination@3.2.0
  - @rubenpazch/stepper@4.1.0
  - @rubenpazch/tabs@3.1.0
  - @rubenpazch/chip@4.0.2
  - @rubenpazch/toast@4.0.2
  - @rubenpazch/drawer@4.2.0
  - @rubenpazch/modal@0.1.0
  - @rubenpazch/alert@0.1.0
  - @rubenpazch/badge@0.1.0
  - @rubenpazch/card@0.1.0
  - @rubenpazch/empty-state@0.1.0
  - @rubenpazch/skeleton@0.1.0
  - @rubenpazch/progress-bar@0.1.0
  - @rubenpazch/textarea@0.1.0
  - @rubenpazch/switch@0.1.0
  - @rubenpazch/money-input@0.1.0
  - @rubenpazch/segmented-control@0.1.0
  - @rubenpazch/form-field@0.1.0
  - @rubenpazch/tooltip@0.1.0
  - @rubenpazch/menu@0.1.0
  - @rubenpazch/page-header@0.1.0
  - @rubenpazch/month-navigator@0.1.0
  - @rubenpazch/data-table@0.1.0
  - @rubenpazch/sidebar@0.1.0
  - @rubenpazch/app-shell@0.1.0
  - @rubenpazch/avatar@3.1.2
  - @rubenpazch/draggable-list@3.0.2
  - @rubenpazch/image-upload@3.0.2
  - @rubenpazch/info-row@3.0.3
  - @rubenpazch/loading-spinner@4.0.2
  - @rubenpazch/overlay-loader@1.1.2
  - @rubenpazch/patient-details@3.1.2
  - @rubenpazch/patient-search@3.0.2
  - @rubenpazch/prescription-card@3.0.3
  - @rubenpazch/prescription-eye-card@3.0.3
  - @rubenpazch/radio-button@4.1.2
  - @rubenpazch/select@1.1.2

## 0.1.0

### Minor Changes

- c2188cd: Nuevo paquete `@rubenpazch/ui` que reexporta todos los componentes (marcado `"use client"`) e incluye su documentación para personas y agentes de IA (`AGENTS.md`, `docs/COMPONENTES.md`, `docs/catalogo.json`). `@rubenpazch/tokens` agrega `tailwind.css` (puente de los tokens hacia Tailwind 4). Cada paquete trae un README con su uso y sus props, generado por `pnpm catalogo`.

### Patch Changes

- Updated dependencies [c2188cd]
  - @rubenpazch/autocomplete@5.0.1
  - @rubenpazch/avatar@3.1.1
  - @rubenpazch/button@6.1.1
  - @rubenpazch/checkbox-input@3.1.1
  - @rubenpazch/chip@4.0.1
  - @rubenpazch/confirmation-dialog@3.0.1
  - @rubenpazch/date-input@3.0.1
  - @rubenpazch/date-picker@3.0.1
  - @rubenpazch/draggable-list@3.0.1
  - @rubenpazch/drawer@4.1.1
  - @rubenpazch/icon-button@4.1.1
  - @rubenpazch/icons@6.1.1
  - @rubenpazch/identification-input@2.0.3
  - @rubenpazch/image-upload@3.0.1
  - @rubenpazch/info-row@3.0.2
  - @rubenpazch/loading-spinner@4.0.1
  - @rubenpazch/numeric-picker@5.0.1
  - @rubenpazch/numeric-up-picker@6.0.1
  - @rubenpazch/overlay-loader@1.1.1
  - @rubenpazch/pagination@3.1.1
  - @rubenpazch/patient-details@3.1.1
  - @rubenpazch/patient-search@3.0.1
  - @rubenpazch/prescription-card@3.0.2
  - @rubenpazch/prescription-eye-card@3.0.2
  - @rubenpazch/radio-button@4.1.1
  - @rubenpazch/select@1.1.1
  - @rubenpazch/shared@5.1.1
  - @rubenpazch/stepper@4.0.1
  - @rubenpazch/tabs@3.0.1
  - @rubenpazch/text-input@6.1.1
  - @rubenpazch/toast@4.0.1
  - @rubenpazch/tokens@0.3.0
