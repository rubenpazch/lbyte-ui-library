# @rubenpazch/icons

## 7.1.2

### Patch Changes

- Updated dependencies [11df3e0]
  - @rubenpazch/shared@5.17.0

## 7.1.1

### Patch Changes

- 2aa25d0: La librería deja de mencionar Tailwind: guías, ejemplos y Storybook usan solo los tokens `var(--lb-*)`. Los iconos ya no llevan clases de tamaño (`w-5 h-5`); miden lo mismo por su `width` y `height`. `tailwind.css` queda como obsoleto para las apps que aún lo importan.

## 7.1.0

### Minor Changes

- c90b109: - Todos los iconos aceptan `title`; sin él son decorativos (`aria-hidden`).
  - `IconButton` solo con icono usa el texto de `tooltip` como nombre accesible si no hay `aria-label`.
  - `Chip` que se pulsa y se quita: dos botones hermanos, no uno dentro de otro.
  - `PhoneInput`: `onBlur` y `onFocus` también en el selector de país.
  - Descripciones de props e iconos en castellano.
  - `data-theme="light"` en un contenedor lo deja claro también dentro de una app en oscuro.
  - `Sidebar` y `AppShell`: con rutas `#/`, "Inicio" ya no queda marcado en todas las pantallas; en `AppShell`, "Más" se marca cuando la pantalla no está en la barra inferior.
  - `AppShell`: recetas para Next.js y React Router en su README, y una historia por caso.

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

- Updated dependencies [4f1b36c]
  - @rubenpazch/shared@5.16.0

## 7.0.1

### Patch Changes

- Updated dependencies [5dc03a7]
  - @rubenpazch/shared@5.15.0

## 7.0.0

### Major Changes

- be44d1d: Instalación más ligera, `open` en todos los diálogos y menos movimiento para quien lo pide.

  - **Retirado `MaterialIcon`** y sus fuentes: ninguna app lo usaba y cada instalación descargaba 16 MB. Usa los iconos SVG.
  - **`open`** también en `Drawer`, `ConfirmationDialog` y `OverlayLoader`, como en `Modal`. `isOpen` y `visible` siguen funcionando.
  - **Movimiento reducido**: los componentes que se desplazan, rebotan o giran respetan `prefers-reduced-motion`.

### Patch Changes

- Updated dependencies [be44d1d]
  - @rubenpazch/shared@5.14.0

## 6.10.2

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

## 6.10.1

### Patch Changes

- ff9e062: Contexto para agentes al día: el catálogo (`docs/COMPONENTES.md` y `catalogo.json`) explica también los tipos que arma la app (`DataTableColumn`, `SidebarItem`, `TreeNode`…), campo por campo, y las funciones y hooks con su firma. La guía `AGENTS.md` nombra todos los componentes vigentes, `reset.css`, los iconos, los obsoletos y cómo buscar en el catálogo.
- Updated dependencies [ff9e062]
  - @rubenpazch/shared@5.12.1

## 6.10.0

### Minor Changes

- 3a954da: Iconos para los menús de operación: BusIcon (transporte), TrainIcon, LuggageIcon (programas o viajes), SkylineIcon (ciudades), ServiceBellIcon (servicios), HandshakeIcon (proveedores), TeamIcon (personal), CircleUserIcon (mi cuenta), TemplateIcon (plantillas), FileUpIcon (importar) y StepsIcon (bitácora).

## 6.9.1

### Patch Changes

- 929bdd8: reset.css: el reset de elementos que da el preflight de Tailwind, para las apps sin Tailwind (en la capa `lb-reset`, así todo estilo sin capa le gana). SpinnerIcon gira y se atenúa dentro del propio SVG, sin `animate-spin` ni `opacity-*` de Tailwind.

## 6.9.0

### Minor Changes

