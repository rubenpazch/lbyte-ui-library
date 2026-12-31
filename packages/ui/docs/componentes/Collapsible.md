<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# Collapsible

Sección plegable (`<details>`): deja lo opcional oculto para que un formulario o una página
sean cortos en el celular. Funciona sin JavaScript y con teclado.

```tsx
import { Collapsible } from "@rubenpazch/ui";
```

- **Usar cuando:** Campos opcionales o avanzados de un formulario ("Más opciones"), detalles que no todos necesitan ver.
- **Evitar cuando:** Secciones del mismo nivel entre las que se elige una: usa Tabs. Información que no debe ocultarse: muéstrala directamente.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/presentación-collapsible--docs>

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<Collapsible title="Datos opcionales">{contenido}</Collapsible>
```

## Props

| Prop           | Tipo                      | Req. | Por defecto | Descripción                                                         |
| -------------- | ------------------------- | ---- | ----------- | ------------------------------------------------------------------- |
| `children`     | `ReactNode`               | sí   |             | Contenido plegable.                                                 |
| `title`        | `ReactNode`               | sí   |             | Texto del encabezado que abre y cierra la sección ("Más opciones"). |
| `className`    | `string`                  |      |             | Clase extra para márgenes o posición.                               |
| `defaultOpen`  | `boolean`                 |      | `false`     | Abierta al montar (por defecto cerrada).                            |
| `onOpenChange` | `(open: boolean) => void` |      |             | Se llama al abrir o cerrar.                                         |
