# @rubenpazch/overlay-loader

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

OverlayLoader (pantalla completa, controlado por visible) e InlineLoader (dentro de un contenedor).

- **Usar cuando:** Carga inicial de la app, inicio/cierre de sesión u operaciones que bloquean la pantalla.
- **Evitar cuando:** Esperas pequeñas dentro de un elemento: usa LoadingSpinner.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/overlay-loader
```

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<OverlayLoader open title="Guardando la venta" />
```

## OverlayLoader

Carga a pantalla completa. La app decide cuándo está abierta (`open`) y qué dice
(`message`), así sirve para arrancar, entrar o salir. No guarda estado: aparece y desaparece
solo con CSS.

| Prop           | Tipo                                 | Req. | Por defecto | Descripción                                                                                                                                 |
| -------------- | ------------------------------------ | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `className`    | `string`                             |      |             | Clase extra para el elemento raíz.                                                                                                          |
| `labels`       | `Partial<{ loading: string; }>`      |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`. |
| `message`      | `string`                             |      |             | Primary line describing what is happening (e.g. "Estamos cargando la aplicación").                                                          |
| `open`         | `boolean`                            |      |             | Si se muestra. Al pasar a `false` se desvanece y deja de tapar la pantalla.                                                                 |
| `spinnerLabel` | `string`                             |      |             | Texto accesible del indicador. Por defecto, el mensaje o "Cargando".                                                                        |
| `title`        | `string`                             |      |             | Título destacado encima del mensaje.                                                                                                        |
| `variant`      | `"default" \| "success" \| "danger"` |      | `default`   | Color del indicador.                                                                                                                        |
| `visible`      | `boolean`                            |      |             | Nombre anterior de `open`; sigue funcionando. @deprecated Usa `open`.                                                                       |

## InlineLoader

Carga dentro de una zona, sin bloquear el resto. A diferencia de `OverlayLoader`, se queda
en su contenedor (p. ej. donde va un microfrontend mientras carga) y el menú se puede seguir
usando.

| Prop           | Tipo                                 | Req. | Por defecto | Descripción                                                                                                                                                                     |
| -------------- | ------------------------------------ | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `className`    | `string`                             |      |             | Clase extra para el elemento raíz.                                                                                                                                              |
| `fill`         | `boolean`                            |      | `false`     | Ocupa todo el ancho y alto del contenedor y centra el contenido, en vez de una tarjeta compacta. Úsalo cuando la carga ocupa una zona entera (p. ej. el contenido de una ruta). |
| `labels`       | `Partial<{ loading: string; }>`      |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`.                                     |
| `message`      | `string`                             |      |             | Qué se está cargando (p. ej. "Cargando módulo…").                                                                                                                               |
| `spinnerLabel` | `string`                             |      |             | Texto accesible del indicador. Por defecto, el mensaje o "Cargando".                                                                                                            |
| `variant`      | `"default" \| "success" \| "danger"` |      | `default`   | Color del indicador.                                                                                                                                                            |

**Tipos de `@rubenpazch/overlay-loader`**

- `OverlayLoaderVariant` = `"default" | "success" | "danger"`
- `InlineLoaderVariant` = `"default" | "success" | "danger"`

<!-- catalogo:fin -->
