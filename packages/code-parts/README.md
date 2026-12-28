# @rubenpazch/code-parts

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Código (de producto, de reserva, de serie) como etiqueta monoespaciada con cada parte en su color: se lee y se copia entero.

- **Usar cuando:** Códigos compuestos cuyas partes significan algo (duración, día, año) y conviene distinguirlas de un vistazo; con un Tooltip que explique las partes.
- **Evitar cuando:** Para un estado o una categoría usa Badge o Chip; para un código sin partes, texto monoespaciado.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/code-parts
```

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<CodeParts
  parts={[
    { text: "PE", tone: "blue" },
    { text: "27", tone: "muted" },
  ]}
/>
```

## CodeParts

Un código mostrado como etiqueta, con cada parte en su color (PE-10DAFFPEW-27): se lee y se
copia como el código mismo, y un lector de pantalla lo lee entero. Acepta ref y eventos, así que
puede ir dentro de un Tooltip que explique sus partes.

| Prop    | Tipo         | Req. | Por defecto | Descripción                                                    |
| ------- | ------------ | ---- | ----------- | -------------------------------------------------------------- |
| `parts` | `CodePart[]` | sí   |             | Partes del código, en orden: juntas forman el código completo. |

**Tipos de `@rubenpazch/code-parts`**

- `CodePart`: Una parte del código: su texto y su color.
  - `text: string` — Texto de la parte, tal como va en el código (con sus guiones).
  - `tone: CodePartTone` — Color de la parte: uno por tipo de parte (serie, duración, día…).
- `CodePartTone` = `"red" | "violet" | "emerald" | "blue" | "amber" | "indigo" | "plain" | "muted"`: El aspecto de cada tipo de parte de un código; colores de los tokens `--lb-color-*`.

<!-- catalogo:fin -->
