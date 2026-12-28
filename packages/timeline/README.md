# @rubenpazch/timeline

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Línea de tiempo vertical: historial de un trámite, pedido o expediente (eventos con estado, fecha y descripción).

- **Usar cuando:** Mostrar el historial o seguimiento de algo en orden cronológico.
- **Evitar cuando:** Pasos de un proceso que el usuario recorre ahora: usa Stepper.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/timeline
```

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<Timeline
  items={[
    { id: 1, title: "Pedido recibido", date: "3 mar" },
    { id: 2, title: "En taller", date: "4 mar" },
  ]}
/>
```

## Timeline

Línea de tiempo vertical: historial de un trámite, pedido o expediente, en orden.
Genérica: el significado de cada estado lo decide la app (p. ej. un envoltorio local que
convierte los estados del trámite en `items`).

| Prop            | Tipo                          | Req. | Por defecto | Descripción                                                                                                                                 |
| --------------- | ----------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `items`         | `TimelineItem[]`              | sí   |             | Eventos en orden `{ id?, title, description?, date?, dateTime?, status? }`.                                                                 |
| `aria-label`    | `string`                      |      |             | Nombre accesible de la lista, p. ej. "Historial del trámite".                                                                               |
| `className`     | `string`                      |      |             |                                                                                                                                             |
| `dense`         | `boolean`                     |      | `false`     | Más compacto (menos espacio entre eventos).                                                                                                 |
| `emptyText`     | `ReactNode`                   |      |             | Texto cuando no hay eventos.                                                                                                                |
| `highlightLast` | `boolean`                     |      | `false`     | El último evento se marca como el estado actual (anillo y negrita).                                                                         |
| `labels`        | `Partial<{ empty: string; }>` |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`. |

**Tipos de `@rubenpazch/timeline`**

- `TimelineItem`: Un hito de `Timeline`.
  - `id?: string | number` — Clave estable (por defecto, la posición).
  - `title: React.ReactNode` — Qué pasó: "Documento derivado", "Pago registrado".
  - `description?: React.ReactNode` — Detalle opcional: quién, a dónde, observaciones.
  - `date?: string` — Cuándo. Texto ya formateado o fecha ISO (se muestra tal cual en `<time>`).
  - `dateTime?: string` — Valor ISO para `<time dateTime>` si `date` es texto ya formateado.
  - `status?: TimelineStatus` — Color del punto según el significado del evento.
  - `icon?: React.ReactNode` — Icono dentro del punto (en lugar del punto simple).
- `TimelineStatus` = `"default" | "primary" | "success" | "warning" | "danger" | "info"`

<!-- catalogo:fin -->
