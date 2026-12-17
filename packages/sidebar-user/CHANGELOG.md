# @rubenpazch/sidebar-user

## 0.1.5

### Patch Changes

- Updated dependencies [7027f87]
  - @rubenpazch/shared@5.11.0

## 0.1.4

### Patch Changes

- Updated dependencies [3b2b974]
  - @rubenpazch/shared@5.10.0

## 0.1.3

### Patch Changes

- Updated dependencies [f18f271]
- Updated dependencies [c608944]
  - @rubenpazch/shared@5.9.0
  - @rubenpazch/tokens@0.6.0

## 0.1.2

### Patch Changes

- Updated dependencies [7ae3d92]
  - @rubenpazch/shared@5.8.0

## 0.1.1

### Patch Changes

- Updated dependencies [c06d102]
  - @rubenpazch/shared@5.7.0

## 0.1.0

### Minor Changes

- 5f9a2be: feat(sidebar): el pie sabe si la barra está colapsada, y SidebarUser nuevo

  - `Sidebar.footer` y `AppShell.sidebarFooter` aceptan una función que recibe `{ collapsed }`
    (en el celular siempre `false`: el cajón se abre ancho). Antes el pie no se enteraba y, con la
    barra colapsada, el nombre y el botón «Cerrar sesión» se salían de la barra.
  - `SidebarUser` (paquete `@rubenpazch/sidebar-user`): quién tiene la sesión (avatar o iniciales,
    nombre y rol) y «Cerrar sesión»; colapsado, el avatar y un botón con icono.
    `sidebarFooter={({ collapsed }) => <SidebarUser name="Ana" detail="Admin" collapsed={collapsed} onSignOut={salir} />}`
  - Texto nuevo `sidebar.signOut` en los diccionarios (`es`: «Cerrar sesión», `en`: «Sign out»).

### Patch Changes

- Updated dependencies [5f9a2be]
  - @rubenpazch/shared@5.6.0
