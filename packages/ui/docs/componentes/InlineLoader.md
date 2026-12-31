<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# InlineLoader

Carga dentro de una zona, sin bloquear el resto. A diferencia de `OverlayLoader`, se queda
en su contenedor (p. ej. donde va un microfrontend mientras carga) y el menú se puede seguir
usando.

```tsx
import { InlineLoader } from "@rubenpazch/ui";
```

- **Usar cuando:** Carga inicial de la app, inicio/cierre de sesión u operaciones que bloquean la pantalla.
- **Evitar cuando:** Esperas pequeñas dentro de un elemento: usa LoadingSpinner.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/retroalimentación-overlayloader--docs>

Del mismo paquete: [OverlayLoader](OverlayLoader.md).

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<OverlayLoader open title="Guardando la venta" />
```

## Props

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
