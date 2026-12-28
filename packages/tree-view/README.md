# @rubenpazch/tree-view

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Árbol como un explorador de archivos: cada nodo abre y cierra a sus hijos, con líneas guía, un icono, una nota (un conteo) y sus propias acciones.

- **Usar cuando:** Datos jerárquicos que se recorren y editan por niveles: ciudad → provincias → distritos, carpetas, categorías y subcategorías.
- **Evitar cuando:** Para una lista plana usa List o DataTable; para secciones que se abren de a una, Collapsible.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/tree-view
```

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<TreeView
  label="Ubicaciones"
  nodes={[
    {
      id: "cusco",
      label: "Cusco",
      children: [{ id: "urubamba", label: "Urubamba" }],
    },
  ]}
/>
```

## TreeView

Árbol como un explorador de archivos: cada nodo abre y cierra a sus hijos, con líneas guía en la
sangría. Listas anidadas con botones de abrir y cerrar (`aria-expanded`): Tab recorre esos
botones y las acciones de cada nodo.

| Prop            | Tipo                                             | Req. | Por defecto | Descripción                                                                                                           |
| --------------- | ------------------------------------------------ | ---- | ----------- | --------------------------------------------------------------------------------------------------------------------- |
| `label`         | `string`                                         | sí   |             | Nombre accesible del árbol.                                                                                           |
| `nodes`         | `TreeNode[]`                                     | sí   |             | Nodos de primer nivel.                                                                                                |
| `className`     | `string`                                         |      |             | Clase extra para márgenes o posición.                                                                                 |
| `defaultClosed` | `string[]`                                       |      |             | Ids de los nodos que empiezan cerrados; todos los demás, también los que se agreguen después, empiezan abiertos.      |
| `labels`        | `Partial<{ expand: string; collapse: string; }>` |      |             | Textos de la interfaz (`expand`, `collapse`, con `{label}`). Por defecto, los del idioma activo (`UiLocaleProvider`). |

**Tipos de `@rubenpazch/tree-view`**

- `TreeNode`: Un nodo del árbol: su nombre, un icono, una nota tras el nombre (un conteo) y sus acciones.
  - `id: string` — Identificador único en todo el árbol.
  - `label: string` — Nombre que se ve y que nombra al botón de abrir o cerrar.
  - `icon?: React.ReactNode` — Icono decorativo antes del nombre.
  - `meta?: React.ReactNode` — Nota tras el nombre, más tenue (p. ej. «3 distritos»).
  - `actions?: React.ReactNode` — Acciones del nodo (IconButton): aparecen al pasar el mouse o al enfocar; siempre en pantallas táctiles.
  - `children?: TreeNode[]` — Hijos del nodo.

<!-- catalogo:fin -->
