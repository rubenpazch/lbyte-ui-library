# Textos fijos e idiomas: problemas y propuesta

Revisión del 2026-11-28 sobre `main` (`994e80e`, `@rubenpazch/ui` 0.14.0). Surgió al construir un sistema para un cliente que exige toda la interfaz en inglés (Gate 1 Perú). Las líneas citadas son de `packages/<paquete>/src/`.

## Estado

| Fecha      | Qué                                                                                                                                                                                                                                                |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-11-28 | Revisión y propuesta (este documento). Gate 1 la registra como bloqueante en su decisión D9 (`gate1-contexto/decisiones.md`).                                                                                                                      |
| 2026-11-29 | Se decide implementarla **antes de migrar optica** a `@rubenpazch/ui` (optica tiene `react-i18next` en `es` y `en`). Rama `feat/idiomas`.                                                                                                          |
| 2026-11-29 | `pnpm textos:check` (`scripts/textos-check.mjs`) ya existe y mide el problema completo: **152 textos escritos en el código en 33 paquetes** (tabla 5). Al afinarlo (frases en variables, plantillas, palabras sueltas) subió a 194 en 38 paquetes. |
| 2026-11-29 | **Implementado** en [#88](https://github.com/rubenpazch/lbyte-ui-library/pull/88): `textos:check` en 0 y en el CI, los 4 criterios de aceptación cumplidos (ver "Cómo quedó").                                                                     |

## Cómo quedó (implementación del 2026-11-29)

- **Proveedor** en `@rubenpazch/shared` (reexportado por `@rubenpazch/ui`): `UiLocaleProvider`
  (`locale`, `intlLocale`, `messages`), `useUiLocale()`, `useUiMessages(seccion, ...capas)`,
  `formatMessage`, `getUiMessages`, `uiLocaleOf`, `DEFAULT_INTL_LOCALE`. Diccionarios
  `packages/shared/src/i18n/es.ts` y `en.ts`, exportados como `uiMessagesEs` y `uiMessagesEn`
  (nombres largos a propósito: `es`/`en` sueltos chocarían en las apps).
- **Prioridad**: diccionario del idioma < `messages` del proveedor < `labels` < prop vieja
  (`closeLabel`…). Una clave `undefined` no tapa nada.
- **38 paquetes** leen sus textos del diccionario y aceptan `labels`. Los `DEFAULT_*_LABELS`
  exportados siguen existiendo (apuntan al diccionario `es`).
- **Formatos**: `Pagination`, `MoneyInput`, `DataTable` (orden), `DateInput`, `DatePicker` y
  `MonthNavigator` usan `intlLocale`. Días y meses del calendario salen de `Intl`
  (`shortWeekdays`, `shortMonths` en `shared`); en `es-PE` septiembre abreviado es "Set".
  Los países de `PhoneInput` salen de `Intl.DisplayNames` (`countryName`).
- **Pruebas**: `shared` (proveedor, prioridad, mismas claves y marcadores en `es` y `en`) y
  `packages/ui/test/idiomas.test.tsx`: con `locale="en"` una pantalla con `AppShell`, `PageHeader`,
  `Tabs`, `DataTable`, `Pagination`, `FileUpload`, `DatePicker`, `PhoneInput`, `Drawer`, `Modal` e
  `ImageViewer` no muestra ni anuncia ningún texto del diccionario `es`; sin proveedor, la misma
  pantalla encuentra 21 (control).
- **Storybook**: selector de idioma en la barra (decorador global con el proveedor).

### Decisiones que se apartan de la propuesta

- **Plantillas, no funciones**: los textos con datos siguen como `"Página {page}"` + `formatMessage`
  (como los `labels` que ya existían): serializables y compatibles. La propuesta sugería funciones.
- **Qué se marca `@deprecated`**: solo las props con nombre inconsistente para lo mismo:
  `closeLabel` (Alert, Drawer, Modal), `closeAriaLabel` (Toast), `deleteAriaLabel` (Chip),
  `passwordToggleLabels` (TextInput; además ya no reemplaza el objeto entero) y `openCalendarLabel`
  (DatePicker). Las que nombran algo propio de cada uso siguen siendo normales: `confirmText`
  ("Eliminar"), `ariaLabel` de unas pestañas, `emptyText`, `menuLabel`.
- **Componentes de fecha con `locale` propio**: si un `DateInput`/`DatePicker` recibe `locale`, sus
  textos son los de ese idioma aunque el proveedor diga otro (como antes de esta versión).
- **Cambios visibles** (anotados en el changeset): `ToastProvider` anunciaba "Cerrar mensaje" y ahora
  "Cerrar notificación", igual que `ToastBanner`. `IdentificationInput` mostraba en **inglés** las
  ayudas de cada documento ("Enter 8 digits"): ahora en castellano ("Ingresa 8 dígitos").
  `DatePicker` abrevia septiembre "Set" en `es-PE`.
- **Fuera de alcance**: `strengthLabels` y `requirementsLabels` de `TextInput` (sin valores por
  defecto: solo se muestran si la app los pasa) y el error de las flechas de `icons` (tabla 4), que va
  en un cambio aparte porque altera lo que ya se ve.

Mejoras recientes relacionadas: [mejoras-desde-optica.md](mejoras-desde-optica.md) (0.16.0). `ImageViewer`, `PhoneInput` y los textos nuevos de `ImageUpload` y `Pagination` ya tienen `labels`, pero sus valores por defecto también deben pasar al diccionario.

## Resumen

- La librería está pensada en castellano (regla de `AGENTS.md`: "Textos por defecto en español; si el componente tiene muchos textos, recibe un objeto `labels`"). Eso está bien como valor por defecto, pero **hay 13 textos que una app no puede cambiar de ninguna forma** (tabla 1). Una app en inglés no puede quedar 100 % en inglés hoy.
- Los que sí se pueden cambiar están repartidos en **más de diez nombres de prop distintos** y hay que pasarlos componente por componente, en cada uso (tabla 2).
- El **formato de números, fechas y orden** está fijo en castellano en tres componentes (tabla 3), y los de fecha solo conocen dos idiomas.
- Propuesta: un proveedor de idioma (`<UiLocaleProvider locale="en">`) con diccionarios `es` y `en`, props `labels` uniformes y una prueba en el CI que falle si aparece un texto escrito dentro del JSX. Compatible hacia atrás: sin proveedor, todo sigue en castellano.

## 1. Textos que no se pueden cambiar (errores)

| Paquete      | Dónde                        | Texto                                                                                                  | Qué pasa                                                                                  | Arreglo                                                  |
| ------------ | ---------------------------- | ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| page-header  | `PageHeader.tsx:46`          | `aria-label="Ruta de navegación"`                                                                      | Escrito en el JSX, sin prop                                                               | `labels.breadcrumbs`                                     |
| app-shell    | `AppShell.tsx:103`           | "Contraer menú", "Expandir menú", "Cerrar menú", "Navegación principal"                                | `Sidebar` sí acepta `labels`, pero `AppShell` no se los pasa: con `AppShell` quedan fijos | `labels.sidebar` en `AppShell` y pasarlo al `Sidebar`    |
| data-table   | `DataTable.tsx:244`          | "Cargando…" (lector de pantalla)                                                                       | Escrito en el JSX                                                                         | `labels.loading`                                         |
| pagination   | `PaginationItem.tsx:165-172` | "Ir a la primera página", "Ir a la última página", "Página siguiente", "Página anterior", "Página {n}" | Escritos en el JSX, sin prop en `Pagination`                                              | `labels` en `Pagination`, pasado a cada `PaginationItem` |
| radio-button | `RadioGroup.tsx:153`         | "Ninguno"                                                                                              | Valor cuando no hay selección, sin prop                                                   | `labels.none`                                            |
| money-input  | `MoneyInput.tsx:156`         | "Monto en soles" / "Monto en dólares"                                                                  | `aria-label` cuando no hay `label`, sin prop                                              | `labels.amount` (función por moneda)                     |

## 2. Textos que se pueden cambiar, pero cada uno a su manera

Todos tienen el valor por defecto en castellano. Funcionan, pero una app en otro idioma tiene que conocer y pasar cada prop en cada uso.

| Paquete                        | Prop                                                                                       | Textos por defecto                                                               |
| ------------------------------ | ------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- |
| app-shell                      | `labels` (`openMenu`, `skipToContent`, `bottomNav`), `loadingLabel`, `bottomNav.moreLabel` | "Abrir menú", "Saltar al contenido", "Secciones principales", "Cargando…", "Más" |
| sidebar                        | `labels`                                                                                   | "Contraer menú", "Expandir menú", "Cerrar menú", "Navegación principal"          |
| toast                          | `closeAriaLabel` (en `Toast` y en `ToastProvider`, con textos distintos)                   | "Cerrar notificación" / "Cerrar mensaje"                                         |
| tabs                           | `ariaLabel`                                                                                | "Pestañas"                                                                       |
| stepper                        | `ariaLabel`                                                                                | —                                                                                |
| alert                          | `closeLabel`                                                                               | "Cerrar aviso"                                                                   |
| modal, drawer                  | `closeLabel`                                                                               | "Cerrar"                                                                         |
| confirmation-dialog            | `confirmText`, `cancelText`                                                                | "Confirmar", "Cancelar"                                                          |
| chip                           | `deleteAriaLabel`                                                                          | "Quitar"                                                                         |
| file-upload                    | `labels` (8 textos)                                                                        | "Arrastra los archivos aquí", "Elegir archivos"…                                 |
| NumericPicker, NumericUpPicker | `labels`                                                                                   | "Aumentar", "Disminuir", "Limpiar"                                               |
| autocomplete                   | `labels`                                                                                   | "Quitar selección", "Abrir lista", "Cerrar lista"                                |
| auth-gate                      | `labels`                                                                                   | "Verificando sesión…", "Redirigiendo al inicio de sesión…"…                      |
| text-input                     | `passwordToggleLabels` (objeto entero, no parcial)                                         | "Mostrar contraseña", "Ocultar contraseña"                                       |
| pin-input                      | `boxLabel` (función)                                                                       | "Carácter {i} de {n}"                                                            |
| checkbox-input                 | `selectAll` (si es texto)                                                                  | "Seleccionar todos"                                                              |
| data-table                     | `emptyTitle`                                                                               | "No hay registros"                                                               |
| overlay-loader                 | `spinnerLabel`                                                                             | "Cargando"                                                                       |
| user-card                      | `menuLabel`                                                                                | "Más acciones para {name}"                                                       |
| page-header                    | `back.label`                                                                               | "Volver"                                                                         |

Problemas de diseño que se ven en la tabla:

- **Nombres distintos para lo mismo**: `labels`, `closeLabel`, `closeAriaLabel`, `deleteAriaLabel`, `ariaLabel`, `confirmText`, `passwordToggleLabels`, `boxLabel`, `spinnerLabel`, `menuLabel`, `moreLabel`. Hay que leer cada componente para saber cómo se cambia.
- **Mismo botón, texto distinto**: cerrar es "Cerrar", "Cerrar aviso", "Cerrar mensaje", "Cerrar notificación" o "Cerrar menú" según el componente.
- **`passwordToggleLabels` reemplaza el objeto entero**: si pasas solo `show`, `hide` queda `undefined`. Los demás `labels` se mezclan con `...labels`.

## 3. Formatos fijos en castellano

| Paquete         | Dónde                                   | Qué está fijo                                                               | Efecto                                                                               |
| --------------- | --------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| data-table      | `DataTable.tsx:68`                      | `new Intl.Collator("es")` para ordenar                                      | Orden alfabético siempre con reglas del castellano                                   |
| money-input     | `MoneyInput.tsx:21` y `:31`             | `Intl.NumberFormat("es-PE")`                                                | Separadores de miles y decimales siempre peruanos                                    |
| date-picker     | `DatePicker.tsx:92-128`, `:137`, `:390` | Ternarios `locale.startsWith("es") ? … : …` y `toLocaleDateString("es-ES")` | Solo dos idiomas; cualquier otro `locale` cae en inglés de EE. UU. Sin prop `labels` |
| date-input      | `DateInput.tsx:55`                      | `DAY_NAMES_ES` / `DAY_NAMES_EN`                                             | Solo dos idiomas (sí tiene `labels` y `locale`)                                      |
| month-navigator | `MonthNavigator.tsx:47`                 | `locale = "es"` por defecto                                                 | Bien resuelto con `Intl`; solo falta que tome el idioma del proveedor                |

## 4. Otro error encontrado de paso

| Paquete | Dónde                                     | Qué pasa                                                                                                                                                                | Arreglo                                                                                                                        |
| ------- | ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| icons   | `ArrowLeftIcon.tsx`, `ArrowRightIcon.tsx` | Los trazos están cruzados: `ArrowLeftIcon` dibuja una flecha hacia la derecha y `ArrowRightIcon` hacia la izquierda. Un botón "Anterior" con `ArrowLeftIcon` muestra →. | Intercambiar los `d` de los dos SVG. Es un cambio visible para quien ya los usa al revés a propósito: anotarlo en el changeset |

## 5. Medición completa con `pnpm textos:check` (2026-11-29)

La revisión de 2026-11-28 contó 55 textos con un script manual. `scripts/textos-check.mjs` recorre los `.tsx` de cada paquete con el compilador de TypeScript (sin historias ni pruebas) y busca cinco casos. Sobre `main` con #82 y #83 integrados:

| Caso                                                           | Hallazgos | Ejemplo                           |
| -------------------------------------------------------------- | --------: | --------------------------------- |
| Propiedad de texto con un literal (objetos `DEFAULT_*_LABELS`) |        97 | `close: "Cerrar"`                 |
| Valor por defecto de una prop de texto                         |        26 | `closeLabel = "Cerrar aviso"`     |
| Atributo de texto con un literal                               |        11 | `aria-label="Ruta de navegación"` |
| Formato con idioma fijo                                        |        11 | `toLocaleString("es-PE")`         |
| Texto dentro del JSX                                           |         7 | `<span>Cargando…</span>`          |

Paquetes con más hallazgos: `image-upload` 22, `NumericUpPicker` 15, `identification-input` 10, `image-viewer` 10, `file-upload` 9, `phone-input` 9, `pagination` 8, `autocomplete` 7, `date-range-picker` 7.

Los 97 de la primera fila ya se pueden cambiar con `labels`; el problema es que el castellano está escrito dentro de cada componente y no hay un lugar único con el inglés. Los otros 55 son los de las tablas 1 y 3 más los formatos nuevos.

**Error nuevo, introducido en #82 (publicado en 0.16.0):** el resumen de `Pagination` ("Mostrando 51–100 de 230") formatea los números con `toLocaleString("es-PE")` fijo. Los textos se cambian con `labels`, el separador de miles no. Se corrige con el proveedor.

## Propuesta

### 1. Proveedor de idioma

En `@rubenpazch/shared` (y reexportado en `@rubenpazch/ui`):

```tsx
<UiLocaleProvider locale="en">            // "es" por defecto
  <App />
</UiLocaleProvider>

<UiLocaleProvider locale="en" messages={{ drawer: { close: "Dismiss" } }}>   // ajustes de la app
```

- Diccionarios `es` y `en` en un solo lugar (`packages/shared/src/messages/{es,en}.ts`), una sección por componente: `drawer.close`, `pageHeader.breadcrumbs`, `pagination.next`…
- Cada componente lee sus textos con un hook: `const t = useUiMessages("drawer", labelsProp)`. Prioridad: **prop del componente > `messages` del proveedor > diccionario del idioma**.
- El mismo `locale` alimenta `Intl` (orden de `DataTable`, montos de `MoneyInput`, fechas) cuando el componente no recibe `locale` propio.
- Sin proveedor todo sigue igual que hoy: castellano y `es-PE`. No rompe ninguna app.

### 2. Una sola forma de cambiar textos

- Toda prop de texto pasa a `labels?: Partial<…Labels>`, mezclada con `...labels`.
- Las props actuales (`closeLabel`, `closeAriaLabel`, `deleteAriaLabel`, `confirmText`, `passwordToggleLabels`…) siguen funcionando, marcadas `@deprecated` con su equivalente en `labels`. Se quitan en la siguiente versión mayor.
- Textos con datos (`"Página {n}"`, `"Carácter {i} de {n}"`, `"Más acciones para {name}"`) como funciones en el diccionario: `page: (n) => \`Page ${n}\``.
- Unificar el texto de cerrar: `common.close` en el diccionario, y cada componente con su texto específico solo cuando agrega información.

### 3. Corregir la tabla 1

Agregar las props que faltan (`PageHeader`, `AppShell` → `Sidebar`, `DataTable`, `Pagination`, `RadioGroup`, `MoneyInput`) y leerlas del diccionario.

### 4. Que no vuelva a pasar

- **Prueba en el CI**: un script (`pnpm textos:check`) que recorra `packages/*/src/*.tsx` (sin historias ni pruebas) y falle si encuentra texto visible o `aria-label`/`title`/`placeholder` escrito directo en el JSX, o `Intl`/`toLocale*` con un idioma fijo. Los únicos textos permitidos viven en los diccionarios. La revisión de este documento se hizo con un script así: encontró 55 textos escritos en el código, de los cuales los de la tabla 1 son los que no tienen salida.
- **Prueba por componente**: renderizar dentro de `<UiLocaleProvider locale="en">` y comprobar que ningún texto ni `aria-label` coincide con el diccionario `es`.
- **Storybook**: un selector de idioma en la barra (decorador global con el proveedor) para ver cada componente en los dos idiomas.
- **Regla en `AGENTS.md`**: cambiar "Textos por defecto en español" por "Ningún texto en el JSX: todo texto va al diccionario (`es` y `en`) y se puede cambiar con `labels`".

### Versión

`minor` en los paquetes que cambian y en `@rubenpazch/ui`: todo es aditivo y el comportamiento sin proveedor no cambia. Quitar las props marcadas `@deprecated` queda para una `major`.

## Criterios de aceptación

1. Una app con `<UiLocaleProvider locale="en">` y `AppShell`, `PageHeader`, `DataTable`, `Tabs`, `Drawer`, `Modal`, `Toast`, `FileUpload`, `Pagination` y `DatePicker` no muestra ni anuncia ningún texto en castellano, sin pasar ni una prop de texto.
2. Una app sin proveedor se ve exactamente igual que con 0.14.0.
3. Cualquier texto se puede cambiar desde `labels` del componente o desde `messages` del proveedor.
4. `pnpm textos:check` corre en el CI y falla con un texto escrito en el JSX.
