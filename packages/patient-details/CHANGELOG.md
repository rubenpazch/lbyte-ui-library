# @rubenpazch/patient-details

## 3.1.10

### Patch Changes

- Updated dependencies [ff9e062]
  - @rubenpazch/icons@6.10.1
  - @rubenpazch/tokens@0.7.1
  - @rubenpazch/button@6.2.18
  - @rubenpazch/icon-button@4.5.3
  - @rubenpazch/info-row@3.1.4

## 3.1.9

### Patch Changes

- Updated dependencies [929bdd8]
  - @rubenpazch/tokens@0.7.0
  - @rubenpazch/icons@6.9.1
  - @rubenpazch/button@6.2.17
  - @rubenpazch/icon-button@4.5.2
  - @rubenpazch/info-row@3.1.3

## 3.1.8

### Patch Changes

- 4cc92b4: `ChevronIcon` gira dentro del propio SVG y ya no depende de clases de Tailwind. En las apps que no generaban `rotate-90`, `-rotate-90` y `rotate-180`, todas las flechas con `direction` quedaban hacia abajo: anterior/siguiente de Pagination, las de ImageViewer y «Más información» de PatientDetails. En Pagination, además, las flechas son de línea: su CSS ya no las rellena.
- Updated dependencies [8d23a94]
- Updated dependencies [4cc92b4]
  - @rubenpazch/icons@6.8.0
  - @rubenpazch/button@6.2.16
  - @rubenpazch/icon-button@4.5.1

## 3.1.7

### Patch Changes

- 7027f87: DateInput, DatePicker (y con ellos DateRangePicker), Tooltip, InfoTip y la ayuda de IconButton se ven completos dentro de un Modal, un Drawer o cualquier contenedor que recorta, y junto a los bordes de la pantalla: pasan al lado donde caben. Escape cierra una capa a la vez: primero el calendario, después la ventana que lo contiene. `@rubenpazch/shared` trae `useFloatingPanel`, para colocar un panel junto a su elemento y por encima de todo. Los paquetes que llevaban adentro una copia de IconButton, Button o Tooltip ahora usan la publicada.
- Updated dependencies [7027f87]
  - @rubenpazch/icon-button@4.5.0
  - @rubenpazch/button@6.2.15
  - @rubenpazch/icons@6.7.1

## 3.1.6

### Patch Changes

- 952f223: Documentación para agentes: JSDoc en todos los componentes y en las props con significado propio (catálogo `docs/catalogo.json`, `COMPONENTES.md` y README de cada paquete). Los componentes obsoletos se marcan con `obsoleto: true` en el catálogo, y las constantes (`DEFAULT_*_LABELS`, `PHONE_COUNTRIES`, `TURNSTILE_SCRIPT`) ya no aparecen como componentes.
- Updated dependencies [952f223]
  - @rubenpazch/button@6.2.13
  - @rubenpazch/icon-button@4.4.1
  - @rubenpazch/info-row@3.1.2

## 3.1.5

### Patch Changes

- Updated dependencies [c608944]
  - @rubenpazch/tokens@0.6.0
  - @rubenpazch/icon-button@4.4.0
  - @rubenpazch/button@6.2.12
  - @rubenpazch/icons@6.6.6
  - @rubenpazch/info-row@3.1.1

## 3.1.4

### Patch Changes

- fc7b185: `PrescriptionCard`, `PrescriptionEyeCard`, `PatientDetails` y `PatientSearch` quedan **obsoletos**
  (`@deprecated` y aviso en el catálogo). Son componentes de negocio que solo usa optica (criterio 0010):
  optica mantiene su propia versión, construida con primitivas de la librería. Siguen funcionando igual;
  se quitarán en una versión mayor.
- Updated dependencies [fc7b185]
- Updated dependencies [fc7b185]
  - @rubenpazch/info-row@3.1.0
  - @rubenpazch/icons@6.6.0

## 3.1.3

### Patch Changes

- 1a4b995: Tema por marca: nuevos tokens `--lb-color-primary-subtle`, `-border`, `-accent` y `-strong`, derivados de `--lb-color-primary` con `color-mix` (también en modo oscuro). Los componentes los usan en lugar de `--lb-color-blue-*` para los tonos del color principal, así que basta con redefinir `--lb-color-primary` para cambiar la marca de toda la interfaz. Las variantes `info` siguen en azul.
- Updated dependencies [1a4b995]
  - @rubenpazch/tokens@0.5.0
  - @rubenpazch/icon-button@4.2.1
  - @rubenpazch/info-row@3.0.4
  - @rubenpazch/button@6.2.1

## 3.1.2

### Patch Changes

- Updated dependencies [d0f0768]
  - @rubenpazch/tokens@0.4.0
  - @rubenpazch/icons@6.2.0
  - @rubenpazch/button@6.2.0
  - @rubenpazch/icon-button@4.2.0
  - @rubenpazch/info-row@3.0.3

## 3.1.1

### Patch Changes

- c2188cd: Nuevo paquete `@rubenpazch/ui` que reexporta todos los componentes (marcado `"use client"`) e incluye su documentación para personas y agentes de IA (`AGENTS.md`, `docs/COMPONENTES.md`, `docs/catalogo.json`). `@rubenpazch/tokens` agrega `tailwind.css` (puente de los tokens hacia Tailwind 4). Cada paquete trae un README con su uso y sus props, generado por `pnpm catalogo`.
- Updated dependencies [c2188cd]
  - @rubenpazch/button@6.1.1
  - @rubenpazch/icon-button@4.1.1
  - @rubenpazch/icons@6.1.1
  - @rubenpazch/info-row@3.0.2
  - @rubenpazch/tokens@0.3.0

## 3.1.0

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
  - @rubenpazch/button@6.1.0
  - @rubenpazch/icon-button@4.1.0
  - @rubenpazch/icons@6.1.0
  - @rubenpazch/tokens@0.2.0
  - @rubenpazch/info-row@3.0.1

## 3.0.0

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
  - @rubenpazch/button@6.0.0
  - @rubenpazch/icon-button@4.0.0
  - @rubenpazch/icons@6.0.0
  - @rubenpazch/info-row@3.0.0

## 2.0.0

### Major Changes

- dd69442: new components

### Patch Changes

- Updated dependencies [dd69442]
  - @rubenpazch/button@5.0.0
  - @rubenpazch/icons@5.0.0
