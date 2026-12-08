---
"@rubenpazch/time-input": minor
"@rubenpazch/ui": minor
---

TimeInput nuevo: hora "HH:MM" con lista desplegable de horas cada `step` minutos (15 por defecto, entre `min` y `max`) que se filtra mientras se escribe ("8" → 08:00, 08:15…; "83" → 08:30…). Se escribe libre y al salir queda normalizada ("830" → "08:30"); acepta valores que no son hora (`extraOptions`, como "Several"). Tamaños sm, md y lg, y `aria-label` para usarlo en una celda. También exporta `normalizeTime`.
