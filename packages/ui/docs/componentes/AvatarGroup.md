<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# AvatarGroup

Fila de Avatar superpuestos. Con `max` muestra solo los primeros y un "+N" con el resto
(o lo que devuelva `renderSurplus`).

```tsx
import { AvatarGroup } from "@rubenpazch/ui";
```

- **Usar cuando:** Mostrar quién es un usuario, autor o responsable.
- **Evitar cuando:** Logos o imágenes de contenido: usa <img>.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/presentación-avatar--docs>

Del mismo paquete: [Avatar](Avatar.md).

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<AvatarGroup max={3}>
  <Avatar alt="Ana Quispe" />
  <Avatar alt="Luis Mamani" src="/fotos/luis.jpg" />
</AvatarGroup>
```

## Props

| Prop            | Tipo                             | Req. | Por defecto | Descripción                                                     |
| --------------- | -------------------------------- | ---- | ----------- | --------------------------------------------------------------- |
| `children`      | `ReactNode`                      | sí   |             | Los avatares del grupo.                                         |
| `max`           | `number`                         |      |             | Cuántos avatares se ven antes de mostrar +X.                    |
| `renderSurplus` | `(surplus: number) => ReactNode` |      |             | Dibuja a tu manera el contador de los que no se ven.            |
| `spacing`       | `number \| "small" \| "medium"`  |      | `medium`    | Spacing between avatars                                         |
| `total`         | `number`                         |      |             | Total de avatares, si hay más de los que se pasan (para el +X). |

**Tipos de `@rubenpazch/avatar`**

- `AvatarSize` = `"xs" | "sm" | "md" | "lg" | "xl"`
- `AvatarVariant` = `"circular" | "rounded" | "square"`
- `AvatarGroupSpacing` = `"small" | "medium" | number`