- 5f90d9d: Texto sin clases: `Text` (párrafos, rótulos y montos) y `Heading` (h1…h6) con tamaño (también por punto de quiebre), peso, color según su papel (`muted`, `danger`, `link`, `onColor`…), mayúsculas de rótulo, truncado, `lineClamp`, cortes de línea, cifras alineadas y monoespaciada; sin márgenes. El interlineado de cada tamaño es el de Tailwind, para que una app que migra no cambie de altura. `VisuallyHidden` para texto que solo leen los lectores de pantalla. En la maquetación, `Divider`: línea separadora horizontal o vertical, con espacio a los lados y discontinua. Ícono nuevo: `SadFaceIcon` (página no encontrada).

## 6.8.0

### Minor Changes

- 8d23a94: - Textarea crece con el texto por defecto: se lee completo, sin barra de desplazamiento. `maxRows` pone un tope opcional y `autoResize={false}` vuelve al área nativa de alto fijo. También se vuelve a medir al cambiar el ancho.
  - Iconos nuevos: `PurchaseOrderIcon` (nota de pedido), `WorkOrderIcon` (orden de trabajo) y `PrintedTicketIcon` (ticket de la ticketera).
  - SidebarUser: `onOpenProfile` convierte el avatar y el nombre en un botón al perfil ("Ver mi perfil").
  - AppShell: sin `title` ni `headerActions`, la cabecera se oculta en tablet y escritorio; en celular queda solo el ☰ (y nada si hay barra inferior).

### Patch Changes

- 4cc92b4: `ChevronIcon` gira dentro del propio SVG y ya no depende de clases de Tailwind. En las apps que no generaban `rotate-90`, `-rotate-90` y `rotate-180`, todas las flechas con `direction` quedaban hacia abajo: anterior/siguiente de Pagination, las de ImageViewer y «Más información» de PatientDetails. En Pagination, además, las flechas son de línea: su CSS ya no las rellena.
- Updated dependencies [8d23a94]
  - @rubenpazch/shared@5.12.0

## 6.7.1

### Patch Changes

- Updated dependencies [7027f87]
  - @rubenpazch/shared@5.11.0

## 6.7.0

### Minor Changes

- 3b2b974: Mejoras pedidas desde Gate 1:

  - **Nuevos** `TreeView` (árbol con líneas guía y acciones por nodo), `CodeParts` (un código con cada parte en su color) e `InfoTip` (icono ⓘ o ⚠ con su explicación en un tooltip), traídos de gate1-ui.
  - **Iconos:** `ArrowLeftIcon` y `ArrowRightIcon` estaban cambiados; ahora cada uno apunta a donde dice su nombre. Si una app los usaba al revés para compensar, debe intercambiarlos. Nuevo `UtensilsIcon` (restaurantes y comidas).
  - **Autocomplete:** la lista se desplaza solo cuando la opción se marca con el teclado (con el mouse, desplazarla bajo el puntero hacía que el clic cayera en otra opción), y presionar una opción ya no le quita el foco al campo: un clic lento la elige igual. Arregla también `TimeInput`.
  - **Select:** acepta `aria-label`, para usarlo sin etiqueta visible en una fila o una celda.
  - **Tooltip:** `tone="warning"` y el texto largo se ajusta aunque el tooltip esté dentro de algo que no corta líneas.

### Patch Changes

- Updated dependencies [3b2b974]
  - @rubenpazch/shared@5.10.0

## 6.6.6

### Patch Changes

- Updated dependencies [f18f271]
- Updated dependencies [c608944]
  - @rubenpazch/shared@5.9.0

## 6.6.5

### Patch Changes

- Updated dependencies [7ae3d92]
  - @rubenpazch/shared@5.8.0

## 6.6.4

### Patch Changes

- Updated dependencies [c06d102]
  - @rubenpazch/shared@5.7.0

## 6.6.3

### Patch Changes

- Updated dependencies [5f9a2be]
  - @rubenpazch/shared@5.6.0

## 6.6.2

### Patch Changes

- Updated dependencies [9de54f9]
  - @rubenpazch/shared@5.5.0

## 6.6.1

### Patch Changes

- Updated dependencies [53d9644]
  - @rubenpazch/shared@5.4.0

## 6.6.0

### Minor Changes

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

## 6.5.0

### Minor Changes

