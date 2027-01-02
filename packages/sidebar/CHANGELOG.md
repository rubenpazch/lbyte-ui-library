# @rubenpazch/sidebar

## 0.8.0

### Minor Changes

- 11df3e0: La barra inferior del celular se ve como el menú lateral: sigue su color (`sidebarTone`, `sidebarColor`), marca igual la opción activa y usa la misma insignia. Suelta, acepta `tone` y `toneColor`. Además, el menú abierto desde «Más» queda por encima de ella: antes la barra tapaba su pie (la persona y «Cerrar sesión»). Con más de 4 secciones en `bottomNav`, `AppShell` muestra las 4 primeras y «Más».

### Patch Changes

- 11df3e0: `SidebarUser` con `panel`: el pie del menú queda en una sola fila y abre al lado el panel «Mi cuenta», con el perfil, el tema y el alto contraste (si la app usa `UiThemeProvider`), las opciones de la app (`menuItems`, `panelContent`) y «Cerrar sesión». Sin `panel`, todo sigue igual. Nuevo hook `useOptionalUiTheme`, que devuelve `null` si no hay proveedor.

  Corregido: con el menú contraído, el nombre accesible de la fila coincide con lo que se ve, y el foco de un diálogo ya no cae en una opción no elegida. En el menú de color (`tone="solid"`) con tema oscuro, la marca se apaga hacia el color de la página y la opción activa es un velo, no un bloque blanco. Con alto contraste, cualquier color de marca llega a 7:1 con su texto.

- Updated dependencies [11df3e0]
  - @rubenpazch/shared@5.17.0

## 0.7.6

### Patch Changes

- Updated dependencies [2aa25d0]
  - @rubenpazch/tokens@0.10.1

## 0.7.5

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
  - @rubenpazch/shared@5.16.0

## 0.7.4

### Patch Changes

- Updated dependencies [5dc03a7]
  - @rubenpazch/tokens@0.9.0
  - @rubenpazch/shared@5.15.0

## 0.7.3

### Patch Changes

- Updated dependencies [be44d1d]
  - @rubenpazch/shared@5.14.0

## 0.7.2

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
  - @rubenpazch/shared@5.13.0
  - @rubenpazch/tokens@0.8.0

## 0.7.1

### Patch Changes

- ff9e062: Contexto para agentes al día: el catálogo (`docs/COMPONENTES.md` y `catalogo.json`) explica también los tipos que arma la app (`DataTableColumn`, `SidebarItem`, `TreeNode`…), campo por campo, y las funciones y hooks con su firma. La guía `AGENTS.md` nombra todos los componentes vigentes, `reset.css`, los iconos, los obsoletos y cómo buscar en el catálogo.
- Updated dependencies [ff9e062]
  - @rubenpazch/shared@5.12.1
  - @rubenpazch/tokens@0.7.1

## 0.7.0

### Minor Changes

- b3aff6c: Sidebar y AppShell: un solo grupo del menú abierto a la vez. Abrir otro cierra el anterior, también entre `sections` y `bottomSections`, y al ir a una página de otro grupo se abre el suyo.

  Con `collapsePosition="top"` y la barra colapsada, el botón queda a la altura del logo, sobre el borde, y no debajo de él.

- 47c7a75: Pie del menú: `bottomSections` y el usuario forman un solo grupo, sin línea entre los dos, y en SidebarUser «Cerrar sesión» queda aparte, tras una línea y más espacio, para no tocarlo por accidente. En el celular, el pie y la cabecera del cajón ya no se encogen si la barra quedó colapsada en escritorio.

## 0.6.1

### Patch Changes

- Updated dependencies [929bdd8]
  - @rubenpazch/tokens@0.7.0

## 0.6.0

### Minor Changes

