# @rubenpazch/text

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Text (párrafos, rótulos, montos) y Heading (h1…h6) con tamaño, peso, color según su papel (muted, danger, link…), mayúsculas de rótulo, truncado y cortes de línea, solo con props y sin márgenes; VisuallyHidden para texto que solo leen los lectores de pantalla.

- **Usar cuando:** Todo texto de una pantalla que necesite un tamaño, peso o color distinto del heredado: títulos de página y sección, descripciones secundarias, rótulos en mayúsculas, montos con cifras alineadas, textos que se cortan con «…».
- **Evitar cuando:** Para estados o categorías usa Badge; para un par rótulo–valor usa InfoRow o DescriptionList; para avisos usa Alert; para enlaces de navegación usa el Link del router con tono link.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/text
```

## Text

Texto con la tipografía de la librería: tamaño, peso, color según su papel y
cortes de línea, sin escribir clases. No agrega márgenes: el espacio entre
bloques lo dan Stack, Inline o Grid.

| Prop        | Tipo                                                                                                                                                 | Req. | Por defecto | Descripción                                                                                                            |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---- | ----------- | ---------------------------------------------------------------------------------------------------------------------- |
| `align`     | `"start" \| "center" \| "end"`                                                                                                                       |      |             | Alineación horizontal.                                                                                                 |
| `as`        | `"p" \| "span" \| "div" \| "label" \| "strong" \| "em" \| "small" \| "dt" \| "dd" \| "li" \| "legend" \| "figcaption" \| "time" \| "code" \| "abbr"` |      | `p`         | Etiqueta HTML: `p` (por defecto), `span`, `div`, `label`, `dt`, `dd`…                                                  |
| `caps`      | `boolean`                                                                                                                                            |      |             | Mayúsculas con un poco más de espacio entre letras (rótulos como «ESFERA»).                                            |
| `children`  | `ReactNode`                                                                                                                                          |      |             | Texto.                                                                                                                 |
| `className` | `string`                                                                                                                                             |      |             | Clase extra (para márgenes o posición, no para el estilo del texto).                                                   |
| `dateTime`  | `string`                                                                                                                                             |      |             | Para `as="time"`: fecha en formato de máquina.                                                                         |
| `htmlFor`   | `string`                                                                                                                                             |      |             | Para `as="label"`: id del campo que describe.                                                                          |
| `italic`    | `boolean`                                                                                                                                            |      |             | Cursiva.                                                                                                               |
| `leading`   | `"normal" \| "none" \| "tight" \| "snug" \| "relaxed"`                                                                                               |      |             | Interlineado. Sin valor, el que corresponde al tamaño.                                                                 |
| `lineClamp` | `1 \| 2 \| 3 \| 4`                                                                                                                                   |      |             | Muestra a lo más este número de líneas y corta el resto con «…».                                                       |
| `mono`      | `boolean`                                                                                                                                            |      |             | Letra monoespaciada (códigos, montos alineados).                                                                       |
| `numeric`   | `boolean`                                                                                                                                            |      |             | Cifras del mismo ancho, para columnas de números.                                                                      |
| `ref`       | `null \| (instance: HTMLElement \| null) => void \| (() => VoidOrUndefinedOnly) \| RefObject<HTMLElement \| null>`                                   |      |             | Referencia al elemento del DOM.                                                                                        |
| `size`      | `"sm" \| "md" \| "lg" \| "xl" \| "xs" \| "2xl" \| "3xl" \| "4xl" \| "5xl" \| Partial<Record<TextBreakpoint, TextSize>>`                              |      |             | Tamaño de letra; acepta valores por punto de quiebre (`{ base: "sm", md: "md" }`). Sin valor hereda el del contenedor. |
| `tone`      | `"inherit" \| "default" \| "muted" \| "primary" \| "link" \| "danger" \| "warning" \| "success" \| "info" \| "violet" \| "indigo" \| "onColor"`      |      | `inherit`   | Color según su papel: `muted` (secundario), `danger`, `link`…                                                          |
| `truncate`  | `boolean`                                                                                                                                            |      |             | Corta con «…» lo que no entra en una línea.                                                                            |
| `weight`    | `"regular" \| "medium" \| "semibold" \| "bold"`                                                                                                      |      |             | Peso de la letra. Sin valor hereda el del contenedor.                                                                  |
| `wrap`      | `"normal" \| "nowrap" \| "break" \| "preLine"`                                                                                                       |      |             | Cómo se cortan las líneas.                                                                                             |

## Heading

Título de una página, sección o tarjeta (`h1`…`h6`) con la tipografía de la
librería: el tamaño sale del nivel y se puede cambiar con `size`. Sin márgenes.

| Prop        | Tipo                                                                                                                                            | Req. | Por defecto                | Descripción                                                                                                            |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ---- | -------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `align`     | `"start" \| "center" \| "end"`                                                                                                                  |      |                            | Alineación horizontal.                                                                                                 |
| `as`        | `"p" \| "span" \| "div" \| "legend" \| "caption"`                                                                                               |      |                            | Otra etiqueta con el aspecto de título (`div`, `legend`, `p`…), cuando no corresponde un `h*` en el documento.         |
| `caps`      | `boolean`                                                                                                                                       |      |                            | Mayúsculas con un poco más de espacio entre letras (rótulos como «ESFERA»).                                            |
| `children`  | `ReactNode`                                                                                                                                     |      |                            | Texto del título.                                                                                                      |
| `className` | `string`                                                                                                                                        |      |                            | Clase extra (para márgenes o posición, no para el estilo del texto).                                                   |
| `italic`    | `boolean`                                                                                                                                       |      |                            | Cursiva.                                                                                                               |
| `leading`   | `"normal" \| "none" \| "tight" \| "snug" \| "relaxed"`                                                                                          |      |                            | Interlineado. Sin valor, el que corresponde al tamaño.                                                                 |
| `level`     | `1 \| 2 \| 3 \| 4 \| 5 \| 6`                                                                                                                    |      | `2`                        | Nivel del título en el documento (`h1`…`h6`): ordénalos sin saltos. Define también el tamaño por defecto.              |
| `lineClamp` | `1 \| 2 \| 3 \| 4`                                                                                                                              |      |                            | Muestra a lo más este número de líneas y corta el resto con «…».                                                       |
| `mono`      | `boolean`                                                                                                                                       |      |                            | Letra monoespaciada (códigos, montos alineados).                                                                       |
| `numeric`   | `boolean`                                                                                                                                       |      |                            | Cifras del mismo ancho, para columnas de números.                                                                      |
| `ref`       | `null \| (instance: HTMLElement \| null) => void \| (() => VoidOrUndefinedOnly) \| RefObject<HTMLElement \| null>`                              |      |                            | Referencia al elemento del DOM.                                                                                        |
| `size`      | `"sm" \| "md" \| "lg" \| "xl" \| "xs" \| "2xl" \| "3xl" \| "4xl" \| "5xl" \| Partial<Record<TextBreakpoint, TextSize>>`                         |      |                            | Tamaño de letra; acepta valores por punto de quiebre (`{ base: "sm", md: "md" }`). Sin valor hereda el del contenedor. |
| `tone`      | `"inherit" \| "default" \| "muted" \| "primary" \| "link" \| "danger" \| "warning" \| "success" \| "info" \| "violet" \| "indigo" \| "onColor"` |      | `"default" as TextTone`    | Color según su papel: `muted` (secundario), `danger`, `link`…                                                          |
| `truncate`  | `boolean`                                                                                                                                       |      |                            | Corta con «…» lo que no entra en una línea.                                                                            |
| `weight`    | `"regular" \| "medium" \| "semibold" \| "bold"`                                                                                                 |      | `"semibold" as TextWeight` | Peso de la letra. Sin valor hereda el del contenedor.                                                                  |
| `wrap`      | `"normal" \| "nowrap" \| "break" \| "preLine"`                                                                                                  |      |                            | Cómo se cortan las líneas.                                                                                             |

## VisuallyHidden

Texto que no se ve pero sí leen los lectores de pantalla: el nombre de un
botón que solo tiene icono, un título de sección implícito o un dato que la
pantalla muestra con color.

| Prop       | Tipo                                                                    | Req. | Por defecto | Descripción                                                |
| ---------- | ----------------------------------------------------------------------- | ---- | ----------- | ---------------------------------------------------------- |
| `as`       | `"p" \| "span" \| "div" \| "label" \| "legend" \| "h1" \| "h2" \| "h3"` |      | `span`      | Etiqueta HTML: `span` (por defecto), `div`, `h2`, `label`… |
| `children` | `ReactNode`                                                             |      |             | Texto que solo leen los lectores de pantalla.              |
| `htmlFor`  | `string`                                                                |      |             | Para `as="label"`: id del campo que describe.              |

Tipos: `TextProps`, `TextStyleProps`, `TextSize`, `TextWeight`, `TextTone`, `TextAlign`, `TextWrap`, `TextLeading`, `TextElement`, `TextBreakpoint`, `TextResponsive`, `HeadingProps`, `HeadingLevel`, `VisuallyHiddenProps`.

<!-- catalogo:fin -->
