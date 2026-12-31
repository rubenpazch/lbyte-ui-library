<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# DensityToggle

Elige la densidad de una tabla o lista: cómoda o compacta. Dos botones unidos con icono y
texto; la opción activa queda resaltada (radiogroup, flechas del teclado).

```tsx
import { DensityToggle } from "@rubenpazch/ui";
```

- **Usar cuando:** Tablas largas donde unos quieren ver más filas a la vez (compacta: DataTable con `dense` y `nowrap`) y otros leer con aire.
- **Evitar cuando:** Para elegir entre vistas distintas de los datos (Hoy | Línea de tiempo) usa SegmentedControl.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/datos-densitytoggle--docs>

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
const [densidad, setDensidad] = useState<Density>("comfortable");
return <DensityToggle value={densidad} onChange={setDensidad} />;
```

## Props

| Prop        | Tipo                                                                | Req. | Por defecto | Descripción                                                                                                                                 |
| ----------- | ------------------------------------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `onChange`  | `(value: Density) => void`                                          | sí   |             | Recibe la densidad elegida.                                                                                                                 |
| `value`     | `"comfortable" \| "compact"`                                        | sí   |             | Densidad elegida: comfortable (filas holgadas) o compact (una línea por fila).                                                              |
| `className` | `string`                                                            |      |             | Clase extra.                                                                                                                                |
| `labels`    | `Partial<{ label: string; comfortable: string; compact: string; }>` |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`. |
| `size`      | `"sm" \| "md"`                                                      |      | `sm`        | sm (por defecto, junto a filtros y tablas) o md.                                                                                            |

**Tipos de `@rubenpazch/density-toggle`**

- `Density` = `"comfortable" | "compact"`: `comfortable` (filas holgadas) o `compact` (una línea por fila).
