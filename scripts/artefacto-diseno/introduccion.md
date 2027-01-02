La librería de componentes de las aplicaciones de L BYTE: paneles de gestión que la gente usa todo el día para
vender, cobrar y registrar. Por eso el texto es compacto, los estados se leen de un vistazo y el color se guarda
para lo que importa. Cada app cambia **un solo valor**, `lb-color-brand`; lo demás es igual en todas.

Los nombres de esta página son los del código: `lb-color-primary` aquí es `var(--lb-color-primary)` en la app.

## Cómo usarlo

- **Para programar una app:** instala `@rubenpazch/ui` y usa sus componentes. Esta página corresponde a la
  versión {version}; la publicada más reciente está en <https://ui.lbyte.pe>.
- **Para diseñar una pantalla o una maqueta:** toma los valores de `tokens.json` y los componentes de
  `components/bundle.js`, que define `window.LbyteUI` y necesita antes `components/lib/react.js` (React 19). Los
  estilos están en `components/bundle.css`.
- **El tema** se elige con `data-theme` en `<html>`. En esta página hay cuatro: `light`, `dark`,
  `light-contrast` y `dark-contrast`. En una app, el contraste va aparte: `data-contrast="more"`.
- **Los tonos de la marca se calculan.** `primary-hover`, `-subtle`, `-border`, `-accent` y `-strong` salen de
  `lb-color-brand` en el código. Aquí están ya calculados para el azul `#2563eb`; con otra marca, calcúlalos con
  la librería, no copies estos.
- **La fuente es el código.** Un cambio se hace en `rubenpazch/lbyte-ui-library` y esta página se vuelve a
  generar con `pnpm diseno:artefacto`.

## Cómo se escribe

Castellano del Perú, de tú, en frases cortas. Mayúscula solo al inicio: «Nueva venta», no «Nueva Venta».

| Caso         | Así                                                            | Así no                  |
| ------------ | -------------------------------------------------------------- | ----------------------- |
| Botón        | «Guardar», «Nuevo cliente»                                     | «Aceptar», «Click aquí» |
| Resultado    | «Cliente guardado»                                             | «¡Operación exitosa!»   |
| Error        | «No se pudo guardar. Revisa tu conexión e inténtalo de nuevo.» | «Error 500»             |
| Confirmación | «Eliminar cliente. Se borrarán también sus recetas.»           | «¿Está seguro?»         |
| Estado vacío | «Aún no hay clientes. Registra el primero para empezar.»       | «Sin datos»             |

Montos con `S/` y dos decimales (`S/ 1,284.50`), fechas como «3 mar 2026». Sin emojis ni signos de exclamación.

## Iconos y logo

Los iconos son los de la librería y se importan por nombre (`BusIcon`, `UserIcon`). Toman el color del texto y
miden 16, 20 o 24 px. Si falta uno, se agrega con `pnpm icono:nuevo`; no se dibuja en la app ni se usa un emoji.

La librería no tiene logo propio: cada app pone el de su cliente. Donde haga falta el nombre, va «Lbyte UI» en
texto normal.
