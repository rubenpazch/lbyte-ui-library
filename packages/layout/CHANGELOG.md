# @rubenpazch/layout

## 0.2.2

### Patch Changes

- Updated dependencies [ff9e062]
  - @rubenpazch/shared@5.12.1
  - @rubenpazch/tokens@0.7.1

## 0.2.1

### Patch Changes

- Updated dependencies [929bdd8]
  - @rubenpazch/tokens@0.7.0

## 0.2.0

### Minor Changes

- 5f90d9d: Texto sin clases: `Text` (párrafos, rótulos y montos) y `Heading` (h1…h6) con tamaño (también por punto de quiebre), peso, color según su papel (`muted`, `danger`, `link`, `onColor`…), mayúsculas de rótulo, truncado, `lineClamp`, cortes de línea, cifras alineadas y monoespaciada; sin márgenes. El interlineado de cada tamaño es el de Tailwind, para que una app que migra no cambie de altura. `VisuallyHidden` para texto que solo leen los lectores de pantalla. En la maquetación, `Divider`: línea separadora horizontal o vertical, con espacio a los lados y discontinua. Ícono nuevo: `SadFaceIcon` (página no encontrada).

## 0.1.9

### Patch Changes

- Updated dependencies [8d23a94]
  - @rubenpazch/shared@5.12.0

## 0.1.8

### Patch Changes

- Updated dependencies [7027f87]
  - @rubenpazch/shared@5.11.0

## 0.1.7

### Patch Changes

- Updated dependencies [3b2b974]
  - @rubenpazch/shared@5.10.0

## 0.1.6

### Patch Changes

- Updated dependencies [f18f271]
- Updated dependencies [c608944]
  - @rubenpazch/shared@5.9.0
  - @rubenpazch/tokens@0.6.0

## 0.1.5

### Patch Changes

- Updated dependencies [7ae3d92]
  - @rubenpazch/shared@5.8.0

## 0.1.4

### Patch Changes

- Updated dependencies [c06d102]
  - @rubenpazch/shared@5.7.0

## 0.1.3

### Patch Changes

- Updated dependencies [5f9a2be]
  - @rubenpazch/shared@5.6.0

## 0.1.2

### Patch Changes

- Updated dependencies [9de54f9]
  - @rubenpazch/shared@5.5.0

## 0.1.1

### Patch Changes

- Updated dependencies [53d9644]
  - @rubenpazch/shared@5.4.0

## 0.1.0

### Minor Changes

- 828856b: Nuevo paquete de maquetación sin CSS: `Flex`, `Stack`, `Inline`, `Center`, `Grid`/`GridItem`,
  `Container` y `Spacer`. Se configuran solo con props (`direction`, `gap`, `align`, `justify`,
  `wrap`, `columns`, `span`, `padding`, `hide`…) y todas aceptan valores por punto de quiebre
  (`{ base, sm, md, lg, xl }`). Nueva categoría del catálogo: `maquetacion`.
