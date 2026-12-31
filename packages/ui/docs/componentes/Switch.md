<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# Switch

Interruptor encendido/apagado (role="switch") para opciones que se aplican al instante.

```tsx
import { Switch } from "@rubenpazch/ui";
```

- **Usar cuando:** Opciones que se activan al instante: notificaciones, módulo activo, mostrar en el sitio.
- **Evitar cuando:** Opciones que se guardan con un botón Enviar o selección múltiple en una lista: usa CheckboxInput.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/formularios-switch--docs>

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
const { contrast, setContrast } = useUiTheme();
return (
  <Switch
    label="Alto contraste"
    checked={contrast === "more"}
    onChange={(activo) => setContrast(activo ? "more" : "normal")}
  />
);
```

## Props

| Prop          | Tipo                         | Req. | Por defecto | Descripción                      |
| ------------- | ---------------------------- | ---- | ----------- | -------------------------------- |
| `checked`     | `boolean`                    | sí   |             | Encendido o apagado.             |
| `label`       | `ReactNode`                  | sí   |             | Etiqueta visible a la derecha.   |
| `onChange`    | `(checked: boolean) => void` | sí   |             | Recibe el nuevo estado.          |
| `className`   | `string`                     |      |             | Clase extra.                     |
| `description` | `ReactNode`                  |      |             | Texto de ayuda bajo la etiqueta. |
| `disabled`    | `boolean`                    |      | `false`     | Deshabilitado.                   |
| `id`          | `string`                     |      |             | id del interruptor.              |
| `name`        | `string`                     |      |             | name, para formularios.          |
| `size`        | `"sm" \| "md"`               |      | `md`        | sm o md (por defecto).           |
