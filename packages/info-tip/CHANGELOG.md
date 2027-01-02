# @rubenpazch/info-tip

## 1.1.12

### Patch Changes

- Updated dependencies [11df3e0]
  - @rubenpazch/shared@5.17.0
  - @rubenpazch/icons@7.1.2
  - @rubenpazch/tooltip@0.3.9

## 1.1.11

### Patch Changes

- Updated dependencies [2aa25d0]
  - @rubenpazch/icons@7.1.1
  - @rubenpazch/tokens@0.10.1
  - @rubenpazch/tooltip@0.3.8

## 1.1.10

### Patch Changes

- Updated dependencies [c90b109]
- Updated dependencies [4f1b36c]
  - @rubenpazch/icons@7.1.0
  - @rubenpazch/tokens@0.10.0
  - @rubenpazch/shared@5.16.0
  - @rubenpazch/tooltip@0.3.7

## 1.1.9

### Patch Changes

- Updated dependencies [5dc03a7]
  - @rubenpazch/tokens@0.9.0
  - @rubenpazch/shared@5.15.0
  - @rubenpazch/tooltip@0.3.6
  - @rubenpazch/icons@7.0.1

## 1.1.8

### Patch Changes

- Updated dependencies [be44d1d]
  - @rubenpazch/icons@7.0.0
  - @rubenpazch/shared@5.14.0
  - @rubenpazch/tooltip@0.3.5

## 1.1.7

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
  - @rubenpazch/tooltip@0.3.4

## 1.1.6

### Patch Changes

- Updated dependencies [ff9e062]
  - @rubenpazch/icons@6.10.1
  - @rubenpazch/shared@5.12.1
  - @rubenpazch/tokens@0.7.1
  - @rubenpazch/tooltip@0.3.3

## 1.1.5

### Patch Changes

- Updated dependencies [3a954da]
  - @rubenpazch/icons@6.10.0

## 1.1.4

### Patch Changes

- Updated dependencies [929bdd8]
  - @rubenpazch/tokens@0.7.0
  - @rubenpazch/icons@6.9.1
  - @rubenpazch/tooltip@0.3.2

## 1.1.3

### Patch Changes

- Updated dependencies [5f90d9d]
  - @rubenpazch/icons@6.9.0

## 1.1.2

### Patch Changes

- Updated dependencies [8d23a94]
- Updated dependencies [4cc92b4]
  - @rubenpazch/icons@6.8.0
  - @rubenpazch/shared@5.12.0
  - @rubenpazch/tooltip@0.3.1

## 1.1.1

### Patch Changes

- 7027f87: DateInput, DatePicker (y con ellos DateRangePicker), Tooltip, InfoTip y la ayuda de IconButton se ven completos dentro de un Modal, un Drawer o cualquier contenedor que recorta, y junto a los bordes de la pantalla: pasan al lado donde caben. Escape cierra una capa a la vez: primero el calendario, después la ventana que lo contiene. `@rubenpazch/shared` trae `useFloatingPanel`, para colocar un panel junto a su elemento y por encima de todo. Los paquetes que llevaban adentro una copia de IconButton, Button o Tooltip ahora usan la publicada.
- Updated dependencies [7027f87]
  - @rubenpazch/shared@5.11.0
  - @rubenpazch/tooltip@0.3.0
  - @rubenpazch/icons@6.7.1

## 1.1.0

### Minor Changes

- 3b2b974: Mejoras pedidas desde Gate 1:

  - **Nuevos** `TreeView` (árbol con líneas guía y acciones por nodo), `CodeParts` (un código con cada parte en su color) e `InfoTip` (icono ⓘ o ⚠ con su explicación en un tooltip), traídos de gate1-ui.
  - **Iconos:** `ArrowLeftIcon` y `ArrowRightIcon` estaban cambiados; ahora cada uno apunta a donde dice su nombre. Si una app los usaba al revés para compensar, debe intercambiarlos. Nuevo `UtensilsIcon` (restaurantes y comidas).
  - **Autocomplete:** la lista se desplaza solo cuando la opción se marca con el teclado (con el mouse, desplazarla bajo el puntero hacía que el clic cayera en otra opción), y presionar una opción ya no le quita el foco al campo: un clic lento la elige igual. Arregla también `TimeInput`.
  - **Select:** acepta `aria-label`, para usarlo sin etiqueta visible en una fila o una celda.
  - **Tooltip:** `tone="warning"` y el texto largo se ajusta aunque el tooltip esté dentro de algo que no corta líneas.

### Patch Changes

- Updated dependencies [3b2b974]
  - @rubenpazch/icons@6.7.0
  - @rubenpazch/tooltip@0.2.0
  - @rubenpazch/shared@5.10.0
