<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# SidebarUser

Quién tiene la sesión y "Cerrar sesión", para el pie de Sidebar o AppShell. Con la barra
colapsada se reduce al avatar y un botón con icono, sin desbordar la barra. "Cerrar sesión" va
separado por una línea, para no tocarlo por accidente al ir al perfil.

```tsx
import { SidebarUser } from "@rubenpazch/ui";
```

- **Usar cuando:** Pie del menú lateral de un panel: sidebarFooter={({ collapsed }) => <SidebarUser panel collapsed={collapsed} … />} en AppShell (o footer en Sidebar). Es el lugar del selector de tema: no lo pongas suelto en el pie.
- **Evitar cuando:** Personas en una lista o cuadrícula: usa UserCard. Solo la foto o las iniciales: usa Avatar.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/navegación-sidebaruser--docs>

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<SidebarUser
  name="Ana Quispe"
  detail="Administradora"
  panel
  onOpenProfile={() => {}}
  onSignOut={sesion.login}
/>
```

## Props

| Prop            | Tipo         | Req. | Por defecto | Descripción                                                                                                                                                                                                                                                                            |
| --------------- | ------------ | ---- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`          | `string`     | sí   |             | Nombre de la persona con sesión.                                                                                                                                                                                                                                                       |
| `avatar`        | `ReactNode`  |      |             | Imagen propia (p. ej. `<img>` o `Avatar`). Por defecto, las iniciales del nombre.                                                                                                                                                                                                      |
| `className`     | `string`     |      |             | Clase extra.                                                                                                                                                                                                                                                                           |
| `collapsed`     | `boolean`    |      | `false`     | Versión compacta para la barra colapsada: solo el avatar y el botón con icono. Llega del pie de Sidebar o AppShell: `footer={({ collapsed }) => <SidebarUser collapsed={collapsed} … />}`.                                                                                             |
| `detail`        | `ReactNode`  |      |             | Dato secundario bajo el nombre: rol, correo, organización.                                                                                                                                                                                                                             |
| `labels`        | `enum`       |      |             | Textos de la interfaz (sección `sidebar`). Por defecto, los del idioma activo (`UiLocaleProvider`): `signOut`, `profile`, `account`, `theme`…                                                                                                                                          |
| `menuItems`     | `MenuItem[]` |      |             | Opciones de la persona (Mi perfil, Configuración, Ayuda…). Con ellas, toda la fila (avatar, nombre y dato) es un botón que abre un menú, hacia arriba si está al pie; "Cerrar sesión" (`onSignOut`) va al final, en rojo, y ya no hay botón aparte. Contraído, abre el menú el avatar. |
| `onOpenProfile` | `() => void` |      |             | Abrir el perfil de la persona. Con esta función, el avatar y el nombre son un botón (título "Ver mi perfil"). Sin ella, son solo texto.                                                                                                                                                |
| `onSignOut`     | `() => void` |      |             | Cerrar sesión. Sin esta función no se muestra el botón.                                                                                                                                                                                                                                |
| `panel`         | `boolean`    |      | `false`     | La fila abre al lado del menú el panel "Mi cuenta": quién es, "Ver mi perfil" (`onOpenProfile`), tema y alto contraste (solo si la app usa `UiThemeProvider`), las opciones de `menuItems` y "Cerrar sesión" al final. Contraído, lo abre el avatar.                                   |
| `panelContent`  | `ReactNode`  |      |             | Contenido propio dentro del panel, bajo el tema (p. ej. el idioma o la sede). Necesita `panel`.                                                                                                                                                                                        |
