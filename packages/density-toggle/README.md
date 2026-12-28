# @rubenpazch/density-toggle

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Dos botones unidos (Cómoda | Compacta) con icono y texto para elegir la densidad de una tabla o lista; la opción activa queda resaltada.

- **Usar cuando:** Tablas largas donde unos quieren ver más filas a la vez (compacta: DataTable con `dense` y `nowrap`) y otros leer con aire.
- **Evitar cuando:** Para elegir entre vistas distintas de los datos (Hoy | Línea de tiempo) usa SegmentedControl.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/density-toggle
```

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
const [densidad, setDensidad] = useState<Density>("comfortable");
return <DensityToggle value={densidad} onChange={setDensidad} />;
```

## DensityToggle

Elige la densidad de una tabla o lista: cómoda o compacta. Dos botones unidos con icono y
texto; la opción activa queda resaltada (radiogroup, flechas del teclado).

| Prop        | Tipo                                                                | Req. | Por defecto | Descripción                                                                                                                                 |
| ----------- | ------------------------------------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `onChange`  | `(value: Density) => void`                                          | sí   |             | Recibe la densidad elegida.                                                                                                                 |
| `value`     | `"comfortable" \| "compact"`                                        | sí   |             | Densidad elegida: comfortable (filas holgadas) o compact (una línea por fila).                                                              |
| `className` | `string`                                                            |      |             | Clase extra.                                                                                                                                |
| `labels`    | `Partial<{ label: string; comfortable: string; compact: string; }>` |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`. |
| `size`      | `"sm" \| "md"`                                                      |      | `sm`        | sm (por defecto, junto a filtros y tablas) o md.                                                                                            |

**Tipos de `@rubenpazch/density-toggle`**

- `Density` = `"comfortable" | "compact"`: `comfortable` (filas holgadas) o `compact` (una línea por fila).

<!-- catalogo:fin -->
