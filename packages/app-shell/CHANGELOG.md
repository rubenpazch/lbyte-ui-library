# @rubenpazch/app-shell

## 0.13.0

### Minor Changes

- 11df3e0: Los avisos de `useToast()` dentro de `AppShell` salen en una franja de borde a borde sobre la cabecera, los paneles y los diálogos: ya no empujan el contenido, no tapan el menú y no se imprimen. En el celular, el botón del aviso baja de línea. Para un layout propio, `<ToastRegion variant="band" />` con `--lb-page-left`. Las apps que lo resolvían por su cuenta pueden quitar su copia.
- 11df3e0: La barra inferior del celular se ve como el menú lateral: sigue su color (`sidebarTone`, `sidebarColor`), marca igual la opción activa y usa la misma insignia. Suelta, acepta `tone` y `toneColor`. Además, el menú abierto desde «Más» queda por encima de ella: antes la barra tapaba su pie (la persona y «Cerrar sesión»). Con más de 4 secciones en `bottomNav`, `AppShell` muestra las 4 primeras y «Más».

### Patch Changes

- Updated dependencies [11df3e0]
- Updated dependencies [11df3e0]
- Updated dependencies [11df3e0]
  - @rubenpazch/toast@4.3.0
  - @rubenpazch/bottom-navigation@0.3.0
  - @rubenpazch/sidebar@0.8.0
  - @rubenpazch/shared@5.17.0

## 0.12.7

### Patch Changes

- Updated dependencies [2aa25d0]
  - @rubenpazch/tokens@0.10.1
  - @rubenpazch/toast@4.2.18
  - @rubenpazch/bottom-navigation@0.2.15
  - @rubenpazch/sidebar@0.7.6

## 0.12.6

### Patch Changes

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

- Updated dependencies [c90b109]
- Updated dependencies [4f1b36c]
  - @rubenpazch/tokens@0.10.0
  - @rubenpazch/sidebar@0.7.5
  - @rubenpazch/shared@5.16.0
  - @rubenpazch/bottom-navigation@0.2.14
  - @rubenpazch/toast@4.2.17

## 0.12.5

### Patch Changes

- Updated dependencies [5dc03a7]
  - @rubenpazch/tokens@0.9.0
  - @rubenpazch/shared@5.15.0
  - @rubenpazch/bottom-navigation@0.2.13
  - @rubenpazch/sidebar@0.7.4
  - @rubenpazch/toast@4.2.16

## 0.12.4

### Patch Changes

- Updated dependencies [be44d1d]
  - @rubenpazch/shared@5.14.0
  - @rubenpazch/toast@4.2.15
  - @rubenpazch/bottom-navigation@0.2.12
  - @rubenpazch/sidebar@0.7.3

## 0.12.3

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
  - @rubenpazch/bottom-navigation@0.2.11
  - @rubenpazch/shared@5.13.0
  - @rubenpazch/sidebar@0.7.2
  - @rubenpazch/toast@4.2.14
  - @rubenpazch/tokens@0.8.0

## 0.12.2

### Patch Changes

- Updated dependencies [ff9e062]
  - @rubenpazch/bottom-navigation@0.2.10
  - @rubenpazch/shared@5.12.1
  - @rubenpazch/sidebar@0.7.1
  - @rubenpazch/toast@4.2.13
  - @rubenpazch/tokens@0.7.1

## 0.12.1

### Patch Changes

- @rubenpazch/bottom-navigation@0.2.9
  - @rubenpazch/toast@4.2.12

## 0.12.0

### Minor Changes

- b3aff6c: Sidebar y AppShell: un solo grupo del menú abierto a la vez. Abrir otro cierra el anterior, también entre `sections` y `bottomSections`, y al ir a una página de otro grupo se abre el suyo.

  Con `collapsePosition="top"` y la barra colapsada, el botón queda a la altura del logo, sobre el borde, y no debajo de él.

- 47c7a75: Pie del menú: `bottomSections` y el usuario forman un solo grupo, sin línea entre los dos, y en SidebarUser «Cerrar sesión» queda aparte, tras una línea y más espacio, para no tocarlo por accidente. En el celular, el pie y la cabecera del cajón ya no se encogen si la barra quedó colapsada en escritorio.

### Patch Changes

- Updated dependencies [b3aff6c]
- Updated dependencies [47c7a75]
  - @rubenpazch/sidebar@0.7.0

## 0.11.1

### Patch Changes

- Updated dependencies [929bdd8]
  - @rubenpazch/tokens@0.7.0
  - @rubenpazch/bottom-navigation@0.2.9
  - @rubenpazch/sidebar@0.6.1
  - @rubenpazch/toast@4.2.11

