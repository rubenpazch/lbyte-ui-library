# @rubenpazch/tokens

## 0.10.1

### Patch Changes

- 2aa25d0: La librería deja de mencionar Tailwind: guías, ejemplos y Storybook usan solo los tokens `var(--lb-*)`. Los iconos ya no llevan clases de tamaño (`w-5 h-5`); miden lo mismo por su `width` y `height`. `tailwind.css` queda como obsoleto para las apps que aún lo importan.

## 0.10.0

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

## 0.9.0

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

## 0.8.0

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

## 0.7.1

### Patch Changes

- ff9e062: Contexto para agentes al día: el catálogo (`docs/COMPONENTES.md` y `catalogo.json`) explica también los tipos que arma la app (`DataTableColumn`, `SidebarItem`, `TreeNode`…), campo por campo, y las funciones y hooks con su firma. La guía `AGENTS.md` nombra todos los componentes vigentes, `reset.css`, los iconos, los obsoletos y cómo buscar en el catálogo.

## 0.7.0

### Minor Changes

- 929bdd8: reset.css: el reset de elementos que da el preflight de Tailwind, para las apps sin Tailwind (en la capa `lb-reset`, así todo estilo sin capa le gana). SpinnerIcon gira y se atenúa dentro del propio SVG, sin `animate-spin` ni `opacity-*` de Tailwind.

## 0.6.0

### Minor Changes

- c608944: Campos de formulario alineados en tres tamaños. Todo campo del mismo tamaño mide lo mismo (tokens `--lb-control-height-sm|md|lg`: 34, 44 y 56 px, borde incluido) y su etiqueta es la misma (14 px, separada `--lb-control-label-gap`), así que en una fila las etiquetas y las cajas quedan alineadas, sea cual sea el componente. Historia "Formularios/Tamaños alineados".

  - `size` (`sm`, `md` por defecto, `lg`) nuevo en Autocomplete, DateInput, MoneyInput, PhoneInput y Textarea.
  - Autocomplete: `aria-label` para usarlo sin etiqueta visible (una celda de tabla); con texto libre (`freeSolo`) no abre una lista vacía.
  - IconButton: tamaño `lg` (48 px).
  - NumericUpPicker: md pasa de 48 a 44 px y lg de 64 a 56 px; la etiqueta ya no cambia con el tamaño; en sm el botón "+" ya no se sale de la caja.
  - DateInput y MoneyInput pasan de 39 a 44 px en md, como TextInput y Select.
  - Tokens: `controlHeight` en `tokens.ts` y `h-lb-control-sm|md|lg` en el puente de Tailwind.

## 0.5.0

### Minor Changes

- 1a4b995: Tema por marca: nuevos tokens `--lb-color-primary-subtle`, `-border`, `-accent` y `-strong`, derivados de `--lb-color-primary` con `color-mix` (también en modo oscuro). Los componentes los usan en lugar de `--lb-color-blue-*` para los tonos del color principal, así que basta con redefinir `--lb-color-primary` para cambiar la marca de toda la interfaz. Las variantes `info` siguen en azul.

## 0.4.0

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

## 0.3.0

### Minor Changes

- c2188cd: Nuevo paquete `@rubenpazch/ui` que reexporta todos los componentes (marcado `"use client"`) e incluye su documentación para personas y agentes de IA (`AGENTS.md`, `docs/COMPONENTES.md`, `docs/catalogo.json`). `@rubenpazch/tokens` agrega `tailwind.css` (puente de los tokens hacia Tailwind 4). Cada paquete trae un README con su uso y sus props, generado por `pnpm catalogo`.

## 0.2.0

### Minor Changes

- Design tokens rollout + toolchain upgrade.

  **Cambios que rompen compatibilidad (major):**

  - Los siguientes paquetes ahora declaran `@rubenpazch/tokens` como **peer dependency** y basan sus colores en los design tokens `--lb-*`: `toast`, `chip`, `draggable-list`, `loading-spinner`, `tabs`, `confirmation-dialog`, `stepper`, `autocomplete`, `date-input`, `date-picker`, `image-upload`, `numeric-picker`, `numeric-up-picker`, `patient-search`. Las apps consumidoras deben instalar `@rubenpazch/tokens` e importar `@rubenpazch/tokens/tokens.css` una vez para que los componentes rendericen con los colores correctos.

  **Otros cambios (minor):**

  - Migración completa de colores hardcodeados a design tokens `--lb-*` en todos los componentes; limpieza de hex residual en `avatar`, `checkbox-input`, `drawer`, `icon-button`, `patient-details`, `radio-button`, `text-input`.
  - Fix en `overlay-loader`: se corrigen nombres de tokens inexistentes (`--lb-color-accent-*`) que forzaban el uso del fallback hex.
  - Actualización de todo el toolchain a las últimas versiones (Storybook 10, Jest 30, Vite 8, turbo, testing-library, dnd-kit, etc.), con `typescript` fijado a 6.0.3, `eslint` a 9 y los presets de Babel a 7 por compatibilidad del ecosistema. Node de desarrollo elevado a 24 (`.nvmrc`, CI).
  - Se elimina el tooling muerto de Tailwind (`@tailwindcss/postcss`) del build de `button` y `text-input`.
