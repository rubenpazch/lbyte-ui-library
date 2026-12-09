# PrescriptionEyeCard

Generated component package.

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

OBSOLETO. Datos de un ojo de la receta óptica (PrescriptionEyeCard) y campo individual (PrescriptionFieldCard).

- **Usar cuando:** Mostrar o comparar los valores de un ojo en apps de óptica.
- **Evitar cuando:** Siempre en apps nuevas: está obsoleto. Arma la vista con Card, DescriptionList, Badge y Menu. Cualquier dato que no sea una receta óptica.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/prescription-eye-card
```

## PrescriptionEyeCard

Obsoleto: datos de un ojo de una receta óptica. En apps nuevas arma la vista con Card y
DescriptionList.

| Prop              | Tipo                                         | Req. | Por defecto | Descripción |
| ----------------- | -------------------------------------------- | ---- | ----------- | ----------- |
| `eye`             | `"OD" \| "OI"`                               | sí   |             |             |
| `eyeInfo`         | `PrescriptionEyeInfo`                        | sí   |             |             |
| `labels`          | `PrescriptionEyeCardLabels`                  | sí   |             |             |
| `prismBaseLookup` | `{ getNameByKey: (key: string) => string; }` | sí   |             |             |

Tipos: `PrescriptionEyeInfo`, `PrescriptionEyeCardLabels`, `PrescriptionEyeCardProps`.

<!-- catalogo:fin -->
