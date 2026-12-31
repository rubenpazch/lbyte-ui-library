# Sistema de diseño de Lbyte UI

Qué valor usar en cada caso. Los valores viven en un solo sitio, `tokens.css`; esta guía dice **para qué
sirve cada uno**. Vale para los componentes de la librería y para las pantallas de las apps.

- Verlo dibujado, en claro, oscuro y alto contraste: Storybook → **Sistema de diseño**.
- En la librería lo comprueba `pnpm diseno:check` (corre en el CI).

## Reglas

1. **Ningún valor suelto.** Colores, letra, espacios, radios, sombras, transiciones y capas salen de un
   token. Si falta uno, se agrega a la escala; no se escribe el número en el componente.
2. **El token se elige por su papel**, no por cómo se ve hoy. Texto secundario es
   `--lb-color-muted-foreground`, no «el gris 500».
3. **En una app, primero el componente.** `Heading`, `Text`, `Card` o `Stack` ya traen los tokens.

## Letra

Una sola familia, la del sistema de cada equipo: `--lb-font-sans`. No descarga archivos. `--lb-font-mono` es
para códigos.

### Papeles del texto

| Papel                              | Tamaño | Peso       | Con componentes                                  |
| ---------------------------------- | ------ | ---------- | ------------------------------------------------ |
| Título de portada o página pública | `3xl`  | `semibold` | `<Heading level={1}>`                            |
| Título de página en un panel       | `2xl`  | `semibold` | `PageHeader`, o `<Heading level={1} size="2xl">` |
| Título de sección                  | `xl`   | `semibold` | `<Heading level={3}>`                            |
| Título de modal o cajón            | `lg`   | `semibold` | `Modal`, `Drawer`                                |
| Título de tarjeta o de aviso vacío | `md`   | `semibold` | `CardHeader`, `EmptyState`                       |
| Cifra destacada                    | `2xl`  | `semibold` | `<Text size="2xl" weight="semibold" numeric>`    |
| Lectura larga                      | `md`   | `regular`  | `<Text size="md">`                               |
| Texto de la interfaz               | `sm`   | `regular`  | `<Text size="sm">`; campos, tablas y botones     |
| Etiqueta de campo, botón, pestaña  | `sm`   | `medium`   | los campos ya la traen                           |
| Ayuda, error, dato secundario      | `xs`   | `regular`  | `hint` y `error` del campo                       |
| Cabecera de tabla, rótulo          | `xs`   | `semibold` | `<Text size="xs" weight="semibold" caps>`        |
| Contador, texto bajo un icono      | `2xs`  | `medium`   | `BottomNavigation`, `Sidebar`                    |

- **Los títulos son siempre `semibold`.** `bold` queda para resaltar una palabra dentro de un texto.
- **Cada tamaño lleva su interlineado:** `--lb-font-size-sm` con `--lb-line-height-sm`. `Text` y `Heading` lo
  ponen solos.
- Nada mide menos de `2xs` (11 px), y `2xs` no se usa en frases.
- El nivel del título (`level`) sigue el orden del documento. Si no coincide con el tamaño, cambia `size`.

### Escala

| Token | Tamaño | Interlineado |
| ----- | ------ | ------------ |
| `2xs` | 11 px  | 16 px        |
| `xs`  | 12 px  | 16 px        |
| `sm`  | 14 px  | 20 px        |
| `md`  | 16 px  | 24 px        |
| `lg`  | 18 px  | 28 px        |
| `xl`  | 20 px  | 28 px        |
| `2xl` | 24 px  | 32 px        |
| `3xl` | 30 px  | 36 px        |
| `4xl` | 36 px  | 40 px        |
| `5xl` | 48 px  | 48 px        |

`h1`…`h6` con `base.css` miden lo mismo que `<Heading level={1…6}>`: `3xl`, `2xl`, `xl`, `lg`, `md`, `sm`.

## Color

| Papel                                 | Token                                                        |
| ------------------------------------- | ------------------------------------------------------------ |
| Marca de la app (lo único que cambia) | `--lb-color-brand`                                           |
| Acción principal, enlace, elegido     | `--lb-color-primary`, encima `--lb-color-primary-foreground` |
| Fondo de página y de tarjeta          | `--lb-color-background`                                      |
| Fondo apagado, detrás de tarjetas     | `--lb-color-neutral-50`, `--lb-color-muted`                  |
| Texto                                 | `--lb-color-foreground`                                      |
| Texto secundario                      | `--lb-color-muted-foreground`                                |
| Bordes y líneas                       | `--lb-color-border`                                          |
| Foco                                  | `--lb-color-ring`                                            |
| Sobre fotos o fondos siempre oscuros  | `--lb-color-media`, encima `--lb-color-on-dark`              |

