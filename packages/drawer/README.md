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
| `children`            | `ReactNode`                                        | sí   |                 | Contenido del panel.                                                                                                                                                                                                          |
| `onClose`             | `() => void`                                       | sí   |                 | Se llama al cerrar (×, Escape o clic fuera).                                                                                                                                                                                  |
| `className`           | `string`                                           |      | ``              | Clase extra para el contenido del panel.                                                                                                                                                                                      |
| `closeLabel`          | `string`                                           |      |                 | Texto accesible del botón de cerrar. @deprecated Usa `labels.close`.                                                                                                                                                          |
| `closeOnEscape`       | `boolean`                                          |      | `true`          | Escape cierra el panel.                                                                                                                                                                                                       |
| `closeOnOverlayClick` | `boolean`                                          |      | `true`          | Un clic fuera cierra el panel.                                                                                                                                                                                                |
| `contentContained`    | `boolean`                                          |      | `false`         | Limita el ancho de la cabecera, el cuerpo y el pie.                                                                                                                                                                           |
| `footer`              | `ReactNode`                                        |      |                 | Footer content (typically action buttons)                                                                                                                                                                                     |
| `footerAlign`         | `"left" \| "right" \| "center" \| "space-between"` |      | `right`         | Footer alignment                                                                                                                                                                                                              |
| `headerActions`       | `ReactNode`                                        |      |                 | Acciones en la cabecera, en la misma fila que el título y antes del botón de cerrar (p. ej. «Guardar» de un formulario largo: siempre a la vista, sin bajar hasta el final).                                                  |
| `headerAlign`         | `"left" \| "right" \| "center" \| "space-between"` |      | `space-between` | Cómo se ubican el título y el botón de cerrar.                                                                                                                                                                                |
| `isOpen`              | `boolean`                                          |      |                 | Nombre anterior de `open`; sigue funcionando. @deprecated Usa `open`.                                                                                                                                                         |
| `keepMounted`         | `boolean`                                          |      | `false`         | Mantiene el contenido en la página mientras está cerrado (oculto, fuera del teclado y de los lectores de pantalla): lo que el usuario escribió o eligió dentro sigue ahí al volver a abrirlo. Por defecto se quita al cerrar. |
| `labels`              | `Partial<{ close: string; }>`                      |      |                 | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`.                                                                                   |
| `open`                | `boolean`                                          |      |                 | Si está abierto (el mismo nombre que en `Modal`).                                                                                                                                                                             |
| `position`            | `"left" \| "right" \| "top" \| "bottom"`           |      | `right`         | Lado desde el que entra el panel.                                                                                                                                                                                             |
| `showOverlay`         | `boolean`                                          |      | `true`          | Oscurece el fondo mientras está abierto.                                                                                                                                                                                      |
| `size`                | `"sm" \| "md" \| "lg" \| "xl" \| "full"`           |      | `md`            | Ancho del panel (o alto, si entra por arriba o por abajo).                                                                                                                                                                    |
| `title`               | `string`                                           |      |                 | Título de la cabecera.                                                                                                                                                                                                        |

**Tipos de `@rubenpazch/drawer`**

- `DrawerPosition` = `"left" | "right" | "top" | "bottom"`
- `DrawerSize` = `"sm" | "md" | "lg" | "xl" | "full"`
- `DrawerAlign` = `"left" | "center" | "right" | "space-between"`

<!-- catalogo:fin -->
