<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# AuthScreen

Pantalla completa y neutra de la sesión: espera ("Verificando sesión…") o mensaje con acción
("Cerraste sesión", un error del login único). Decisiones 0006 y 0011 de lbyte-contexto.

```tsx
import { AuthScreen } from "@rubenpazch/ui";
```

- **Usar cuando:** Raíz de toda app con sesión (paneles, módulos), envolviendo AppShell.
- **Evitar cuando:** Pantallas públicas (login, registro, landing).
- **Verlo en vivo:** <https://ui.lbyte.pe/?path=/docs/navegación-authgate--docs>

Del mismo paquete: [AuthGate](AuthGate.md).

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<AuthGate
  hasSession={sesion.existe}
  verify={sesion.verificar}
  onUnauthenticated={sesion.login}
>
  {contenido}
</AuthGate>
```

## Props

| Prop          | Tipo                   | Req. | Por defecto | Descripción                                                                         |
| ------------- | ---------------------- | ---- | ----------- | ----------------------------------------------------------------------------------- |
| `label`       | `string`               | sí   |             | Texto principal: "Verificando sesión…", "Cerraste sesión".                          |
| `action`      | `ReactNode`            |      |             | Acción bajo el texto: "Volver a entrar", "Volver a intentar".                       |
| `brand`       | `ReactNode`            |      |             | Marca de la organización sobre el texto (logo o nombre).                            |
| `busy`        | `boolean`              |      | `true`      | Muestra el indicador de carga (por defecto true). false para pantallas con mensaje. |
| `description` | `ReactNode`            |      |             | Detalle bajo el texto (motivo de un error, indicación).                             |
| `tone`        | `"neutral" \| "error"` |      | `neutral`   | error: el lector de pantalla lo anuncia de inmediato (role="alert").                |

**Tipos de `@rubenpazch/auth-gate`**

- `AuthGateLabels`: Textos de `AuthGate`. Claves: `verifying`, `redirecting`, `expired`.
