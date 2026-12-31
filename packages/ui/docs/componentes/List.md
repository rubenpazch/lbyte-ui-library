<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# List

Lista vertical de filas con separadores (`<ul>`): partidos, socios, registros de un catálogo.
Cada fila es un `ListItem`.

```tsx
import { List } from "@rubenpazch/ui";
```

- **Usar cuando:** Listados cortos o en el celular: partidos, socios, registros de un catálogo, resultados de una búsqueda.
- **Evitar cuando:** Datos con varias columnas para comparar u ordenar: usa DataTable. Pares etiqueta/valor de un registro: usa DescriptionList.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/presentación-list--docs>

Del mismo paquete: [ListItem](ListItem.md).

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<List>
  <ListItem
    title="Ana Quispe"
    description="Cusco"
    onClick={() => abrir("ana")}
  />
  <ListItem title="Luis Mamani" description="Lima" muted />
</List>
```

## Props

| Prop         | Tipo                    | Req. | Por defecto | Descripción                                                                            |
| ------------ | ----------------------- | ---- | ----------- | -------------------------------------------------------------------------------------- |
| `children`   | `ReactNode`             | sí   |             | Filas: componentes `ListItem`.                                                         |
| `aria-label` | `string`                |      |             | Nombre accesible de la lista ("Próximos partidos").                                    |
| `className`  | `string`                |      |             | Clase extra para márgenes o posición.                                                  |
| `variant`    | `"outlined" \| "plain"` |      | `outlined`  | outlined (tarjeta con borde, por defecto) o plain (sin borde, dentro de otra tarjeta). |
