# @rubenpazch/text-input

## 6.9.15

### Patch Changes

- Updated dependencies [11df3e0]
  - @rubenpazch/shared@5.17.0
  - @rubenpazch/icons@7.1.2

## 6.9.14

### Patch Changes

- Updated dependencies [2aa25d0]
  - @rubenpazch/icons@7.1.1
  - @rubenpazch/tokens@0.10.1

## 6.9.13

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
  - @rubenpazch/icons@7.1.0
  - @rubenpazch/tokens@0.10.0
  - @rubenpazch/shared@5.16.0

## 6.9.12

### Patch Changes

- 5dc03a7: Los campos dicen cuándo cambian lo que se escribió:

  - `NumericUpPicker` y `MoneyInput`: al ajustar a `min`/`max` avisan qué se escribió y a cuánto se cambió.
  - `DateInput`: si lo escrito no es una fecha o no cumple `minDate`/`maxDate`, vuelve la anterior y lo dice.
  - `DateInput` y `DatePicker`: borrar el texto borra la fecha; antes el campo quedaba vacío y la app conservaba la anterior.
  - `DateInput`: en escritorio, un clic en el campo abría el calendario y lo cerraba al instante; ahora queda abierto.
  - `DateInput`: el título del mes abre la lista de años y meses; nueva prop `readOnly`.
  - `DatePicker`: la vista de meses mostraba el año anterior al pasar de diciembre a enero.
  - Textos de ejemplo en cursiva y más claros (`--lb-color-placeholder`, `--lb-font-style-placeholder`) para que no parezcan un dato escrito.
  - Obsoletos, siguen funcionando: `DatePicker` (usa `DateInput`) y `NumericPicker` (usa `MoneyInput` o `NumericUpPicker`).

- Updated dependencies [5dc03a7]
  - @rubenpazch/tokens@0.9.0
  - @rubenpazch/shared@5.15.0
  - @rubenpazch/icons@7.0.1

## 6.9.11

### Patch Changes

- 88f75a6: En las apps que no cargan `reset.css`, `TextInput`, `Autocomplete`, `NumericPicker` e `IconButton` mostraban el fondo del navegador: un gris fuera del tema en oscuro, y un círculo gris con borde en los botones de icono. `Button` con `disableElevation` muestra el foco del teclado, también en los días del calendario de `DateInput`.

## 6.9.10

### Patch Changes

- Updated dependencies [be44d1d]
  - @rubenpazch/icons@7.0.0
  - @rubenpazch/shared@5.14.0

## 6.9.9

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
  - @rubenpazch/icons@6.10.2
  - @rubenpazch/shared@5.13.0
  - @rubenpazch/tokens@0.8.0

## 6.9.8

### Patch Changes

- Updated dependencies [ff9e062]
  - @rubenpazch/icons@6.10.1
  - @rubenpazch/shared@5.12.1
  - @rubenpazch/tokens@0.7.1

## 6.9.7

### Patch Changes

- Updated dependencies [3a954da]
  - @rubenpazch/icons@6.10.0

## 6.9.6

### Patch Changes

- Updated dependencies [929bdd8]
  - @rubenpazch/tokens@0.7.0
  - @rubenpazch/icons@6.9.1

## 6.9.5

### Patch Changes

- Updated dependencies [5f90d9d]
  - @rubenpazch/icons@6.9.0

## 6.9.4

### Patch Changes

- Updated dependencies [8d23a94]
- Updated dependencies [4cc92b4]
  - @rubenpazch/icons@6.8.0
  - @rubenpazch/shared@5.12.0

## 6.9.3

### Patch Changes

- Updated dependencies [7027f87]
  - @rubenpazch/shared@5.11.0
  - @rubenpazch/icons@6.7.1

## 6.9.2

### Patch Changes

- Updated dependencies [3b2b974]
  - @rubenpazch/icons@6.7.0
  - @rubenpazch/shared@5.10.0

## 6.9.1

### Patch Changes

- 952f223: Documentación para agentes: JSDoc en todos los componentes y en las props con significado propio (catálogo `docs/catalogo.json`, `COMPONENTES.md` y README de cada paquete). Los componentes obsoletos se marcan con `obsoleto: true` en el catálogo, y las constantes (`DEFAULT_*_LABELS`, `PHONE_COUNTRIES`, `TURNSTILE_SCRIPT`) ya no aparecen como componentes.

## 6.9.0

### Minor Changes

- e051c7c: TextInput: prop `size` (`sm`, `md` por defecto, `lg`; también `small`, `medium`, `large`), con la misma altura que todo campo del mismo tamaño (ver form-control-sizes). `sm` es para filas compactas: varios campos en una línea, tablas y paneles.

### Patch Changes

- Updated dependencies [f18f271]
- Updated dependencies [c608944]
  - @rubenpazch/shared@5.9.0
  - @rubenpazch/tokens@0.6.0
  - @rubenpazch/icons@6.6.6

## 6.8.4

### Patch Changes

- Updated dependencies [7ae3d92]
  - @rubenpazch/shared@5.8.0
  - @rubenpazch/icons@6.6.5

## 6.8.3

### Patch Changes

- Updated dependencies [c06d102]
  - @rubenpazch/shared@5.7.0
  - @rubenpazch/icons@6.6.4

## 6.8.2

### Patch Changes