## 0.11.0

### Minor Changes

- a98f028: Fondo del menú lateral con el color de la marca. `Sidebar` recibe `tone` (`default`, `subtle` o `solid`) y `toneColor`; `AppShell`, `sidebarTone` y `sidebarColor`. Textos, iconos, opción activa y pie (`SidebarUser`) se ajustan solos; en `solid`, el texto es blanco u oscuro según el contraste. Además, con poca altura (un teléfono echado) el menú se desplaza entero, y abrir un grupo de `bottomSections` ya no tapa las opciones.

### Patch Changes

- Updated dependencies [a98f028]
  - @rubenpazch/sidebar@0.6.0

## 0.10.0

### Minor Changes

- 86ad003: Opciones de la persona en el menú lateral. `Sidebar` y `AppShell` reciben `bottomSections`: secciones fijas al fondo de la barra, separadas por una línea, con el mismo aspecto, estado activo y modo colapsado que `sections` (arriba se desplaza, abajo queda a la vista). `SidebarUser` recibe `menuItems`: toda la fila (avatar, nombre y dato) abre un menú, hacia arriba si está al pie, con esas opciones y «Cerrar sesión» al final, en rojo; contraído, lo abre el avatar.

### Patch Changes

- Updated dependencies [86ad003]
  - @rubenpazch/sidebar@0.5.0

## 0.9.1

### Patch Changes

- @rubenpazch/bottom-navigation@0.2.8
  - @rubenpazch/toast@4.2.10

## 0.9.0

### Minor Changes

- 8d23a94: - Textarea crece con el texto por defecto: se lee completo, sin barra de desplazamiento. `maxRows` pone un tope opcional y `autoResize={false}` vuelve al área nativa de alto fijo. También se vuelve a medir al cambiar el ancho.
  - Iconos nuevos: `PurchaseOrderIcon` (nota de pedido), `WorkOrderIcon` (orden de trabajo) y `PrintedTicketIcon` (ticket de la ticketera).
  - SidebarUser: `onOpenProfile` convierte el avatar y el nombre en un botón al perfil ("Ver mi perfil").
  - AppShell: sin `title` ni `headerActions`, la cabecera se oculta en tablet y escritorio; en celular queda solo el ☰ (y nada si hay barra inferior).

### Patch Changes

- Updated dependencies [8d23a94]
  - @rubenpazch/shared@5.12.0
  - @rubenpazch/bottom-navigation@0.2.8
  - @rubenpazch/toast@4.2.9
  - @rubenpazch/sidebar@0.4.6

## 0.8.6

### Patch Changes

- Updated dependencies [7027f87]
  - @rubenpazch/shared@5.11.0
  - @rubenpazch/bottom-navigation@0.2.7
  - @rubenpazch/sidebar@0.4.5
  - @rubenpazch/toast@4.2.8

## 0.8.5

### Patch Changes

- Updated dependencies [3b2b974]
  - @rubenpazch/shared@5.10.0
  - @rubenpazch/bottom-navigation@0.2.6
  - @rubenpazch/toast@4.2.7
  - @rubenpazch/sidebar@0.4.4

## 0.8.4

### Patch Changes

- Updated dependencies [952f223]
  - @rubenpazch/toast@4.2.6

## 0.8.3

### Patch Changes

- Updated dependencies [f18f271]
- Updated dependencies [c608944]
  - @rubenpazch/shared@5.9.0
  - @rubenpazch/tokens@0.6.0
  - @rubenpazch/bottom-navigation@0.2.5
  - @rubenpazch/sidebar@0.4.3
  - @rubenpazch/toast@4.2.5

## 0.8.2

### Patch Changes

- Updated dependencies [7ae3d92]
  - @rubenpazch/shared@5.8.0
  - @rubenpazch/bottom-navigation@0.2.4
  - @rubenpazch/sidebar@0.4.2
  - @rubenpazch/toast@4.2.4

## 0.8.1

### Patch Changes

- Updated dependencies [c06d102]
  - @rubenpazch/shared@5.7.0
  - @rubenpazch/bottom-navigation@0.2.3
  - @rubenpazch/sidebar@0.4.1
  - @rubenpazch/toast@4.2.3

## 0.8.0

### Minor Changes

- d82d8c4: Sidebar y AppShell: `collapsePosition` (`"top"` | `"bottom"`, por defecto `"bottom"`) elige dónde va el botón para colapsar la barra. Con `"top"` queda arriba junto al logo (bajo el logo compacto si la barra está colapsada) y el pie queda solo para el usuario y «Cerrar sesión», sin confundir los dos botones. Sin cambios para quien no lo use.

