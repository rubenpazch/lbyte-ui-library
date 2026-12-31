# @rubenpazch/tokens

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Tokens de diseño (colores, tipografía, espacios, radios, sombras) como variables CSS --lb-*, estilos base y puente para Tailwind 4.

- **Usar cuando:** Siempre: importar tokens.css una vez por app; usar var(--lb-_) o las clases de Tailwind lb-_.
- **Evitar cuando:** No escribir colores en hexadecimal en las apps.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/tokens
```

**Otras exportaciones de `@rubenpazch/tokens`**

- `cssVar(name: string): string`: Reference a CSS custom property by token name, e.g. cssVar("color-primary").
- `fontFamily`: Familias de letra (`sans`, `mono`).
- `fontSize`: Tamaños de letra.
- `fontWeight`: Pesos de letra.
- `lineHeight`: Interlineados: uno por tamaño (`fontSize.sm` va con `lineHeight.sm`) y cuatro para cambiarlo a propósito.
- `letterSpacing`: Espacio entre letras.
- `color`: Colores como valores fijos (tema claro): no cambian con el tema oscuro ni con la marca; en CSS usa `var(--lb-color-*)`.
- `space`: Escala de espacios.
- `radius`: Radios de borde.
- `controlHeight`: Altura de los campos de formulario por tamaño (borde incluido): iguales entre componentes
- `shadow`: Sombras.
- `duration`: Duración de las transiciones: `fast` (color), `base` (campos y botones), `slow` (algo que se mueve) y `slower` (un panel que entra).
- `ease`: Curva de todas las transiciones.
- `zIndex`: Capas (`z-index`), de abajo hacia arriba.
- `opacity`: Opacidad por estado.
- `tokens`: Todos los tokens en un solo objeto.

**Tipos de `@rubenpazch/tokens`**

- `Tokens` = `typeof tokens`

<!-- catalogo:fin -->
