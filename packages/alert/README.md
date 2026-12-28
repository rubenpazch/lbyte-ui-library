# @rubenpazch/alert

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Aviso dentro de la página (info, success, warning, danger) con título, acción y cierre opcional.

- **Usar cuando:** Mensajes que deben quedar visibles en la página: errores de carga, advertencias de un formulario, avisos de estado.
- **Evitar cuando:** Confirmaciones pasajeras ("Guardado"): usa Toast. Pedir una decisión: usa ConfirmationDialog.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/alert
```

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<Alert variant="danger" title="No se pudo guardar">
  Revisa tu conexión e inténtalo de nuevo.
</Alert>
```

## Alert

Aviso dentro de la página (no flotante): información, éxito, advertencia o error.
`warning` y `danger` se anuncian de inmediato (role="alert"); el resto como estado.

| Prop         | Tipo                                           | Req. | Por defecto | Descripción                                                                                                                                                                 |
| ------------ | ---------------------------------------------- | ---- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `action`     | `ReactNode`                                    |      |             | Acción a la derecha o abajo (p. ej. un Button "Reintentar").                                                                                                                |
| `children`   | `ReactNode`                                    |      |             | Texto del aviso.                                                                                                                                                            |
| `className`  | `string`                                       |      |             | Clase extra.                                                                                                                                                                |
| `closeLabel` | `string`                                       |      |             | Texto accesible del botón ×. @deprecated Usa `labels.close`.                                                                                                                |
| `icon`       | `ReactNode`                                    |      |             | Icono propio; `false` para ocultarlo. Por defecto uno según el tipo.                                                                                                        |
| `labels`     | `Partial<{ close: string; }>`                  |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`.                                 |
| `onClose`    | `() => void`                                   |      |             | Si se pasa, muestra el botón × y se llama al cerrarlo.                                                                                                                      |
| `role`       | `"alert" \| "status" \| "note"`                |      |             | Rol ARIA. Por defecto `alert` (warning/danger) o `status` (info/success), que se anuncian al aparecer. Para un aviso fijo que ya está en la página al cargar, usa `"note"`. |
| `title`      | `ReactNode`                                    |      |             | Título en negrita (opcional).                                                                                                                                               |
| `variant`    | `"info" \| "success" \| "warning" \| "danger"` |      | `info`      | Tipo de mensaje: info (por defecto), success, warning o danger.                                                                                                             |

**Tipos de `@rubenpazch/alert`**

- `AlertVariant` = `"info" | "success" | "warning" | "danger"`

<!-- catalogo:fin -->
