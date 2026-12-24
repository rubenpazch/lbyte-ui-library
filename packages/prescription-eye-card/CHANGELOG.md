# @rubenpazch/prescription-eye-card

## 3.0.24

### Patch Changes

- Updated dependencies [ff9e062]
  - @rubenpazch/checkbox-input@3.5.12
  - @rubenpazch/tokens@0.7.1

## 3.0.23

### Patch Changes

- Updated dependencies [929bdd8]
  - @rubenpazch/tokens@0.7.0
  - @rubenpazch/checkbox-input@3.5.11

## 3.0.22

### Patch Changes

- @rubenpazch/checkbox-input@3.5.10

## 3.0.21

### Patch Changes

- @rubenpazch/checkbox-input@3.5.9

## 3.0.20

### Patch Changes

- @rubenpazch/checkbox-input@3.5.8

## 3.0.19

### Patch Changes

- 952f223: Documentación para agentes: JSDoc en todos los componentes y en las props con significado propio (catálogo `docs/catalogo.json`, `COMPONENTES.md` y README de cada paquete). Los componentes obsoletos se marcan con `obsoleto: true` en el catálogo, y las constantes (`DEFAULT_*_LABELS`, `PHONE_COUNTRIES`, `TURNSTILE_SCRIPT`) ya no aparecen como componentes.
- Updated dependencies [952f223]
  - @rubenpazch/checkbox-input@3.5.7

## 3.0.18

### Patch Changes

- Updated dependencies [c608944]
  - @rubenpazch/tokens@0.6.0
  - @rubenpazch/checkbox-input@3.5.6

## 3.0.17

### Patch Changes

- @rubenpazch/checkbox-input@3.5.5

## 3.0.16

### Patch Changes

- @rubenpazch/checkbox-input@3.5.4

## 3.0.15

### Patch Changes

- @rubenpazch/checkbox-input@3.5.3

## 3.0.14

### Patch Changes

- @rubenpazch/checkbox-input@3.5.2

## 3.0.13

### Patch Changes

- @rubenpazch/checkbox-input@3.5.1

## 3.0.12

### Patch Changes

- Updated dependencies [84ab4cf]
  - @rubenpazch/checkbox-input@3.5.0

## 3.0.11

### Patch Changes

- Updated dependencies [53d9644]
  - @rubenpazch/checkbox-input@3.4.0

## 3.0.10

### Patch Changes

- fc7b185: `PrescriptionCard`, `PrescriptionEyeCard`, `PatientDetails` y `PatientSearch` quedan **obsoletos**
  (`@deprecated` y aviso en el catálogo). Son componentes de negocio que solo usa optica (criterio 0010):
  optica mantiene su propia versión, construida con primitivas de la librería. Siguen funcionando igual;
  se quitarán en una versión mayor.

## 3.0.9

### Patch Changes

- Updated dependencies [0564acb]
  - @rubenpazch/checkbox-input@3.3.0

## 3.0.8

### Patch Changes

- @rubenpazch/checkbox-input@3.2.5

## 3.0.7

### Patch Changes

- c735699: - `Select` y `Autocomplete`: `labelAction`, contenido junto a la etiqueta (botón de ayuda, enlace), igual que en `TextInput`.
  - Los paquetes que no exportaban sus tipos ahora los exportan (`ButtonProps`, `DateInputProps`, `AutocompleteOption`, `DrawerProps`…), y `@rubenpazch/ui` los reexporta.
- Updated dependencies [c735699]
  - @rubenpazch/checkbox-input@3.2.4

## 3.0.6

### Patch Changes

- @rubenpazch/checkbox-input@3.2.3

## 3.0.5

### Patch Changes

- @rubenpazch/checkbox-input@3.2.2

## 3.0.4

### Patch Changes

- 1a4b995: Tema por marca: nuevos tokens `--lb-color-primary-subtle`, `-border`, `-accent` y `-strong`, derivados de `--lb-color-primary` con `color-mix` (también en modo oscuro). Los componentes los usan en lugar de `--lb-color-blue-*` para los tonos del color principal, así que basta con redefinir `--lb-color-primary` para cambiar la marca de toda la interfaz. Las variantes `info` siguen en azul.
- Updated dependencies [1a4b995]
  - @rubenpazch/tokens@0.5.0
  - @rubenpazch/checkbox-input@3.2.1

## 3.0.3

### Patch Changes

- Updated dependencies [d0f0768]
  - @rubenpazch/tokens@0.4.0
  - @rubenpazch/checkbox-input@3.2.0

## 3.0.2

### Patch Changes

- c2188cd: Nuevo paquete `@rubenpazch/ui` que reexporta todos los componentes (marcado `"use client"`) e incluye su documentación para personas y agentes de IA (`AGENTS.md`, `docs/COMPONENTES.md`, `docs/catalogo.json`). `@rubenpazch/tokens` agrega `tailwind.css` (puente de los tokens hacia Tailwind 4). Cada paquete trae un README con su uso y sus props, generado por `pnpm catalogo`.
- Updated dependencies [c2188cd]
  - @rubenpazch/checkbox-input@3.1.1
  - @rubenpazch/tokens@0.3.0

## 3.0.1

### Patch Changes

- Updated dependencies
  - @rubenpazch/checkbox-input@3.1.0
  - @rubenpazch/tokens@0.2.0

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
  - @rubenpazch/checkbox-input@3.0.0

## 2.0.0

### Major Changes

- dd69442: new components

### Patch Changes

- Updated dependencies [dd69442]
  - @rubenpazch/checkbox-input@2.0.0
