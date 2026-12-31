<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# CardHeader

Cabecera de Card con título, subtítulo y acciones.

```tsx
import { CardHeader } from "@rubenpazch/ui";
```

- **Usar cuando:** Agrupar la información de un registro o una sección del panel: resúmenes, KPIs, fichas.
- **Evitar cuando:** Listas largas de registros comparables: usa DataTable.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/presentación-card--docs>

Del mismo paquete: [Card](Card.md), [CardBody](CardBody.md), [CardFooter](CardFooter.md).

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<Card>
  <CardHeader title="Resumen" />
  <CardBody>3 ventas hoy</CardBody>
</Card>
```

## Props

| Prop       | Tipo        | Req. | Por defecto | Descripción                            |
| ---------- | ----------- | ---- | ----------- | -------------------------------------- |
| `actions`  | `ReactNode` |      |             | Acciones a la derecha (botones, menú). |
| `subtitle` | `ReactNode` |      |             | Texto secundario bajo el título.       |
| `title`    | `ReactNode` |      |             | Título de la tarjeta.                  |
