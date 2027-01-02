# @rubenpazch/phone-input

## 1.4.12

### Patch Changes

- Updated dependencies [11df3e0]
  - @rubenpazch/shared@5.17.0
  - @rubenpazch/icons@7.1.2
  - @rubenpazch/select@1.7.10
  - @rubenpazch/text-input@6.9.15

## 1.4.11

### Patch Changes

- Updated dependencies [2aa25d0]
  - @rubenpazch/icons@7.1.1
  - @rubenpazch/tokens@0.10.1
  - @rubenpazch/text-input@6.9.14
  - @rubenpazch/select@1.7.9

## 1.4.10

### Patch Changes

- c90b109: - Todos los iconos aceptan `title`; sin él son decorativos (`aria-hidden`).
  - `IconButton` solo con icono usa el texto de `tooltip` como nombre accesible si no hay `aria-label`.
  - `Chip` que se pulsa y se quita: dos botones hermanos, no uno dentro de otro.
  - `PhoneInput`: `onBlur` y `onFocus` también en el selector de país.
  - Descripciones de props e iconos en castellano.
  - `data-theme="light"` en un contenedor lo deja claro también dentro de una app en oscuro.
  - `Sidebar` y `AppShell`: con rutas `#/`, "Inicio" ya no queda marcado en todas las pantallas; en `AppShell`, "Más" se marca cuando la pantalla no está en la barra inferior.
  - `AppShell`: recetas para Next.js y React Router en su README, y una historia por caso.
- Updated dependencies [c90b109]
- Updated dependencies [4f1b36c]
  - @rubenpazch/icons@7.1.0
  - @rubenpazch/text-input@6.9.13
  - @rubenpazch/tokens@0.10.0
  - @rubenpazch/shared@5.16.0
  - @rubenpazch/select@1.7.8

## 1.4.9

### Patch Changes

- Updated dependencies [5dc03a7]
  - @rubenpazch/tokens@0.9.0
  - @rubenpazch/shared@5.15.0
  - @rubenpazch/text-input@6.9.12
  - @rubenpazch/select@1.7.7
  - @rubenpazch/icons@7.0.1

## 1.4.8

### Patch Changes

- Updated dependencies [be44d1d]
  - @rubenpazch/icons@7.0.0
  - @rubenpazch/shared@5.14.0
  - @rubenpazch/text-input@6.9.10
  - @rubenpazch/select@1.7.6

## 1.4.7

### Patch Changes

