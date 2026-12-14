# @rubenpazch/time-input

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
