# @rubenpazch/list

## 0.2.13

### Patch Changes

- Updated dependencies [11df3e0]
  - @rubenpazch/shared@5.17.0

## 0.2.12

### Patch Changes

- Updated dependencies [2aa25d0]
  - @rubenpazch/tokens@0.10.1

## 0.2.11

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

## 0.2.10

### Patch Changes

- Updated dependencies [5dc03a7]
  - @rubenpazch/tokens@0.9.0
  - @rubenpazch/shared@5.15.0

## 0.2.9

### Patch Changes

- Updated dependencies [be44d1d]
  - @rubenpazch/shared@5.14.0

## 0.2.8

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

## 0.2.7

### Patch Changes

- Updated dependencies [ff9e062]
  - @rubenpazch/shared@5.12.1
  - @rubenpazch/tokens@0.7.1

## 0.2.6

### Patch Changes

- Updated dependencies [929bdd8]
  - @rubenpazch/tokens@0.7.0

## 0.2.5

### Patch Changes

- Updated dependencies [8d23a94]
  - @rubenpazch/shared@5.12.0

## 0.2.4

### Patch Changes

- Updated dependencies [7027f87]
  - @rubenpazch/shared@5.11.0

## 0.2.3

### Patch Changes

- Updated dependencies [3b2b974]
  - @rubenpazch/shared@5.10.0

## 0.2.2

### Patch Changes

- Updated dependencies [f18f271]
- Updated dependencies [c608944]
  - @rubenpazch/shared@5.9.0
  - @rubenpazch/tokens@0.6.0

## 0.2.1

### Patch Changes

- Updated dependencies [7ae3d92]
  - @rubenpazch/shared@5.8.0

## 0.2.0

### Minor Changes

- 0ea3b1e: ListItem: `wrap` muestra el título completo en varias líneas en vez de recortarlo con «…» (mensajes o detalles largos, p. ej. en un cajón).

## 0.1.4

### Patch Changes

- Updated dependencies [c06d102]
  - @rubenpazch/shared@5.7.0

## 0.1.3

### Patch Changes

- Updated dependencies [5f9a2be]
  - @rubenpazch/shared@5.6.0

## 0.1.2

### Patch Changes

- Updated dependencies [9de54f9]
  - @rubenpazch/shared@5.5.0

## 0.1.1

### Patch Changes

- Updated dependencies [53d9644]
  - @rubenpazch/shared@5.4.0

## 0.1.0

### Minor Changes

- 01f5b31: Componentes para la migración de club-ui:

  - `List` + `ListItem`: lista de filas con icono, título, detalle y contenido a la derecha (botón o enlace).
  - `Collapsible`: sección plegable ("Más opciones") sobre `<details>`.
  - `BottomNavigation`: barra inferior del celular con 3 a 5 secciones.
  - `AppShell` acepta `bottomNav`: muestra la barra en el celular y agrega "Más", que abre el menú lateral.
  - Iconos nuevos: `TrophyIcon`, `NewspaperIcon`, `VideoIcon`, `RadioIcon`, `UndoIcon`, `ArrowLeftRightIcon`,
    `IdCardIcon`, `FootballIcon`, `ArrowUpIcon`, `ArrowDownIcon`, `UserIcon`, `RectangleVerticalIcon`.
  - `Chip`: con `selected` y `variant="filled"` el texto ya no queda ilegible (se conserva el relleno).
