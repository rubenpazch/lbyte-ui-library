---
"@rubenpazch/icons": patch
"@rubenpazch/tokens": patch
"@rubenpazch/toast": patch
"@rubenpazch/ui": patch
---

La librería deja de mencionar Tailwind: guías, ejemplos y Storybook usan solo los tokens `var(--lb-*)`. Los iconos ya no llevan clases de tamaño (`w-5 h-5`); miden lo mismo por su `width` y `height`. `tailwind.css` queda como obsoleto para las apps que aún lo importan.
