<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# Card

Contenedor con borde o sombra para agrupar información. Usa CardHeader, CardBody y CardFooter.

```tsx
import { Card } from "@rubenpazch/ui";
```

- **Usar cuando:** Agrupar la información de un registro o una sección del panel: resúmenes, KPIs, fichas.
- **Evitar cuando:** Listas largas de registros comparables: usa DataTable.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/presentación-card--docs>

Del mismo paquete: [CardHeader](CardHeader.md), [CardBody](CardBody.md), [CardFooter](CardFooter.md).

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<Card>
  <CardHeader title="Resumen" />
  <CardBody>3 ventas hoy</CardBody>
</Card>
```

## Props

| Prop       | Tipo                                      | Req. | Por defecto | Descripción                                                                                                                                                         |
| ---------- | ----------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `as`       | `"div" \| "section" \| "article" \| "li"` |      | `div`       | Etiqueta HTML: div (por defecto), section, article o li.                                                                                                            |
| `onClick`  | `MouseEventHandler<HTMLElement>`          |      |             | Si se pasa, la tarjeta es clicable (sombra al pasar y foco con teclado).                                                                                            |
| `overflow` | `"hidden" \| "visible"`                   |      | `hidden`    | hidden (por defecto) recorta el contenido en las esquinas redondeadas; visible deja salir lo que se despliega dentro (calendario de un DateInput, tooltips, menús). |
| `padding`  | `"none" \| "sm" \| "md" \| "lg"`          |      | `none`      | Relleno interno cuando no se usan CardHeader/CardBody: none, sm, md (por defecto) o lg.                                                                             |
| `variant`  | `"outlined" \| "elevated"`                |      | `outlined`  | outlined (borde, por defecto) o elevated (sombra).                                                                                                                  |
