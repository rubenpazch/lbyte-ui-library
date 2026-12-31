# Tabs

Generated component package.

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Pestañas para alternar entre secciones de una misma vista.

- **Usar cuando:** Separar contenido relacionado en la misma página (datos, historial, archivos).
- **Evitar cuando:** Procesos secuenciales: usa Stepper.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/tabs
```

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<Tabs
  tabs={[
    { id: "datos", label: "Datos", content: contenido },
    { id: "historial", label: "Historial", content: contenido },
  ]}
/>
```

## Tabs

Pestañas accesibles (tablist, flechas del teclado) para dividir una vista en secciones.
Horizontales o verticales, con icono y contador por pestaña. Pueden cargar el contenido
al visitarlas (`onLoad`, `lazy`).

| Prop               | Tipo                                       | Req. | Por defecto  | Descripción                                                                                                                                                                                |
| ------------------ | ------------------------------------------ | ---- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `tabs`             | `Tab[]`                                    | sí   |              | Pestañas `{ id, label, icon?, content?, disabled?, badge? }`, en orden.                                                                                                                    |
| `ariaLabel`        | `string`                                   |      |              | Nombre accesible del grupo de pestañas (por defecto "Pestañas").                                                                                                                           |
| `className`        | `string`                                   |      |              |                                                                                                                                                                                            |
| `defaultTab`       | `string`                                   |      |              | `id` de la pestaña activa al inicio (modo no controlado). Por defecto, la primera.                                                                                                         |
| `labels`           | `Partial<{ label: string; }>`              |      |              | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`.                                                |
| `lazy`             | `boolean`                                  |      | `false`      | Llama a `onLoad` solo la primera vez que se abre cada pestaña.                                                                                                                             |
| `loading`          | `boolean`                                  |      | `false`      | Muestra que el contenido de la pestaña activa está cargando.                                                                                                                               |
| `loadingComponent` | `ReactNode`                                |      |              | Lo que se ve mientras carga, en vez del indicador de la librería.                                                                                                                          |
| `onChange`         | `(tabId: string) => void`                  |      |              | Recibe el `id` de la pestaña elegida.                                                                                                                                                      |
| `onLoad`           | `(tabId: string) => void \| Promise<void>` |      |              | Se llama al abrir una pestaña; sirve para cargar sus datos.                                                                                                                                |
| `orientation`      | `"horizontal" \| "vertical"`               |      | `horizontal` | `horizontal` (por defecto) o `vertical` (a la izquierda).                                                                                                                                  |
| `renderContent`    | `(tabId: string) => ReactNode`             |      |              | Dibuja el contenido de la pestaña, en vez de `content` en cada una.                                                                                                                        |
| `value`            | `string`                                   |      |              | Pestaña activa (modo controlado). Úsalo cuando la pestaña vive en la URL o en el estado de la app: el componente no la cambia solo, avisa con `onChange`. Sin `value` funciona como antes. |

**Tipos de `@rubenpazch/tabs`**

- `Tab`: Una pestaña de `Tabs`.
  - `id: string`
  - `label: string`
  - `icon?: React.ReactNode` — Icono antes del texto.
  - `content?: React.ReactNode` — Contenido de la pestaña; o usa `renderContent` en `Tabs`.
  - `disabled?: boolean`
  - `badge?: string | number` — Contador o texto corto junto al nombre.
- `TabOrientation` = `"horizontal" | "vertical"`

<!-- catalogo:fin -->
