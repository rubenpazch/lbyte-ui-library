# @rubenpazch/info-tip

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Icono ⓘ o ⚠ junto a un campo o título que muestra su explicación en un tooltip al pasar el mouse o enfocarlo; el texto es su nombre accesible.

- **Usar cuando:** Explicar qué significa un campo o qué le falta sin agregar líneas bajo cada control, sobre todo en filas compactas.
- **Evitar cuando:** Si la ayuda debe leerse siempre usa el hint del campo; para un error que impide guardar, el error del campo o un Alert.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/info-tip
```

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<InfoTip text="Se calcula con el tipo de cambio del día." />
```

## InfoTip

Icono junto a un campo o un título que dice, al pasar el mouse o al enfocarlo, qué significa
(ⓘ) o qué le falta (⚠): la explicación no ocupa líneas bajo cada control. Se alcanza con Tab y
su texto es su nombre accesible.

| Prop        | Tipo                                     | Req. | Por defecto | Descripción                                                                                        |
| ----------- | ---------------------------------------- | ---- | ----------- | -------------------------------------------------------------------------------------------------- |
| `text`      | `string`                                 | sí   |             | Lo que se explica. Es también el nombre accesible del icono.                                       |
| `className` | `string`                                 |      |             | Clase extra para márgenes o posición.                                                              |
| `placement` | `"top" \| "bottom" \| "left" \| "right"` |      | `top`       | Posición del tooltip: top (por defecto), bottom, left o right.                                     |
| `tone`      | `"info" \| "warning"`                    |      | `info`      | info (ⓘ, qué significa el campo) o warning (⚠, qué le falta o no cuadra, en color de advertencia). |

<!-- catalogo:fin -->
