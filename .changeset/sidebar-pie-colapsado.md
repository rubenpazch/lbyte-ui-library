---
"@rubenpazch/sidebar-user": minor
"@rubenpazch/sidebar": minor
"@rubenpazch/app-shell": minor
"@rubenpazch/shared": minor
"@rubenpazch/ui": minor
---

feat(sidebar): el pie sabe si la barra está colapsada, y SidebarUser nuevo

- `Sidebar.footer` y `AppShell.sidebarFooter` aceptan una función que recibe `{ collapsed }`
  (en el celular siempre `false`: el cajón se abre ancho). Antes el pie no se enteraba y, con la
  barra colapsada, el nombre y el botón «Cerrar sesión» se salían de la barra.
- `SidebarUser` (paquete `@rubenpazch/sidebar-user`): quién tiene la sesión (avatar o iniciales,
  nombre y rol) y «Cerrar sesión»; colapsado, el avatar y un botón con icono.
  `sidebarFooter={({ collapsed }) => <SidebarUser name="Ana" detail="Admin" collapsed={collapsed} onSignOut={salir} />}`
- Texto nuevo `sidebar.signOut` en los diccionarios (`es`: «Cerrar sesión», `en`: «Sign out»).
