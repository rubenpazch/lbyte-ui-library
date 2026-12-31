# Avatar

Generated component package.

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Avatar de persona (imagen, iniciales o icono) y AvatarGroup para varios.

- **Usar cuando:** Mostrar quién es un usuario, autor o responsable.
- **Evitar cuando:** Logos o imágenes de contenido: usa <img>.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/avatar
```

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<AvatarGroup max={3}>
  <Avatar alt="Ana Quispe" />
  <Avatar alt="Luis Mamani" src="/fotos/luis.jpg" />
</AvatarGroup>
```

## Avatar

Foto o iniciales de una persona. Si no hay `src` o la imagen falla, muestra `children`,
luego las iniciales de `alt` y, al final, un icono genérico.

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

## AvatarGroup

Fila de Avatar superpuestos. Con `max` muestra solo los primeros y un "+N" con el resto
(o lo que devuelva `renderSurplus`).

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

<!-- catalogo:fin -->