**Estados.** El relleno usa el color del estado con su `-foreground`. El aviso suave usa la paleta que le
corresponde:

| Estado      | Relleno              | Aviso suave (`-subtle`, `-border`, `-accent`, `-strong`) |
| ----------- | -------------------- | -------------------------------------------------------- |
| Correcto    | `--lb-color-success` | `emerald`                                                |
| Atención    | `--lb-color-warning` | `amber`                                                  |
| Error       | `--lb-color-danger`  | `red`                                                    |
| Información | `--lb-color-info`    | `blue`                                                   |

`violet`, `indigo`, `orange` y `pink` son para **categorías** (etiquetas, tipos), nunca para un estado.

En cada paleta: `-subtle` es fondo, `-border` es borde, `-accent` es punto o icono y `-strong` es el texto
sobre `-subtle`. `-accent` no llega al contraste de un texto.

El color nunca es la única señal: va con un texto o un icono.

## Espacios

Pasos de 4 px: `--lb-space-1` (4), `2` (8), `3` (12), `4` (16), `5` (20), `6` (24), `8` (32), `10` (40),
`12` (48), `16` (64).

| Entre…                           | Usa         |
| -------------------------------- | ----------- |
| Icono y texto, etiqueta y campo  | `2`         |
| Botones de una fila, chips       | `2`         |
| Campos de un formulario          | `4`         |
| Borde y contenido de una tarjeta | `5` (`md`)  |
| Bloques de una pantalla          | `6`         |
| Secciones de una página pública  | `12` o `16` |

Los medios pasos `0-5` (2), `1-5` (6) y `2-5` (10) son solo para el interior de un control pequeño.

## Forma

| Token  | Valor  | Para                                      |
| ------ | ------ | ----------------------------------------- |
| `sm`   | 4 px   | casillas, resaltados dentro de un control |
| `md`   | 8 px   | botones, campos, opciones                 |
| `lg`   | 12 px  | tarjetas, paneles desplegables            |
| `xl`   | 16 px  | modales                                   |
| `2xl`  | 24 px  | bloques de una página pública             |
| `full` | 9999px | chips, insignias, interruptores, avatares |

**Altura de los campos** (`--lb-control-height-*`): `sm` 34 px, `md` 44 px, `lg` 56 px. En una fila, todos con
el mismo `size`.

## Sombras

| Token | Para                                                      |
| ----- | --------------------------------------------------------- |
| `sm`  | tarjetas y botones en reposo                              |
| `md`  | lo mismo con el puntero encima                            |
| `lg`  | lo que flota: listas, calendarios, menús, modales, toasts |

Una tarjeta lleva borde o sombra, no las dos.

## Foco

- Lo que se pulsa: `outline: 2px solid var(--lb-color-ring)`.
- Los campos: borde de color y `box-shadow: var(--lb-focus-ring)`; con error, `--lb-focus-ring-danger`
  (también hay `-warning` y `-success`).
- `--lb-focus-ring-strong` es para lo que no tiene borde propio, como `Button`.

Nunca se quita el foco sin poner otro.

## Movimiento

| Token                  | Valor  | Para                             |
| ---------------------- | ------ | -------------------------------- |
| `--lb-duration-fast`   | 120 ms | color al pasar el puntero        |
| `--lb-duration-base`   | 150 ms | campos y controles               |
| `--lb-duration-slow`   | 200 ms | algo que se mueve, crece o gira  |
| `--lb-duration-slower` | 300 ms | un panel que entra (cajón, velo) |

Siempre con `--lb-ease`. Con `prefers-reduced-motion: reduce`, nada se desplaza.

## Capas

De abajo hacia arriba: `--lb-z-header` (20), `nav` (30), `banner` (40), `panel` (50), `skip-link` (100),
`modal` (1000), `menu` (1050), `tooltip` (1100), `toast` (1200), `blocking` (9998). Dentro de un componente se
puede usar un número de 0 a 10.

## Deshabilitado

`opacity: var(--lb-opacity-disabled)` y `cursor: not-allowed`. La opacidad no sirve para texto secundario:
para eso está `--lb-color-muted-foreground`.