- a98f028: Fondo del menú lateral con el color de la marca. `Sidebar` recibe `tone` (`default`, `subtle` o `solid`) y `toneColor`; `AppShell`, `sidebarTone` y `sidebarColor`. Textos, iconos, opción activa y pie (`SidebarUser`) se ajustan solos; en `solid`, el texto es blanco u oscuro según el contraste. Además, con poca altura (un teléfono echado) el menú se desplaza entero, y abrir un grupo de `bottomSections` ya no tapa las opciones.

## 0.5.0

### Minor Changes

- 86ad003: Opciones de la persona en el menú lateral. `Sidebar` y `AppShell` reciben `bottomSections`: secciones fijas al fondo de la barra, separadas por una línea, con el mismo aspecto, estado activo y modo colapsado que `sections` (arriba se desplaza, abajo queda a la vista). `SidebarUser` recibe `menuItems`: toda la fila (avatar, nombre y dato) abre un menú, hacia arriba si está al pie, con esas opciones y «Cerrar sesión» al final, en rojo; contraído, lo abre el avatar.

## 0.4.6

### Patch Changes

- Updated dependencies [8d23a94]
  - @rubenpazch/shared@5.12.0

## 0.4.5

### Patch Changes

- Updated dependencies [7027f87]
  - @rubenpazch/shared@5.11.0

## 0.4.4

### Patch Changes

- Updated dependencies [3b2b974]
  - @rubenpazch/shared@5.10.0

## 0.4.3

### Patch Changes

- Updated dependencies [f18f271]
- Updated dependencies [c608944]
  - @rubenpazch/shared@5.9.0
  - @rubenpazch/tokens@0.6.0

## 0.4.2

### Patch Changes

- Updated dependencies [7ae3d92]
  - @rubenpazch/shared@5.8.0

## 0.4.1

### Patch Changes

- Updated dependencies [c06d102]
  - @rubenpazch/shared@5.7.0

## 0.4.0

### Minor Changes

- d82d8c4: Sidebar y AppShell: `collapsePosition` (`"top"` | `"bottom"`, por defecto `"bottom"`) elige dónde va el botón para colapsar la barra. Con `"top"` queda arriba junto al logo (bajo el logo compacto si la barra está colapsada) y el pie queda solo para el usuario y «Cerrar sesión», sin confundir los dos botones. Sin cambios para quien no lo use.

## 0.3.0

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
  - @rubenpazch/shared@5.6.0

## 0.2.1

### Patch Changes

- Updated dependencies [9de54f9]
  - @rubenpazch/shared@5.5.0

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

## 0.1.3

### Patch Changes

- Updated dependencies [f747c04]
  - @rubenpazch/shared@5.3.0

## 0.1.2

### Patch Changes

- 1a4b995: Tema por marca: nuevos tokens `--lb-color-primary-subtle`, `-border`, `-accent` y `-strong`, derivados de `--lb-color-primary` con `color-mix` (también en modo oscuro). Los componentes los usan en lugar de `--lb-color-blue-*` para los tonos del color principal, así que basta con redefinir `--lb-color-primary` para cambiar la marca de toda la interfaz. Las variantes `info` siguen en azul.
- Updated dependencies [1a4b995]
  - @rubenpazch/tokens@0.5.0

## 0.1.1

### Patch Changes

- 4a35192: - `Select`, `RadioGroup`/`RadioButton`, `IdentificationInput` e `ImageUpload` exponen `ref` y aceptan las props comunes de campo (`label`, `hint`, `error`, `required`, `id`, `name`), con `aria-describedby`/`aria-invalid`.
  - `IdentificationInput` e `ImageUpload`: `labels` pasa a ser opcional, con textos en español por defecto (`DEFAULT_IDENTIFICATION_LABELS`, `DEFAULT_IMAGE_UPLOAD_LABELS`).
  - `RadioGroup`: textos por defecto en español ("Seleccionado:", "Ninguno").
  - `DateInput`/`DatePicker`: el campo usa `role="combobox"`, que es lo que permite `aria-expanded` (lo detectó axe).
  - Pruebas automáticas de accesibilidad con jest-axe en 42 componentes.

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
