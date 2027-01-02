# @rubenpazch/sidebar

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Barra de navegación vertical: secciones (y `bottomSections`, fijas abajo para las opciones de la persona), subniveles plegables, insignias y página activa (también subrutas); en escritorio se colapsa a iconos y lo recuerda (storageKey); en móvil es un cajón con foco retenido y Escape. Acepta el Link de Next.js. El pie puede ser una función que recibe { collapsed } para acomodarse a la barra colapsada; el pie listo es SidebarUser (@rubenpazch/sidebar-user).

- **Usar cuando:** Menú principal de un panel de administración. Normalmente a través de AppShell; úsala sola si ya tienes tu propia cabecera. SidebarUser en el pie (sidebarFooter de AppShell) para el usuario y «Cerrar sesión».
- **Evitar cuando:** Pestañas dentro de una página: usa Tabs. Acciones de un registro: usa Menu.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/sidebar
```

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<Sidebar
  currentPath="/clientes"
  sections={[
    {
      title: "Ventas",
      items: [{ label: "Clientes", href: "/clientes", icon: <UserIcon /> }],
    },
  ]}
/>
```

## Sidebar

Barra de navegación vertical: secciones, subniveles, insignias y estado activo. En escritorio
se colapsa a iconos (y lo recuerda); en móvil es un cajón con foco retenido y Escape.

| Prop                 | Tipo                                        | Req. | Por defecto | Descripción                                                                                                                                                                                                                                                             |
| -------------------- | ------------------------------------------- | ---- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `sections`           | `SidebarSection[]`                          | sí   |             | Secciones del menú.                                                                                                                                                                                                                                                     |
| `bottomSections`     | `SidebarSection[]`                          |      |             | Secciones al fondo de la barra, separadas por una línea y siempre a la vista: las opciones de la persona (Configuración, Ayuda). Se ven y se marcan igual que `sections`, y forman un solo grupo con el pie (`footer`), sin línea entre los dos.                        |
| `brand`              | `ReactNode`                                 |      |             | Logo o nombre de la app arriba.                                                                                                                                                                                                                                         |
| `brandCollapsed`     | `ReactNode`                                 |      |             | Versión compacta del logo para el modo colapsado (por defecto se oculta `brand`).                                                                                                                                                                                       |
| `className`          | `string`                                    |      |             | Clase extra.                                                                                                                                                                                                                                                            |
| `collapsed`          | `boolean`                                   |      |             | Colapsado (controlado).                                                                                                                                                                                                                                                 |
| `collapsePosition`   | `"top" \| "bottom"`                         |      | `bottom`    | Dónde va el botón para colapsar: `bottom` (por defecto), al pie junto al usuario; `top`, arriba junto al logo, donde se busca primero y lejos de "Cerrar sesión". Con la barra colapsada, en `top` queda a la altura del logo compacto, sobre el borde de la barra.     |
| `collapsible`        | `boolean`                                   |      | `true`      | Muestra el botón para colapsar (por defecto sí).                                                                                                                                                                                                                        |
| `currentPath`        | `string`                                    |      |             | Ruta actual (p. ej. usePathname() de Next) para marcar la opción activa.                                                                                                                                                                                                |
| `defaultCollapsed`   | `boolean`                                   |      | `false`     | Colapsado inicial (no controlado).                                                                                                                                                                                                                                      |
| `footer`             | `ReactNode`                                 |      |             | Contenido al pie: usuario, "Cerrar sesión". Si es una función, recibe `{ collapsed }` para mostrar una versión compacta con la barra colapsada (p. ej. `SidebarUser`): `footer={({ collapsed }) => <SidebarUser name="Ana" collapsed={collapsed} />}`.                  |
| `labels`             | `Partial<SidebarLabels>`                    |      |             | Textos accesibles.                                                                                                                                                                                                                                                      |
| `linkComponent`      | `ElementType<any, keyof IntrinsicElements>` |      | `a`         | Componente de enlace (Link de Next.js). Por defecto <a>.                                                                                                                                                                                                                |
| `mobileOpen`         | `boolean`                                   |      | `false`     | Abierto en móvil (lo controla el botón ☰ de AppShell o de tu cabecera).                                                                                                                                                                                                |
| `onCollapsedChange`  | `(collapsed: boolean) => void`              |      |             | Al colapsar o expandir.                                                                                                                                                                                                                                                 |
| `onMobileOpenChange` | `(open: boolean) => void`                   |      |             | Al cerrar en móvil (Escape, fondo, elegir una opción).                                                                                                                                                                                                                  |
| `storageKey`         | `string`                                    |      |             | Clave de localStorage para recordar si estaba colapsado.                                                                                                                                                                                                                |
| `tone`               | `"default" \| "subtle" \| "solid"`          |      | `default`   | Fondo de la barra: `default`, el de la página; `subtle`, con un tinte de `toneColor`, para tenerla a la vista todo el día; `solid`, de ese color entero. Textos, iconos, opción activa y pie se ajustan solos.                                                          |
| `toneColor`          | `string`                                    |      |             | Color para `tone`, en hex de 6 dígitos (el de la marca). Por defecto, el primario oscuro. En `solid` el texto es blanco si contrasta al menos 3:1 con él, y oscuro si no. Con el tema oscuro, el color se apaga solo hacia el de la página y el texto es siempre claro. |

**Otras exportaciones de `@rubenpazch/sidebar`**

- `sidebarToneProps(tone?: SidebarTone, toneColor?: string): { className: string; style: React.CSSProperties | undefined; "data-tone": SidebarTone; }`: Lo que pinta un fondo como el de la barra lateral (`tone`, `toneColor`): para que otra navegación del mismo panel, como BottomNavigation, se vea igual. Su fondo es `var(--sb-fill)`.

**Tipos de `@rubenpazch/sidebar`**

- `SidebarItem`: Una opción del menú de `Sidebar` o `AppShell`.
  - `label: string` — Texto de la opción.
  - `href?: string` — Enlace. Si coincide con `currentPath` la opción se marca activa.
  - `icon?: React.ReactNode` — Icono (recomendado: en modo colapsado solo se ve el icono).
  - `active?: boolean` — Fuerza el estado activo.
  - `badge?: React.ReactNode` — Insignia a la derecha: "3", "Nuevo".
  - `onClick?: () => void` — Acción en lugar de enlace.
  - `children?: SidebarItem[]` — Subopciones (un nivel). El grupo se abre solo si una subopción está activa. Nunca hay dos abiertos: abrir uno cierra el anterior.
- `SidebarSection`: Un grupo de opciones del menú.
  - `title?: string` — Título de la sección ("Gestión"). Se oculta en modo colapsado.
  - `items: SidebarItem[]` — Opciones de la sección, en orden.
- `SidebarLabels`: Textos de `Sidebar`. Claves: `collapse`, `expand`, `close`, `navigation`, `signOut`.
- `SidebarFooterState`: Lo que el pie necesita saber para acomodarse.
  - `collapsed: boolean` — La barra se ve colapsada (solo iconos). En el celular el cajón siempre se abre ancho, así que ahí es `false` aunque la preferencia guardada sea colapsada.
- `SidebarTone` = `"default" | "subtle" | "solid"`: Fondo de la barra: el de la página, con un tinte del color o del color entero.

<!-- catalogo:fin -->
