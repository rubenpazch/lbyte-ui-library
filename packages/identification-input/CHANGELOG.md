# @rubenpazch/identification-input

## 2.2.16

### Patch Changes

- Updated dependencies [11df3e0]
  - @rubenpazch/shared@5.17.0
  - @rubenpazch/autocomplete@5.6.13
  - @rubenpazch/text-input@6.9.15

## 2.2.15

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
  - @rubenpazch/text-input@6.9.13
  - @rubenpazch/shared@5.16.0
  - @rubenpazch/autocomplete@5.6.11

## 2.2.14

### Patch Changes

- Updated dependencies [5dc03a7]
  - @rubenpazch/shared@5.15.0
  - @rubenpazch/text-input@6.9.12
  - @rubenpazch/autocomplete@5.6.10

## 2.2.13

### Patch Changes

- Updated dependencies [be44d1d]
  - @rubenpazch/shared@5.14.0
  - @rubenpazch/autocomplete@5.6.8
  - @rubenpazch/text-input@6.9.10

## 2.2.12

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
  - @rubenpazch/autocomplete@5.6.7
  - @rubenpazch/shared@5.13.0
  - @rubenpazch/text-input@6.9.9

## 2.2.11

### Patch Changes

- Updated dependencies [ff9e062]
  - @rubenpazch/autocomplete@5.6.6
  - @rubenpazch/shared@5.12.1
  - @rubenpazch/text-input@6.9.8

## 2.2.10

### Patch Changes

- Updated dependencies [8d23a94]
  - @rubenpazch/shared@5.12.0
  - @rubenpazch/autocomplete@5.6.2
  - @rubenpazch/text-input@6.9.4

## 2.2.9

### Patch Changes

- Updated dependencies [7027f87]
  - @rubenpazch/shared@5.11.0
  - @rubenpazch/autocomplete@5.6.1
  - @rubenpazch/text-input@6.9.3

## 2.2.8

### Patch Changes

- 82b9155: Autocomplete: la lista se ve completa dentro de un Modal, un Drawer, una tabla o cualquier contenedor con desplazamiento, y queda sobre barras fijas y otros elementos. Se abre hacia el lado donde cabe, sigue a su campo al desplazar y se cierra si el campo deja de verse. Con muchas opciones se desplaza con el mouse (antes solo con el teclado), y Escape cierra la lista sin cerrar la ventana que la contiene. TimeInput e IdentificationInput ya no llevan adentro una copia propia de Autocomplete.
- Updated dependencies [82b9155]
  - @rubenpazch/autocomplete@5.6.0

## 2.2.7

### Patch Changes

- Updated dependencies [3b2b974]
  - @rubenpazch/shared@5.10.0
  - @rubenpazch/autocomplete@5.5.2
  - @rubenpazch/text-input@6.9.2

## 2.2.6

### Patch Changes

- 952f223: Documentación para agentes: JSDoc en todos los componentes y en las props con significado propio (catálogo `docs/catalogo.json`, `COMPONENTES.md` y README de cada paquete). Los componentes obsoletos se marcan con `obsoleto: true` en el catálogo, y las constantes (`DEFAULT_*_LABELS`, `PHONE_COUNTRIES`, `TURNSTILE_SCRIPT`) ya no aparecen como componentes.
- Updated dependencies [952f223]
  - @rubenpazch/autocomplete@5.5.1
  - @rubenpazch/text-input@6.9.1

## 2.2.5

### Patch Changes

- Updated dependencies [f18f271]
- Updated dependencies [c608944]
- Updated dependencies [e051c7c]
  - @rubenpazch/shared@5.9.0
  - @rubenpazch/autocomplete@5.5.0
  - @rubenpazch/text-input@6.9.0

## 2.2.4

### Patch Changes

- Updated dependencies [7ae3d92]
  - @rubenpazch/shared@5.8.0
  - @rubenpazch/autocomplete@5.4.4
  - @rubenpazch/text-input@6.8.4

## 2.2.3

### Patch Changes

- Updated dependencies [c06d102]
  - @rubenpazch/shared@5.7.0
  - @rubenpazch/autocomplete@5.4.3
  - @rubenpazch/text-input@6.8.3

## 2.2.2

### Patch Changes

- Updated dependencies [5f9a2be]
  - @rubenpazch/shared@5.6.0
  - @rubenpazch/autocomplete@5.4.2
  - @rubenpazch/text-input@6.8.2

## 2.2.1

### Patch Changes

- Updated dependencies [9de54f9]
  - @rubenpazch/shared@5.5.0
  - @rubenpazch/autocomplete@5.4.1
  - @rubenpazch/text-input@6.8.1

## 2.2.0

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
  - @rubenpazch/autocomplete@5.4.0
  - @rubenpazch/shared@5.4.0
  - @rubenpazch/text-input@6.7.0

## 2.1.0

### Minor Changes

- 4a35192: - `Select`, `RadioGroup`/`RadioButton`, `IdentificationInput` e `ImageUpload` exponen `ref` y aceptan las props comunes de campo (`label`, `hint`, `error`, `required`, `id`, `name`), con `aria-describedby`/`aria-invalid`.
  - `IdentificationInput` e `ImageUpload`: `labels` pasa a ser opcional, con textos en español por defecto (`DEFAULT_IDENTIFICATION_LABELS`, `DEFAULT_IMAGE_UPLOAD_LABELS`).
  - `RadioGroup`: textos por defecto en español ("Seleccionado:", "Ninguno").
  - `DateInput`/`DatePicker`: el campo usa `role="combobox"`, que es lo que permite `aria-expanded` (lo detectó axe).
  - Pruebas automáticas de accesibilidad con jest-axe en 42 componentes.

### Patch Changes

- @rubenpazch/autocomplete@5.1.1
  - @rubenpazch/text-input@6.2.1

## 2.0.3

### Patch Changes

- c2188cd: Nuevo paquete `@rubenpazch/ui` que reexporta todos los componentes (marcado `"use client"`) e incluye su documentación para personas y agentes de IA (`AGENTS.md`, `docs/COMPONENTES.md`, `docs/catalogo.json`). `@rubenpazch/tokens` agrega `tailwind.css` (puente de los tokens hacia Tailwind 4). Cada paquete trae un README con su uso y sus props, generado por `pnpm catalogo`.
- Updated dependencies [c2188cd]
  - @rubenpazch/autocomplete@5.0.1
  - @rubenpazch/text-input@6.1.1

## 2.0.2

### Patch Changes

- Updated dependencies
  - @rubenpazch/autocomplete@5.0.0
  - @rubenpazch/text-input@6.1.0

## 2.0.1

### Patch Changes

- Updated dependencies
  - @rubenpazch/autocomplete@4.0.0
  - @rubenpazch/text-input@6.0.0

## 2.0.0

### Major Changes

- dd69442: new components

### Patch Changes

- Updated dependencies [dd69442]
  - @rubenpazch/text-input@5.0.0
  - @rubenpazch/autocomplete@3.0.3
