# Temas y accesibilidad

## Los cuatro temas

| En `<html>`            | Qué cambia                                                                                           |
| ---------------------- | ---------------------------------------------------------------------------------------------------- |
| nada, o `light`        | Tema claro, WCAG AA (4.5:1)                                                                          |
| `data-theme="dark"`    | La escala `neutral` se invierte y los colores de estado pasan a tonos claros con texto oscuro encima |
| `data-contrast="more"` | AAA (7:1): colores más profundos y bordes marcados. Se combina con los dos anteriores                |

Las apps usan `UiThemeProvider`, `applyStoredTheme` y `useUiTheme` (`packages/shared/src/theme`). Además, el
modo de contraste de Windows (`forced-colors`) borra fondos y sombras: los componentes que marcan su estado con
un fondo (`Switch`, `Tabs`, `SegmentedControl`, `Pagination`, `ProgressBar`, `Stepper`) lo repiten con los
colores del sistema, y el foco usa `outline`, que ese modo sí respeta.

Una zona siempre clara (la vista de una hoja que se imprime) lleva `data-theme="light"` y
`data-contrast="normal"`, y su propio `color: var(--lb-color-foreground)`: el color de texto se hereda ya
calculado.

## Qué se mide y dónde

jsdom no calcula colores ni medidas, así que `jest-axe` no ve estos fallos. Se miden en Chromium:

| Comando          | Qué revisa                                                                                                                                                                                           |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm auditoria` | Todas las historias en los cuatro temas: contraste y 24 px para tocar. Detalle en `apps/storybook/auditoria.json`                                                                                    |
| `pnpm historias` | Cada historia es una prueba: se dibuja, corre su `play` y pasa por axe (todas las reglas, tema claro). Lo mismo que las pestañas Interactions y Accessibility de Storybook, sin abrirlas una por una |
| `pnpm e2e`       | `apps/consumidor`, una app **sin Tailwind** con la librería **compilada**: temas, foco, montos, listas en modales y contraste del sistema                                                            |

La segunda existe porque Storybook usa el código fuente y genera clases de Tailwind que las apps no tienen: ahí
se veían bien flechas y copias de estilos que en las apps salían mal.

## Antes y después de un cambio

`pnpm capturas <storybook-antes> <storybook-después> [filtro]` captura cada historia de dos Storybook ya
construidos, en claro y en oscuro, y deja en `apps/storybook/capturas/index.html` las que cambiaron. En cada PR
lo hace el trabajo **Capturas** del CI contra la rama base (artefacto `capturas`). No falla porque algo cambie:
sirve para ver, antes de integrar, si cambió algo que no se quería. No se guardan imágenes en el repo.

## Excepción aceptada

`Sidebar` con `tone="solid"` pinta la barra del color exacto de la marca y usa texto blanco desde 3:1. Está en
`esExcepcion` de `apps/storybook/pruebas/auditoria.mjs`.
