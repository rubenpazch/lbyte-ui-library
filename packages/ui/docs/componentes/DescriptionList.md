<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# DescriptionList

Pares etiqueta/valor de solo lectura (`<dl>`): resumen de un registro.

```tsx
import { DescriptionList } from "@rubenpazch/ui";
```

- **Usar cuando:** Mostrar varios datos de solo lectura de un registro, con etiquetas.
- **Evitar cuando:** Datos tabulares de muchos registros: usa DataTable. Una sola fila con icono: usa InfoRow.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/presentación-descriptionlist--docs>

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<DescriptionList
  items={[
    { label: "Documento", value: "DNI 45678912" },
    { label: "Ciudad", value: "Cusco" },
  ]}
/>
```

## Props

| Prop         | Tipo                          | Req. | Por defecto | Descripción                                                                                                                                 |
| ------------ | ----------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `items`      | `DescriptionItem[]`           | sí   |             | Pares etiqueta/valor: `{ label, value?, highlight?, fullWidth? }`.                                                                          |
| `className`  | `string`                      |      |             |                                                                                                                                             |
| `columns`    | `1 \| 2 \| 3`                 |      | `2`         | Columnas en pantallas anchas (en móvil siempre 1). Por defecto 2.                                                                           |
| `emptyText`  | `ReactNode`                   |      |             | Texto si no hay ningún dato.                                                                                                                |
| `emptyValue` | `ReactNode`                   |      | `—`         | Qué mostrar si un valor está vacío.                                                                                                         |
| `footnote`   | `ReactNode`                   |      |             | Nota al pie (fuente de los datos, aclaraciones).                                                                                            |
| `labels`     | `Partial<{ empty: string; }>` |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`. |
| `title`      | `ReactNode`                   |      |             | Título opcional sobre la lista.                                                                                                             |

**Tipos de `@rubenpazch/description-list`**

- `DescriptionItem`: Un par etiqueta–valor de `DescriptionList`.
  - `label: React.ReactNode` — Etiqueta: "Remitente", "Fecha de ingreso".
  - `value?: React.ReactNode` — Valor. Vacío (null, undefined o "") muestra `emptyValue`.
  - `highlight?: boolean` — Resalta el valor (p. ej. un dato importante o inferido).
  - `fullWidth?: boolean` — Ocupa toda la fila (textos largos: asunto, observaciones).
