<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# OverlayLoader

Carga a pantalla completa. La app decide cuándo está abierta (`open`) y qué dice
(`message`), así sirve para arrancar, entrar o salir. No guarda estado: aparece y desaparece
solo con CSS.

```tsx
import { OverlayLoader } from "@rubenpazch/ui";
```

- **Usar cuando:** Carga inicial de la app, inicio/cierre de sesión u operaciones que bloquean la pantalla.
- **Evitar cuando:** Esperas pequeñas dentro de un elemento: usa LoadingSpinner.
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/retroalimentación-overlayloader--docs>

Del mismo paquete: [InlineLoader](InlineLoader.md).

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<OverlayLoader open title="Guardando la venta" />
```

## Props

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

**Tipos de `@rubenpazch/overlay-loader`**

- `OverlayLoaderVariant` = `"default" | "success" | "danger"`
- `InlineLoaderVariant` = `"default" | "success" | "danger"`
