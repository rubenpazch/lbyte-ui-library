# Drawer

Generated component package.

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Panel lateral (izquierda/derecha/arriba/abajo) con animación y fondo.

- **Usar cuando:** Menús laterales, filtros o formularios de edición que no requieren cambiar de página.
- **Evitar cuando:** Confirmaciones breves: usa ConfirmationDialog.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/drawer
```

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
const [abierto, setAbierto] = useState(false);
return (
  <Drawer
    open={abierto}
    onClose={() => setAbierto(false)}
    title="Nuevo cliente"
  >
    {contenido}
  </Drawer>
);
```

## Drawer

Panel lateral (o superior/inferior) que se desliza sobre la página: un formulario, un
detalle o filtros sin salir de la vista. Es un diálogo modal (aria-modal): toma el foco y
se cierra con Escape o el fondo, según `closeOnEscape` y `closeOnOverlayClick`.

| Prop                  | Tipo                                               | Req. | Por defecto     | Descripción                                                                                                                                                                                                                   |
| --------------------- | -------------------------------------------------- | ---- | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`            | `ReactNode`                                        | sí   |                 | Content to render in the drawer                                                                                                                                                                                               |
| `onClose`             | `() => void`                                       | sí   |                 | Function to close the drawer                                                                                                                                                                                                  |
| `className`           | `string`                                           |      | ``              | Custom className for the drawer content                                                                                                                                                                                       |
| `closeLabel`          | `string`                                           |      |                 | Texto accesible del botón de cerrar. @deprecated Usa `labels.close`.                                                                                                                                                          |
| `closeOnEscape`       | `boolean`                                          |      | `true`          | Whether pressing Escape closes the drawer                                                                                                                                                                                     |
| `closeOnOverlayClick` | `boolean`                                          |      | `true`          | Whether clicking overlay closes the drawer                                                                                                                                                                                    |
| `contentContained`    | `boolean`                                          |      | `false`         | Whether the content (header, body, footer) should be contained in a max-width container                                                                                                                                       |
| `footer`              | `ReactNode`                                        |      |                 | Footer content (typically action buttons)                                                                                                                                                                                     |
| `footerAlign`         | `"left" \| "right" \| "center" \| "space-between"` |      | `right`         | Footer alignment                                                                                                                                                                                                              |
| `headerActions`       | `ReactNode`                                        |      |                 | Acciones en la cabecera, en la misma fila que el título y antes del botón de cerrar (p. ej. «Guardar» de un formulario largo: siempre a la vista, sin bajar hasta el final).                                                  |
| `headerAlign`         | `"left" \| "right" \| "center" \| "space-between"` |      | `space-between` | Header alignment (how to position title and close button)                                                                                                                                                                     |
| `isOpen`              | `boolean`                                          |      |                 | Nombre anterior de `open`; sigue funcionando. @deprecated Usa `open`.                                                                                                                                                         |
| `keepMounted`         | `boolean`                                          |      | `false`         | Mantiene el contenido en la página mientras está cerrado (oculto, fuera del teclado y de los lectores de pantalla): lo que el usuario escribió o eligió dentro sigue ahí al volver a abrirlo. Por defecto se quita al cerrar. |
| `labels`              | `Partial<{ close: string; }>`                      |      |                 | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`.                                                                                   |
| `open`                | `boolean`                                          |      |                 | Si está abierto (el mismo nombre que en `Modal`).                                                                                                                                                                             |
| `position`            | `"left" \| "right" \| "top" \| "bottom"`           |      | `right`         | Position from which the drawer slides in                                                                                                                                                                                      |
| `showOverlay`         | `boolean`                                          |      | `true`          | Whether to show overlay backdrop                                                                                                                                                                                              |
| `size`                | `"sm" \| "md" \| "lg" \| "xl" \| "full"`           |      | `md`            | Size of the drawer                                                                                                                                                                                                            |
| `title`               | `string`                                           |      |                 | Title displayed in the drawer header                                                                                                                                                                                          |

**Tipos de `@rubenpazch/drawer`**

- `DrawerPosition` = `"left" | "right" | "top" | "bottom"`
- `DrawerSize` = `"sm" | "md" | "lg" | "xl" | "full"`
- `DrawerAlign` = `"left" | "center" | "right" | "space-between"`

<!-- catalogo:fin -->
