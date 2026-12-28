# InfoRow

Generated component package.

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Fila de dato con icono, etiqueta y valor (variantes de color, tamaños, acción opcional).

- **Usar cuando:** Vistas de detalle de un registro (contacto, dirección, datos del documento).
- **Evitar cuando:** Tablas con muchas filas comparables.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/info-row
```

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<InfoRow icon={<UserIcon />} label="Cliente" value="Ana Quispe" />
```

## InfoRow

Fila de dato con icono, etiqueta y valor, para vistas de detalle (ficha de un paciente,
de un pedido). Con `action` muestra un enlace o botón a la derecha.

| Prop                     | Tipo                                                                                    | Req. | Por defecto | Descripción                                                                                                                                                                 |
| ------------------------ | --------------------------------------------------------------------------------------- | ---- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `icon`                   | `ReactNode`                                                                             | sí   |             | Icono del dato (de @rubenpazch /icons).                                                                                                                                     |
| `label`                  | `string`                                                                                | sí   |             |                                                                                                                                                                             |
| `value`                  | `string`                                                                                | sí   |             | Valor que se muestra.                                                                                                                                                       |
| `action`                 | `ReactNode`                                                                             |      |             | Elemento accionable a la derecha: enlace, Button o IconButton.                                                                                                              |
| `className`              | `string`                                                                                |      | ``          |                                                                                                                                                                             |
| `compactVerticalPadding` | `boolean`                                                                               |      | `false`     | Reduce el relleno vertical y conserva el horizontal (filas densas). En `layout="horizontal"` se aplica siempre.                                                             |
| `hideIcon`               | `boolean`                                                                               |      | `false`     | Oculta el icono (p. ej. en pantallas chicas).                                                                                                                               |
| `hideLabel`              | `boolean`                                                                               |      | `false`     | Oculta la etiqueta y deja solo el valor (p. ej. en celular).                                                                                                                |
| `layout`                 | `"vertical" \| "horizontal" \| "inline" \| "compact"`                                   |      | `vertical`  | Disposición: vertical (icono y texto apilados, por defecto), horizontal (todo en una línea), inline (una línea con poco espacio) o compact (mínimo espacio, listas densas). |
| `size`                   | `"xs" \| "sm" \| "md" \| "lg" \| "responsive"`                                          |      | `md`        | Tamaño: xs, sm, md (por defecto), lg o responsive (chico en celular, md desde 768 px).                                                                                      |
| `variant`                | `"default" \| "blue" \| "yellow" \| "purple" \| "green" \| "red" \| "indigo" \| "gray"` |      | `default`   | Color de fondo: default (sin fondo), blue, yellow, purple, green, red, indigo o gray. En óptica: blue = visión lejana, yellow = cercana, purple = ambas.                    |

<!-- catalogo:fin -->
