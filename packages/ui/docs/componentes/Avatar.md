<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# Avatar

Foto o iniciales de una persona. Si no hay `src` o la imagen falla, muestra `children`,
luego las iniciales de `alt` y, al final, un icono genérico.

```tsx
import { Avatar } from "@rubenpazch/ui";
```

- **Usar cuando:** Mostrar quién es un usuario, autor o responsable.
- **Evitar cuando:** Logos o imágenes de contenido: usa <img>.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/presentación-avatar--docs>

Del mismo paquete: [AvatarGroup](AvatarGroup.md).

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<AvatarGroup max={3}>
  <Avatar alt="Ana Quispe" />
  <Avatar alt="Luis Mamani" src="/fotos/luis.jpg" />
</AvatarGroup>
```

## Props

| Prop        | Tipo                                        | Req. | Por defecto | Descripción                                                       |
| ----------- | ------------------------------------------- | ---- | ----------- | ----------------------------------------------------------------- |
| `alt`       | `string`                                    |      | ``          | Texto alternativo de la imagen.                                   |
| `children`  | `ReactNode`                                 |      |             | Texto, icono o contenido que se ve si no hay imagen.              |
| `component` | `ElementType<any, keyof IntrinsicElements>` |      | `div`       | Elemento o componente raíz, en vez de `div`.                      |
| `loading`   | `"eager" \| "lazy"`                         |      |             | Image loading strategy                                            |
| `onError`   | `ReactEventHandler<HTMLImageElement>`       |      |             | Se llama si la imagen no carga.                                   |
| `onLoad`    | `ReactEventHandler<HTMLImageElement>`       |      |             | Se llama cuando la imagen termina de cargar.                      |
| `size`      | `"xs" \| "sm" \| "md" \| "lg" \| "xl"`      |      | `md`        | Tamaño del avatar.                                                |
| `sizes`     | `string`                                    |      |             | Atributo `sizes` de la imagen (qué ancho ocupa en cada pantalla). |
| `src`       | `string`                                    |      |             | Image source URL                                                  |
| `srcSet`    | `string`                                    |      |             | Atributo `srcset` de la imagen, para pantallas distintas.         |
| `variant`   | `"circular" \| "rounded" \| "square"`       |      | `circular`  | Forma del avatar.                                                 |

**Tipos de `@rubenpazch/avatar`**

- `AvatarSize` = `"xs" | "sm" | "md" | "lg" | "xl"`
- `AvatarVariant` = `"circular" | "rounded" | "square"`
- `AvatarGroupSpacing` = `"small" | "medium" | number`
