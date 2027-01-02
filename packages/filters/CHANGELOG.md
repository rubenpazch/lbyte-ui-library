# @rubenpazch/filters

## 0.2.16

### Patch Changes

- Updated dependencies [11df3e0]
  - @rubenpazch/shared@5.17.0
  - @rubenpazch/button@6.2.25
  - @rubenpazch/chip@4.1.19
  - @rubenpazch/drawer@4.6.4
  - @rubenpazch/icons@7.1.2

## 0.2.15

### Patch Changes

- Updated dependencies [2aa25d0]
  - @rubenpazch/icons@7.1.1
  - @rubenpazch/tokens@0.10.1
  - @rubenpazch/chip@4.1.18
  - @rubenpazch/drawer@4.6.3
  - @rubenpazch/button@6.2.24

## 0.2.14

### Patch Changes

- Updated dependencies [c90b109]
- Updated dependencies [4f1b36c]
  - @rubenpazch/icons@7.1.0
  - @rubenpazch/chip@4.1.17
  - @rubenpazch/button@6.2.23
  - @rubenpazch/drawer@4.6.2
  - @rubenpazch/tokens@0.10.0
  - @rubenpazch/shared@5.16.0

## 0.2.13

### Patch Changes

- Updated dependencies [5dc03a7]
  - @rubenpazch/tokens@0.9.0
  - @rubenpazch/shared@5.15.0
  - @rubenpazch/button@6.2.22
  - @rubenpazch/chip@4.1.16
  - @rubenpazch/drawer@4.6.1
  - @rubenpazch/icons@7.0.1

## 0.2.12

### Patch Changes

- Updated dependencies [88f75a6]
  - @rubenpazch/button@6.2.21

## 0.2.11

### Patch Changes

- be44d1d: Instalación más ligera, `open` en todos los diálogos y menos movimiento para quien lo pide.

  - **Retirado `MaterialIcon`** y sus fuentes: ninguna app lo usaba y cada instalación descargaba 16 MB. Usa los iconos SVG.
  - **`open`** también en `Drawer`, `ConfirmationDialog` y `OverlayLoader`, como en `Modal`. `isOpen` y `visible` siguen funcionando.
  - **Movimiento reducido**: los componentes que se desplazan, rebotan o giran respetan `prefers-reduced-motion`.

- Updated dependencies [be44d1d]
  - @rubenpazch/icons@7.0.0
  - @rubenpazch/shared@5.14.0
  - @rubenpazch/drawer@4.6.0
  - @rubenpazch/button@6.2.20
  - @rubenpazch/chip@4.1.15

## 0.2.10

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
  - @rubenpazch/button@6.2.19
  - @rubenpazch/chip@4.1.14
  - @rubenpazch/drawer@4.5.11
  - @rubenpazch/icons@6.10.2
  - @rubenpazch/shared@5.13.0
  - @rubenpazch/tokens@0.8.0

## 0.2.9

### Patch Changes

- Updated dependencies [ff9e062]
  - @rubenpazch/icons@6.10.1
  - @rubenpazch/shared@5.12.1
  - @rubenpazch/tokens@0.7.1
  - @rubenpazch/chip@4.1.13
  - @rubenpazch/drawer@4.5.10
  - @rubenpazch/button@6.2.18

## 0.2.8

### Patch Changes

- Updated dependencies [3a954da]
  - @rubenpazch/icons@6.10.0
  - @rubenpazch/chip@4.1.12
  - @rubenpazch/drawer@4.5.9

## 0.2.7

### Patch Changes

- Updated dependencies [929bdd8]
  - @rubenpazch/tokens@0.7.0
  - @rubenpazch/icons@6.9.1
  - @rubenpazch/button@6.2.17
  - @rubenpazch/chip@4.1.11
  - @rubenpazch/drawer@4.5.8

## 0.2.6

### Patch Changes

- Updated dependencies [5f90d9d]
  - @rubenpazch/icons@6.9.0
  - @rubenpazch/chip@4.1.10
  - @rubenpazch/drawer@4.5.7

## 0.2.5

### Patch Changes

- Updated dependencies [8d23a94]
- Updated dependencies [4cc92b4]
  - @rubenpazch/icons@6.8.0
  - @rubenpazch/shared@5.12.0
  - @rubenpazch/chip@4.1.9
  - @rubenpazch/drawer@4.5.6
  - @rubenpazch/button@6.2.16

## 0.2.4

### Patch Changes

- Updated dependencies [7027f87]
  - @rubenpazch/shared@5.11.0
  - @rubenpazch/drawer@4.5.5
  - @rubenpazch/button@6.2.15
  - @rubenpazch/chip@4.1.8
  - @rubenpazch/icons@6.7.1

## 0.2.3

### Patch Changes

- Updated dependencies [3b2b974]
  - @rubenpazch/icons@6.7.0
  - @rubenpazch/shared@5.10.0
  - @rubenpazch/chip@4.1.7
  - @rubenpazch/drawer@4.5.4
  - @rubenpazch/button@6.2.14

## 0.2.2

### Patch Changes

- Updated dependencies [952f223]
  - @rubenpazch/button@6.2.13
  - @rubenpazch/chip@4.1.6
  - @rubenpazch/drawer@4.5.3

## 0.2.1

### Patch Changes

- Updated dependencies [f18f271]
- Updated dependencies [c608944]
  - @rubenpazch/shared@5.9.0
  - @rubenpazch/tokens@0.6.0
  - @rubenpazch/button@6.2.12
  - @rubenpazch/chip@4.1.5
  - @rubenpazch/drawer@4.5.2
  - @rubenpazch/icons@6.6.6

## 0.2.0

### Minor Changes

- 7ae3d92: DensityToggle (nuevo): Cómoda | Compacta con icono y texto, la opción activa resaltada, para la densidad de una tabla (compacta = DataTable `dense` + `nowrap`). Filters: `trailing` pone controles al final de la misma fila, a la derecha. Select: misma separación entre etiqueta y campo que TextInput, para que queden alineados en una fila.

### Patch Changes

- Updated dependencies [7ae3d92]
  - @rubenpazch/shared@5.8.0
  - @rubenpazch/button@6.2.11
  - @rubenpazch/chip@4.1.4
  - @rubenpazch/drawer@4.5.1
  - @rubenpazch/icons@6.6.5

## 0.1.2

### Patch Changes

- Updated dependencies [7a0bac3]
  - @rubenpazch/drawer@4.5.0

## 0.1.1

### Patch Changes

- a8e319d: Filters: el cajón es un poco más ancho (`md`) y su pie baja «Listo» de línea si no cabe, para que no se salga del borde junto a «Quitar todos los filtros».

## 0.1.0

### Minor Changes

- c06d102: Filters nuevo (`@rubenpazch/filters`): los campos de los filtros van en un cajón que se abre desde la derecha con el botón «Filtros (n)», y la vista solo muestra los filtros aplicados como chips que se quitan uno por uno y «Quitar todos los filtros». `leading` deja a la vista la búsqueda o el agrupar; el cajón puede ser controlado (`open`, `onOpenChange`) para guardarlo en la URL. Textos nuevos `filters` en es y en.

### Patch Changes

- Updated dependencies [c06d102]
  - @rubenpazch/shared@5.7.0
  - @rubenpazch/button@6.2.10
  - @rubenpazch/chip@4.1.3
  - @rubenpazch/drawer@4.4.4
  - @rubenpazch/icons@6.6.4
