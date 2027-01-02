# @rubenpazch/shared

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

UiLocaleProvider (idioma es/en de toda la librería) y las utilidades internas de los componentes: fechas ISO, paneles flotantes, foco y tipos comunes.

- **Usar cuando:** En una app: UiLocaleProvider, para cambiar idioma, formatos o textos. El resto, al construir un componente dentro de la librería.
- **Evitar cuando:** En las apps no hace falta importar las demás utilidades.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/shared
```

**Otras exportaciones de `@rubenpazch/shared`**

- `classList(...args: classNames.ArgumentArray): string`: A simple JavaScript utility for conditionally joining classNames together.
- `normalizeSize(size: SizeProp | undefined, fallback?: ComponentSize): ComponentSize`: Convierte cualquier valor aceptado de `size` al estándar `sm | md | lg`. `normalizeSize("medium") === "md"`.
- `toLegacySize(size: SizeProp | undefined, fallback?: LegacySize): LegacySize`: Inverso de normalizeSize, para componentes cuyos estilos internos usan los nombres largos. `toLegacySize("sm") === "small"`.
- `useFieldIds(opts: Pick<FieldProps, "id" | "name" | "hint" | "error" | "warning" | "required">): FieldIds`: Ids y atributos ARIA de un campo: asocia etiqueta, ayuda, error y advertencia al control. `tsx const f = useFieldIds({ id, name, hint, error, warning, required }); <label htmlFor={f.inputId}>…</label> <input {...f.controlProps} /> {error && <p id={f.errorId}>{error}</p>} `
- `useEscapeKey(onEscape: (() => void) | undefined, active?: boolean, { passive }?: { passive?: boolean; }): void`: Llama a `onEscape` al pulsar Escape mientras `active` sea true. Con varias capas abiertas (un calendario dentro de un Modal) responde solo la última que se abrió: cada Escape cierra una. Con `passive` se entera sin gastar la tecla, que sigue hacia la capa de abajo: es para lo que acompaña y no se abrió a propósito, como un Tooltip.
- `useFocusTrap<T extends HTMLElement>(containerRef: RefObject<T | null>, active: boolean): void`: Mantiene el foco dentro de `containerRef` mientras `active` sea true (Tab y Shift+Tab giran dentro), enfoca el primer elemento al abrir y devuelve el foco a donde estaba al cerrar.
- `useLockBodyScroll(active: boolean): void`: Bloquea el scroll del documento mientras `active` sea true (modales y drawers).
- `useClickOutside<T extends HTMLElement>(ref: RefObject<T | null>, onOutside: () => void, active?: boolean): void`: Llama a `onOutside` cuando se hace clic fuera de `ref` (menús, tooltips, listas).
- `mergeRefs<T>(...refs: Array<Ref<T> | undefined>): RefCallback<T>`: Une varias refs (la interna del componente y la que pasa el usuario con forwardRef).
- `useMediaQuery(query: string): boolean`: true mientras se cumpla la media query (se actualiza al girar o redimensionar). En el servidor o sin `matchMedia` (pruebas) devuelve `false`.
- `MOBILE_QUERY`: Pantallas donde los selectores (calendarios…) se abren a pantalla completa.
- `useFloatingPanel(options: FloatingPanelOptions): void`: Coloca un panel (lista, calendario, ayuda) junto a su elemento y por encima de todo: ni un Modal, ni un Drawer, ni una tabla con desplazamiento lo recortan. Lo sigue mientras se mueve. Usa la capa superior del navegador (Popover API) en vez de un portal a `body`: el panel sigue dentro del diálogo, y un lector de pantalla lo encuentra aunque este sea `aria-modal`. En un navegador sin Popover queda con posición fija, que tampoco recorta un contenedor con scroll. En el panel deja, para su CSS: `data-side` (el lado donde quedó), `--lb-anchor-width` (el ancho del elemento) y `--lb-anchor-x` / `--lb-anchor-y` (su centro, medido desde el panel, para una flecha).
- `parseISODate(value: string | null | undefined): Date | null`: "2026-11-20" -> Date local (20/11/2026 00:00). Devuelve null si no es válida.
- `toISODate(date: Date): string`: Date local -> "2026-11-20".
- `isDayFirst(locale?: string): boolean`: true si el idioma ordena día/mes (es, pt, fr…); false para en-US (mes/día).
- `datePlaceholder(locale?: string): string`: Placeholder del formato que espera `parseLocalDate`: "DD/MM/AAAA" (castellano), "DD/MM/YYYY" (otros idiomas día/mes, p. ej. en-GB) o "MM/DD/YYYY" (en-US).
- `parseLocalDate(text: string, locale?: string): Date | null`: Interpreta lo que escribe el usuario: "25/12/2026", "25-12-2026", "25.12.2026" (o mes/día en inglés) y también ISO "2026-12-25". Devuelve null si está incompleta o no existe (31/02).
- `formatLocalDate(date: Date, locale?: string): string`: Date -> texto según el idioma: "25/12/2026" (es) o "12/25/2026" (en).
- `formatMonthYear(date: Date, locale?: string): string`: Nombre del mes con año: "noviembre de 2026".
- `shortWeekdays(locale?: string): string[]`: Nombres cortos de los días, de domingo a sábado, según el idioma: `["Dom", "Lun", …, "Sáb"]` (es) o `["Sun", "Mon", …, "Sat"]` (en).
- `shortMonths(locale?: string): string[]`: Nombres cortos de los meses: `["Ene", "Feb", …]` (es-PE usa "Set") o `["Jan", …]`.
- `isSameDay(a: Date | null | undefined, b: Date | null | undefined): boolean`: Mismo día de calendario.
- `uiMessagesEs`: Diccionario en castellano: la fuente de verdad de todos los textos de la librería. Cada sección es un componente; las claves son las de su prop `labels`. Los textos con datos usan marcadores `{nombre}` (ver `formatMessage`). Al agregar un texto aquí, agrégalo también en `en.ts` (TypeScript lo exige).
- `uiMessagesEn`: Diccionario en inglés. Debe tener las mismas secciones y claves que `es.ts`.
- `UiLocaleProvider({ locale, intlLocale, messages, children, }: UiLocaleProviderProps): React.JSX.Element`: Idioma de los componentes de la librería. Envuelve la app una vez: `tsx <UiLocaleProvider locale="en"> <App /> </UiLocaleProvider> ` Prioridad de cada texto: prop `labels` del componente > `messages` del proveedor > diccionario del idioma. Sin proveedor, todo queda en castellano (`es-PE`).
- `useUiLocale(): { locale: UiLocale; intlLocale: string; }`: Idioma activo y su etiqueta para `Intl`.
- `useUiMessages<K extends UiMessageSection>(section: K, ...overrides: Array<Partial<UiMessages[K]> | undefined>): UiMessages[K]`: Textos de una sección para el idioma activo, con los ajustes del proveedor y los del componente encima. Se aplican en orden; cada capa gana a la anterior y las claves `undefined` no tapan nada: `tsx // labels: la prop uniforme; { close: closeLabel }: una prop vieja que sigue funcionando const t = useUiMessages("drawer", labels, { close: closeLabel }); <button aria-label={t.close}>… `
- `getUiMessages(locale?: UiLocale): UiMessages`: Diccionario completo de un idioma (para leer textos fuera de un componente).
- `formatMessage(template: string, values?: Record<string, string | number>): string`: Reemplaza los marcadores `{nombre}` de un texto: `formatMessage("Página {page}", { page: 3 })` → `"Página 3"`.
- `DEFAULT_INTL_LOCALE`: Formato regional sin proveedor: el de Perú.
- `uiLocaleOf(tag: string): UiLocale`: Idioma de la librería que corresponde a una etiqueta cualquiera: `uiLocaleOf("es-PE")` → `"es"`, `uiLocaleOf("en-GB")` → `"en"`. Otros idiomas → `"en"`.
- `UiThemeProvider({ defaultTheme, defaultContrast, storageKey, children, }: UiThemeProviderProps): React.JSX.Element`: Modo oscuro y alto contraste para toda la app. Pone `data-theme` y `data-contrast` en `<html>`, sigue al sistema de la persona, recuerda lo que elija y lo iguala entre pestañas. `tsx applyStoredTheme(); createRoot(raiz).render( <UiThemeProvider> <App /> </UiThemeProvider>, ); `
- `useUiTheme(): UiThemeValue`: Tema y contraste activos, y cómo cambiarlos. Necesita `UiThemeProvider` más arriba.
- `useOptionalUiTheme(): UiThemeValue | null`: Como `useUiTheme`, pero devuelve `null` si la app no usa `UiThemeProvider`.
- `applyStoredTheme({ defaultTheme, defaultContrast, storageKey, }?: ApplyStoredThemeOptions): void`: Pone el tema guardado en `<html>` antes de dibujar la app, para que no se vea un destello claro al abrirla en oscuro. Llámala en `main.tsx`, antes de `createRoot`.
- `DEFAULT_THEME_STORAGE_KEY`: Clave de localStorage si no se pasa `storageKey`.

