<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# VisuallyHidden

Texto que no se ve pero sí leen los lectores de pantalla: el nombre de un
botón que solo tiene icono, un título de sección implícito o un dato que la
pantalla muestra con color.

```tsx
import { VisuallyHidden } from "@rubenpazch/ui";
```

- **Usar cuando:** Todo texto de una pantalla que necesite un tamaño, peso o color distinto del heredado: títulos de página y sección, descripciones secundarias, rótulos en mayúsculas, montos con cifras alineadas, textos que se cortan con «…».
- **Evitar cuando:** Para estados o categorías usa Badge; para un par rótulo–valor usa InfoRow o DescriptionList; para avisos usa Alert; para enlaces de navegación usa el Link del router con tono link.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/presentación-text--docs>

Del mismo paquete: [Text](Text.md), [Heading](Heading.md).

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<Stack gap={1}>
  <Heading level={2}>Ventas del día</Heading>
  <Text tone="muted" size="sm">
    Actualizado hace un momento
  </Text>
</Stack>
```

## Props

| Prop       | Tipo                                                                    | Req. | Por defecto | Descripción                                                |
| ---------- | ----------------------------------------------------------------------- | ---- | ----------- | ---------------------------------------------------------- |
| `as`       | `"p" \| "span" \| "div" \| "label" \| "legend" \| "h1" \| "h2" \| "h3"` |      | `span`      | Etiqueta HTML: `span` (por defecto), `div`, `h2`, `label`… |
| `children` | `ReactNode`                                                             |      |             | Texto que solo leen los lectores de pantalla.              |
| `htmlFor`  | `string`                                                                |      |             | Para `as="label"`: id del campo que describe.              |

**Tipos de `@rubenpazch/text`**

- `TextStyleProps`: Props de estilo comunes a `Text` y `Heading`.
  - `size?: TextResponsive<TextSize>` — Tamaño de letra; acepta valores por punto de quiebre (`{ base: "sm", md: "md" }`). Sin valor hereda el del contenedor.
  - `weight?: TextWeight` — Peso de la letra. Sin valor hereda el del contenedor.
  - `tone?: TextTone` — Color según su papel: `muted` (secundario), `danger`, `link`…
  - `align?: TextAlign` — Alineación horizontal.
  - `caps?: boolean` — Mayúsculas con un poco más de espacio entre letras (rótulos como «ESFERA»).
  - `truncate?: boolean` — Corta con «…» lo que no entra en una línea.
  - `lineClamp?: 1 | 2 | 3 | 4` — Muestra a lo más este número de líneas y corta el resto con «…».
  - `wrap?: TextWrap` — Cómo se cortan las líneas.
  - `leading?: TextLeading` — Interlineado. Sin valor, el que corresponde al tamaño.
  - `mono?: boolean` — Letra monoespaciada (códigos, montos alineados).
  - `numeric?: boolean` — Cifras del mismo ancho, para columnas de números.
  - `italic?: boolean` — Cursiva.
- `TextSize` = `"2xs" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl"`: Tamaños de la escala `--lb-font-size-*` (md = 16 px, el del cuerpo; 2xs, solo rótulos de una palabra).
- `TextWeight` = `"regular" | "medium" | "semibold" | "bold"`: Pesos de la escala `--lb-font-weight-*`.
- `TextTone` = `"inherit" | "default" | "muted" | "primary" | "link" | "danger" | "warning" | "success" | "info" | "violet" | "indigo" | "onColor"`: Color del texto según su papel. `inherit` (por defecto en Text) toma el color del contenedor, p. ej. dentro de un Alert o un botón.
- `TextAlign` = `"start" | "center" | "end"`
- `TextWrap` = `"normal" | "nowrap" | "break" | "preLine"`: Cómo se cortan las líneas: `nowrap` (una sola línea), `break` (parte palabras largas) o `preLine` (respeta los saltos de línea del texto).
- `TextLeading` = `"none" | "tight" | "snug" | "normal" | "relaxed"`
- `TextElement` = `"p" | "span" | "div" | "label" | "strong" | "em" | "small" | "dt" | "dd" | "li" | "legend" | "figcaption" | "time" | "code" | "abbr"`: Etiquetas de texto que puede renderizar Text.
- `TextBreakpoint` = `"base" | "sm" | "md" | "lg" | "xl"`: Puntos de quiebre (ancho mínimo): sm 640px, md 768px, lg 1024px, xl 1280px.
- `TextResponsive` = `T | Partial<Record<TextBreakpoint, T>>`: Un valor fijo o uno por punto de quiebre: `{ base: "xl", md: "2xl" }`.
- `HeadingLevel` = `1 | 2 | 3 | 4 | 5 | 6`
