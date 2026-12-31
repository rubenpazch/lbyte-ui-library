<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# ListItem

Fila de una `List`: icono, título y detalle a la izquierda; estado o acciones a la derecha.

```tsx
import { ListItem } from "@rubenpazch/ui";
```

- **Usar cuando:** Listados cortos o en el celular: partidos, socios, registros de un catálogo, resultados de una búsqueda.
- **Evitar cuando:** Datos con varias columnas para comparar u ordenar: usa DataTable. Pares etiqueta/valor de un registro: usa DescriptionList.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/presentación-list--docs>

Del mismo paquete: [List](List.md).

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

| Prop            | Tipo                                        | Req. | Por defecto | Descripción                                                                                                                   |
| --------------- | ------------------------------------------- | ---- | ----------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `title`         | `ReactNode`                                 | sí   |             | Texto principal de la fila.                                                                                                   |
| `aria-label`    | `string`                                    |      |             | Nombre accesible si el título no basta.                                                                                       |
| `children`      | `ReactNode`                                 |      |             | Contenido extra bajo el detalle (chips, barra de avance).                                                                     |
| `className`     | `string`                                    |      |             | Clase extra.                                                                                                                  |
| `description`   | `ReactNode`                                 |      |             | Detalle bajo el título (fecha, correo, resumen).                                                                              |
| `href`          | `string`                                    |      |             | Hace la fila un enlace.                                                                                                       |
| `leading`       | `ReactNode`                                 |      |             | Icono, avatar o imagen a la izquierda.                                                                                        |
| `linkComponent` | `ElementType<any, keyof IntrinsicElements>` |      | `a`         | Componente de enlace (p. ej. Link de Next.js). Por defecto <a>.                                                               |
| `muted`         | `boolean`                                   |      | `false`     | Atenúa la fila (registro inactivo u oculto).                                                                                  |
| `onClick`       | `() => void`                                |      |             | Hace la fila clicable (botón). Si la fila lleva botones propios, no la hagas clicable: pon un `<li>` propio dentro de `List`. |
| `trailing`      | `ReactNode`                                 |      |             | Contenido a la derecha: estado (Badge), monto, acciones.                                                                      |
| `wrap`          | `boolean`                                   |      | `false`     | Muestra el título completo en varias líneas en vez de recortarlo con "…" (mensajes, descripciones largas).                    |
