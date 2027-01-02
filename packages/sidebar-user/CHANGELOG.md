# @rubenpazch/sidebar-user

## 0.5.0

### Minor Changes

- 11df3e0: `SidebarUser` con `panel`: el pie del menú queda en una sola fila y abre al lado el panel «Mi cuenta», con el perfil, el tema y el alto contraste (si la app usa `UiThemeProvider`), las opciones de la app (`menuItems`, `panelContent`) y «Cerrar sesión». Sin `panel`, todo sigue igual. Nuevo hook `useOptionalUiTheme`, que devuelve `null` si no hay proveedor.

  Corregido: con el menú contraído, el nombre accesible de la fila coincide con lo que se ve, y el foco de un diálogo ya no cae en una opción no elegida. En el menú de color (`tone="solid"`) con tema oscuro, la marca se apaga hacia el color de la página y la opción activa es un velo, no un bloque blanco. Con alto contraste, cualquier color de marca llega a 7:1 con su texto.

### Patch Changes

- Updated dependencies [11df3e0]
  - @rubenpazch/shared@5.17.0
  - @rubenpazch/menu@0.3.16
  - @rubenpazch/segmented-control@0.1.19
  - @rubenpazch/switch@0.1.19

## 0.4.6

### Patch Changes

- Updated dependencies [2aa25d0]
  - @rubenpazch/tokens@0.10.1
  - @rubenpazch/menu@0.3.15

## 0.4.5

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
  - @rubenpazch/tokens@0.10.0
  - @rubenpazch/shared@5.16.0
  - @rubenpazch/menu@0.3.14

## 0.4.4

### Patch Changes

- Updated dependencies [5dc03a7]
  - @rubenpazch/tokens@0.9.0
  - @rubenpazch/shared@5.15.0
  - @rubenpazch/menu@0.3.13

## 0.4.3

### Patch Changes

- Updated dependencies [be44d1d]
  - @rubenpazch/shared@5.14.0
  - @rubenpazch/menu@0.3.12

## 0.4.2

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
  - @rubenpazch/menu@0.3.11
  - @rubenpazch/shared@5.13.0
  - @rubenpazch/tokens@0.8.0

## 0.4.1

### Patch Changes

- Updated dependencies [ff9e062]
  - @rubenpazch/menu@0.3.10
  - @rubenpazch/shared@5.12.1
  - @rubenpazch/tokens@0.7.1

## 0.4.0

### Minor Changes

- 47c7a75: Pie del menú: `bottomSections` y el usuario forman un solo grupo, sin línea entre los dos, y en SidebarUser «Cerrar sesión» queda aparte, tras una línea y más espacio, para no tocarlo por accidente. En el celular, el pie y la cabecera del cajón ya no se encogen si la barra quedó colapsada en escritorio.

## 0.3.1

### Patch Changes

- Updated dependencies [929bdd8]
  - @rubenpazch/tokens@0.7.0
  - @rubenpazch/menu@0.3.9

## 0.3.0

### Minor Changes

- 86ad003: Opciones de la persona en el menú lateral. `Sidebar` y `AppShell` reciben `bottomSections`: secciones fijas al fondo de la barra, separadas por una línea, con el mismo aspecto, estado activo y modo colapsado que `sections` (arriba se desplaza, abajo queda a la vista). `SidebarUser` recibe `menuItems`: toda la fila (avatar, nombre y dato) abre un menú, hacia arriba si está al pie, con esas opciones y «Cerrar sesión» al final, en rojo; contraído, lo abre el avatar.

## 0.2.0

### Minor Changes

- 8d23a94: - Textarea crece con el texto por defecto: se lee completo, sin barra de desplazamiento. `maxRows` pone un tope opcional y `autoResize={false}` vuelve al área nativa de alto fijo. También se vuelve a medir al cambiar el ancho.
  - Iconos nuevos: `PurchaseOrderIcon` (nota de pedido), `WorkOrderIcon` (orden de trabajo) y `PrintedTicketIcon` (ticket de la ticketera).
  - SidebarUser: `onOpenProfile` convierte el avatar y el nombre en un botón al perfil ("Ver mi perfil").
  - AppShell: sin `title` ni `headerActions`, la cabecera se oculta en tablet y escritorio; en celular queda solo el ☰ (y nada si hay barra inferior).

### Patch Changes

- Updated dependencies [8d23a94]
  - @rubenpazch/shared@5.12.0

## 0.1.5

### Patch Changes

- Updated dependencies [7027f87]
  - @rubenpazch/shared@5.11.0

## 0.1.4

### Patch Changes

- Updated dependencies [3b2b974]
  - @rubenpazch/shared@5.10.0

## 0.1.3

### Patch Changes

- Updated dependencies [f18f271]
- Updated dependencies [c608944]
  - @rubenpazch/shared@5.9.0
  - @rubenpazch/tokens@0.6.0

## 0.1.2

### Patch Changes

- Updated dependencies [7ae3d92]
  - @rubenpazch/shared@5.8.0

## 0.1.1

### Patch Changes

- Updated dependencies [c06d102]
  - @rubenpazch/shared@5.7.0

## 0.1.0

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
