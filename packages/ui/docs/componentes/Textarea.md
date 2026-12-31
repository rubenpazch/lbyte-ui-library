<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# Textarea

Área de texto con etiqueta, ayuda, error, contador y crecimiento automático.

```tsx
import { Textarea } from "@rubenpazch/ui";
```

- **Usar cuando:** Textos de varias líneas: observaciones, motivos de anulación, descripciones.
- **Evitar cuando:** Una sola línea: usa TextInput. Texto con formato (negritas, enlaces, imágenes): usa RichTextEditor.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/formularios-textarea--docs>

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
const [nota, setNota] = useState("");
return (
  <Textarea label="Observaciones" value={nota} onChange={setNota} maxRows={6} />
);
```

## Props

| Prop         | Tipo                                                     | Req. | Por defecto | Descripción                                                                                                                                              |
| ------------ | -------------------------------------------------------- | ---- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `onChange`   | `(value: string) => void`                                | sí   |             | Recibe el texto nuevo.                                                                                                                                   |
| `value`      | `string`                                                 | sí   |             | Texto actual.                                                                                                                                            |
| `autoResize` | `boolean`                                                |      | `true`      | Crece con el contenido para que el texto se lea siempre completo, sin barra de desplazamiento (por defecto). `false` vuelve al área nativa de alto fijo. |
| `className`  | `string`                                                 |      |             | Clase extra para el contenedor (márgenes, ancho).                                                                                                        |
| `disabled`   | `boolean`                                                |      | `false`     | Campo deshabilitado.                                                                                                                                     |
| `error`      | `string`                                                 |      |             | Mensaje de error; marca el campo como inválido.                                                                                                          |
| `hint`       | `string`                                                 |      |             | Texto de ayuda bajo el campo.                                                                                                                            |
| `id`         | `string`                                                 |      |             | id del control. Si no se pasa, se genera uno.                                                                                                            |
| `label`      | `string`                                                 |      |             | Etiqueta visible del campo (se asocia al control para lectores de pantalla).                                                                             |
| `maxRows`    | `number`                                                 |      |             | Tope de filas al crecer: pasado el tope aparece la barra de desplazamiento. Sin valor (por defecto) no hay tope.                                         |
| `name`       | `string`                                                 |      |             | name del control (formularios nativos y librerías de formularios).                                                                                       |
| `required`   | `boolean`                                                |      | `false`     | Campo obligatorio: muestra * y marca el control como requerido.                                                                                          |
| `rows`       | `number`                                                 |      | `4`         | Filas visibles al inicio (por defecto 4).                                                                                                                |
| `showCount`  | `boolean`                                                |      | `true`      | Muestra el contador "120/500" cuando hay maxLength.                                                                                                      |
| `size`       | `"sm" \| "md" \| "lg" \| "small" \| "medium" \| "large"` |      |             | Tamaño del texto y del relleno: `sm` (paneles compactos), `md` (por defecto) o `lg`, como los demás campos. La etiqueta no cambia.                       |
| `warning`    | `string`                                                 |      |             | Advertencia (no bloquea).                                                                                                                                |