**Tipos de `@rubenpazch/shared`**

- `Size` = `"xs" | "sm" | "md" | "lg" | "xl"`
- `Color` = `"primary" | "secondary" | "success" | "danger" | "warning" | "info" | "light" | "dark"`
- `Variant` = `"filled" | "outline" | "ghost" | "text"`
- `ComponentSize` = `"sm" | "md" | "lg"`: Tamaño estándar de la librería.
- `LegacySize` = `"small" | "medium" | "large"`: Nombres antiguos que algunos componentes aceptaban; siguen funcionando.
- `SizeProp` = `ComponentSize | LegacySize`: Lo que aceptan los componentes: el estándar y, por compatibilidad, los nombres antiguos.
- `FieldProps`: Props comunes a todos los campos de formulario.
  - `label?: string` — Etiqueta visible del campo (se asocia al control para lectores de pantalla).
  - `hint?: string` — Texto de ayuda bajo el campo.
  - `error?: string` — Mensaje de error; marca el campo como inválido.
  - `warning?: string` — Advertencia (no bloquea).
  - `required?: boolean` — Campo obligatorio: muestra * y marca el control como requerido.
  - `disabled?: boolean` — Campo deshabilitado.
  - `id?: string` — id del control. Si no se pasa, se genera uno.
  - `name?: string` — name del control (formularios nativos y librerías de formularios).
  - `className?: string` — Clase extra para el contenedor (márgenes, ancho).