- 01f5b31: Componentes para la migración de club-ui:

  - `List` + `ListItem`: lista de filas con icono, título, detalle y contenido a la derecha (botón o enlace).
  - `Collapsible`: sección plegable ("Más opciones") sobre `<details>`.
  - `BottomNavigation`: barra inferior del celular con 3 a 5 secciones.
  - `AppShell` acepta `bottomNav`: muestra la barra en el celular y agrega "Más", que abre el menú lateral.
  - Iconos nuevos: `TrophyIcon`, `NewspaperIcon`, `VideoIcon`, `RadioIcon`, `UndoIcon`, `ArrowLeftRightIcon`,
    `IdCardIcon`, `FootballIcon`, `ArrowUpIcon`, `ArrowDownIcon`, `UserIcon`, `RectangleVerticalIcon`.
  - `Chip`: con `selected` y `variant="filled"` el texto ya no queda ilegible (se conserva el relleno).

## 6.4.1

### Patch Changes

- Updated dependencies [f747c04]
  - @rubenpazch/shared@5.3.0

## 6.4.0

### Minor Changes

- 0eeab3b: 41 iconos nuevos (Lucide, ISC): candado, llave, iniciar/cerrar sesión, escudo, huella/passkey, banco, tarjeta, billete, gráficos, empresa, panel, guardar, enviar, QR, celular, Excel, historial, tema claro/oscuro, paleta y más. `pnpm icono:nuevo <Nombre> lucide:<icono>` los toma de lucide-static.

## 6.3.0

### Minor Changes

- 0d27db1: - Iconos: metadatos para la IA (`ICONOS`, `docs/ICONOS.md`), galería única en Storybook y nuevo `ReceiptIcon`.
  - Iconos: se publican como un archivo por icono (`preserveModules`, `sideEffects: false`); importar uno pasa de ~22 KB a ~1,3 KB.
  - Iconos decorativos por defecto (`aria-hidden`): se quitan los `aria-label` fijos en inglés que se sumaban al nombre de los botones.
  - `pnpm icono:nuevo` crea un icono desde un `.svg`.
  - Historias de `Select` y `OverlayLoader`; títulos de Storybook unificados por categoría en español.

## 6.2.0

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

## 6.1.1

### Patch Changes

- c2188cd: Nuevo paquete `@rubenpazch/ui` que reexporta todos los componentes (marcado `"use client"`) e incluye su documentación para personas y agentes de IA (`AGENTS.md`, `docs/COMPONENTES.md`, `docs/catalogo.json`). `@rubenpazch/tokens` agrega `tailwind.css` (puente de los tokens hacia Tailwind 4). Cada paquete trae un README con su uso y sus props, generado por `pnpm catalogo`.
- Updated dependencies [c2188cd]
  - @rubenpazch/shared@5.1.1

## 6.1.0

### Minor Changes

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
  - @rubenpazch/shared@5.1.0

## 6.0.0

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

## 5.0.0

### Major Changes

- dd69442: new components

### Patch Changes

- Updated dependencies [dd69442]
  - @rubenpazch/shared@5.0.0

## 4.0.2

### Patch Changes

- Updated dependencies
  - @rubenpazch/shared@4.0.2

## 4.0.1

### Patch Changes

- updates
- Updated dependencies
  - @rubenpazch/shared@4.0.1

## 4.0.0

### Major Changes

- css modules

### Patch Changes

- Updated dependencies
  - @rubenpazch/shared@4.0.0

## 3.0.4

### Patch Changes

- icons

## 3.0.3

### Patch Changes

- icons

## 3.0.2

### Patch Changes

- updates

## 3.0.1

### Patch Changes

- 8157049: updates

## 3.0.0

### Major Changes

- update compilation file

### Patch Changes

- Updated dependencies
  - @rubenpazch/shared@3.0.0

## 2.0.0

### Major Changes

- 0d12d77: release
- 552379e: new release

### Patch Changes

- Updated dependencies [0d12d77]
- Updated dependencies [552379e]
  - @rubenpazch/shared@2.0.0