### Patch Changes

- Updated dependencies [d82d8c4]
  - @rubenpazch/sidebar@0.4.0

## 0.7.0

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
  - @rubenpazch/sidebar@0.3.0
  - @rubenpazch/shared@5.6.0
  - @rubenpazch/bottom-navigation@0.2.2
  - @rubenpazch/toast@4.2.2

## 0.6.1

### Patch Changes

- Updated dependencies [9de54f9]
  - @rubenpazch/shared@5.5.0
  - @rubenpazch/bottom-navigation@0.2.1
  - @rubenpazch/sidebar@0.2.1
  - @rubenpazch/toast@4.2.1

## 0.6.0

### Minor Changes

- 91878b2: `AppShell`: `subheader`, una barra bajo la cabecera que sigue fija al bajar (migas de pan, datos del registro abierto). Ocupa el ancho de la columna del contenido y los mensajes de `useToast()` salen debajo. Traído de optica (fase 2d de su migración): sus migas y la barra de la receta abierta no se iban con el scroll.

## 0.5.0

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
  - @rubenpazch/bottom-navigation@0.2.0
  - @rubenpazch/shared@5.4.0
  - @rubenpazch/sidebar@0.2.0
  - @rubenpazch/toast@4.2.0

## 0.4.1

### Patch Changes

- @rubenpazch/bottom-navigation@0.1.0
  - @rubenpazch/toast@4.1.3

## 0.4.0

### Minor Changes

- 01f5b31: Componentes para la migración de club-ui:

  - `List` + `ListItem`: lista de filas con icono, título, detalle y contenido a la derecha (botón o enlace).
  - `Collapsible`: sección plegable ("Más opciones") sobre `<details>`.
  - `BottomNavigation`: barra inferior del celular con 3 a 5 secciones.
  - `AppShell` acepta `bottomNav`: muestra la barra en el celular y agrega "Más", que abre el menú lateral.
  - Iconos nuevos: `TrophyIcon`, `NewspaperIcon`, `VideoIcon`, `RadioIcon`, `UndoIcon`, `ArrowLeftRightIcon`,
    `IdCardIcon`, `FootballIcon`, `ArrowUpIcon`, `ArrowDownIcon`, `UserIcon`, `RectangleVerticalIcon`.
  - `Chip`: con `selected` y `variant="filled"` el texto ya no queda ilegible (se conserva el relleno).

### Patch Changes

- Updated dependencies [01f5b31]
  - @rubenpazch/bottom-navigation@0.1.0
  - @rubenpazch/toast@4.1.2

## 0.3.1

### Patch Changes

- Updated dependencies [f747c04]
  - @rubenpazch/shared@5.3.0
  - @rubenpazch/sidebar@0.1.3
  - @rubenpazch/toast@4.1.1

## 0.3.0

### Minor Changes

- c0d9260: Decisión 0006 (sesión y transiciones):

  - Nuevo `AuthGate`: puerta de sesión para la raíz de las apps. Sin token va al login sin pintar nada; con token muestra una pantalla neutra mientras `verify()` (/me) confirma; un 401 posterior (`auth:logout`) oculta la app y va al login.
  - `AppShell`: prop `loading` (y `loadingLabel`) que muestra la carga solo en el contenido al cambiar de pantalla; el menú y la cabecera no cambian.

## 0.2.0

### Minor Changes

- 9aae9cd: - `ToastProvider` + `useToast()` (`toast.exito`, `error`, `aviso`, `info`): mensajes del servidor dentro de la app como toast bajo la cabecera. Fuera de un proveedor, `useToast()` lanza un error claro (en pantallas públicas el mensaje va en el formulario).
  - `AppShell` incluye `ToastProvider` (prop `toasts={false}` para desactivarlo).
  - Toast: `role="status"` para éxito/info y `role="alert"` para error/aviso (antes todos `alert`).
  - AGENTS.md: regla de **Mensajes** para todas las apps y valores por defecto de `Button` y `TextInput`.
  - `ToastRegion` y `placement="inline"`: `AppShell` muestra los toasts en su bloque fijo bajo la cabecera, solo en la columna del contenido (no tapan el menú ni el contenido; lo empujan).

### Patch Changes

- Updated dependencies [9aae9cd]
  - @rubenpazch/toast@4.1.0

## 0.1.2

### Patch Changes

- Updated dependencies [1a4b995]
  - @rubenpazch/tokens@0.5.0
  - @rubenpazch/sidebar@0.1.2

## 0.1.1

### Patch Changes

- Updated dependencies [4a35192]
  - @rubenpazch/sidebar@0.1.1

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
  - @rubenpazch/sidebar@0.1.0
