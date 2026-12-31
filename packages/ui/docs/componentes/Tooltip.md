<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# Tooltip

Texto de ayuda al pasar el mouse o enfocar con el teclado; se cierra con Escape. Se asocia al
elemento con aria-describedby. No pongas acciones dentro: usa Menu o Modal.

```tsx
import { Tooltip } from "@rubenpazch/ui";
```

- **Usar cuando:** Explicar un botón de solo icono o un dato abreviado.
- **Evitar cuando:** Información importante o acciones: muéstrala en la página o usa Menu/Modal. En móvil no hay hover: no ocultes ahí lo esencial.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/presentación-tooltip--docs>

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<Tooltip content="Incluye el IGV">
  <span>S/ 118.00</span>
</Tooltip>
```

## Props

| Prop        | Tipo                                                          | Req. | Por defecto | Descripción                                                                              |
| ----------- | ------------------------------------------------------------- | ---- | ----------- | ---------------------------------------------------------------------------------------- |
| `children`  | `ReactElement<unknown, string \| JSXElementConstructor<any>>` | sí   |             | Elemento que lo dispara (un botón, un icono con foco). Debe aceptar ref y eventos.       |
| `content`   | `ReactNode`                                                   | sí   |             | Texto del tooltip (breve, sin elementos interactivos).                                   |
| `delay`     | `number`                                                      |      | `300`       | Espera en ms antes de mostrarse al pasar el mouse (por defecto 300).                     |
| `placement` | `"top" \| "bottom" \| "left" \| "right"`                      |      | `top`       | Posición: top (por defecto), bottom, left o right. Si ahí no cabe, pasa al lado opuesto. |
| `tone`      | `"default" \| "warning"`                                      |      | `default`   | default (oscuro) o warning (color de advertencia, para lo que aún falta o no cuadra).    |
