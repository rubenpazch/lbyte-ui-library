# @rubenpazch/text

## 1.1.2

### Patch Changes

- ff9e062: Contexto para agentes al día: el catálogo (`docs/COMPONENTES.md` y `catalogo.json`) explica también los tipos que arma la app (`DataTableColumn`, `SidebarItem`, `TreeNode`…), campo por campo, y las funciones y hooks con su firma. La guía `AGENTS.md` nombra todos los componentes vigentes, `reset.css`, los iconos, los obsoletos y cómo buscar en el catálogo.
- Updated dependencies [ff9e062]
  - @rubenpazch/shared@5.12.1
  - @rubenpazch/tokens@0.7.1

## 1.1.1

### Patch Changes

- Updated dependencies [929bdd8]
  - @rubenpazch/tokens@0.7.0

## 1.1.0

### Minor Changes

- 5f90d9d: Texto sin clases: `Text` (párrafos, rótulos y montos) y `Heading` (h1…h6) con tamaño (también por punto de quiebre), peso, color según su papel (`muted`, `danger`, `link`, `onColor`…), mayúsculas de rótulo, truncado, `lineClamp`, cortes de línea, cifras alineadas y monoespaciada; sin márgenes. El interlineado de cada tamaño es el de Tailwind, para que una app que migra no cambie de altura. `VisuallyHidden` para texto que solo leen los lectores de pantalla. En la maquetación, `Divider`: línea separadora horizontal o vertical, con espacio a los lados y discontinua. Ícono nuevo: `SadFaceIcon` (página no encontrada).
