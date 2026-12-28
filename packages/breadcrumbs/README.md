# @rubenpazch/breadcrumbs

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Migas de pan sueltas (nav + ol, página actual con aria-current): en el teléfono quedan en una línea (casa › … › padre › actual) y los niveles del medio se abren desde «…»; acepta el Link del router.

- **Usar cuando:** La ruta global de la app, p. ej. en el subheader de AppShell, o cuando no hay un título h1 junto a las migas.
- **Evitar cuando:** Arriba de una página con su título: usa PageHeader (trae sus propias migas). Para pasos de un proceso: usa Stepper.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/breadcrumbs
```

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<Breadcrumbs
  items={[{ label: "Clientes", href: "/clientes" }, { label: "Ana Quispe" }]}
/>
```

## Breadcrumbs

Migas de pan (`nav` + `ol`): Inicio › Pacientes › María › Receta #218. La página actual lleva
`aria-current="page"` y no es enlace. En tablet y escritorio se ve la ruta completa; en el
teléfono, una sola línea: casa › «…» › padre › actual, con los niveles del medio en un menú.
No se muestra si solo hay un nivel.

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

<!-- catalogo:fin -->

## Uso

La app arma `items` (de su ruta, de los datos del registro abierto…); el componente solo los muestra.

```tsx
import { AppShell, Breadcrumbs } from "@rubenpazch/ui";
import { Link, type LinkProps } from "react-router-dom";

// React Router usa `to`: se adapta a `href`.
const RouterLink = ({
  href,
  ...props
}: Omit<LinkProps, "to"> & { href: string }) => <Link to={href} {...props} />;

<AppShell
  subheader={
    <Breadcrumbs
      linkComponent={RouterLink}
      items={[
        { label: "Inicio", href: "/" },
        { label: "Pacientes", href: "/pacientes" },
        { label: "María Quispe", href: "/pacientes/68" },
        { label: "Receta #218" }, // la actual: aria-current="page", nunca enlace
      ]}
    />
  }
>
  …
</AppShell>;
```

- **Tablet y escritorio (≥ 768 px):** la ruta completa; si no entra, baja de línea.
- **Teléfono (< 768 px):** una línea: casa › «…» › padre › actual. El padre se corta primero
  (con «…» al final del texto) y la actual ocupa hasta el 60 % del ancho. «…» abre un menú con
  los niveles ocultos (Escape o clic fuera lo cierran). `collapse={false}` lo desactiva.
- Un nivel sin `href` se muestra como texto (p. ej. un registro que todavía no se puede abrir).
- Con un solo nivel (solo el inicio) no se muestra nada.
