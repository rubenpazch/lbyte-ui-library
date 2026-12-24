# @rubenpazch/time-input

## 0.1.6

### Patch Changes

- Updated dependencies [ff9e062]
  - @rubenpazch/autocomplete@5.6.6
  - @rubenpazch/shared@5.12.1
  - @rubenpazch/tokens@0.7.1

## 0.1.5

### Patch Changes

- Updated dependencies [929bdd8]
  - @rubenpazch/tokens@0.7.0
  - @rubenpazch/autocomplete@5.6.4

## 0.1.4

### Patch Changes

- Updated dependencies [8d23a94]
  - @rubenpazch/shared@5.12.0
  - @rubenpazch/autocomplete@5.6.2

## 0.1.3

### Patch Changes

- Updated dependencies [7027f87]
  - @rubenpazch/shared@5.11.0
  - @rubenpazch/autocomplete@5.6.1

## 0.1.2

### Patch Changes

- 82b9155: Autocomplete: la lista se ve completa dentro de un Modal, un Drawer, una tabla o cualquier contenedor con desplazamiento, y queda sobre barras fijas y otros elementos. Se abre hacia el lado donde cabe, sigue a su campo al desplazar y se cierra si el campo deja de verse. Con muchas opciones se desplaza con el mouse (antes solo con el teclado), y Escape cierra la lista sin cerrar la ventana que la contiene. TimeInput e IdentificationInput ya no llevan adentro una copia propia de Autocomplete.
- Updated dependencies [82b9155]
  - @rubenpazch/autocomplete@5.6.0

## 0.1.1

### Patch Changes

- Updated dependencies [3b2b974]
  - @rubenpazch/shared@5.10.0
  - @rubenpazch/autocomplete@5.5.2

## 0.1.0

### Minor Changes

- c608944: TimeInput nuevo: hora "HH:MM" con lista desplegable de horas cada `step` minutos (15 por defecto, entre `min` y `max`) que se filtra mientras se escribe ("8" → 08:00, 08:15…; "83" → 08:30…). Se escribe libre y al salir queda normalizada ("830" → "08:30"); acepta valores que no son hora (`extraOptions`, como "Several"). Tamaños sm, md y lg, y `aria-label` para usarlo en una celda. También exporta `normalizeTime`.

### Patch Changes

- Updated dependencies [f18f271]
- Updated dependencies [c608944]
  - @rubenpazch/shared@5.9.0
  - @rubenpazch/tokens@0.6.0
  - @rubenpazch/autocomplete@5.5.0
