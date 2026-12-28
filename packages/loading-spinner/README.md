# LoadingSpinner

Generated component package.

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Indicador de carga circular con tamaños y colores.

- **Usar cuando:** Esperas cortas dentro de un botón, tarjeta o sección.
- **Evitar cuando:** Bloquear toda la pantalla: usa OverlayLoader.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/loading-spinner
```

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<LoadingSpinner message="Cargando clientes" />
```

## LoadingSpinner

Indicador de carga (spinner, puntos, pulso o anillo) con mensaje opcional. Centrado por
defecto; con `inline` va dentro de un botón o de un texto.

| Prop        | Tipo                                       | Req. | Por defecto | Descripción                                                                                                                                                              |
| ----------- | ------------------------------------------ | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `className` | `string`                                   |      | ``          |                                                                                                                                                                          |
| `color`     | `"primary" \| "gray" \| "white" \| "blue"` |      | `primary`   | primary (por defecto): color de la marca (--lb-color-primary). gray: neutro. white: sobre fondos de color. "blue" es el nombre antiguo de "primary" (sigue funcionando). |
| `inline`    | `boolean`                                  |      | `false`     | Sin centrado ni márgenes, para usarlo en línea (dentro de un botón o un campo).                                                                                          |
| `message`   | `string`                                   |      |             | Texto bajo el indicador ("Cargando pacientes…").                                                                                                                         |
| `size`      | `"sm" \| "md" \| "lg"`                     |      | `md`        | Tamaño: sm, md (por defecto) o lg.                                                                                                                                       |
| `variant`   | `"spinner" \| "dots" \| "pulse" \| "ring"` |      | `spinner`   | Forma: spinner (círculo, por defecto), dots (tres puntos), pulse (círculo que late) o ring (anillo).                                                                     |

<!-- catalogo:fin -->
