# Toast

Generated component package.

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Notificaciones temporales (Toast) y avisos fijos (ToastBanner) con tipos y acciones.

- **Usar cuando:** Confirmar que algo se guardó o avisar un error sin interrumpir.
- **Evitar cuando:** Pedir una decisión: usa ConfirmationDialog.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/toast
```

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
// <ToastProvider> va una vez en la raíz de la app.
const toast = useToast();
return <Button onClick={() => toast.exito("Cliente guardado")}>Guardar</Button>;
```

## ToastBanner

Pila de avisos pasajeros que la app controla (`toasts` + `onClose`). En la mayoría de las
apps es más simple `ToastProvider` con `useToast()`, que maneja la lista por ti.

| Prop             | Tipo                          | Req. | Por defecto | Descripción                                                                                                                                 |
| ---------------- | ----------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `onClose`        | `(id: string) => void`        | sí   |             | Recibe el `id` del aviso cerrado (por el botón × o al vencer `duration`); quítalo de `toasts`.                                              |
| `toasts`         | `ToastItem[]`                 | sí   |             | Avisos visibles `{ id, type, title?, message, duration?, action? }`; con `duration` (ms) se cierran solos.                                  |
| `className`      | `string`                      |      |             |                                                                                                                                             |
| `closeAriaLabel` | `string`                      |      |             | @deprecated Usa `labels.close` (o `UiLocaleProvider`).                                                                                      |
| `labels`         | `Partial<{ close: string; }>` |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`. |

## ToastProvider

Mensajes del servidor dentro de la app (usuario con sesión). `AppShell` ya lo incluye y los
muestra como una franja sobre su cabecera; úsalo directamente solo en un layout propio.

En pantallas públicas (login, registro, recuperación) NO se usa: ahí el mensaje va junto al
formulario. Por eso `useToast()` falla fuera de un proveedor.

| Prop             | Tipo                          | Req. | Por defecto | Descripción                                                                                                                                                                                                                      |
| ---------------- | ----------------------------- | ---- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `closeAriaLabel` | `string`                      |      |             | Texto accesible del botón ×. @deprecated Usa `labels.close`.                                                                                                                                                                     |
| `labels`         | `Partial<{ close: string; }>` |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`.                                                                                      |
| `offsetTop`      | `string`                      |      |             | Distancia desde arriba en modo `floating`.                                                                                                                                                                                       |
| `placement`      | `"floating" \| "inline"`      |      | `floating`  | `floating` (por defecto): flotan arriba a la derecha. `inline`: no se pintan aquí; el layout pone `<ToastRegion />` en su sitio (AppShell lo hace como una franja sobre su cabecera, sin tapar el menú ni empujar el contenido). |

## ToastRegion

Pinta los toasts de un `ToastProvider placement="inline"` en el lugar del layout donde se ponga.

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

<!-- catalogo:fin -->
