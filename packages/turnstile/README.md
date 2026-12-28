# @rubenpazch/turnstile

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Widget de Cloudflare Turnstile (anti-robots) para formularios públicos: carga el script una sola vez, entrega el token y se reinicia tras cada envío.

- **Usar cuando:** Login, registro, recuperación o cualquier formulario público que la API protege con Turnstile.
- **Evitar cuando:** Pantallas detrás de la sesión (el usuario ya está autenticado).

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/turnstile
```

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
const [token, setToken] = useState("");
return (
  <>
    <Turnstile siteKey="0x4AAA…" onToken={setToken} />
    <Button disabled={!token}>Enviar</Button>
  </>
);
```

## Turnstile

Verificación anti-robots de Cloudflare Turnstile para formularios públicos.
Requiere que la CSP permita `https://challenges.cloudflare.com` en script-src y frame-src.

| Prop        | Tipo                                  | Req. | Por defecto | Descripción                                                                                                                                 |
| ----------- | ------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `onToken`   | `(token: string) => void`             | sí   |             | Recibe el token, o "" cuando caduca o falla (deshabilita el envío mientras sea ""). El token se valida en el servidor y sirve una sola vez. |
| `siteKey`   | `string`                              | sí   |             | Clave pública del sitio (NEXT_PUBLIC_TURNSTILE_SITE_KEY o la que entregue la API).                                                          |
| `action`    | `string`                              |      |             | Acción del formulario ("login", "registro"…): el servidor puede exigir que coincida.                                                        |
| `className` | `string`                              |      |             |                                                                                                                                             |
| `errorText` | `string`                              |      |             | Mensaje si el widget no carga (red, bloqueadores).                                                                                          |
| `labels`    | `Partial<{ error: string; }>`         |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`. |
| `language`  | `string`                              |      | `es`        | Idioma del widget de Cloudflare ("es", "en"…). Por defecto "es".                                                                            |
| `resetKey`  | `number`                              |      | `0`         | Cambia este número después de cada envío para pedir un token nuevo.                                                                         |
| `size`      | `"normal" \| "flexible" \| "compact"` |      | `flexible`  | Tamaño del widget: normal (300 px), flexible (ocupa el ancho) o compact.                                                                    |
| `theme`     | `"auto" \| "light" \| "dark"`         |      | `auto`      | Colores del widget: auto (según el sistema), light o dark.                                                                                  |

**Otras exportaciones de `@rubenpazch/turnstile`**

- `TURNSTILE_SCRIPT`: URL del script de Cloudflare Turnstile (para permitirla en la CSP de la app).
- `cargarTurnstile(src?: string): Promise<void>`: Carga el script de Turnstile una sola vez por página (varios widgets lo comparten).

<!-- catalogo:fin -->
