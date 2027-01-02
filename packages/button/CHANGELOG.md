# @rubenpazch/button

## 6.2.25

### Patch Changes

- Updated dependencies [11df3e0]
  - @rubenpazch/shared@5.17.0

## 6.2.24

### Patch Changes

- Updated dependencies [2aa25d0]
  - @rubenpazch/tokens@0.10.1

## 6.2.23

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

## 6.2.22

### Patch Changes

- Updated dependencies [5dc03a7]
  - @rubenpazch/tokens@0.9.0
  - @rubenpazch/shared@5.15.0

## 6.2.21

### Patch Changes

- 88f75a6: En las apps que no cargan `reset.css`, `TextInput`, `Autocomplete`, `NumericPicker` e `IconButton` mostraban el fondo del navegador: un gris fuera del tema en oscuro, y un círculo gris con borde en los botones de icono. `Button` con `disableElevation` muestra el foco del teclado, también en los días del calendario de `DateInput`.

## 6.2.20

### Patch Changes

- be44d1d: Instalación más ligera, `open` en todos los diálogos y menos movimiento para quien lo pide.

  - **Retirado `MaterialIcon`** y sus fuentes: ninguna app lo usaba y cada instalación descargaba 16 MB. Usa los iconos SVG.
  - **`open`** también en `Drawer`, `ConfirmationDialog` y `OverlayLoader`, como en `Modal`. `isOpen` y `visible` siguen funcionando.
  - **Movimiento reducido**: los componentes que se desplazan, rebotan o giran respetan `prefers-reduced-motion`.

- Updated dependencies [be44d1d]
  - @rubenpazch/shared@5.14.0

## 6.2.19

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

## 6.2.18

### Patch Changes

- Updated dependencies [ff9e062]
  - @rubenpazch/shared@5.12.1
  - @rubenpazch/tokens@0.7.1

## 6.2.17

### Patch Changes

- Updated dependencies [929bdd8]
  - @rubenpazch/tokens@0.7.0

## 6.2.16

### Patch Changes

- Updated dependencies [8d23a94]
  - @rubenpazch/shared@5.12.0

## 6.2.15

### Patch Changes

- Updated dependencies [7027f87]
  - @rubenpazch/shared@5.11.0

## 6.2.14

### Patch Changes

- Updated dependencies [3b2b974]
  - @rubenpazch/shared@5.10.0

## 6.2.13

### Patch Changes

- 952f223: Documentación para agentes: JSDoc en todos los componentes y en las props con significado propio (catálogo `docs/catalogo.json`, `COMPONENTES.md` y README de cada paquete). Los componentes obsoletos se marcan con `obsoleto: true` en el catálogo, y las constantes (`DEFAULT_*_LABELS`, `PHONE_COUNTRIES`, `TURNSTILE_SCRIPT`) ya no aparecen como componentes.

## 6.2.12

### Patch Changes

- Updated dependencies [f18f271]
- Updated dependencies [c608944]
  - @rubenpazch/shared@5.9.0
  - @rubenpazch/tokens@0.6.0

## 6.2.11

### Patch Changes

- Updated dependencies [7ae3d92]
  - @rubenpazch/shared@5.8.0

## 6.2.10

### Patch Changes

- Updated dependencies [c06d102]
  - @rubenpazch/shared@5.7.0

## 6.2.9

### Patch Changes

- Updated dependencies [5f9a2be]
  - @rubenpazch/shared@5.6.0

## 6.2.8

### Patch Changes

- 07bc9e3: `Button`: con `fullWidth`, un texto largo baja de línea dentro del botón en vez de salirse. Antes el texto no se cortaba nunca (`white-space: nowrap`) y, en un celular, un botón de ancho completo con un texto largo ensanchaba la página: todo se corría de lado, incluso los diálogos fijos, y los toques caían en otro lugar. En optica, «+ Agregar nueva cotización (reposición): copia lunas y montura» hacía que «Aceptar Presupuesto» no se pudiera pulsar en el celular. Los botones sin `fullWidth` no cambian.

## 6.2.7

### Patch Changes

- Updated dependencies [9de54f9]
  - @rubenpazch/shared@5.5.0

## 6.2.6

### Patch Changes

- Updated dependencies [53d9644]
  - @rubenpazch/shared@5.4.0

## 6.2.5

### Patch Changes

- 8655e6c: `Button`: con `loading` marca `aria-busy="true"` (la acción está en curso; lo anuncian los lectores de pantalla y lo ven las pruebas de transiciones de la decisión 0011).

## 6.2.4

### Patch Changes

- c735699: - `Select` y `Autocomplete`: `labelAction`, contenido junto a la etiqueta (botón de ayuda, enlace), igual que en `TextInput`.
  - Los paquetes que no exportaban sus tipos ahora los exportan (`ButtonProps`, `DateInputProps`, `AutocompleteOption`, `DrawerProps`…), y `@rubenpazch/ui` los reexporta.

## 6.2.3

### Patch Changes

- Updated dependencies [f747c04]
  - @rubenpazch/shared@5.3.0

## 6.2.2

### Patch Changes

- b1cb9e0: - `Button`: `type="button"` por defecto. Antes, un `Button` sin `type` dentro de un `<form>` lo enviaba (en HTML el tipo por defecto es `submit`). Para enviar, usa `type="submit"`.
  - `Alert`: prop `role` para avisos fijos (`"note"`), que no se anuncian como urgentes.

## 6.2.1

### Patch Changes

- Updated dependencies [1a4b995]
  - @rubenpazch/tokens@0.5.0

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
  - @rubenpazch/tokens@0.4.0

## 6.1.1

### Patch Changes

- c2188cd: Nuevo paquete `@rubenpazch/ui` que reexporta todos los componentes (marcado `"use client"`) e incluye su documentación para personas y agentes de IA (`AGENTS.md`, `docs/COMPONENTES.md`, `docs/catalogo.json`). `@rubenpazch/tokens` agrega `tailwind.css` (puente de los tokens hacia Tailwind 4). Cada paquete trae un README con su uso y sus props, generado por `pnpm catalogo`.
- Updated dependencies [c2188cd]
  - @rubenpazch/shared@5.1.1
  - @rubenpazch/tokens@0.3.0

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
  - @rubenpazch/tokens@0.2.0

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
