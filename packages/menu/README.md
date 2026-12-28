# @rubenpazch/menu

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Menú de acciones (role="menu") con botón ⋮ por defecto, opciones con icono, peligrosas o deshabilitadas, teclado completo.

- **Usar cuando:** Acciones secundarias de una fila o tarjeta: Editar, Duplicar, Anular, Eliminar.
- **Evitar cuando:** La acción principal: usa Button. Navegación del sitio: usa AppShell o enlaces.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/menu
```

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<Menu
  items={[
    { label: "Editar", onSelect: () => abrir("editar") },
    { label: "Eliminar", onSelect: () => abrir("eliminar"), danger: true },
  ]}
/>
```

## Menu

Menú de acciones (role="menu"): ⋮ con Editar, Duplicar, Eliminar… Flechas, Inicio, Fin,
Enter y Escape; se cierra al elegir o al hacer clic fuera. El panel se abre en un portal
(`document.body`, posición fija): una tarjeta con `overflow: hidden` no lo recorta, queda
sobre Drawer y Modal, y se abre hacia arriba si abajo no hay lugar. Sigue al botón al
desplazar la página o cambiar el tamaño de la ventana, y se cierra si el botón sale de la vista.

| Prop      | Tipo                          | Req. | Por defecto | Descripción                                                                                                                                 |
| --------- | ----------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `items`   | `MenuItem[]`                  | sí   |             | Opciones del menú.                                                                                                                          |
| `align`   | `"start" \| "end"`            |      | `end`       | Alineación del panel respecto al botón: end (por defecto, bordes derechos) o start (bordes izquierdos).                                     |
| `label`   | `string`                      |      |             | Texto accesible del botón por defecto (por defecto "Más opciones").                                                                         |
| `labels`  | `Partial<{ label: string; }>` |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`. |
| `trigger` | `ReactNode`                   |      |             | Botón que lo abre. Por defecto un botón "⋮" con el texto accesible de `label`.                                                              |

**Tipos de `@rubenpazch/menu`**

- `MenuItem`: Una opción de `Menu` (y de `menuItems` en `SidebarUser`).
  - `label: React.ReactNode` — Texto de la opción.
  - `onSelect?: () => void` — Al elegirla.
  - `href?: string` — Si es un enlace.
  - `icon?: React.ReactNode` — Icono a la izquierda.
  - `danger?: boolean` — Acción destructiva (en rojo).
  - `disabled?: boolean`

<!-- catalogo:fin -->
