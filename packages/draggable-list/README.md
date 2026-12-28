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

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
const [pasos, setPasos] = useState([
  { id: 1, nombre: "Medir" },
  { id: 2, nombre: "Cortar" },
]);
return (
  <DraggableList
    items={pasos}
    getItemId={(p) => p.id}
    onReorder={setPasos}
    renderItem={(p) => p.nombre}
  />
);
```

## DraggableList

Lista vertical que se reordena arrastrando (ratón, toque o teclado). Es controlada: muestra
`items` y entrega el nuevo orden en `onReorder`. Con `handle`, solo el asa mueve cada elemento.

| Prop            | Tipo                                                | Req. | Por defecto | Descripción                                                                                                                                                        |
| --------------- | --------------------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `getItemId`     | `(item: T) => string \| number`                     | sí   |             | Id único y estable de cada elemento (no uses el índice).                                                                                                           |
| `items`         | `T[]`                                               | sí   |             | Elementos en el orden actual (controlado).                                                                                                                         |
| `onReorder`     | `(newItems: T[]) => void`                           | sí   |             | Recibe la lista ya reordenada al soltar un elemento en otra posición.                                                                                              |
| `renderItem`    | `(item: T) => ReactNode`                            | sí   |             | Contenido de cada elemento; la lista pone el marco y el arrastre.                                                                                                  |
| `className`     | `string`                                            |      | ``          |                                                                                                                                                                    |
| `gap`           | `"sm" \| "md" \| "lg"`                              |      | `md`        | Espacio entre elementos: sm, md (por defecto) o lg.                                                                                                                |
| `getItemLabel`  | `(item: T) => string`                               |      |             | Con `handle`: el nombre de cada elemento, para el de su asa ("Mover «Visita a Pisac»").                                                                            |
| `handle`        | `boolean`                                           |      | `false`     | Asa para arrastrar al inicio de cada elemento: solo ella lo mueve (con el ratón, o con Espacio y las flechas). Úsala cuando los elementos tienen campos o botones. |
| `itemClassName` | `string`                                            |      | ``          | Clase extra para el marco de cada elemento.                                                                                                                        |
| `labels`        | `Partial<{ handle: string; handleNamed: string; }>` |      |             | Textos de la interfaz; por defecto, los del idioma activo (`UiLocaleProvider`).                                                                                    |
| `size`          | `"sm" \| "md" \| "lg"`                              |      | `md`        | Relleno y tamaño de letra de cada elemento: sm, md (por defecto) o lg.                                                                                             |
| `variant`       | `"default" \| "outline" \| "subtle"`                |      | `default`   | Marco de cada elemento: default (con sombra), outline (solo borde) o subtle (fondo gris).                                                                          |

<!-- catalogo:fin -->
