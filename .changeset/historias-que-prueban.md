---
"@rubenpazch/icons": minor
"@rubenpazch/icon-button": minor
"@rubenpazch/chip": patch
"@rubenpazch/phone-input": patch
"@rubenpazch/avatar": patch
"@rubenpazch/button": patch
"@rubenpazch/drawer": patch
"@rubenpazch/pagination": patch
"@rubenpazch/tabs": patch
"@rubenpazch/overlay-loader": patch
"@rubenpazch/text-input": patch
"@rubenpazch/tokens": minor
"@rubenpazch/sidebar": patch
"@rubenpazch/app-shell": patch
"@rubenpazch/ui": minor
---

- Todos los iconos aceptan `title`; sin él son decorativos (`aria-hidden`).
- `IconButton` solo con icono usa el texto de `tooltip` como nombre accesible si no hay `aria-label`.
- `Chip` que se pulsa y se quita: dos botones hermanos, no uno dentro de otro.
- `PhoneInput`: `onBlur` y `onFocus` también en el selector de país.
- Descripciones de props e iconos en castellano.
- `data-theme="light"` en un contenedor lo deja claro también dentro de una app en oscuro.
- `Sidebar` y `AppShell`: con rutas `#/`, "Inicio" ya no queda marcado en todas las pantallas; en `AppShell`, "Más" se marca cuando la pantalla no está en la barra inferior.
- `AppShell`: recetas para Next.js y React Router en su README, y una historia por caso.