- 60502b4: Tema oscuro completo, alto contraste y usabilidad.

  - **Temas**: `UiThemeProvider`, `useUiTheme` y `applyStoredTheme`. Modo oscuro en todos los componentes, alto contraste (WCAG AAA) y modo de contraste de Windows. Nada cambia de tema si la app no lo activa.
  - **Marca**: nuevo token `--lb-color-brand`; en oscuro y alto contraste el color primario se deriva de él.
  - **Montos**: `MoneyInput` y `NumericUpPicker` aceptan `clampOnBlur={false}`: un valor fuera de rango se marca con error en vez de cambiarse en silencio (#99). `MoneyInput` vuelve a seleccionar el monto al enfocar: escribir 700 sobre 70 daba 70,700.
  - **Se ve distinto en claro**: verde, naranja y celeste son más oscuros para que el texto blanco se lea (4.5:1), y los textos secundarios también. Los colores de `Avatar` cambian por lo mismo.
  - **Tocar y foco**: botones × de 24 px, foco visible en `IconButton`, `NumericUpPicker`, casillas y opciones.
  - **Empaquetado**: ningún paquete lleva ya copias de otros (iconos, `Button`, `Select`…).
  - **IconButton**: `labelPosition` ahora funciona.
  - **Retirados**: `PrescriptionCard`, `PrescriptionEyeCard`, `PatientDetails` y `PatientSearch`, obsoletos desde 0.16.0.

- Updated dependencies [60502b4]
  - @rubenpazch/icons@6.10.2
  - @rubenpazch/select@1.7.5
  - @rubenpazch/shared@5.13.0
  - @rubenpazch/text-input@6.9.9
  - @rubenpazch/tokens@0.8.0

## 1.4.6

### Patch Changes

- ff9e062: Contexto para agentes al día: el catálogo (`docs/COMPONENTES.md` y `catalogo.json`) explica también los tipos que arma la app (`DataTableColumn`, `SidebarItem`, `TreeNode`…), campo por campo, y las funciones y hooks con su firma. La guía `AGENTS.md` nombra todos los componentes vigentes, `reset.css`, los iconos, los obsoletos y cómo buscar en el catálogo.
- Updated dependencies [ff9e062]
  - @rubenpazch/icons@6.10.1
  - @rubenpazch/select@1.7.4
  - @rubenpazch/shared@5.12.1
  - @rubenpazch/tokens@0.7.1
  - @rubenpazch/text-input@6.9.8

## 1.4.5

### Patch Changes

- Updated dependencies [929bdd8]
  - @rubenpazch/tokens@0.7.0
  - @rubenpazch/icons@6.9.1
  - @rubenpazch/select@1.7.3
  - @rubenpazch/text-input@6.9.6

## 1.4.4

### Patch Changes

- Updated dependencies [8d23a94]
- Updated dependencies [4cc92b4]
  - @rubenpazch/icons@6.8.0
  - @rubenpazch/shared@5.12.0
  - @rubenpazch/text-input@6.9.4
  - @rubenpazch/select@1.7.2

## 1.4.3

### Patch Changes

- Updated dependencies [7027f87]
  - @rubenpazch/shared@5.11.0
  - @rubenpazch/icons@6.7.1
  - @rubenpazch/select@1.7.1
  - @rubenpazch/text-input@6.9.3

## 1.4.2

### Patch Changes

- Updated dependencies [3b2b974]
  - @rubenpazch/icons@6.7.0
  - @rubenpazch/select@1.7.0
  - @rubenpazch/shared@5.10.0
  - @rubenpazch/text-input@6.9.2

## 1.4.1

### Patch Changes

- 952f223: Documentación para agentes: JSDoc en todos los componentes y en las props con significado propio (catálogo `docs/catalogo.json`, `COMPONENTES.md` y README de cada paquete). Los componentes obsoletos se marcan con `obsoleto: true` en el catálogo, y las constantes (`DEFAULT_*_LABELS`, `PHONE_COUNTRIES`, `TURNSTILE_SCRIPT`) ya no aparecen como componentes.
- Updated dependencies [952f223]
  - @rubenpazch/select@1.6.1
  - @rubenpazch/text-input@6.9.1

## 1.4.0

### Minor Changes

- c608944: Campos de formulario alineados en tres tamaños. Todo campo del mismo tamaño mide lo mismo (tokens `--lb-control-height-sm|md|lg`: 34, 44 y 56 px, borde incluido) y su etiqueta es la misma (14 px, separada `--lb-control-label-gap`), así que en una fila las etiquetas y las cajas quedan alineadas, sea cual sea el componente. Historia "Formularios/Tamaños alineados".

  - `size` (`sm`, `md` por defecto, `lg`) nuevo en Autocomplete, DateInput, MoneyInput, PhoneInput y Textarea.
  - Autocomplete: `aria-label` para usarlo sin etiqueta visible (una celda de tabla); con texto libre (`freeSolo`) no abre una lista vacía.
  - IconButton: tamaño `lg` (48 px).
  - NumericUpPicker: md pasa de 48 a 44 px y lg de 64 a 56 px; la etiqueta ya no cambia con el tamaño; en sm el botón "+" ya no se sale de la caja.
  - DateInput y MoneyInput pasan de 39 a 44 px en md, como TextInput y Select.
  - Tokens: `controlHeight` en `tokens.ts` y `h-lb-control-sm|md|lg` en el puente de Tailwind.

### Patch Changes

- Updated dependencies [f18f271]
- Updated dependencies [c608944]
- Updated dependencies [e051c7c]
  - @rubenpazch/shared@5.9.0
  - @rubenpazch/tokens@0.6.0
  - @rubenpazch/select@1.6.0
  - @rubenpazch/text-input@6.9.0
  - @rubenpazch/icons@6.6.6

## 1.3.4

### Patch Changes

- Updated dependencies [7ae3d92]
  - @rubenpazch/select@1.5.4
  - @rubenpazch/shared@5.8.0
  - @rubenpazch/icons@6.6.5
  - @rubenpazch/text-input@6.8.4

## 1.3.3

### Patch Changes

- Updated dependencies [c06d102]
  - @rubenpazch/shared@5.7.0
  - @rubenpazch/icons@6.6.4
  - @rubenpazch/select@1.5.3
  - @rubenpazch/text-input@6.8.3

## 1.3.2

### Patch Changes

- Updated dependencies [5f9a2be]
  - @rubenpazch/shared@5.6.0
  - @rubenpazch/icons@6.6.3
  - @rubenpazch/select@1.5.2
  - @rubenpazch/text-input@6.8.2

## 1.3.1

### Patch Changes

- Updated dependencies [9de54f9]
  - @rubenpazch/shared@5.5.0
  - @rubenpazch/icons@6.6.2
  - @rubenpazch/select@1.5.1
  - @rubenpazch/text-input@6.8.1

## 1.3.0

### Minor Changes

- f2de1a1: `PhoneInput`: cada país puede tener `example`, un número de ejemplo (solo dígitos) que se muestra con la máscara como guía en el campo vacío ("912 345 678" en vez de "000 000 000"). Los 9 países por defecto lo traen. Un país sin `example` sigue mostrando la máscara con ceros. Traído de optica (fase 2c de su migración).

### Patch Changes

- Updated dependencies [84ab4cf]
  - @rubenpazch/text-input@6.8.0

## 1.2.0

### Minor Changes

- 53d9644: **Idiomas: `UiLocaleProvider` (castellano e inglés).** Una app entera cambia de idioma con un solo
  proveedor, sin pasar textos componente por componente:

  ```tsx
  import { UiLocaleProvider } from "@rubenpazch/ui";

  <UiLocaleProvider locale="en">
    <App />
  </UiLocaleProvider>;
  ```

  - Cambia los textos visibles y accesibles de los 38 componentes con texto propio, y el formato de
    números, fechas y orden alfabético (`es-PE` / `en-US`; `intlLocale` lo ajusta). Días y meses del
    calendario salen de `Intl`; los países de `PhoneInput`, de `Intl.DisplayNames`.
  - `messages` cambia un texto para toda la app; la prop `labels` (nueva en todos los componentes con
    texto) lo cambia en un uso. Tipos: `UiMessages`; diccionarios: `uiMessagesEs`, `uiMessagesEn`.
  - **Sin proveedor todo sigue en castellano**, como antes. Arreglados los 13 textos que no se podían
    cambiar (migas de `PageHeader`, menú lateral de `AppShell` → nuevo `sidebarLabels`, `DataTable`,
    botones de `Pagination`, `RadioGroup`, `MoneyInput`) y los formatos fijos (`Pagination` usaba
    `"es-PE"` en su resumen).
  - Obsoletas (siguen funcionando): `closeLabel` (Alert, Drawer, Modal), `closeAriaLabel` (Toast),
    `deleteAriaLabel` (Chip), `passwordToggleLabels` (TextInput; ahora acepta solo `show` o `hide`) y
    `openCalendarLabel` (DatePicker): usa `labels`.
  - Cambios visibles: `ToastProvider` anuncia "Cerrar notificación" (antes "Cerrar mensaje");
    `IdentificationInput` muestra las ayudas de cada documento en castellano (antes en inglés:
    "Enter 8 digits"); `DatePicker` abrevia septiembre "Set" en `es-PE`. `PHONE_COUNTRIES` ya no trae
    `name` (sale del idioma; `name` sigue aceptándose para cambiarlo) y se exporta `countryName`.
  - Nuevo `pnpm textos:check` en el CI: falla si un componente tiene texto escrito en el código.
    Detalle en `docs/textos-e-idiomas.md`.

### Patch Changes

- Updated dependencies [53d9644]
  - @rubenpazch/shared@5.4.0
  - @rubenpazch/text-input@6.7.0
  - @rubenpazch/icons@6.6.1

## 1.1.0

### Minor Changes

- db3c1a2: Dos componentes nuevos, traídos de optica:

  - **ImageViewer** (presentación): visor de imágenes a pantalla completa con zoom por botones,
    rueda, pellizco y doble clic/toque; arrastre cuando está ampliada; paso entre imágenes con
    flechas, teclado o deslizando. Escape cierra sin llegar a lo que está debajo (un Drawer).
    Cada imagen trae su `src`; si aún no está (URL protegida que se resuelve con la sesión), muestra
    "Cargando…", y `status: "error"` o un fallo de carga muestran el aviso. Índice controlado
    (`index` + `onIndexChange`) o no (`initialIndex`). `onDownload` y `onOpenInNewTab` opcionales.
  - **PhoneInput** (formularios): país con prefijo (+51 por defecto) y número que se formatea al
    escribir con la máscara del país; valida los dígitos y muestra el número internacional.
    Exporta `PHONE_COUNTRIES`, `formatPhone`, `isValidPhone` y `phoneDigits` para validar en el envío.
