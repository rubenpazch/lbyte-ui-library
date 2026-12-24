# @rubenpazch/patient-search

## 3.0.22

### Patch Changes

- Updated dependencies [ff9e062]
  - @rubenpazch/icons@6.10.1
  - @rubenpazch/tokens@0.7.1

## 3.0.21

### Patch Changes

- Updated dependencies [3a954da]
  - @rubenpazch/icons@6.10.0

## 3.0.20

### Patch Changes

- Updated dependencies [929bdd8]
  - @rubenpazch/tokens@0.7.0
  - @rubenpazch/icons@6.9.1

## 3.0.19

### Patch Changes

- Updated dependencies [5f90d9d]
  - @rubenpazch/icons@6.9.0

## 3.0.18

### Patch Changes

- Updated dependencies [8d23a94]
- Updated dependencies [4cc92b4]
  - @rubenpazch/icons@6.8.0

## 3.0.17

### Patch Changes

- @rubenpazch/icons@6.7.1

## 3.0.16

### Patch Changes

- Updated dependencies [3b2b974]
  - @rubenpazch/icons@6.7.0

## 3.0.15

### Patch Changes

- 952f223: Documentación para agentes: JSDoc en todos los componentes y en las props con significado propio (catálogo `docs/catalogo.json`, `COMPONENTES.md` y README de cada paquete). Los componentes obsoletos se marcan con `obsoleto: true` en el catálogo, y las constantes (`DEFAULT_*_LABELS`, `PHONE_COUNTRIES`, `TURNSTILE_SCRIPT`) ya no aparecen como componentes.

## 3.0.14

### Patch Changes

- Updated dependencies [c608944]
  - @rubenpazch/tokens@0.6.0
  - @rubenpazch/icons@6.6.6

## 3.0.13

### Patch Changes

- @rubenpazch/icons@6.6.5

## 3.0.12

### Patch Changes

- @rubenpazch/icons@6.6.4

## 3.0.11

### Patch Changes

- @rubenpazch/icons@6.6.3

## 3.0.10

### Patch Changes

- @rubenpazch/icons@6.6.2

## 3.0.9

### Patch Changes

- @rubenpazch/icons@6.6.1

## 3.0.8

### Patch Changes

- fc7b185: `PrescriptionCard`, `PrescriptionEyeCard`, `PatientDetails` y `PatientSearch` quedan **obsoletos**
  (`@deprecated` y aviso en el catálogo). Son componentes de negocio que solo usa optica (criterio 0010):
  optica mantiene su propia versión, construida con primitivas de la librería. Siguen funcionando igual;
  se quitarán en una versión mayor.
- Updated dependencies [fc7b185]
  - @rubenpazch/icons@6.6.0

## 3.0.7

### Patch Changes

- Updated dependencies [01f5b31]
  - @rubenpazch/icons@6.5.0

## 3.0.6

### Patch Changes

- @rubenpazch/icons@6.4.1

## 3.0.5

### Patch Changes

- 1a4b995: Tema por marca: nuevos tokens `--lb-color-primary-subtle`, `-border`, `-accent` y `-strong`, derivados de `--lb-color-primary` con `color-mix` (también en modo oscuro). Los componentes los usan en lugar de `--lb-color-blue-*` para los tonos del color principal, así que basta con redefinir `--lb-color-primary` para cambiar la marca de toda la interfaz. Las variantes `info` siguen en azul.
- Updated dependencies [1a4b995]
  - @rubenpazch/tokens@0.5.0

## 3.0.4

### Patch Changes

- Updated dependencies [0eeab3b]
  - @rubenpazch/icons@6.4.0

## 3.0.3

### Patch Changes

- Updated dependencies [0d27db1]
  - @rubenpazch/icons@6.3.0

## 3.0.2

### Patch Changes

- Updated dependencies [d0f0768]
  - @rubenpazch/tokens@0.4.0
  - @rubenpazch/icons@6.2.0

## 3.0.1

### Patch Changes

- c2188cd: Nuevo paquete `@rubenpazch/ui` que reexporta todos los componentes (marcado `"use client"`) e incluye su documentación para personas y agentes de IA (`AGENTS.md`, `docs/COMPONENTES.md`, `docs/catalogo.json`). `@rubenpazch/tokens` agrega `tailwind.css` (puente de los tokens hacia Tailwind 4). Cada paquete trae un README con su uso y sus props, generado por `pnpm catalogo`.
- Updated dependencies [c2188cd]
  - @rubenpazch/icons@6.1.1
  - @rubenpazch/tokens@0.3.0

## 3.0.0

### Major Changes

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
  - @rubenpazch/tokens@0.2.0

## 2.0.1

### Patch Changes

- Updated dependencies
  - @rubenpazch/icons@6.0.0

## 2.0.0

### Major Changes

- dd69442: new components

### Patch Changes

- Updated dependencies [dd69442]
  - @rubenpazch/icons@5.0.0
