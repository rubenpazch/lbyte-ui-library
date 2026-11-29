---
"@rubenpazch/info-row": minor
"@rubenpazch/select": minor
"@rubenpazch/pagination": minor
"@rubenpazch/ui": minor
---

Mejoras traídas de optica, compatibles con el uso actual:

- **InfoRow**: `size="responsive"` (chico en el celular, `md` desde 768 px) y
  `compactVerticalPadding`. El layout `horizontal` ahora usa siempre el relleno vertical reducido.
- **Select**: `warning` (aviso que no bloquea; se oculta si hay `error`), `onBlur` y `onFocus`.
- **Pagination**: resumen con `totalCount` ("230 en total", o "Mostrando 51–100 de 230" con
  `pageSize`), `compactOnMobile` (en < 640 px solo anterior/siguiente y "3 / 10") y
  `hideWhenSinglePage`. Textos en `labels` (`summaryRange`, `summaryTotal`, `mobilePage`).