- Updated dependencies [5f9a2be]
  - @rubenpazch/shared@5.6.0
  - @rubenpazch/icons@6.6.3

## 6.8.1

### Patch Changes

- Updated dependencies [9de54f9]
  - @rubenpazch/shared@5.5.0
  - @rubenpazch/icons@6.6.2

## 6.8.0

### Minor Changes

- 84ab4cf: Traído de optica (fase 2c de su migración):

  - `CheckboxInput` y `RadioButton` pasan al `<input>` los atributos nativos (`aria-label`, `aria-*`, `data-*`, `autoFocus`, `form`…). Sirve para nombrar una casilla distinto de su texto visible («Usar la nota» → «Usar la nota para la esfera del ojo derecho») y para encontrarla en pruebas. Sus props propios (`id`, `name`, `checked`, `onChange`, la descripción y el error) siguen ganando.
  - `TextInput` respeta el `data-testid` que le pasas; sin él sigue siendo `input-field`.
  - `TextInput` acepta `type="search"`: el campo es un cuadro de búsqueda (`searchbox`) para los lectores de pantalla.
  - `IconButton` solo con icono aplica su `type` (por defecto `button`). Antes no lo ponía y, dentro de un formulario, lo enviaba.

## 6.7.0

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
  - @rubenpazch/icons@6.6.1

## 6.6.1

### Patch Changes

- Updated dependencies [fc7b185]
  - @rubenpazch/icons@6.6.0

## 6.6.0

### Minor Changes

- f9ee217: TextInput: `passwordRules` para validar una contraseña nueva con las reglas de tu backend
  (`{ id, label, test }`). Se muestran como lista bajo el campo desde el inicio, se marcan al
  cumplirse y cuentan para `onValidityChange`. Reemplazan al medidor por composición
  (`showPasswordStrength`), así una frase larga sin mayúsculas ni símbolos puede ser válida.
  `passwordRulesLabels` cambia el título y el estado que leen los lectores de pantalla.
  Sin `passwordRules`, el campo funciona igual que antes.

## 6.5.0

### Minor Changes

- 0564acb: Formularios:

  - `TextInput`: `startAddon` y `endAddon`, bloques pegados al campo (texto como "S/" o ".pe", o un
    botón). Un texto pegado se agrega a la descripción accesible del campo.
  - `CheckboxGroup` (en `@rubenpazch/checkbox-input`): grupo de casillas con `fieldset`/`legend`,
    ayuda, error, "Seleccionar todos" (indeterminado), `maxSelected`, `columns` y `name` para
    formularios nativos.
  - Nuevo paquete `@rubenpazch/pin-input`: `PinInput` para códigos OTP o PIN, con avance automático,
    borrar hacia atrás, flechas, pegar el código completo, `autocomplete="one-time-code"`,
    `onComplete`, `mask`, `groupSize` y modo alfanumérico.

### Patch Changes

- Updated dependencies [01f5b31]
  - @rubenpazch/icons@6.5.0

## 6.4.0

### Minor Changes

- 64222a4: `TextInput`:

  - Con `type="password"` muestra un botón para **ver u ocultar** lo escrito (`aria-pressed`, textos en `passwordToggleLabels`). Activo por defecto; `showPasswordToggle={false}` lo quita.
  - `labelAction`: contenido junto a la etiqueta, a la derecha (botón de ayuda, "¿Olvidaste tu contraseña?"…), fuera del `<label>`.

### Patch Changes

- Updated dependencies [f747c04]
  - @rubenpazch/shared@5.3.0
  - @rubenpazch/icons@6.4.1

## 6.3.0

### Minor Changes

- 7ce6522: `TextInput` pasa los atributos nativos al `<input>` (`autoFocus`, `inputMode`, `spellCheck`, `aria-*`, `data-*`…) y ahora sí aplica `min`, `max` y `step`. Las props propias del componente (ids, `aria-describedby`, `aria-invalid`) tienen prioridad.

### Patch Changes

- Updated dependencies [1a4b995]
  - @rubenpazch/tokens@0.5.0

## 6.2.2

### Patch Changes

- Updated dependencies [0eeab3b]
  - @rubenpazch/icons@6.4.0

## 6.2.1

### Patch Changes

- Updated dependencies [0d27db1]
  - @rubenpazch/icons@6.3.0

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
  - @rubenpazch/icons@6.2.0

## 6.1.1

### Patch Changes

- c2188cd: Nuevo paquete `@rubenpazch/ui` que reexporta todos los componentes (marcado `"use client"`) e incluye su documentación para personas y agentes de IA (`AGENTS.md`, `docs/COMPONENTES.md`, `docs/catalogo.json`). `@rubenpazch/tokens` agrega `tailwind.css` (puente de los tokens hacia Tailwind 4). Cada paquete trae un README con su uso y sus props, generado por `pnpm catalogo`.
- Updated dependencies [c2188cd]
  - @rubenpazch/icons@6.1.1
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
  - @rubenpazch/icons@6.1.0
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

### Patch Changes

- Updated dependencies
  - @rubenpazch/icons@6.0.0

## 5.0.0

### Major Changes

- dd69442: new components

### Patch Changes

- Updated dependencies [dd69442]
  - @rubenpazch/shared@5.0.0
  - @rubenpazch/icons@5.0.0

## 4.0.2

### Patch Changes

- Updated dependencies
  - @rubenpazch/shared@4.0.2

## 4.0.1

### Patch Changes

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
