<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# Stepper

Progreso de un proceso en pasos numerados (asistente, formulario largo): marca los pasos
hechos, el actual y los que faltan. Con `stepClickable` se puede saltar entre pasos.

```tsx
import { Stepper } from "@rubenpazch/ui";
```

- **Usar cuando:** Asistentes y formularios de varios pasos.
- **Evitar cuando:** Navegación entre secciones independientes: usa Tabs.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/navegación-stepper--docs>

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<Stepper
  currentStep={2}
  steps={[
    { number: 1, title: "Cliente" },
    { number: 2, title: "Pago" },
  ]}
/>
```

## Props

| Prop            | Tipo                                                     | Req. | Por defecto | Descripción                                                                                                                                 |
| --------------- | -------------------------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `currentStep`   | `number`                                                 | sí   |             | `number` del paso actual: los anteriores se marcan como completos.                                                                          |
| `steps`         | `Step[]`                                                 | sí   |             | Pasos `{ number, title, link?, onClick? }`, en orden.                                                                                       |
| `ariaLabel`     | `string`                                                 |      |             | Nombre accesible de la navegación de pasos (por defecto "Progreso").                                                                        |
| `className`     | `string`                                                 |      | ``          |                                                                                                                                             |
| `labels`        | `Partial<{ label: string; }>`                            |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`. |
| `onStepChange`  | `(step: number) => void`                                 |      |             | Con `stepClickable`: recibe el `number` del paso elegido.                                                                                   |
| `size`          | `"small" \| "medium" \| "large" \| "sm" \| "md" \| "lg"` |      | `medium`    | Tamaño: sm/small, md/medium (por defecto) o lg/large.                                                                                       |
| `stepClickable` | `boolean`                                                |      | `false`     | Permite ir a otro paso con un clic (los que tengan `link` u `onClick`, o todos si hay `onStepChange`). Por defecto solo se muestran.        |