- `FieldIds`: Ids de un campo y sus mensajes (`useFieldIds`).
  - `inputId: string` — id para el control (input, select, textarea…).
  - `hintId: string` — id del texto de ayuda.
  - `errorId: string` — id del mensaje de error.
  - `warningId: string` — id de la advertencia.
  - `controlProps: { id: string; "aria-invalid"?: true; "aria-describedby"?: string; "aria-required"?: true; }` — Atributos listos para poner en el control.
- `FloatingSide` = `"top" | "bottom" | "left" | "right"`
- `FloatingPanelOptions`: Opciones de `useFloatingPanel`.
  - `open: boolean` — Si el panel está en pantalla.
  - `anchorRef: RefObject<HTMLElement | null>` — El elemento junto al que se coloca (el campo, el botón).
  - `panelRef: RefObject<HTMLElement | null>` — El panel. Su CSS lleva `position: fixed; inset: auto; margin: 0` y su propio borde y fondo.
  - `side?: FloatingSide` — Lado preferido (por defecto, debajo). Si no cabe ahí, pasa a otro donde quepa.
  - `fallbackSides?: FloatingSide[]` — Lados que se prueban, en orden, cuando no cabe en el preferido. Por defecto, solo el opuesto. Si no cabe en ninguno, queda donde hay más sitio con su alto limitado: su CSS debe desplazarse.
  - `align?: "start" | "center"` — Alineado con el inicio del elemento (por defecto) o centrado en él.
  - `gap?: number` — Separación con el elemento, en píxeles (por defecto 4).
  - `matchWidth?: boolean` — El panel mide lo mismo de ancho que el elemento (listas de opciones).
  - `maxHeight?: string` — Alto máximo en CSS (`"16rem"`), aunque haya más sitio.
  - `scrollSelector?: string` — Lo que se desplaza dentro del panel; conserva su posición al volver a medir.
  - `fullScreen?: boolean` — Ocupa toda la pantalla (móvil): pasa por encima de todo, y su lugar lo da su CSS.
  - `onAnchorHidden?: () => void` — El elemento dejó de verse al desplazar lo que lo contiene: lo normal es cerrar el panel.
