<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# ToastBanner

Pila de avisos pasajeros que la app controla (`toasts` + `onClose`). En la mayoría de las
apps es más simple `ToastProvider` con `useToast()`, que maneja la lista por ti.

```tsx
import { ToastBanner } from "@rubenpazch/ui";
```

- **Usar cuando:** Confirmar que algo se guardó o avisar un error sin interrumpir.
- **Evitar cuando:** Pedir una decisión: usa ConfirmationDialog.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/retroalimentación-toast--docs>

Del mismo paquete: [ToastProvider](ToastProvider.md), [ToastRegion](ToastRegion.md).

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
// <ToastProvider> va una vez en la raíz de la app.
const toast = useToast();
return <Button onClick={() => toast.exito("Cliente guardado")}>Guardar</Button>;
```

## Props

| Prop             | Tipo                          | Req. | Por defecto | Descripción                                                                                                                                 |
| ---------------- | ----------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `onClose`        | `(id: string) => void`        | sí   |             | Recibe el `id` del aviso cerrado (por el botón × o al vencer `duration`); quítalo de `toasts`.                                              |
| `toasts`         | `ToastItem[]`                 | sí   |             | Avisos visibles `{ id, type, title?, message, duration?, action? }`; con `duration` (ms) se cierran solos.                                  |
| `className`      | `string`                      |      |             |                                                                                                                                             |
| `closeAriaLabel` | `string`                      |      |             | @deprecated Usa `labels.close` (o `UiLocaleProvider`).                                                                                      |
| `labels`         | `Partial<{ close: string; }>` |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`. |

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
