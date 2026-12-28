# @rubenpazch/filters

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Filtros de una lista: botón «Filtros (n)» que abre un cajón a la derecha con los campos, y en la vista solo los filtros aplicados como chips que se quitan uno por uno y «Quitar todos los filtros».

- **Usar cuando:** Listas o tablas con varios filtros que no deben llenar la pantalla; con la búsqueda o el agrupar a la vista en `leading`.
- **Evitar cuando:** Uno o dos filtros que se cambian a cada rato: ponlos a la vista con Select o SegmentedControl.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/filters
```

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
const [ciudad, setCiudad] = useState("cusco");
return (
  <Filters
    applied={
      ciudad
        ? [
            {
              id: "ciudad",
              label: `Ciudad: ${ciudad}`,
              onRemove: () => setCiudad(""),
            },
          ]
        : []
    }
    onClearAll={() => setCiudad("")}
  >
    <TextInput label="Ciudad" value={ciudad} onChange={setCiudad} />
  </Filters>
);
```

## Filters

Filtros de una lista: los campos van en un cajón que se abre desde la derecha y la vista
solo muestra los filtros aplicados (chips que se quitan uno por uno) y "Quitar todos".

| Prop           | Tipo                                                                                                                            | Req. | Por defecto | Descripción                                                                                                                                                 |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------- | ---- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `applied`      | `AppliedFilter[]`                                                                                                               | sí   |             | Filtros aplicados: la vista solo muestra estos, como chips que se quitan uno por uno.                                                                       |
| `children`     | `ReactNode`                                                                                                                     | sí   |             | Los campos de los filtros (Select, DateInput…). Se muestran en el cajón de la derecha.                                                                      |
| `onClearAll`   | `() => void`                                                                                                                    | sí   |             | Quita todos los filtros (botón en la vista y en el cajón).                                                                                                  |
| `className`    | `string`                                                                                                                        |      |             | Clase extra para márgenes o posición.                                                                                                                       |
| `defaultOpen`  | `boolean`                                                                                                                       |      | `false`     | Abierto al inicio (no controlado).                                                                                                                          |
| `labels`       | `Partial<{ open: string; openCount: string; title: string; applied: string; remove: string; clearAll: string; done: string; }>` |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`): `open`, `openCount`, `title`, `applied`, `remove`, `clearAll` y `done`.     |
| `leading`      | `ReactNode`                                                                                                                     |      |             | Controles que van antes del botón "Filtros" en la misma fila (búsqueda, agrupar). Lo que se escribe a cada rato queda a la vista; los filtros, en el cajón. |
| `onOpenChange` | `(open: boolean) => void`                                                                                                       |      |             | Al abrir o cerrar el cajón.                                                                                                                                 |
| `open`         | `boolean`                                                                                                                       |      |             | Cajón abierto (controlado, p. ej. desde la URL).                                                                                                            |
| `title`        | `string`                                                                                                                        |      |             | Título del cajón (por defecto "Filtros").                                                                                                                   |
| `trailing`     | `ReactNode`                                                                                                                     |      |             | Controles al final de la misma fila, a la derecha (densidad de la tabla, exportar).                                                                         |

**Tipos de `@rubenpazch/filters`**

- `AppliedFilter`: Un filtro aplicado, como se muestra en la vista.
  - `id: string` — Identificador estable (la clave del filtro).
  - `label: string` — Qué filtra, en palabras: "Estado: Activo".
  - `onRemove: () => void` — Quita solo este filtro.

<!-- catalogo:fin -->
