# @rubenpazch/ui

Todos los componentes de **Lbyte UI** en un solo paquete: botones, formularios, navegación,
mensajes, iconos, tokens de diseño y componentes de salud.

```bash
npm install @rubenpazch/ui
```

```css
/* en el CSS global de la app (app/globals.css) */
@import "@rubenpazch/ui/tokens.css";
@import "@rubenpazch/ui/reset.css";
@import "@rubenpazch/ui/base.css";
```

```tsx
import { Button, TextInput } from "@rubenpazch/ui";
```

- Índice de componentes, con una ficha para cada uno: [docs/llms.txt](docs/llms.txt)
- Catálogo completo con props: [docs/COMPONENTES.md](docs/COMPONENTES.md)
- Iconos por uso y palabra clave: [docs/ICONOS.md](docs/ICONOS.md)
- Instrucciones para agentes de IA y reglas de uso: [AGENTS.md](AGENTS.md)
- Storybook (todas las variantes en vivo): https://ui.lbyte.pe. Índice para agentes: https://ui.lbyte.pe/llms.txt

Este paquete solo reexporta los paquetes `@rubenpazch/*`; se publica junto con ellos desde
[lbyte-ui-library](https://github.com/rubenpazch/lbyte-ui-library).
