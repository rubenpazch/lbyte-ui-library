# @rubenpazch/bottom-navigation

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Barra fija abajo en el celular con 3 a 5 secciones principales (icono y texto); se oculta en pantallas anchas.

- **Usar cuando:** Paneles que se usan sobre todo en el celular y con una mano: las secciones principales al alcance del pulgar. En un panel, pásala a AppShell con bottomNav.
- **Evitar cuando:** Más de 5 secciones o apps de escritorio: usa AppShell/Sidebar. Pestañas dentro de una página: usa Tabs.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/bottom-navigation
```

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<BottomNavigation
  currentPath="/clientes"
  items={[
    { label: "Inicio", href: "/", icon: <UserIcon /> },
    { label: "Clientes", href: "/clientes", icon: <UserIcon /> },
  ]}
/>
```

## BottomNavigation

Barra de navegación fija abajo para el celular: 3 a 5 secciones principales con icono y texto,
al alcance del pulgar. Se ve como el menú lateral: mismo fondo, opción activa e insignia. En pantallas anchas se oculta (la navegación va en el menú lateral).

| Prop            | Tipo                                        | Req. | Por defecto | Descripción                                                                                                                                                   |
| --------------- | ------------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `items`         | `BottomNavigationItem[]`                    | sí   |             | Opciones (3 a 5).                                                                                                                                             |
| `aria-label`    | `string`                                    |      |             | Nombre accesible de la navegación.                                                                                                                            |
| `className`     | `string`                                    |      |             | Clase extra.                                                                                                                                                  |
| `currentPath`   | `string`                                    |      |             | Ruta actual, para marcar la opción activa.                                                                                                                    |
| `hideFrom`      | `"md" \| "lg" \| "never"`                   |      | `md`        | Desde qué ancho se oculta: md (768 px, por defecto), lg (1024 px) o never (siempre visible).                                                                  |
| `labels`        | `Partial<{ label: string; }>`               |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`.                   |
| `linkComponent` | `ElementType<any, keyof IntrinsicElements>` |      | `a`         | Componente de enlace (p. ej. Link de Next.js). Por defecto <a>.                                                                                               |
| `tone`          | `"default" \| "subtle" \| "solid"`          |      |             | Fondo, igual que en Sidebar: `default`, el de la página; `subtle`, con un tinte de `toneColor`; `solid`, de ese color entero. AppShell le pasa el de su menú. |
| `toneColor`     | `string`                                    |      |             | Color para `tone`, en hex de 6 dígitos (el de la marca). Por defecto, el primario oscuro.                                                                     |

**Tipos de `@rubenpazch/bottom-navigation`**

- `BottomNavigationItem`: Una opción de `BottomNavigation`.
  - `label: string` — Texto bajo el icono (corto: "Partidos").
  - `icon: React.ReactNode` — Icono (obligatorio: es lo que se reconoce de un vistazo).
  - `href?: string` — Enlace. Si coincide con `currentPath` la opción se marca activa.
  - `onClick?: () => void` — Acción en lugar de enlace (p. ej. "Más" abre el menú).
  - `active?: boolean` — Fuerza el estado activo.
  - `badge?: React.ReactNode` — Insignia sobre el icono: "3".

<!-- catalogo:fin -->
