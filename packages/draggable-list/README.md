# DraggableList

Generated component package.

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Lista reordenable arrastrando (también con teclado), basada en dnd-kit.

- **Usar cuando:** Que el usuario defina el orden de elementos (prioridades, orden de servicios o menús).
- **Evitar cuando:** Listas de solo lectura: usa una lista normal.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/draggable-list
```

## DraggableList

| Prop            | Tipo                                                | Req. | Por defecto | Descripción                                                                                                                                                        |
| --------------- | --------------------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `getItemId`     | `(item: T) => string \| number`                     | sí   |             |                                                                                                                                                                    |
| `items`         | `T[]`                                               | sí   |             |                                                                                                                                                                    |
| `onReorder`     | `(newItems: T[]) => void`                           | sí   |             |                                                                                                                                                                    |
| `renderItem`    | `(item: T) => ReactNode`                            | sí   |             |                                                                                                                                                                    |
| `className`     | `string`                                            |      | ``          |                                                                                                                                                                    |
| `gap`           | `"sm" \| "md" \| "lg"`                              |      | `md`        |                                                                                                                                                                    |
| `getItemLabel`  | `(item: T) => string`                               |      |             | Con `handle`: el nombre de cada elemento, para el de su asa ("Mover «Visita a Pisac»").                                                                            |
| `handle`        | `boolean`                                           |      | `false`     | Asa para arrastrar al inicio de cada elemento: solo ella lo mueve (con el ratón, o con Espacio y las flechas). Úsala cuando los elementos tienen campos o botones. |
| `itemClassName` | `string`                                            |      | ``          |                                                                                                                                                                    |
| `labels`        | `Partial<{ handle: string; handleNamed: string; }>` |      |             | Textos de la interfaz; por defecto, los del idioma activo (`UiLocaleProvider`).                                                                                    |
| `size`          | `"sm" \| "md" \| "lg"`                              |      | `md`        |                                                                                                                                                                    |
| `variant`       | `"default" \| "outline" \| "subtle"`                |      | `default`   |                                                                                                                                                                    |

Tipos: `DraggableListProps`.

<!-- catalogo:fin -->
