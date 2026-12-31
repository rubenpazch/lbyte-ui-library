<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# Breadcrumbs

Migas de pan (`nav` + `ol`): Inicio › Pacientes › María › Receta #218. La página actual lleva
`aria-current="page"` y no es enlace. En tablet y escritorio se ve la ruta completa; en el
teléfono, una sola línea: casa › «…» › padre › actual, con los niveles del medio en un menú.
No se muestra si solo hay un nivel.

```tsx
import { Breadcrumbs } from "@rubenpazch/ui";
```

- **Usar cuando:** La ruta global de la app, p. ej. en el subheader de AppShell, o cuando no hay un título h1 junto a las migas.
- **Evitar cuando:** Arriba de una página con su título: usa PageHeader (trae sus propias migas). Para pasos de un proceso: usa Stepper.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/navegación-breadcrumbs--docs>

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<Breadcrumbs
  items={[{ label: "Clientes", href: "/clientes" }, { label: "Ana Quispe" }]}
/>
```

## Props

| Prop            | Tipo                                                 | Req. | Por defecto | Descripción                                                                                                                                                 |
| --------------- | ---------------------------------------------------- | ---- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `items`         | `BreadcrumbItem[]`                                   | sí   |             | Niveles de la ruta: el primero es el inicio y el último la página actual.                                                                                   |
| `className`     | `string`                                             |      |             | Clase extra para márgenes o posición.                                                                                                                       |
| `collapse`      | `boolean`                                            |      | `true`      | En el teléfono (< 768 px), deja la ruta en una línea y pliega los niveles del medio en «…». Con `false` se muestra la ruta completa también en el teléfono. |
| `homeIcon`      | `ReactNode`                                          |      |             | Icono del inicio en el teléfono, donde el primer nivel muestra solo el icono. Por defecto una casa.                                                         |
| `labels`        | `Partial<{ navigation: string; showMore: string; }>` |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`.                 |
| `linkComponent` | `ElementType<any, keyof IntrinsicElements>`          |      | `a`         | Componente de enlace (p. ej. Link de Next.js o de React Router); recibe `href`. Por defecto <a>.                                                            |

**Tipos de `@rubenpazch/breadcrumbs`**

- `BreadcrumbItem`: Un nivel de `Breadcrumbs`.
  - `label: string` — Texto del nivel (también es su `title` cuando se corta con «…»).
  - `href?: string` — Enlace del nivel. Sin `href` se muestra como texto, sin navegar (p. ej. un registro que todavía no se puede abrir). En el último (página actual) se ignora.
