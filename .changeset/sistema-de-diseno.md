---
"@rubenpazch/tokens": minor
"@rubenpazch/ui": minor
"@rubenpazch/shared": minor
"@rubenpazch/icons": patch
"@rubenpazch/app-shell": patch
"@rubenpazch/auth-gate": patch
"@rubenpazch/autocomplete": patch
"@rubenpazch/avatar": patch
"@rubenpazch/badge": patch
"@rubenpazch/bottom-navigation": patch
"@rubenpazch/breadcrumbs": patch
"@rubenpazch/button": patch
"@rubenpazch/card": patch
"@rubenpazch/checkbox-input": patch
"@rubenpazch/chip": patch
"@rubenpazch/collapsible": patch
"@rubenpazch/date-input": patch
"@rubenpazch/date-picker": patch
"@rubenpazch/date-range-picker": patch
"@rubenpazch/description-list": patch
"@rubenpazch/draggable-list": patch
"@rubenpazch/drawer": patch
"@rubenpazch/file-upload": patch
"@rubenpazch/form-field": patch
"@rubenpazch/icon-button": patch
"@rubenpazch/identification-input": patch
"@rubenpazch/image-upload": patch
"@rubenpazch/image-viewer": patch
"@rubenpazch/info-row": patch
"@rubenpazch/list": patch
"@rubenpazch/loading-spinner": patch
"@rubenpazch/menu": patch
"@rubenpazch/modal": patch
"@rubenpazch/money-input": patch
"@rubenpazch/month-navigator": patch
"@rubenpazch/numeric-picker": patch
"@rubenpazch/numeric-up-picker": patch
"@rubenpazch/overlay-loader": patch
"@rubenpazch/page-header": patch
"@rubenpazch/pagination": patch
"@rubenpazch/pin-input": patch
"@rubenpazch/progress-bar": patch
"@rubenpazch/radio-button": patch
"@rubenpazch/segmented-control": patch
"@rubenpazch/select": patch
"@rubenpazch/sidebar": patch
"@rubenpazch/sidebar-user": patch
"@rubenpazch/stepper": patch
"@rubenpazch/switch": patch
"@rubenpazch/tabs": patch
"@rubenpazch/text": patch
"@rubenpazch/text-input": patch
"@rubenpazch/textarea": patch
"@rubenpazch/toast": patch
"@rubenpazch/tooltip": patch
"@rubenpazch/tree-view": patch
"@rubenpazch/user-card": patch
---

Sistema de diseño: todos los componentes usan solo tokens, y `docs/SISTEMA-DE-DISENO.md` dice cuál va en cada caso.

- Tokens nuevos: `--lb-font-size-2xs`, un `--lb-line-height-*` por tamaño, medios pasos de espacio (`0-5`, `1-5`, `2-5`), `--lb-duration-*`, `--lb-ease`, `--lb-z-*`, `--lb-focus-ring*` y `--lb-opacity-disabled`.
- **Cambia cómo se ve:** `h1`…`h6` con `base.css` (y `--lb-font-size-h1`…`h6`) miden lo mismo que `<Heading level>`: un paso menos, en semibold. El título de `PageHeader` pasa a semibold.
- **Cambia cómo se ve:** los campos comparten un solo halo de foco, lo deshabilitado una sola opacidad, y `Button` `contained` y los paneles flotantes usan las sombras de la librería.
- `DateInput` y `DatePicker`: a pantalla completa en el celular, los días y el título usaban un token que no existía; ahora miden 16 px.
- `@rubenpazch/shared` ya no agrega a cada app sus variables antiguas (`--bs-*`, `--primary`, `--white`…). Quien las use puede importar `@rubenpazch/shared/styles`.

**Una ficha por componente.** El paquete trae `docs/llms.txt` (índice corto) y `docs/componentes/<Nombre>.md`
(cuándo usarlo, ejemplo, props y tipos). Se publican también en <https://ui.lbyte.pe/llms.txt>, y cada página
del Storybook dice cuándo usar el componente y si está obsoleto. `AGENTS.md` trae el bloque para copiar en el
`CLAUDE.md` de cada app.
