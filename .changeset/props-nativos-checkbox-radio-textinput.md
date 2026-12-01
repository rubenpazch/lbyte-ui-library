---
"@rubenpazch/text-input": minor
"@rubenpazch/checkbox-input": minor
"@rubenpazch/radio-button": minor
"@rubenpazch/icon-button": patch
"@rubenpazch/ui": minor
---

Traído de optica (fase 2c de su migración):

- `CheckboxInput` y `RadioButton` pasan al `<input>` los atributos nativos (`aria-label`, `aria-*`, `data-*`, `autoFocus`, `form`…). Sirve para nombrar una casilla distinto de su texto visible («Usar la nota» → «Usar la nota para la esfera del ojo derecho») y para encontrarla en pruebas. Sus props propios (`id`, `name`, `checked`, `onChange`, la descripción y el error) siguen ganando.
- `TextInput` respeta el `data-testid` que le pasas; sin él sigue siendo `input-field`.
- `TextInput` acepta `type="search"`: el campo es un cuadro de búsqueda (`searchbox`) para los lectores de pantalla.
- `IconButton` solo con icono aplica su `type` (por defecto `button`). Antes no lo ponía y, dentro de un formulario, lo enviaba.