- `UiMessages` = `typeof es`: Todos los textos de la librería, por componente.
- `UiMessageSection` = `keyof UiMessages`: Nombre de una sección del diccionario (un componente).
- `UiLocale` = `"es" | "en"`: Idiomas con diccionario completo.
- `UiLocaleProviderProps`: Props de `UiLocaleProvider`.
  - `locale?: UiLocale` — Idioma de los textos de la librería. Por defecto `"es"`.
  - `intlLocale?: string` — Etiqueta BCP 47 para `Intl` (números, fechas y orden alfabético): `"es-PE"` o `"en-US"` por defecto según `locale`. P. ej. `"en-GB"`.
  - `messages?: UiMessagesOverrides` — Cambia textos para toda la app sin pasar `labels` en cada uso: `{ drawer: { close: "Dismiss" } }`. La prop `labels` de un componente gana.
  - `children: React.ReactNode`
- `UiMessagesOverrides` = `{ [K in UiMessageSection]?: Partial<UiMessages[K]>; }`: Ajustes de textos por sección, para `UiLocaleProvider` (`messages`).
- `UiTheme` = `"light" | "dark" | "system"`: Tema elegido: claro, oscuro o el del sistema de la persona.
- `UiContrast` = `"normal" | "more" | "system"`: Contraste elegido: normal, alto (WCAG AAA) o el del sistema de la persona.
- `UiThemeValue`: Lo que devuelve `useUiTheme`.
  - `theme: UiTheme` — Lo que eligió la persona (puede ser `"system"`).
  - `contrast: UiContrast` — Lo que eligió la persona (puede ser `"system"`).
  - `resolvedTheme: "light" | "dark"` — El tema que se ve ahora.
  - `resolvedContrast: "normal" | "more"` — El contraste que se ve ahora.
  - `setTheme: (theme: UiTheme) => void` — Cambia el tema y lo recuerda en este navegador.
  - `setContrast: (contrast: UiContrast) => void` — Cambia el contraste y lo recuerda en este navegador.
- `UiThemeProviderProps`: Props de `UiThemeProvider`.
  - `children: React.ReactNode`
  - `defaultTheme?: UiTheme` — Tema si la persona aún no eligió. Por defecto `"system"`.
  - `defaultContrast?: UiContrast` — Contraste si la persona aún no eligió. Por defecto `"system"`.
  - `storageKey?: string` — Clave de localStorage. Por defecto `"lb-theme"`.
- `ApplyStoredThemeOptions`: Opciones de `applyStoredTheme` (las mismas que se pasan al proveedor).
  - `defaultTheme?: UiTheme` — Tema si la persona aún no eligió. Por defecto `"system"`.
  - `defaultContrast?: UiContrast` — Contraste si la persona aún no eligió. Por defecto `"system"`.
  - `storageKey?: string` — Clave de localStorage. Por defecto `"lb-theme"`.

<!-- catalogo:fin -->
