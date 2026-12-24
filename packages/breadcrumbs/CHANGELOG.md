# @rubenpazch/breadcrumbs

## 0.1.11

### Patch Changes

- ff9e062: Contexto para agentes al día: el catálogo (`docs/COMPONENTES.md` y `catalogo.json`) explica también los tipos que arma la app (`DataTableColumn`, `SidebarItem`, `TreeNode`…), campo por campo, y las funciones y hooks con su firma. La guía `AGENTS.md` nombra todos los componentes vigentes, `reset.css`, los iconos, los obsoletos y cómo buscar en el catálogo.
- Updated dependencies [ff9e062]
  - @rubenpazch/icons@6.10.1
  - @rubenpazch/shared@5.12.1
  - @rubenpazch/tokens@0.7.1

## 0.1.10

### Patch Changes

- Updated dependencies [3a954da]
  - @rubenpazch/icons@6.10.0

## 0.1.9

### Patch Changes

- Updated dependencies [929bdd8]
  - @rubenpazch/tokens@0.7.0
  - @rubenpazch/icons@6.9.1

## 0.1.8

### Patch Changes

- Updated dependencies [5f90d9d]
  - @rubenpazch/icons@6.9.0

## 0.1.7

### Patch Changes

- Updated dependencies [8d23a94]
- Updated dependencies [4cc92b4]
  - @rubenpazch/icons@6.8.0
  - @rubenpazch/shared@5.12.0

## 0.1.6

### Patch Changes

- Updated dependencies [7027f87]
  - @rubenpazch/shared@5.11.0
  - @rubenpazch/icons@6.7.1

## 0.1.5

### Patch Changes

- Updated dependencies [3b2b974]
  - @rubenpazch/icons@6.7.0
  - @rubenpazch/shared@5.10.0

## 0.1.4

### Patch Changes

- Updated dependencies [f18f271]
- Updated dependencies [c608944]
  - @rubenpazch/shared@5.9.0
  - @rubenpazch/tokens@0.6.0
  - @rubenpazch/icons@6.6.6

## 0.1.3

### Patch Changes

- Updated dependencies [7ae3d92]
  - @rubenpazch/shared@5.8.0
  - @rubenpazch/icons@6.6.5

## 0.1.2

### Patch Changes

- Updated dependencies [c06d102]
  - @rubenpazch/shared@5.7.0
  - @rubenpazch/icons@6.6.4

## 0.1.1

### Patch Changes

- Updated dependencies [5f9a2be]
  - @rubenpazch/shared@5.6.0
  - @rubenpazch/icons@6.6.3

## 0.1.0

### Minor Changes

- 9de54f9: Nuevo `Breadcrumbs`: migas de pan sueltas (sin el título h1 de `PageHeader`), pensadas para el `subheader` de `AppShell`. La app arma `items` (el primero es el inicio y el último la página actual, con `aria-current="page"` y nunca enlace); un nivel sin `href` se muestra como texto. Acepta el `Link` del router (`linkComponent`) y no se muestra con un solo nivel.

  En tablet y escritorio (≥ 768 px) se ve la ruta completa. En el teléfono queda en una línea: el inicio como icono (`homeIcon`, por defecto una casa), «…» con los niveles del medio en un menú (Escape, clic fuera o elegir lo cierran), el padre (se corta primero) y la página actual (hasta el 60 % del ancho). `collapse={false}` muestra la ruta completa también en el teléfono. Textos en `es` y `en` (`labels`: `navigation`, `showMore`).

  Traído de optica (fase 2e de su migración): reemplaza su `Breadcrumb` propio; la lógica de la app (de la ruta a los textos, recetas en curso) se queda en optica.

  `@rubenpazch/shared`: sección `breadcrumbs` en los diccionarios `es` y `en` (la usa el paquete nuevo).

### Patch Changes

- Updated dependencies [9de54f9]
  - @rubenpazch/shared@5.5.0
  - @rubenpazch/icons@6.6.2
