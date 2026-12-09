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
muestra bajo su cabecera; úsalo directamente solo en un layout propio.

En pantallas públicas (login, registro, recuperación) NO se usa: ahí el mensaje va junto al
formulario. Por eso `useToast()` falla fuera de un proveedor.

| Prop             | Tipo                          | Req. | Por defecto | Descripción                                                                                                                                                                                             |
| ---------------- | ----------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `closeAriaLabel` | `string`                      |      |             | Texto accesible del botón ×. @deprecated Usa `labels.close`.                                                                                                                                            |
| `labels`         | `Partial<{ close: string; }>` |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`.                                                             |
| `offsetTop`      | `string`                      |      |             | Distancia desde arriba en modo `floating`.                                                                                                                                                              |
| `placement`      | `"floating" \| "inline"`      |      | `floating`  | `floating` (por defecto): flotan arriba a la derecha. `inline`: no se pintan aquí; el layout pone `<ToastRegion />` en su sitio (AppShell lo hace bajo su cabecera, sin tapar el menú ni el contenido). |

## ToastRegion

Pinta los toasts de un `ToastProvider placement="inline"` en el lugar del layout donde se ponga.

| Prop        | Tipo     | Req. | Por defecto | Descripción |
| ----------- | -------- | ---- | ----------- | ----------- |
| `className` | `string` |      |             |             |

Otras exportaciones: `useToast`.

Tipos: `ToastAction`, `ToastBannerProps`, `ToastItem`, `ToastType`, `ToastApi`, `ToastOptions`, `ToastProviderProps`.

<!-- catalogo:fin -->
