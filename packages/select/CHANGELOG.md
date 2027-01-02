# @rubenpazch/select

## 1.7.10

### Patch Changes

- Updated dependencies [11df3e0]
  - @rubenpazch/shared@5.17.0

## 1.7.9

### Patch Changes

- Updated dependencies [2aa25d0]
  - @rubenpazch/tokens@0.10.1

## 1.7.8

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

## 1.7.7

### Patch Changes

- Updated dependencies [5dc03a7]
  - @rubenpazch/tokens@0.9.0
  - @rubenpazch/shared@5.15.0

## 1.7.6

### Patch Changes

- Updated dependencies [be44d1d]
  - @rubenpazch/shared@5.14.0

## 1.7.5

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

## 1.7.4

### Patch Changes

- ff9e062: Contexto para agentes al día: el catálogo (`docs/COMPONENTES.md` y `catalogo.json`) explica también los tipos que arma la app (`DataTableColumn`, `SidebarItem`, `TreeNode`…), campo por campo, y las funciones y hooks con su firma. La guía `AGENTS.md` nombra todos los componentes vigentes, `reset.css`, los iconos, los obsoletos y cómo buscar en el catálogo.
- Updated dependencies [ff9e062]
  - @rubenpazch/shared@5.12.1
  - @rubenpazch/tokens@0.7.1

## 1.7.3

### Patch Changes

- Updated dependencies [929bdd8]
  - @rubenpazch/tokens@0.7.0

## 1.7.2

### Patch Changes

- Updated dependencies [8d23a94]
  - @rubenpazch/shared@5.12.0

## 1.7.1

### Patch Changes

- Updated dependencies [7027f87]
  - @rubenpazch/shared@5.11.0

## 1.7.0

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

## 1.6.1

### Patch Changes

- 952f223: Documentación para agentes: JSDoc en todos los componentes y en las props con significado propio (catálogo `docs/catalogo.json`, `COMPONENTES.md` y README de cada paquete). Los componentes obsoletos se marcan con `obsoleto: true` en el catálogo, y las constantes (`DEFAULT_*_LABELS`, `PHONE_COUNTRIES`, `TURNSTILE_SCRIPT`) ya no aparecen como componentes.

## 1.6.0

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

## 1.5.4

### Patch Changes

- 7ae3d92: DensityToggle (nuevo): Cómoda | Compacta con icono y texto, la opción activa resaltada, para la densidad de una tabla (compacta = DataTable `dense` + `nowrap`). Filters: `trailing` pone controles al final de la misma fila, a la derecha. Select: misma separación entre etiqueta y campo que TextInput, para que queden alineados en una fila.
- Updated dependencies [7ae3d92]
  - @rubenpazch/shared@5.8.0

## 1.5.3

### Patch Changes

- Updated dependencies [c06d102]
  - @rubenpazch/shared@5.7.0

## 1.5.2

### Patch Changes

- Updated dependencies [5f9a2be]
  - @rubenpazch/shared@5.6.0

## 1.5.1

### Patch Changes

- Updated dependencies [9de54f9]
  - @rubenpazch/shared@5.5.0

## 1.5.0

### Minor Changes

- 418c2df: Traído de optica (fase 2b de su migración):

  - `Drawer`: `keepMounted` conserva el contenido mientras está cerrado (oculto con `aria-hidden` e `inert`, fuera del teclado): lo escrito o elegido dentro sigue ahí al volver a abrirlo. Por defecto se sigue quitando al cerrar.
  - `Drawer`: cada drawer se nombra con su propio título (antes todos usaban `id="drawer-title"` y, con dos abiertos, el segundo tomaba el nombre del primero). El botón de cerrar es `type="button"`: dentro de un formulario ya no lo envía.
  - `Select`: `size` (`sm`, `md` por defecto, `lg`; también `small`, `medium`, `large`) para filas compactas, como el método de pago dentro de un panel.

## 1.4.0

### Minor Changes

- fc7b185: Mejoras traídas de optica, compatibles con el uso actual:

  - **InfoRow**: `size="responsive"` (chico en el celular, `md` desde 768 px) y
    `compactVerticalPadding`. El layout `horizontal` ahora usa siempre el relleno vertical reducido.
  - **Select**: `warning` (aviso que no bloquea; se oculta si hay `error`), `onBlur` y `onFocus`.
  - **Pagination**: resumen con `totalCount` ("230 en total", o "Mostrando 51–100 de 230" con
    `pageSize`), `compactOnMobile` (en < 640 px solo anterior/siguiente y "3 / 10") y
    `hideWhenSinglePage`. Textos en `labels` (`summaryRange`, `summaryTotal`, `mobilePage`).

## 1.3.0

### Minor Changes

- c735699: - `Select` y `Autocomplete`: `labelAction`, contenido junto a la etiqueta (botón de ayuda, enlace), igual que en `TextInput`.
  - Los paquetes que no exportaban sus tipos ahora los exportan (`ButtonProps`, `DateInputProps`, `AutocompleteOption`, `DrawerProps`…), y `@rubenpazch/ui` los reexporta.

## 1.2.1

### Patch Changes

- Updated dependencies [1a4b995]
  - @rubenpazch/tokens@0.5.0

## 1.2.0

### Minor Changes

- 4a35192: - `Select`, `RadioGroup`/`RadioButton`, `IdentificationInput` e `ImageUpload` exponen `ref` y aceptan las props comunes de campo (`label`, `hint`, `error`, `required`, `id`, `name`), con `aria-describedby`/`aria-invalid`.
  - `IdentificationInput` e `ImageUpload`: `labels` pasa a ser opcional, con textos en español por defecto (`DEFAULT_IDENTIFICATION_LABELS`, `DEFAULT_IMAGE_UPLOAD_LABELS`).
  - `RadioGroup`: textos por defecto en español ("Seleccionado:", "Ninguno").
  - `DateInput`/`DatePicker`: el campo usa `role="combobox"`, que es lo que permite `aria-expanded` (lo detectó axe).
  - Pruebas automáticas de accesibilidad con jest-axe en 42 componentes.

### Patch Changes

- 0d27db1: - Iconos: metadatos para la IA (`ICONOS`, `docs/ICONOS.md`), galería única en Storybook y nuevo `ReceiptIcon`.
  - Iconos: se publican como un archivo por icono (`preserveModules`, `sideEffects: false`); importar uno pasa de ~22 KB a ~1,3 KB.
  - Iconos decorativos por defecto (`aria-hidden`): se quitan los `aria-label` fijos en inglés que se sumaban al nombre de los botones.
  - `pnpm icono:nuevo` crea un icono desde un `.svg`.
  - Historias de `Select` y `OverlayLoader`; títulos de Storybook unificados por categoría en español.

## 1.1.2

### Patch Changes

- Updated dependencies [d0f0768]
  - @rubenpazch/tokens@0.4.0

## 1.1.1

### Patch Changes

- c2188cd: Nuevo paquete `@rubenpazch/ui` que reexporta todos los componentes (marcado `"use client"`) e incluye su documentación para personas y agentes de IA (`AGENTS.md`, `docs/COMPONENTES.md`, `docs/catalogo.json`). `@rubenpazch/tokens` agrega `tailwind.css` (puente de los tokens hacia Tailwind 4). Cada paquete trae un README con su uso y sus props, generado por `pnpm catalogo`.
- Updated dependencies [c2188cd]
  - @rubenpazch/tokens@0.3.0

## 1.1.0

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
  - @rubenpazch/tokens@0.2.0
