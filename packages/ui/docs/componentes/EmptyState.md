<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# EmptyState

Estado vacío: lo que se muestra cuando una lista o búsqueda no tiene resultados.

```tsx
import { EmptyState } from "@rubenpazch/ui";
```

- **Usar cuando:** Listas, tablas o búsquedas sin resultados; primera vez que se usa una sección.
- **Evitar cuando:** Errores de carga: usa Alert variant="danger".
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/retroalimentación-emptystate--docs>

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<EmptyState
  title="Aún no hay clientes"
  description="Registra el primero para empezar."
  action={<Button variant="contained">Nuevo cliente</Button>}
/>
```

## Props

| Prop              | Tipo           | Req. | Por defecto | Descripción                                                             |
| ----------------- | -------------- | ---- | ----------- | ----------------------------------------------------------------------- |
| `title`           | `ReactNode`    | sí   |             | Título: "No hay convocatorias".                                         |
| `action`          | `ReactNode`    |      |             | Acción principal: normalmente un Button "Crear…".                       |
| `className`       | `string`       |      |             | Clase extra.                                                            |
| `description`     | `ReactNode`    |      |             | Explicación o siguiente paso.                                           |
| `icon`            | `ReactNode`    |      |             | Icono o ilustración (por defecto una bandeja vacía). `false` lo oculta. |
| `secondaryAction` | `ReactNode`    |      |             | Acción secundaria (enlace o botón de texto).                            |
| `size`            | `"sm" \| "md"` |      | `md`        | sm para dentro de tablas o tarjetas; md (por defecto) para una página.  |
