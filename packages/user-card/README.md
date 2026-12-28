# @rubenpazch/user-card

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Tarjeta de una persona (usuario, socio, cliente): avatar, nombre, correo u otro dato, etiquetas y acciones; las secundarias van en un menú ⋮.

- **Usar cuando:** Listas de personas en cuadrícula: usuarios de un panel, socios, clientes, pacientes.
- **Evitar cuando:** Listas largas o con muchas columnas para comparar: usa DataTable.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/user-card
```

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<UserCard
  name="Ana Quispe"
  subtitle="ana@ejemplo.pe"
  menuItems={[{ label: "Editar", onSelect: () => abrir("ana") }]}
/>
```

## UserCard

Tarjeta de una persona: avatar, nombre, dato secundario, etiquetas y acciones.
Las acciones principales se ven en el pie; las secundarias van en un menú ⋮ para que la
tarjeta no se llene de botones.

| Prop        | Tipo                         | Req. | Por defecto | Descripción                                                                                                                                 |
| ----------- | ---------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`      | `string`                     | sí   |             | Nombre visible.                                                                                                                             |
| `actions`   | `ReactNode`                  |      |             | Acciones principales visibles en el pie (una o dos `Button`).                                                                               |
| `as`        | `"article" \| "li" \| "div"` |      | `article`   | Elemento raíz: article (por defecto), li (dentro de una lista `<ul>`) o div.                                                                |
| `avatarSrc` | `string`                     |      |             | Foto. Sin ella se muestran las iniciales del nombre.                                                                                        |
| `badges`    | `ReactNode`                  |      |             | Etiquetas (normalmente `Badge`): rol, estado, módulos…                                                                                      |
| `children`  | `ReactNode`                  |      |             | Contenido extra entre las etiquetas y el pie.                                                                                               |
| `className` | `string`                     |      |             |                                                                                                                                             |
| `labels`    | `Partial<{ menu: string; }>` |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`. |
| `menuItems` | `MenuItem[]`                 |      |             | Acciones secundarias en el menú ⋮ (editar contraseña, eliminar…).                                                                           |
| `menuLabel` | `string`                     |      |             | Texto accesible del botón ⋮. Por defecto "Más acciones para <nombre>".                                                                      |
| `muted`     | `boolean`                    |      | `false`     | Atenúa la tarjeta (p. ej. usuario inactivo).                                                                                                |
| `subtitle`  | `ReactNode`                  |      |             | Dato secundario bajo el nombre: correo, documento, cargo…                                                                                   |

**Otras exportaciones de `@rubenpazch/user-card`**

- `initials(name: string): string`: Iniciales para el avatar: "Ana María Pérez" → "AP".

<!-- catalogo:fin -->
