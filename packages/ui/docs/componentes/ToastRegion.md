<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# ToastRegion

Pinta los toasts de un `ToastProvider placement="inline"` en el lugar del layout donde se ponga.

```tsx
import { ToastRegion } from "@rubenpazch/ui";
```

- **Usar cuando:** Confirmar que algo se guardó o avisar un error sin interrumpir.
- **Evitar cuando:** Pedir una decisión: usa ConfirmationDialog.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/retroalimentación-toast--docs>

Del mismo paquete: [ToastBanner](ToastBanner.md), [ToastProvider](ToastProvider.md).

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
// <ToastProvider> va una vez en la raíz de la app.
const toast = useToast();
return <Button onClick={() => toast.exito("Cliente guardado")}>Guardar</Button>;
```

## Props

| Prop        | Tipo               | Req. | Por defecto | Descripción                                                                                                                                                                                                                                                                             |
| ----------- | ------------------ | ---- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `className` | `string`           |      |             |                                                                                                                                                                                                                                                                                         |
| `variant`   | `"flow" \| "band"` |      | `flow`      | `flow` (por defecto): en el flujo del layout, donde se ponga. `band`: una franja de borde a borde arriba de todo (cabecera, paneles y diálogos) que no empuja el contenido. Es la de AppShell. Fuera de él, `--lb-page-left` le dice dónde empieza el contenido, para no tapar el menú. |

**Otras exportaciones de `@rubenpazch/toast`**

- `useToast(): ToastApi`: `const toast = useToast(); toast.exito("Guardado"); toast.error(err.message);` Solo dentro de la app (AppShell o ToastProvider). En el login usa un mensaje en el formulario.

**Tipos de `@rubenpazch/toast`**

- `ToastAction`: Botón dentro de un aviso ("Deshacer").
  - `label: string`
  - `onClick: () => void` — Al pulsar el botón.
- `ToastItem`: Un aviso de `ToastBanner`.
  - `id: string`
  - `type: ToastType` — Tipo: define el color y el icono.
  - `title?: string` — Título en negrita.
  - `message: string` — Texto del aviso.
  - `duration?: number` — Milisegundos antes de cerrarse solo; sin valor, se queda hasta que lo cierran.
  - `action?: ToastAction` — Botón de acción.
- `ToastType` = `"success" | "error" | "warning" | "info" | "default"`
- `ToastApi`: Lo que devuelve `useToast()`.
  - `exito: (mensaje: string, opciones?: ToastOptions) => string` — Resultado correcto de una acción ("Usuario guardado").
  - `error: (mensaje: string, opciones?: ToastOptions) => string` — Error devuelto por el servidor o de red.
  - `aviso: (mensaje: string, opciones?: ToastOptions) => string` — Algo salió, pero con un detalle a revisar.
  - `info: (mensaje: string, opciones?: ToastOptions) => string` — Información neutra.
  - `mostrar: ( toast: { type: ToastType; message: string } & ToastOptions, ) => string` — Forma general; devuelve el id del toast.
  - `cerrar: (id: string) => void` — Cierra un toast por id.
- `ToastOptions`: Opciones de cada aviso de `useToast()`.
  - `title?: string` — Título opcional en negrita.
  - `duration?: number` — Milisegundos hasta cerrarse solo (0 = no se cierra solo). Por defecto según el tipo.
  - `action?: ToastAction` — Botón de acción (p. ej. "Deshacer").
