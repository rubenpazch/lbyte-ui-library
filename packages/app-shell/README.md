# @rubenpazch/app-shell

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Estructura completa de un panel: Sidebar colapsable, cabecera fija con botón ☰ en móvil, título y acciones, enlace "Saltar al contenido" y área principal con ancho máximo.

- **Usar cuando:** Layout raíz de toda app de administración (app/(panel)/layout.tsx en Next.js), con usePathname() como currentPath.
- **Evitar cuando:** Sitios públicos: arma tu propia cabecera. Solo necesitas el menú lateral: usa Sidebar.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/app-shell
```

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<AppShell
  sections={[
    { items: [{ label: "Clientes", href: "/clientes", icon: <UserIcon /> }] },
  ]}
  currentPath="/clientes"
  sidebarFooter={({ collapsed }) => (
    <SidebarUser name="Ana Quispe" collapsed={collapsed} />
  )}
>
  {contenido}
</AppShell>
```

## AppShell

Estructura de un panel: barra lateral (Sidebar), cabecera con ☰ en móvil y contenido.
Es la base de todas las pantallas de administración.

| Prop                | Tipo                                                                                                      | Req. | Por defecto | Descripción                                                                                                                                                                                                                                                                                                                              |
| ------------------- | --------------------------------------------------------------------------------------------------------- | ---- | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`          | `ReactNode`                                                                                               | sí   |             | Contenido de la página.                                                                                                                                                                                                                                                                                                                  |
| `sections`          | `SidebarSection[]`                                                                                        | sí   |             | Secciones del menú.                                                                                                                                                                                                                                                                                                                      |
| `bottomNav`         | `{ items: BottomNavigationItem[]; moreLabel?: string \| undefined; }`                                     |      |             | Barra inferior en el celular con las secciones principales (3 o 4; si pasas más, solo entran las 4 primeras, y las demás se encuentran en "Más"). AppShell agrega al final "Más", que abre el menú lateral con todas las opciones; con ella la cabecera no muestra ☰. Lleva el mismo fondo que el menú (`sidebarTone`, `sidebarColor`). |
| `bottomSections`    | `SidebarSection[]`                                                                                        |      |             | Secciones al fondo de la barra, separadas por una línea y siempre a la vista: las opciones de la persona (Configuración, Ayuda). Se ven y se marcan igual que `sections`, y forman un solo grupo con el pie (`footer`), sin línea entre los dos.                                                                                         |
| `brand`             | `ReactNode`                                                                                               |      |             | Logo o nombre de la app arriba.                                                                                                                                                                                                                                                                                                          |
| `brandCollapsed`    | `ReactNode`                                                                                               |      |             | Versión compacta del logo para el modo colapsado (por defecto se oculta `brand`).                                                                                                                                                                                                                                                        |
| `collapsed`         | `boolean`                                                                                                 |      |             | Colapsado (controlado).                                                                                                                                                                                                                                                                                                                  |
| `collapsePosition`  | `"top" \| "bottom"`                                                                                       |      |             | Dónde va el botón para colapsar: `bottom` (por defecto), al pie junto al usuario; `top`, arriba junto al logo, donde se busca primero y lejos de "Cerrar sesión". Con la barra colapsada, en `top` queda a la altura del logo compacto, sobre el borde de la barra.                                                                      |
| `currentPath`       | `string`                                                                                                  |      |             | Ruta actual (p. ej. usePathname() de Next) para marcar la opción activa.                                                                                                                                                                                                                                                                 |
| `defaultCollapsed`  | `boolean`                                                                                                 |      |             | Colapsado inicial (no controlado).                                                                                                                                                                                                                                                                                                       |
| `headerActions`     | `ReactNode`                                                                                               |      |             | Acciones a la derecha de la cabecera: notificaciones, usuario. Para "Cerrar sesión" basta `sidebarFooter` con `SidebarUser`, sin cabecera.                                                                                                                                                                                               |
| `labels`            | `Partial<{ openMenu: string; skipToContent: string; bottomNav: string; loading: string; more: string; }>` |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`): `openMenu`, `skipToContent`, `bottomNav`, `loading` y `more`.                                                                                                                                                                                            |
| `linkComponent`     | `ElementType<any, keyof IntrinsicElements>`                                                               |      |             | Componente de enlace (Link de Next.js). Por defecto <a>.                                                                                                                                                                                                                                                                                 |
| `loading`           | `boolean`                                                                                                 |      | `false`     | Carga del contenido al cambiar de pantalla: solo el área de contenido muestra el indicador (el menú y la cabecera no cambian). Los hijos siguen montados, atenuados y sin interacción.                                                                                                                                                   |
| `loadingLabel`      | `string`                                                                                                  |      |             | Texto accesible de la carga.                                                                                                                                                                                                                                                                                                             |
| `maxWidth`          | `"none" \| "md" \| "lg"`                                                                                  |      | `lg`        | Ancho máximo del contenido: none, lg (72rem, por defecto) o md (56rem).                                                                                                                                                                                                                                                                  |
| `onCollapsedChange` | `(collapsed: boolean) => void`                                                                            |      |             | Al colapsar o expandir.                                                                                                                                                                                                                                                                                                                  |
| `sidebarColor`      | `string`                                                                                                  |      |             | Color para `sidebarTone`, en hex de 6 dígitos (el de la marca). Por defecto, el primario oscuro.                                                                                                                                                                                                                                         |
| `sidebarFooter`     | `ReactNode`                                                                                               |      |             | Contenido al pie de la barra lateral (usuario, "Cerrar sesión"). Si es una función, recibe `{ collapsed }` para acomodarse a la barra colapsada: `sidebarFooter={({ collapsed }) => <SidebarUser name="Ana" collapsed={collapsed} onSignOut={salir} />}`.                                                                                |
| `sidebarLabels`     | `Partial<SidebarLabels>`                                                                                  |      |             | Textos del menú lateral (contraer, expandir, cerrar, navegación).                                                                                                                                                                                                                                                                        |
| `sidebarTone`       | `"default" \| "subtle" \| "solid"`                                                                        |      |             | Fondo de la barra lateral: `default`, el de la página; `subtle`, con un tinte de `sidebarColor`; `solid`, de ese color entero, con el texto que contraste.                                                                                                                                                                               |
| `storageKey`        | `string`                                                                                                  |      |             | Clave de localStorage para recordar si estaba colapsado.                                                                                                                                                                                                                                                                                 |
| `subheader`         | `ReactNode`                                                                                               |      |             | Barra bajo la cabecera que sigue fija al bajar (migas de pan, datos del registro abierto). Ocupa el ancho de la columna del contenido; los mensajes de `useToast()` salen encima.                                                                                                                                                        |
| `title`             | `ReactNode`                                                                                               |      |             | Título en la cabecera (en móvil se ve junto al botón ☰). Sin `title` ni `headerActions` la cabecera se oculta en tablet y escritorio, y en celular queda solo el ☰.                                                                                                                                                                    |
| `toasts`            | `boolean`                                                                                                 |      | `true`      | Incluye `ToastProvider`: dentro del panel, `useToast()` muestra los mensajes del servidor como una franja sobre la cabecera, los paneles y los diálogos, sin empujar el contenido. Pon `false` solo si la app ya tiene su propio proveedor más arriba.                                                                                   |

<!-- catalogo:fin -->

## Recetas

**Next.js** (`app/(panel)/layout.tsx`): la ruta sale de `usePathname()` y los enlaces, de `Link`.

```tsx
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AppShell } from "@rubenpazch/ui";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell
      sections={secciones}
      currentPath={usePathname()}
      linkComponent={Link}
      storageKey="mi-app.menu"
    >
      {children}
    </AppShell>
  );
}
```

**React Router**: `useLocation().pathname`, `<Outlet />` como contenido y un enlace que pase `href` a `to`.

```tsx
const Enlace = ({ href = "", ...props }: React.ComponentProps<"a">) => (
  <Link to={href} {...props} />
);

<AppShell
  sections={secciones}
  currentPath={useLocation().pathname}
  linkComponent={Enlace}
>
  <Outlet />
</AppShell>;
```

**Avisos**: dentro del panel, `useToast().exito("Guardado")` sale bajo la cabecera. No pongas otro
`ToastProvider`, salvo que la app ya tenga uno más arriba: entonces `toasts={false}`.

**Tema oscuro**: envuelve la app en `UiThemeProvider` y pon el selector en `sidebarFooter` (historia
«Tema y alto contraste»).
