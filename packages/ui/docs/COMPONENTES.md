<!-- GENERADO por scripts/catalogo.mjs (pnpm catalogo). No editar a mano. -->

# Componentes de @rubenpazch/ui

Todo se importa desde un solo paquete:

```tsx
import { Button, TextInput, Toast } from "@rubenpazch/ui";
```

Antes de crear un componente en una app, busca aquí uno que sirva. Si no existe, agrégalo a la
librería (ver AGENTS.md del repo lbyte-ui-library), no lo copies en la app.

## Índice

| Paquete                                                               | Categoría                  | Exporta                                                                                            | Qué es                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --------------------------------------------------------------------- | -------------------------- | -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`@rubenpazch/alert`](#rubenpazchalert)                               | Retroalimentación          | Alert                                                                                              | Aviso dentro de la página (info, success, warning, danger) con título, acción y cierre opcional.                                                                                                                                                                                                                                                                                                                                                                             |
| [`@rubenpazch/app-shell`](#rubenpazchapp-shell)                       | Navegación                 | AppShell                                                                                           | Estructura completa de un panel: Sidebar colapsable, cabecera fija con botón ☰ en móvil, título y acciones, enlace "Saltar al contenido" y área principal con ancho máximo.                                                                                                                                                                                                                                                                                                 |
| [`@rubenpazch/auth-gate`](#rubenpazchauth-gate)                       | Navegación                 | AuthGate, AuthScreen                                                                               | Puerta de sesión: comprueba el token, confirma con el servidor (/me) y solo entonces pinta la app; mientras, una pantalla neutra. Sin sesión, va al login sin mostrar nada.                                                                                                                                                                                                                                                                                                  |
| [`@rubenpazch/autocomplete`](#rubenpazchautocomplete)                 | Formularios                | Autocomplete                                                                                       | Selector con búsqueda sobre una lista de opciones (con descripción, carga y opción de limpiar).                                                                                                                                                                                                                                                                                                                                                                              |
| [`@rubenpazch/avatar`](#rubenpazchavatar)                             | Presentación de datos      | Avatar, AvatarGroup                                                                                | Avatar de persona (imagen, iniciales o icono) y AvatarGroup para varios.                                                                                                                                                                                                                                                                                                                                                                                                     |
| [`@rubenpazch/badge`](#rubenpazchbadge)                               | Presentación de datos      | Badge                                                                                              | Insignia de estado o categoría (Pagado, Vencido, Borrador) con colores semánticos, variantes soft/solid/outline y punto.                                                                                                                                                                                                                                                                                                                                                     |
| [`@rubenpazch/bottom-navigation`](#rubenpazchbottom-navigation)       | Navegación                 | BottomNavigation                                                                                   | Barra fija abajo en el celular con 3 a 5 secciones principales (icono y texto); se oculta en pantallas anchas.                                                                                                                                                                                                                                                                                                                                                               |
| [`@rubenpazch/breadcrumbs`](#rubenpazchbreadcrumbs)                   | Navegación                 | Breadcrumbs                                                                                        | Migas de pan sueltas (nav + ol, página actual con aria-current): en el teléfono quedan en una línea (casa › … › padre › actual) y los niveles del medio se abren desde «…»; acepta el Link del router.                                                                                                                                                                                                                                                                       |
| [`@rubenpazch/button`](#rubenpazchbutton)                             | Acciones                   | Button                                                                                             | Botón con variantes text/contained/outlined, colores, tamaños, estado de carga e iconos; puede renderizar un enlace (href).                                                                                                                                                                                                                                                                                                                                                  |
| [`@rubenpazch/card`](#rubenpazchcard)                                 | Presentación de datos      | Card, CardHeader, CardBody, CardFooter                                                             | Tarjeta (outlined o elevated) con CardHeader (título, subtítulo, acciones), CardBody y CardFooter; puede ser clicable.                                                                                                                                                                                                                                                                                                                                                       |
| [`@rubenpazch/checkbox-input`](#rubenpazchcheckbox-input)             | Formularios                | CheckboxInput, CheckboxGroup                                                                       | Casilla de verificación con etiqueta, ayuda y error (CheckboxInput) y grupo de casillas con título, "Seleccionar todos" y máximo (CheckboxGroup).                                                                                                                                                                                                                                                                                                                            |
| [`@rubenpazch/chip`](#rubenpazchchip)                                 | Presentación de datos      | Chip                                                                                               | Chip/etiqueta con variantes, icono y acción de borrar.                                                                                                                                                                                                                                                                                                                                                                                                                       |
| [`@rubenpazch/code-parts`](#rubenpazchcode-parts)                     | Presentación de datos      | CodeParts                                                                                          | Código (de producto, de reserva, de serie) como etiqueta monoespaciada con cada parte en su color: se lee y se copia entero.                                                                                                                                                                                                                                                                                                                                                 |
| [`@rubenpazch/collapsible`](#rubenpazchcollapsible)                   | Presentación de datos      | Collapsible                                                                                        | Sección plegable con título: deja lo opcional oculto para acortar formularios y páginas.                                                                                                                                                                                                                                                                                                                                                                                     |
| [`@rubenpazch/confirmation-dialog`](#rubenpazchconfirmation-dialog)   | Retroalimentación          | ConfirmationDialog                                                                                 | Diálogo modal de confirmación (aceptar/cancelar).                                                                                                                                                                                                                                                                                                                                                                                                                            |
| [`@rubenpazch/data-table`](#rubenpazchdata-table)                     | Datos                      | DataTable                                                                                          | Tabla de datos accesible: columnas con render, orden (aria-sort) en el navegador o en el servidor, carga con Skeleton, estado vacío, filas clicables, encabezado fijo y scroll horizontal en móvil.                                                                                                                                                                                                                                                                          |
| [`@rubenpazch/date-input`](#rubenpazchdate-input)                     | Formularios                | DateInput                                                                                          | Campo de fecha con formato local, mínimo/máximo, ayuda y error.                                                                                                                                                                                                                                                                                                                                                                                                              |
| [`@rubenpazch/date-picker`](#rubenpazchdate-picker)                   | Formularios                | DatePicker                                                                                         | Selector de fecha con calendario desplegable.                                                                                                                                                                                                                                                                                                                                                                                                                                |
| [`@rubenpazch/date-range-picker`](#rubenpazchdate-range-picker)       | Formularios                | DateRangePicker, DEFAULT_DATE_RANGE_LABELS, DEFAULT_DATE_RANGE_PRESETS, rangoValido                | Dos fechas (desde y hasta) con validación del orden y atajos (este mes, mes anterior, últimos 30 días…). Valores ISO AAAA-MM-DD.                                                                                                                                                                                                                                                                                                                                             |
| [`@rubenpazch/density-toggle`](#rubenpazchdensity-toggle)             | Datos                      | DensityToggle                                                                                      | Dos botones unidos (Cómoda \| Compacta) con icono y texto para elegir la densidad de una tabla o lista; la opción activa queda resaltada.                                                                                                                                                                                                                                                                                                                                    |
| [`@rubenpazch/description-list`](#rubenpazchdescription-list)         | Presentación de datos      | DescriptionList                                                                                    | Pares etiqueta/valor en columnas: resumen de un registro (datos de un trámite, de un cliente, de un pago).                                                                                                                                                                                                                                                                                                                                                                   |
| [`@rubenpazch/draggable-list`](#rubenpazchdraggable-list)             | Datos                      | DraggableList                                                                                      | Lista reordenable arrastrando (también con teclado), basada en dnd-kit.                                                                                                                                                                                                                                                                                                                                                                                                      |
| [`@rubenpazch/drawer`](#rubenpazchdrawer)                             | Navegación                 | Drawer                                                                                             | Panel lateral (izquierda/derecha/arriba/abajo) con animación y fondo.                                                                                                                                                                                                                                                                                                                                                                                                        |
| [`@rubenpazch/empty-state`](#rubenpazchempty-state)                   | Retroalimentación          | EmptyState                                                                                         | Estado vacío con icono, título, descripción y acciones ("No hay convocatorias · Crear").                                                                                                                                                                                                                                                                                                                                                                                     |
| [`@rubenpazch/file-upload`](#rubenpazchfile-upload)                   | Formularios                | FileUpload, DEFAULT_FILE_UPLOAD_LABELS, aceptaArchivo                                              | Zona para subir uno o varios archivos (arrastrar y soltar o elegir), con validación de tipo, tamaño y cantidad, y lista para quitarlos.                                                                                                                                                                                                                                                                                                                                      |
| [`@rubenpazch/filters`](#rubenpazchfilters)                           | Datos                      | Filters                                                                                            | Filtros de una lista: botón «Filtros (n)» que abre un cajón a la derecha con los campos, y en la vista solo los filtros aplicados como chips que se quitan uno por uno y «Quitar todos los filtros».                                                                                                                                                                                                                                                                         |
| [`@rubenpazch/form-field`](#rubenpazchform-field)                     | Formularios                | FormField, FormRow, FormActions                                                                    | FormField (etiqueta, ayuda y error asociados a cualquier control), FormRow (columnas que se apilan en móvil) y FormActions (pie con botones).                                                                                                                                                                                                                                                                                                                                |
| [`@rubenpazch/icon-button`](#rubenpazchicon-button)                   | Acciones                   | IconButton                                                                                         | Botón de solo icono con variantes, formas, tooltip y etiqueta accesible.                                                                                                                                                                                                                                                                                                                                                                                                     |
| [`@rubenpazch/icons`](#rubenpazchicons)                               | Iconos                     | ArrowDetailsIcon, ArchiveIcon, BrandingIcon, BusinessPlanIcon, CalendarIcon, CheckIcon, …          | Iconos SVG como componentes React, con su uso y palabras clave en docs/ICONOS.md.                                                                                                                                                                                                                                                                                                                                                                                            |
| [`@rubenpazch/identification-input`](#rubenpazchidentification-input) | Salud (pacientes y óptica) | IdentificationInput, DEFAULT_IDENTIFICATION_LABELS                                                 | Tipo y número de documento peruano (DNI, CE, pasaporte) con validación de longitud y formato.                                                                                                                                                                                                                                                                                                                                                                                |
| [`@rubenpazch/image-upload`](#rubenpazchimage-upload)                 | Formularios                | ImageUpload, DEFAULT_IMAGE_UPLOAD_LABELS                                                           | Subida de imagen o PDF con vista previa, arrastrar y soltar, validación de tipo y tamaño.                                                                                                                                                                                                                                                                                                                                                                                    |
| [`@rubenpazch/image-viewer`](#rubenpazchimage-viewer)                 | Presentación de datos      | ImageViewer, DEFAULT_IMAGE_VIEWER_LABELS                                                           | Visor de imágenes a pantalla completa con zoom (botones, rueda, pellizco, doble toque), arrastre y paso entre imágenes por flechas, teclado o deslizando.                                                                                                                                                                                                                                                                                                                    |
| [`@rubenpazch/info-row`](#rubenpazchinfo-row)                         | Presentación de datos      | InfoRow                                                                                            | Fila de dato con icono, etiqueta y valor (variantes de color, tamaños, acción opcional).                                                                                                                                                                                                                                                                                                                                                                                     |
| [`@rubenpazch/info-tip`](#rubenpazchinfo-tip)                         | Retroalimentación          | InfoTip                                                                                            | Icono ⓘ o ⚠ junto a un campo o título que muestra su explicación en un tooltip al pasar el mouse o enfocarlo; el texto es su nombre accesible.                                                                                                                                                                                                                                                                                                                               |
| [`@rubenpazch/layout`](#rubenpazchlayout)                             | Maquetación (layout)       | Flex, Stack, Inline, Spacer, Grid, GridItem, …                                                     | Maquetación solo con props (sin escribir CSS): Flex (fila o columna con gap, align y justify), Stack (vertical), Inline (horizontal que se ajusta), Center (centrar en uno o ambos ejes), Grid/GridItem (columnas fijas o automáticas), Container (ancho máximo de página), Spacer y Divider (línea separadora). Todas las props aceptan valores por punto de quiebre: { base, sm, md, lg, xl }.                                                                             |
| [`@rubenpazch/list`](#rubenpazchlist)                                 | Presentación de datos      | List, ListItem                                                                                     | Lista vertical de filas (icono, título, detalle y estado a la derecha), clicables o enlaces.                                                                                                                                                                                                                                                                                                                                                                                 |
| [`@rubenpazch/loading-spinner`](#rubenpazchloading-spinner)           | Retroalimentación          | LoadingSpinner                                                                                     | Indicador de carga circular con tamaños y colores.                                                                                                                                                                                                                                                                                                                                                                                                                           |
| [`@rubenpazch/menu`](#rubenpazchmenu)                                 | Acciones                   | Menu                                                                                               | Menú de acciones (role="menu") con botón ⋮ por defecto, opciones con icono, peligrosas o deshabilitadas, teclado completo.                                                                                                                                                                                                                                                                                                                                                   |
| [`@rubenpazch/modal`](#rubenpazchmodal)                               | Retroalimentación          | Modal                                                                                              | Ventana modal accesible: portal, foco retenido, Escape y clic fuera para cerrar, bloqueo del scroll, título y descripción anunciados.                                                                                                                                                                                                                                                                                                                                        |
| [`@rubenpazch/money-input`](#rubenpazchmoney-input)                   | Formularios                | MoneyInput, formatMoney                                                                            | Campo de monto en PEN (S/) o USD (US$) que devuelve un número; acepta punto o coma decimal y muestra 1,250.50 al salir. Incluye formatMoney().                                                                                                                                                                                                                                                                                                                               |
| [`@rubenpazch/month-navigator`](#rubenpazchmonth-navigator)           | Navegación                 | MonthNavigator, addMonths, currentMonth                                                            | Navegador de periodos ‹ noviembre de 2026 › con valor "AAAA-MM", mínimo, máximo y botón Hoy; incluye addMonths() y currentMonth().                                                                                                                                                                                                                                                                                                                                           |
| [`@rubenpazch/numeric-picker`](#rubenpazchnumeric-picker)             | Formularios                | NumericPicker                                                                                      | Campo numérico con mínimo, máximo, paso, decimales y moneda.                                                                                                                                                                                                                                                                                                                                                                                                                 |
| [`@rubenpazch/numeric-up-picker`](#rubenpazchnumeric-up-picker)       | Formularios                | NumericUpPicker                                                                                    | Campo numérico con botones +/-, signo opcional, solo enteros, ayuda, advertencia y error.                                                                                                                                                                                                                                                                                                                                                                                    |
| [`@rubenpazch/overlay-loader`](#rubenpazchoverlay-loader)             | Retroalimentación          | OverlayLoader, InlineLoader                                                                        | OverlayLoader (pantalla completa, controlado por visible) e InlineLoader (dentro de un contenedor).                                                                                                                                                                                                                                                                                                                                                                          |
| [`@rubenpazch/page-header`](#rubenpazchpage-header)                   | Navegación                 | PageHeader                                                                                         | Cabecera de página: migas de pan, volver, título h1, subtítulo, acciones y contenido extra (filtros); acepta el Link de Next.js.                                                                                                                                                                                                                                                                                                                                             |
| [`@rubenpazch/pagination`](#rubenpazchpagination)                     | Navegación                 | Pagination, PaginationItem                                                                         | Paginación con variantes, tamaños y formas; incluye PaginationItem.                                                                                                                                                                                                                                                                                                                                                                                                          |
| [`@rubenpazch/phone-input`](#rubenpazchphone-input)                   | Formularios                | PhoneInput, DEFAULT_PHONE_INPUT_LABELS, PHONE_COUNTRIES, formatPhone, isValidPhone, phoneDigits, … | Teléfono con país: selector de prefijo (+51 por defecto) y número que se formatea al escribir con la máscara del país; valida los dígitos y muestra el número internacional.                                                                                                                                                                                                                                                                                                 |
| [`@rubenpazch/pin-input`](#rubenpazchpin-input)                       | Formularios                | PinInput                                                                                           | PinInput: código de verificación (OTP) o PIN en casillas, con avance automático, pegar el código completo, autocompletado del SMS (one-time-code) y onComplete.                                                                                                                                                                                                                                                                                                              |
| [`@rubenpazch/progress-bar`](#rubenpazchprogress-bar)                 | Retroalimentación          | ProgressBar                                                                                        | Barra de progreso (role="progressbar") con etiqueta y porcentaje, determinada o indeterminada.                                                                                                                                                                                                                                                                                                                                                                               |
| [`@rubenpazch/radio-button`](#rubenpazchradio-button)                 | Formularios                | RadioButton, RadioGroup                                                                            | RadioButton y RadioGroup accesibles con variantes y validación.                                                                                                                                                                                                                                                                                                                                                                                                              |
| [`@rubenpazch/segmented-control`](#rubenpazchsegmented-control)       | Formularios                | SegmentedControl                                                                                   | Botones unidos para elegir una opción entre pocas (radiogroup con flechas del teclado): Personal \| Empresa, Mes \| Año.                                                                                                                                                                                                                                                                                                                                                     |
| [`@rubenpazch/select`](#rubenpazchselect)                             | Formularios                | Select                                                                                             | Lista desplegable simple con etiqueta, placeholder y error.                                                                                                                                                                                                                                                                                                                                                                                                                  |
| [`@rubenpazch/shared`](#rubenpazchshared)                             | Base (tokens y utilidades) | classList, normalizeSize, toLegacySize, useFieldIds, useEscapeKey, useFocusTrap, …                 | UiLocaleProvider (idioma es/en de toda la librería) y las utilidades internas de los componentes: fechas ISO, paneles flotantes, foco y tipos comunes.                                                                                                                                                                                                                                                                                                                       |
| [`@rubenpazch/sidebar`](#rubenpazchsidebar)                           | Navegación                 | Sidebar, sidebarToneProps                                                                          | Barra de navegación vertical: secciones (y `bottomSections`, fijas abajo para las opciones de la persona), subniveles plegables, insignias y página activa (también subrutas); en escritorio se colapsa a iconos y lo recuerda (storageKey); en móvil es un cajón con foco retenido y Escape. Acepta el Link de Next.js. El pie puede ser una función que recibe { collapsed } para acomodarse a la barra colapsada; el pie listo es SidebarUser (@rubenpazch/sidebar-user). |
| [`@rubenpazch/sidebar-user`](#rubenpazchsidebar-user)                 | Navegación                 | SidebarUser                                                                                        | SidebarUser: quién tiene la sesión (avatar o iniciales, nombre y rol) para el pie de Sidebar o AppShell. Con `panel`, la fila abre al lado el panel «Mi cuenta»: perfil, tema y alto contraste (si la app usa UiThemeProvider), opciones propias y «Cerrar sesión»; el pie queda en una sola fila, también con la barra colapsada. Sin `panel`, un botón «Cerrar sesión» o, con `menuItems`, un menú.                                                                        |
| [`@rubenpazch/skeleton`](#rubenpazchskeleton)                         | Retroalimentación          | Skeleton                                                                                           | Marcador de carga (texto, bloque o círculo) con la forma del contenido; respeta reducir movimiento.                                                                                                                                                                                                                                                                                                                                                                          |
| [`@rubenpazch/stepper`](#rubenpazchstepper)                           | Navegación                 | Stepper                                                                                            | Indicador de pasos numerados (opcionalmente clicables) para procesos en etapas.                                                                                                                                                                                                                                                                                                                                                                                              |
| [`@rubenpazch/switch`](#rubenpazchswitch)                             | Formularios                | Switch                                                                                             | Interruptor encendido/apagado (role="switch") con etiqueta y descripción.                                                                                                                                                                                                                                                                                                                                                                                                    |
| [`@rubenpazch/tabs`](#rubenpazchtabs)                                 | Navegación                 | Tabs                                                                                               | Pestañas para alternar entre secciones de una misma vista.                                                                                                                                                                                                                                                                                                                                                                                                                   |
| [`@rubenpazch/text`](#rubenpazchtext)                                 | Presentación de datos      | Text, Heading, VisuallyHidden                                                                      | Text (párrafos, rótulos, montos) y Heading (h1…h6) con tamaño, peso, color según su papel (muted, danger, link…), mayúsculas de rótulo, truncado y cortes de línea, solo con props y sin márgenes; VisuallyHidden para texto que solo leen los lectores de pantalla.                                                                                                                                                                                                         |
| [`@rubenpazch/text-input`](#rubenpazchtext-input)                     | Formularios                | TextInput                                                                                          | Campo de texto con etiqueta, ayuda, advertencia, error, iconos y variantes.                                                                                                                                                                                                                                                                                                                                                                                                  |
| [`@rubenpazch/textarea`](#rubenpazchtextarea)                         | Formularios                | Textarea                                                                                           | Área de texto con etiqueta, ayuda, advertencia, error, contador de caracteres y crecimiento automático.                                                                                                                                                                                                                                                                                                                                                                      |
| [`@rubenpazch/time-input`](#rubenpazchtime-input)                     | Formularios                | TimeInput, normalizeTime                                                                           | Hora (HH:MM) con lista desplegable de horas cada pocos minutos, filtrada mientras se escribe.                                                                                                                                                                                                                                                                                                                                                                                |
| [`@rubenpazch/timeline`](#rubenpazchtimeline)                         | Presentación de datos      | Timeline                                                                                           | Línea de tiempo vertical: historial de un trámite, pedido o expediente (eventos con estado, fecha y descripción).                                                                                                                                                                                                                                                                                                                                                            |
| [`@rubenpazch/toast`](#rubenpazchtoast)                               | Retroalimentación          | ToastBanner, ToastProvider, ToastRegion, useToast                                                  | Notificaciones temporales (Toast) y avisos fijos (ToastBanner) con tipos y acciones.                                                                                                                                                                                                                                                                                                                                                                                         |
| [`@rubenpazch/tokens`](#rubenpazchtokens)                             | Base (tokens y utilidades) | cssVar, fontFamily, fontSize, fontWeight, lineHeight, letterSpacing, …                             | Tokens de diseño (colores, tipografía, espacios, radios, sombras) como variables CSS --lb-*, reinicio y estilos base.                                                                                                                                                                                                                                                                                                                                                        |
| [`@rubenpazch/tooltip`](#rubenpazchtooltip)                           | Presentación de datos      | Tooltip                                                                                            | Texto de ayuda breve al pasar el mouse o enfocar con teclado (role="tooltip", aria-describedby), se cierra con Escape.                                                                                                                                                                                                                                                                                                                                                       |
| [`@rubenpazch/tree-view`](#rubenpazchtree-view)                       | Datos                      | TreeView                                                                                           | Árbol como un explorador de archivos: cada nodo abre y cierra a sus hijos, con líneas guía, un icono, una nota (un conteo) y sus propias acciones.                                                                                                                                                                                                                                                                                                                           |
| [`@rubenpazch/turnstile`](#rubenpazchturnstile)                       | Formularios                | Turnstile, TURNSTILE_SCRIPT, cargarTurnstile                                                       | Widget de Cloudflare Turnstile (anti-robots) para formularios públicos: carga el script una sola vez, entrega el token y se reinicia tras cada envío.                                                                                                                                                                                                                                                                                                                        |
| [`@rubenpazch/user-card`](#rubenpazchuser-card)                       | Presentación de datos      | UserCard, initials                                                                                 | Tarjeta de una persona (usuario, socio, cliente): avatar, nombre, correo u otro dato, etiquetas y acciones; las secundarias van en un menú ⋮.                                                                                                                                                                                                                                                                                                                                |

## Base (tokens y utilidades)

### @rubenpazch/shared

UiLocaleProvider (idioma es/en de toda la librería) y las utilidades internas de los componentes: fechas ISO, paneles flotantes, foco y tipos comunes.

- **Usar cuando:** En una app: UiLocaleProvider, para cambiar idioma, formatos o textos. El resto, al construir un componente dentro de la librería.
- **Evitar cuando:** En las apps no hace falta importar las demás utilidades.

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

### @rubenpazch/tokens

Tokens de diseño (colores, tipografía, espacios, radios, sombras) como variables CSS --lb-*, reinicio y estilos base.

- **Usar cuando:** Siempre: importar tokens.css una vez por app; usar var(--lb-*) en el CSS.
- **Evitar cuando:** No escribir colores en hexadecimal en las apps.

**Otras exportaciones de `@rubenpazch/tokens`**

- `cssVar(name: string): string`: Reference a CSS custom property by token name, e.g. cssVar("color-primary").
- `fontFamily`: Familias de letra (`sans`, `mono`).
- `fontSize`: Tamaños de letra.
- `fontWeight`: Pesos de letra.
- `lineHeight`: Interlineados: uno por tamaño (`fontSize.sm` va con `lineHeight.sm`) y cuatro para cambiarlo a propósito.
- `letterSpacing`: Espacio entre letras.
- `color`: Colores como valores fijos (tema claro): no cambian con el tema oscuro ni con la marca; en CSS usa `var(--lb-color-*)`.
- `space`: Escala de espacios.
- `radius`: Radios de borde.
- `controlHeight`: Altura de los campos de formulario por tamaño (borde incluido): iguales entre componentes
- `shadow`: Sombras.
- `duration`: Duración de las transiciones: `fast` (color), `base` (campos y botones), `slow` (algo que se mueve) y `slower` (un panel que entra).
- `ease`: Curva de todas las transiciones.
- `zIndex`: Capas (`z-index`), de abajo hacia arriba.
- `opacity`: Opacidad por estado.
- `tokens`: Todos los tokens en un solo objeto.

**Tipos de `@rubenpazch/tokens`**

- `Tokens` = `typeof tokens`

## Maquetación (layout)

### @rubenpazch/layout

Maquetación solo con props (sin escribir CSS): Flex (fila o columna con gap, align y justify), Stack (vertical), Inline (horizontal que se ajusta), Center (centrar en uno o ambos ejes), Grid/GridItem (columnas fijas o automáticas), Container (ancho máximo de página), Spacer y Divider (línea separadora). Todas las props aceptan valores por punto de quiebre: { base, sm, md, lg, xl }.

- **Usar cuando:** Ubicar y alinear bloques de una pantalla: apilar secciones (Stack), barras de botones o filtros (Inline + Spacer), centrar un login (Center minHeight="screen"), tableros y listas de tarjetas (Grid), el ancho de la página (Container).
- **Evitar cuando:** Para filas de campos de formulario usa FormRow y para el pie de botones FormActions; para la estructura con menú lateral y encabezado usa AppShell.

#### Flex

Contenedor flexible: alinea y distribuye a sus hijos en fila o en columna solo con props
(sin escribir CSS). Base de Stack (vertical) e Inline (horizontal).

```tsx
import { Flex } from "@rubenpazch/ui";
```

| Prop        | Tipo                                                                                                               | Req. | Por defecto | Descripción                                                                                                                             |
| ----------- | ------------------------------------------------------------------------------------------------------------------ | ---- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `align`     | `"center" \| "start" \| "end" \| "stretch" \| "baseline" \| Partial<Record<LayoutBreakpoint, Align>>`              |      |             | Alineación en el eje cruzado: en una fila es la vertical, en una columna la horizontal.                                                 |
| `as`        | `keyof IntrinsicElements`                                                                                          |      | `div`       | Etiqueta HTML que se renderiza: `div` (por defecto), `section`, `ul`, `nav`, `header`…                                                  |
| `direction` | `"row" \| "column" \| "row-reverse" \| "column-reverse" \| Partial<Record<LayoutBreakpoint, Direction>>`           |      |             | Dirección de los hijos: `row` (horizontal) o `column` (vertical). Acepta valores por punto de quiebre: `{ base: "column", md: "row" }`. |
| `gap`       | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, Space>>`               |      |             | Espacio entre hijos (escala `--lb-space-*`: 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16).                                                        |
| `grow`      | `boolean`                                                                                                          |      | `false`     | Ocupa el espacio libre cuando está dentro de otro Flex/Stack/Inline.                                                                    |
| `hide`      | `boolean \| Partial<Record<LayoutBreakpoint, boolean>>`                                                            |      |             | Oculta el contenedor (útil por punto de quiebre: `hide={{ base: true, md: false }}`).                                                   |
| `inline`    | `boolean`                                                                                                          |      | `false`     | Se comporta como elemento en línea (`inline-flex`).                                                                                     |
| `justify`   | `"center" \| "start" \| "end" \| "between" \| "around" \| "evenly" \| Partial<Record<LayoutBreakpoint, Justify>>`  |      |             | Distribución en el eje principal: `start`, `center`, `end`, `between`, `around`, `evenly`.                                              |
| `padding`   | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, Space>>`               |      |             | Espacio interno en los cuatro lados (escala `--lb-space-*`).                                                                            |
| `paddingX`  | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, Space>>`               |      |             | Espacio interno a izquierda y derecha.                                                                                                  |
| `paddingY`  | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, Space>>`               |      |             | Espacio interno arriba y abajo.                                                                                                         |
| `ref`       | `null \| (instance: HTMLElement \| null) => void \| (() => VoidOrUndefinedOnly) \| RefObject<HTMLElement \| null>` |      |             | Referencia al elemento del DOM.                                                                                                         |
| `wrap`      | `boolean \| "wrap" \| "nowrap" \| "wrap-reverse" \| Partial<Record<LayoutBreakpoint, Wrap>>`                       |      |             | Permite que los hijos pasen a la siguiente línea. `true` = `wrap`.                                                                      |

#### Stack

Apila a los hijos en vertical con un espacio uniforme (columna). Por defecto `gap={4}`.
`align="center"` los centra horizontalmente.

```tsx
import { Stack } from "@rubenpazch/ui";
```

| Prop       | Tipo                                                                                                               | Req. | Por defecto | Descripción                                                                                |
| ---------- | ------------------------------------------------------------------------------------------------------------------ | ---- | ----------- | ------------------------------------------------------------------------------------------ |
| `align`    | `"center" \| "start" \| "end" \| "stretch" \| "baseline" \| Partial<Record<LayoutBreakpoint, Align>>`              |      |             | Alineación en el eje cruzado: en una fila es la vertical, en una columna la horizontal.    |
| `as`       | `keyof IntrinsicElements`                                                                                          |      |             | Etiqueta HTML que se renderiza: `div` (por defecto), `section`, `ul`, `nav`, `header`…     |
| `gap`      | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, Space>>`               |      | `4`         | Espacio entre hijos (escala `--lb-space-*`: 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16).           |
| `grow`     | `boolean`                                                                                                          |      |             | Ocupa el espacio libre cuando está dentro de otro Flex/Stack/Inline.                       |
| `hide`     | `boolean \| Partial<Record<LayoutBreakpoint, boolean>>`                                                            |      |             | Oculta el contenedor (útil por punto de quiebre: `hide={{ base: true, md: false }}`).      |
| `inline`   | `boolean`                                                                                                          |      |             | Se comporta como elemento en línea (`inline-flex`).                                        |
| `justify`  | `"center" \| "start" \| "end" \| "between" \| "around" \| "evenly" \| Partial<Record<LayoutBreakpoint, Justify>>`  |      |             | Distribución en el eje principal: `start`, `center`, `end`, `between`, `around`, `evenly`. |
| `padding`  | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, Space>>`               |      |             | Espacio interno en los cuatro lados (escala `--lb-space-*`).                               |
| `paddingX` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, Space>>`               |      |             | Espacio interno a izquierda y derecha.                                                     |
| `paddingY` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, Space>>`               |      |             | Espacio interno arriba y abajo.                                                            |
| `ref`      | `null \| (instance: HTMLElement \| null) => void \| (() => VoidOrUndefinedOnly) \| RefObject<HTMLElement \| null>` |      |             | Referencia al elemento del DOM.                                                            |
| `wrap`     | `boolean \| "wrap" \| "nowrap" \| "wrap-reverse" \| Partial<Record<LayoutBreakpoint, Wrap>>`                       |      |             | Permite que los hijos pasen a la siguiente línea. `true` = `wrap`.                         |

#### Inline

Pone a los hijos en fila (botones, chips, etiquetas) y los pasa a la siguiente línea si no
caben. Por defecto `gap={2}`, `align="center"` y `wrap`.

```tsx
import { Inline } from "@rubenpazch/ui";
```

| Prop       | Tipo                                                                                                               | Req. | Por defecto | Descripción                                                                                |
| ---------- | ------------------------------------------------------------------------------------------------------------------ | ---- | ----------- | ------------------------------------------------------------------------------------------ |
| `align`    | `"center" \| "start" \| "end" \| "stretch" \| "baseline" \| Partial<Record<LayoutBreakpoint, Align>>`              |      | `center`    | Alineación en el eje cruzado: en una fila es la vertical, en una columna la horizontal.    |
| `as`       | `keyof IntrinsicElements`                                                                                          |      |             | Etiqueta HTML que se renderiza: `div` (por defecto), `section`, `ul`, `nav`, `header`…     |
| `gap`      | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, Space>>`               |      | `2`         | Espacio entre hijos (escala `--lb-space-*`: 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16).           |
| `grow`     | `boolean`                                                                                                          |      |             | Ocupa el espacio libre cuando está dentro de otro Flex/Stack/Inline.                       |
| `hide`     | `boolean \| Partial<Record<LayoutBreakpoint, boolean>>`                                                            |      |             | Oculta el contenedor (útil por punto de quiebre: `hide={{ base: true, md: false }}`).      |
| `inline`   | `boolean`                                                                                                          |      |             | Se comporta como elemento en línea (`inline-flex`).                                        |
| `justify`  | `"center" \| "start" \| "end" \| "between" \| "around" \| "evenly" \| Partial<Record<LayoutBreakpoint, Justify>>`  |      |             | Distribución en el eje principal: `start`, `center`, `end`, `between`, `around`, `evenly`. |
| `padding`  | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, Space>>`               |      |             | Espacio interno en los cuatro lados (escala `--lb-space-*`).                               |
| `paddingX` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, Space>>`               |      |             | Espacio interno a izquierda y derecha.                                                     |
| `paddingY` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, Space>>`               |      |             | Espacio interno arriba y abajo.                                                            |
| `ref`      | `null \| (instance: HTMLElement \| null) => void \| (() => VoidOrUndefinedOnly) \| RefObject<HTMLElement \| null>` |      |             | Referencia al elemento del DOM.                                                            |
| `reverse`  | `boolean`                                                                                                          |      | `false`     | Invierte el orden visual (`row-reverse`).                                                  |
| `wrap`     | `boolean \| "wrap" \| "nowrap" \| "wrap-reverse" \| Partial<Record<LayoutBreakpoint, Wrap>>`                       |      | `true`      | Permite que los hijos pasen a la siguiente línea. `true` = `wrap`.                         |

#### Spacer

Espacio elástico dentro de un Flex/Inline: empuja a los hijos siguientes al otro extremo
(p. ej. logo a la izquierda y botones a la derecha).

```tsx
import { Spacer } from "@rubenpazch/ui";
```

| Prop        | Tipo     | Req. | Por defecto | Descripción  |
| ----------- | -------- | ---- | ----------- | ------------ |
| `className` | `string` |      |             | Clase extra. |

#### Grid

Grilla de columnas: fija (`columns`) o automática (`minItemWidth`). Para tableros, listas de
tarjetas y formularios de varias columnas.

```tsx
import { Grid } from "@rubenpazch/ui";
```

| Prop           | Tipo                                                                                                                        | Req. | Por defecto | Descripción                                                                                                                                 |
| -------------- | --------------------------------------------------------------------------------------------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `align`        | `"center" \| "start" \| "end" \| "stretch" \| "baseline" \| Partial<Record<LayoutBreakpoint, Align>>`                       |      |             | Alineación vertical del contenido de cada celda.                                                                                            |
| `as`           | `keyof IntrinsicElements`                                                                                                   |      | `div`       | Etiqueta HTML que se renderiza (`div` por defecto; `ul` para listas de tarjetas).                                                           |
| `autoMode`     | `"fill" \| "fit"`                                                                                                           |      | `fill`      | Con `minItemWidth`: `fill` deja huecos vacíos al final; `fit` estira las celdas para llenar la fila.                                        |
| `columns`      | `1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 7 \| 9 \| 11 \| Partial<Record<LayoutBreakpoint, GridColumns>>`             |      |             | Número de columnas iguales (1 a 12). Por punto de quiebre: `{ base: 1, md: 2, lg: 4 }`.                                                     |
| `gap`          | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, Space>>`                        |      | `4`         | Espacio entre celdas. Por defecto 4.                                                                                                        |
| `hide`         | `boolean \| Partial<Record<LayoutBreakpoint, boolean>>`                                                                     |      |             | Oculta la grilla (útil por punto de quiebre).                                                                                               |
| `justifyItems` | `"center" \| "start" \| "end" \| "stretch" \| Partial<Record<LayoutBreakpoint, "center" \| "start" \| "end" \| "stretch">>` |      |             | Alineación horizontal del contenido de cada celda.                                                                                          |
| `minItemWidth` | `string`                                                                                                                    |      |             | Ancho mínimo de cada celda (`"16rem"`, `"240px"`): crea tantas columnas como quepan, sin puntos de quiebre. Si se usa, `columns` se ignora. |
| `padding`      | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, Space>>`                        |      |             | Espacio interno en los cuatro lados (escala `--lb-space-*`).                                                                                |
| `paddingX`     | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, Space>>`                        |      |             | Espacio interno a izquierda y derecha.                                                                                                      |
| `paddingY`     | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, Space>>`                        |      |             | Espacio interno arriba y abajo.                                                                                                             |
| `ref`          | `null \| (instance: HTMLElement \| null) => void \| (() => VoidOrUndefinedOnly) \| RefObject<HTMLElement \| null>`          |      |             | Referencia al elemento del DOM.                                                                                                             |

#### GridItem

Celda de un Grid que ocupa varias columnas.

```tsx
import { GridItem } from "@rubenpazch/ui";
```

| Prop   | Tipo                                                                                                                                | Req. | Por defecto | Descripción                                                                                           |
| ------ | ----------------------------------------------------------------------------------------------------------------------------------- | ---- | ----------- | ----------------------------------------------------------------------------------------------------- |
| `as`   | `keyof IntrinsicElements`                                                                                                           |      | `div`       | Etiqueta HTML que se renderiza (`div` por defecto; `li` dentro de un Grid `ul`).                      |
| `hide` | `boolean \| Partial<Record<LayoutBreakpoint, boolean>>`                                                                             |      |             | Oculta la celda (útil por punto de quiebre).                                                          |
| `ref`  | `null \| (instance: HTMLElement \| null) => void \| (() => VoidOrUndefinedOnly) \| RefObject<HTMLElement \| null>`                  |      |             | Referencia al elemento del DOM.                                                                       |
| `span` | `1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 7 \| 9 \| 11 \| "full" \| Partial<Record<LayoutBreakpoint, GridColumns \| "full">>` |      |             | Columnas que ocupa (1 a 12) o `full` (toda la fila). Por punto de quiebre: `{ base: "full", md: 2 }`. |

#### Center

Centra a sus hijos en horizontal, en vertical o en ambos ejes (p. ej. una tarjeta de login en
medio de la pantalla). Los hijos se apilan en columna.

```tsx
import { Center } from "@rubenpazch/ui";
```

| Prop         | Tipo                                                                                                               | Req. | Por defecto | Descripción                                                                                                                                  |
| ------------ | ------------------------------------------------------------------------------------------------------------------ | ---- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `as`         | `keyof IntrinsicElements`                                                                                          |      | `div`       | Etiqueta HTML que se renderiza (`div` por defecto; `main` para una pantalla completa).                                                       |
| `axis`       | `"both" \| "horizontal" \| "vertical"`                                                                             |      | `both`      | En qué eje centra: `both` (por defecto), `horizontal` o `vertical`.                                                                          |
| `centerText` | `boolean`                                                                                                          |      | `false`     | Centra también el texto.                                                                                                                     |
| `gap`        | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, Space>>`               |      |             | Espacio entre hijos (se apilan en vertical).                                                                                                 |
| `minHeight`  | `string`                                                                                                           |      |             | Alto mínimo, para que el centrado vertical tenga espacio: `screen` (alto de la ventana), `full` (alto del padre) o un valor CSS (`"20rem"`). |
| `padding`    | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, Space>>`               |      |             | Espacio interno en los cuatro lados (escala `--lb-space-*`).                                                                                 |
| `paddingX`   | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, Space>>`               |      |             | Espacio interno a izquierda y derecha.                                                                                                       |
| `paddingY`   | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, Space>>`               |      |             | Espacio interno arriba y abajo.                                                                                                              |
| `ref`        | `null \| (instance: HTMLElement \| null) => void \| (() => VoidOrUndefinedOnly) \| RefObject<HTMLElement \| null>` |      |             | Referencia al elemento del DOM.                                                                                                              |

#### Container

Contenido de página centrado con ancho máximo y márgenes laterales que se ajustan al tamaño
de la pantalla.

```tsx
import { Container } from "@rubenpazch/ui";
```

| Prop       | Tipo                                                                                                                                                  | Req. | Por defecto          | Descripción                                                                              |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ---- | -------------------- | ---------------------------------------------------------------------------------------- |
| `as`       | `keyof IntrinsicElements`                                                                                                                             |      | `div`                | Etiqueta HTML que se renderiza (`div` por defecto; `main`, `section`…).                  |
| `hide`     | `boolean \| Partial<Record<LayoutBreakpoint, boolean>>`                                                                                               |      |                      | Oculta el contenedor (útil por punto de quiebre).                                        |
| `maxWidth` | `string`                                                                                                                                              |      |                      | Ancho máximo libre (`"72rem"`); reemplaza a `size`.                                      |
| `padding`  | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, Space>>`                                                  |      |                      | Espacio interno en los cuatro lados (escala `--lb-space-*`).                             |
| `paddingX` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, 0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16>>` |      | `{ base: 4, md: 6 }` | Espacio a los lados. Por defecto `{ base: 4, md: 6 }`.                                   |
| `paddingY` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16 \| Partial<Record<LayoutBreakpoint, Space>>`                                                  |      |                      | Espacio interno arriba y abajo.                                                          |
| `ref`      | `null \| (instance: HTMLElement \| null) => void \| (() => VoidOrUndefinedOnly) \| RefObject<HTMLElement \| null>`                                    |      |                      | Referencia al elemento del DOM.                                                          |
| `size`     | `"sm" \| "md" \| "lg" \| "xl" \| "full" \| "2xl"`                                                                                                     |      | `lg`                 | Ancho máximo: sm 640px, md 768px, lg 1024px (por defecto), xl 1280px, 2xl 1536px o full. |

#### Divider

Línea separadora con el color de borde de la librería: entre secciones de
una tarjeta, filas de un resumen o grupos de botones.

```tsx
import { Divider } from "@rubenpazch/ui";
```

| Prop          | Tipo                                                     | Req. | Por defecto  | Descripción                                                                                                      |
| ------------- | -------------------------------------------------------- | ---- | ------------ | ---------------------------------------------------------------------------------------------------------------- |
| `className`   | `string`                                                 |      |              | Clase extra.                                                                                                     |
| `dashed`      | `boolean`                                                |      | `false`      | Línea discontinua.                                                                                               |
| `data-testid` | `string`                                                 |      |              | Para pruebas.                                                                                                    |
| `orientation` | `"horizontal" \| "vertical"`                             |      | `horizontal` | `horizontal` (por defecto, entre bloques apilados) o `vertical` (entre elementos de una fila).                   |
| `spacing`     | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12 \| 16` |      | `0`          | Espacio a cada lado de la línea (escala `--lb-space-*`). Por defecto 0: el espacio suele darlo el gap del Stack. |

**Tipos de `@rubenpazch/layout`**

- `GridColumns` = `1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12`
- `ContainerSize` = `"sm" | "md" | "lg" | "xl" | "2xl" | "full"`
- `Responsive` = `T | Partial<Record<LayoutBreakpoint, T>>`: Un valor fijo o un valor por punto de quiebre (mobile first): `gap={4}` o `gap={{ base: 2, md: 6 }}`.
- `LayoutBreakpoint` = `"base" | "sm" | "md" | "lg" | "xl"`: Puntos de quiebre (ancho mínimo): sm 640px, md 768px, lg 1024px, xl 1280px.
- `Space` = `0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16`: Escala de espacios: corresponde a los tokens `--lb-space-*`.
- `Align` = `"start" | "center" | "end" | "stretch" | "baseline"`: Alineación en el eje cruzado (vertical en una fila, horizontal en una columna).
- `Justify` = `"start" | "center" | "end" | "between" | "around" | "evenly"`: Distribución en el eje principal.
- `Direction` = `"row" | "column" | "row-reverse" | "column-reverse"`
- `LayoutElement` = `keyof React.JSX.IntrinsicElements`: Etiqueta HTML que se renderiza (`div` por defecto).
- `PaddingProps`: Espaciado interno, común a todos los contenedores de maquetación.
  - `padding?: Responsive<Space>` — Espacio interno en los cuatro lados (escala `--lb-space-*`).
  - `paddingX?: Responsive<Space>` — Espacio interno a izquierda y derecha.
  - `paddingY?: Responsive<Space>` — Espacio interno arriba y abajo.

## Acciones

### @rubenpazch/button

Botón con variantes text/contained/outlined, colores, tamaños, estado de carga e iconos; puede renderizar un enlace (href).

- **Usar cuando:** Cualquier acción principal o secundaria: guardar, enviar, cancelar, navegar con apariencia de botón.
- **Evitar cuando:** Acciones de solo icono: usa IconButton.

#### Button

Botón de acción con variantes (contained, outlined, text), colores y tamaños.
Muestra un spinner y se desactiva con `loading`; con `component="a"` y `href` es un enlace.
Para un botón solo con icono usa IconButton.

```tsx
import { Button } from "@rubenpazch/ui";
```

| Prop               | Tipo                                                                      | Req. | Por defecto | Descripción                                                                                                                                                |
| ------------------ | ------------------------------------------------------------------------- | ---- | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `color`            | `"primary" \| "secondary" \| "success" \| "error" \| "warning" \| "info"` |      |             | Button color theme                                                                                                                                         |
| `component`        | `"button" \| "a"`                                                         |      |             | Elemento que se dibuja: "button" (por defecto) o "a" para un enlace con aspecto de botón. Elemento que se dibuja: "a" para un enlace con aspecto de botón. |
| `disabled`         | `boolean`                                                                 |      |             | Disabled state                                                                                                                                             |
| `disableElevation` | `boolean`                                                                 |      |             | Disable elevation/shadow effects                                                                                                                           |
| `endIcon`          | `ReactNode`                                                               |      |             | Icono después del texto.                                                                                                                                   |
| `fullWidth`        | `boolean`                                                                 |      |             | Ocupa todo el ancho disponible.                                                                                                                            |
| `href`             | `string`                                                                  |      |             | Solo con `component="a"`: destino del enlace. Destino del enlace (con `component="a"`).                                                                    |
| `loading`          | `boolean`                                                                 |      |             | Muestra un indicador de carga y bloquea el botón.                                                                                                          |
| `size`             | `"small" \| "medium" \| "large" \| "sm" \| "md" \| "lg"`                  |      |             | Tamaño: sm, md (por defecto) o lg; también small, medium, large.                                                                                           |
| `startIcon`        | `ReactNode`                                                               |      |             | Icono antes del texto.                                                                                                                                     |
| `variant`          | `"text" \| "contained" \| "outlined"`                                     |      |             | Button variant style                                                                                                                                       |

**Tipos de `@rubenpazch/button`**

- `ButtonVariant` = `"text" | "contained" | "outlined"`
- `ButtonColor` = `"primary" | "secondary" | "success" | "error" | "warning" | "info"`
- `ButtonSize` = `"small" | "medium" | "large"`
- `ButtonSizeProp` = `ButtonSize | "sm" | "md" | "lg"`: Tamaño aceptado en la prop: sm/md/lg (estándar) o small/medium/large.

### @rubenpazch/icon-button

Botón de solo icono con variantes, formas, tooltip y etiqueta accesible.

- **Usar cuando:** Acciones compactas en tablas, barras de herramientas o tarjetas (editar, borrar, cerrar).
- **Evitar cuando:** Acciones principales con texto: usa Button.

#### IconButton

Botón con icono, solo o con texto. Solo con icono necesita `aria-label` o `tooltip` (y conviene un
`tooltip`). Para un botón de texto con icono opcional, Button suele ser mejor opción.

```tsx
import { IconButton } from "@rubenpazch/ui";
```

| Prop               | Tipo                                                                                                                    | Req. | Por defecto | Descripción                                                                                                                                              |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------- | ---- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `icon`             | `ReactNode`                                                                                                             | sí   |             | El icono (p. ej. `<TrashIcon />` de @rubenpazch /icons).                                                                                                 |
| `children`         | `ReactNode`                                                                                                             |      |             | Texto visible junto al icono; tiene prioridad sobre `label`.                                                                                             |
| `filled`           | `boolean`                                                                                                               |      | `false`     | Fondo lleno del color de `variant`; por defecto es contorno.                                                                                             |
| `focusStyleType`   | `"filled" \| "outline" \| "underline"`                                                                                  |      | `filled`    | Cómo se marca el foco del teclado: filled (anillo, por defecto), outline o underline.                                                                    |
| `focusTriggerType` | `"self" \| "sibling" \| "parent" \| "grandparent"`                                                                      |      | `self`      | Solo pone `data-focus-trigger` en el botón, para estilos de la app (p. ej. resaltar el contenedor). La librería no le da estilo.                         |
| `iconPosition`     | `"start" \| "end"`                                                                                                      |      | `start`     | Con texto: el icono va antes (start, por defecto) o después (end) del texto.                                                                             |
| `inverted`         | `boolean`                                                                                                               |      | `false`     | Invierte `filled`: el contorno pasa a lleno y viceversa.                                                                                                 |
| `label`            | `ReactNode`                                                                                                             |      |             | Texto visible junto al icono (igual que `children`). Sin texto, el botón es solo icono y necesita `aria-label`.                                          |
| `labelPosition`    | `"start" \| "end" \| "top" \| "bottom"`                                                                                 |      |             | Lado del texto respecto al icono: end (derecha), start (izquierda), top (encima) o bottom (debajo). Si no se pasa, lo decide `iconPosition`.             |
| `linkStyle`        | `boolean`                                                                                                               |      | `false`     | Aspecto de enlace: subraya al pasar el ratón.                                                                                                            |
| `quiet`            | `boolean`                                                                                                               |      | `false`     | Sin fondo ni borde, solo el icono en color (acciones secundarias en tablas y tarjetas).                                                                  |
| `shape`            | `"rounded" \| "square"`                                                                                                 |      | `rounded`   | Forma del botón solo con icono: rounded (círculo, por defecto) o square. Con texto no aplica.                                                            |
| `size`             | `"small" \| "medium" \| "large" \| "sm" \| "md" \| "lg"`                                                                |      | `medium`    | Tamaño: sm/small, md/medium (por defecto) o lg/large.                                                                                                    |
| `tooltip`          | `ReactNode`                                                                                                             |      |             | Texto que aparece al pasar el ratón o enfocar el botón. Si es texto y el botón es solo icono, también es su nombre accesible cuando no hay `aria-label`. |
| `tooltipPosition`  | `"top" \| "bottom" \| "left" \| "right"`                                                                                |      | `top`       | Lado del tooltip: top (por defecto), bottom, left o right.                                                                                               |
| `variant`          | `"default" \| "secondary" \| "black" \| "gradient-green" \| "solid-green" \| "blue" \| "pink" \| "warning" \| "danger"` |      | `default`   | Color: default (primario), secondary, black, gradient-green, solid-green, blue, pink, warning o danger.                                                  |

**Tipos de `@rubenpazch/icon-button`**

- `IconButtonVariant` = `"default" | "secondary" | "black" | "gradient-green" | "solid-green" | "blue" | "pink" | "warning" | "danger"`
- `IconButtonSize` = `"small" | "medium" | "large" | "sm" | "md" | "lg"`: Tamaño: sm o md (estándar); también small o medium.
- `IconButtonShape` = `"rounded" | "square"`
- `IconButtonFocusStyle` = `"filled" | "outline" | "underline"`
- `IconButtonFocusTrigger` = `"self" | "sibling" | "parent" | "grandparent"`
- `IconPosition` = `"start" | "end"`
- `LabelPosition` = `"start" | "end" | "top" | "bottom"`
- `TooltipPosition` = `"top" | "bottom" | "left" | "right"`

### @rubenpazch/menu

Menú de acciones (role="menu") con botón ⋮ por defecto, opciones con icono, peligrosas o deshabilitadas, teclado completo.

- **Usar cuando:** Acciones secundarias de una fila o tarjeta: Editar, Duplicar, Anular, Eliminar.
- **Evitar cuando:** La acción principal: usa Button. Navegación del sitio: usa AppShell o enlaces.

#### Menu

Menú de acciones (role="menu"): ⋮ con Editar, Duplicar, Eliminar… Flechas, Inicio, Fin,
Enter y Escape; se cierra al elegir o al hacer clic fuera. El panel se abre en un portal
(`document.body`, posición fija): una tarjeta con `overflow: hidden` no lo recorta, queda
sobre Drawer y Modal, y se abre hacia arriba si abajo no hay lugar. Sigue al botón al
desplazar la página o cambiar el tamaño de la ventana, y se cierra si el botón sale de la vista.

```tsx
import { Menu } from "@rubenpazch/ui";
```

| Prop      | Tipo                          | Req. | Por defecto | Descripción                                                                                                                                 |
| --------- | ----------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `items`   | `MenuItem[]`                  | sí   |             | Opciones del menú.                                                                                                                          |
| `align`   | `"start" \| "end"`            |      | `end`       | Alineación del panel respecto al botón: end (por defecto, bordes derechos) o start (bordes izquierdos).                                     |
| `label`   | `string`                      |      |             | Texto accesible del botón por defecto (por defecto "Más opciones").                                                                         |
| `labels`  | `Partial<{ label: string; }>` |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`. |
| `trigger` | `ReactNode`                   |      |             | Botón que lo abre. Por defecto un botón "⋮" con el texto accesible de `label`.                                                              |

**Tipos de `@rubenpazch/menu`**

- `MenuItem`: Una opción de `Menu` (y de `menuItems` en `SidebarUser`).
  - `label: React.ReactNode` — Texto de la opción.
  - `onSelect?: () => void` — Al elegirla.
  - `href?: string` — Si es un enlace.
  - `icon?: React.ReactNode` — Icono a la izquierda.
  - `danger?: boolean` — Acción destructiva (en rojo).
  - `disabled?: boolean`

## Formularios

### @rubenpazch/autocomplete

Selector con búsqueda sobre una lista de opciones (con descripción, carga y opción de limpiar).

- **Usar cuando:** Elegir un valor entre muchas opciones (más de ~8) o cuando el usuario necesita filtrar escribiendo.
- **Evitar cuando:** Pocas opciones fijas: usa Select o RadioGroup.

#### Autocomplete

Selector con búsqueda (combobox accesible): filtra mientras se escribe, teclado completo.

```tsx
import { Autocomplete } from "@rubenpazch/ui";
```

| Prop              | Tipo                                                                                                                                | Req. | Por defecto | Descripción                                                                                                                                                                                                                                                              |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `onChange`        | `(value: string \| number \| null, option?: AutocompleteOption \| undefined) => void`                                               | sí   |             | Recibe el `value` de la opción elegida y la opción completa, o null al limpiar. Con `freeSolo` recibe también el texto en cada cambio (sin opción).                                                                                                                      |
| `value`           | `null \| string \| number`                                                                                                          | sí   |             | `value` de la opción elegida, o null si no hay ninguna. Con `freeSolo`, el texto escrito.                                                                                                                                                                                |
| `aria-label`      | `string`                                                                                                                            |      |             | Nombre accesible cuando no hay `label` visible (una celda de tabla, por ejemplo). Con `label`, la etiqueta manda.                                                                                                                                                        |
| `className`       | `string`                                                                                                                            |      | ``          |                                                                                                                                                                                                                                                                          |
| `clearable`       | `boolean`                                                                                                                           |      | `true`      | Muestra el botón × para limpiar cuando hay valor (por defecto true).                                                                                                                                                                                                     |
| `createLabel`     | `string`                                                                                                                            |      |             | Texto de la opción de crear; equivale a `labels.create`.                                                                                                                                                                                                                 |
| `debounceMs`      | `number`                                                                                                                            |      | `300`       | Espera en ms tras la última tecla antes de llamar a `onSearch` (por defecto 300).                                                                                                                                                                                        |
| `disabled`        | `boolean`                                                                                                                           |      | `false`     |                                                                                                                                                                                                                                                                          |
| `error`           | `string`                                                                                                                            |      |             |                                                                                                                                                                                                                                                                          |
| `freeSolo`        | `boolean`                                                                                                                           |      | `false`     | Texto libre con sugerencias: el valor es lo escrito (`onChange(texto)` en cada cambio) y las opciones solo ayudan a completarlo. Útil para un destinatario que puede ser un usuario de la lista o un nombre externo. Escape, Tab y salir del campo no borran lo escrito. |
| `highlightMatch`  | `boolean`                                                                                                                           |      | `true`      | Resalta en negrita la parte de cada opción que coincide con lo escrito (por defecto true).                                                                                                                                                                               |
| `hint`            | `string`                                                                                                                            |      |             |                                                                                                                                                                                                                                                                          |
| `icon`            | `ReactNode`                                                                                                                         |      |             | Icono dentro del campo, a la izquierda.                                                                                                                                                                                                                                  |
| `id`              | `string`                                                                                                                            |      |             | id del input; si no se pasa se genera uno.                                                                                                                                                                                                                               |
| `keepListOpen`    | `boolean`                                                                                                                           |      | `false`     | La lista sigue abierta tras elegir una opción, y lo escrito no se borra al salir.                                                                                                                                                                                        |
| `label`           | `string`                                                                                                                            |      |             |                                                                                                                                                                                                                                                                          |
| `labelAction`     | `ReactNode`                                                                                                                         |      |             | Contenido junto a la etiqueta, a la derecha: un botón de ayuda ("?"), un enlace… No va dentro del `<label>`.                                                                                                                                                             |
| `labels`          | `Partial<{ placeholder: string; create: string; noResults: string; loading: string; clear: string; open: string; close: string; }>` |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`): `placeholder`, `create`, `noResults`, `loading`, `clear`, `open` y `close`.                                                                                                              |
| `loading`         | `boolean`                                                                                                                           |      | `false`     | Muestra un indicador de carga (p. ej. mientras `onSearch` trae resultados).                                                                                                                                                                                              |
| `loadingText`     | `string`                                                                                                                            |      |             | Texto mientras carga; equivale a `labels.loading`.                                                                                                                                                                                                                       |
| `maxHeight`       | `string`                                                                                                                            |      | `300px`     | Alto máximo de la lista, en unidades CSS (por defecto "300px").                                                                                                                                                                                                          |
| `minSearchLength` | `number`                                                                                                                            |      | `0`         | Letras mínimas antes de filtrar o llamar a `onSearch` (por defecto 0).                                                                                                                                                                                                   |
| `name`            | `string`                                                                                                                            |      |             | name del input.                                                                                                                                                                                                                                                          |
| `noResultsText`   | `string`                                                                                                                            |      |             | Texto cuando no hay resultados; equivale a `labels.noResults`.                                                                                                                                                                                                           |
| `onBlur`          | `() => void`                                                                                                                        |      |             |                                                                                                                                                                                                                                                                          |
| `onCreate`        | `(searchTerm: string) => void`                                                                                                      |      |             | Muestra la opción "Crear «…»" con lo escrito (también con Enter si no hay opción resaltada) y recibe el texto. La app crea el registro y lo elige con `onChange`.                                                                                                        |
| `onFocus`         | `() => void`                                                                                                                        |      |             |                                                                                                                                                                                                                                                                          |
| `onSearch`        | `(searchTerm: string) => void`                                                                                                      |      |             | Búsqueda en el servidor: recibe lo escrito (tras `debounceMs` y desde `minSearchLength` letras) y la app actualiza `options`. Desactiva el filtro local.                                                                                                                 |
| `options`         | `AutocompleteOption[]`                                                                                                              |      | `[]`        | Opciones `{ value, label, description?, disabled?, metadata? }`. Sin `onSearch`, se filtran aquí por `label` y `description`; con `onSearch`, se muestran tal cual llegan.                                                                                               |
| `placeholder`     | `string`                                                                                                                            |      |             |                                                                                                                                                                                                                                                                          |
| `position`        | `"bottom" \| "top"`                                                                                                                 |      | `bottom`    | Lado preferido de la lista: bottom (por defecto) o top. Si ahí no cabe y en el otro hay más lugar, se abre en el otro. Ningún contenedor la recorta: ni Modal, ni Drawer, ni una tabla.                                                                                  |
| `readOnly`        | `boolean`                                                                                                                           |      | `false`     |                                                                                                                                                                                                                                                                          |
| `renderOption`    | `(option: AutocompleteOption, isSelected: boolean) => ReactNode`                                                                    |      |             | Dibuja cada opción a medida; recibe la opción y si está elegida.                                                                                                                                                                                                         |
| `required`        | `boolean`                                                                                                                           |      | `false`     |                                                                                                                                                                                                                                                                          |
| `searchable`      | `boolean`                                                                                                                           |      | `true`      | Se puede escribir para filtrar (por defecto true). Con false funciona como un Select.                                                                                                                                                                                    |
| `size`            | `"sm" \| "md" \| "lg" \| "small" \| "medium" \| "large"`                                                                            |      |             | Tamaño: `sm` (filas compactas, tablas), `md` (por defecto) o `lg`. Mide lo mismo que TextInput y Select del mismo tamaño.                                                                                                                                                |
| `warning`         | `string`                                                                                                                            |      |             |                                                                                                                                                                                                                                                                          |

**Tipos de `@rubenpazch/autocomplete`**

- `AutocompleteOption`: Una opción de `Autocomplete`.
  - `value: string | number` — Valor que recibe la app al elegirla (único en la lista).
  - `label: string`
  - `description?: string` — Segunda línea con más detalle; también se busca en ella.
  - `disabled?: boolean`
  - `metadata?: Record<string, any>` — Datos propios de la app que viajan con la opción; el componente no los usa.
- `AutocompleteSize` = `SizeProp`

### @rubenpazch/checkbox-input

Casilla de verificación con etiqueta, ayuda y error (CheckboxInput) y grupo de casillas con título, "Seleccionar todos" y máximo (CheckboxGroup).

- **Usar cuando:** Opciones sí/no (CheckboxInput) o elegir varias opciones de una lista corta: permisos, días, especialidades (CheckboxGroup).
- **Evitar cuando:** Elegir una sola opción entre varias: usa RadioGroup. Listas largas o con búsqueda: usa Autocomplete. Activar/desactivar algo al instante: usa Switch.

#### CheckboxInput

Casilla de verificación con etiqueta, descripción y error.

```tsx
import { CheckboxInput } from "@rubenpazch/ui";
```

| Prop            | Tipo                                                           | Req. | Por defecto | Descripción                                                                                                                 |
| --------------- | -------------------------------------------------------------- | ---- | ----------- | --------------------------------------------------------------------------------------------------------------------------- |
| `label`         | `string`                                                       | sí   |             |                                                                                                                             |
| `checked`       | `boolean`                                                      |      | `false`     | Marcado o no (controlado).                                                                                                  |
| `className`     | `string`                                                       |      | ``          |                                                                                                                             |
| `description`   | `string`                                                       |      |             | Texto de ayuda bajo la etiqueta; se asocia al input con aria-describedby.                                                   |
| `disabled`      | `boolean`                                                      |      | `false`     |                                                                                                                             |
| `error`         | `string`                                                       |      |             |                                                                                                                             |
| `id`            | `string`                                                       |      |             | id del input; si no se pasa se genera uno estable.                                                                          |
| `indeterminate` | `boolean`                                                      |      | `false`     | Estado intermedio ("algunos marcados"), p. ej. en un "seleccionar todo" de una tabla. Se anuncia como aria-checked="mixed". |
| `name`          | `string`                                                       |      |             | name del input (formularios nativos, react-hook-form…).                                                                     |
| `onChange`      | `(checked: boolean) => void`                                   |      |             | Recibe el nuevo estado (true = marcado), no el evento.                                                                      |
| `required`      | `boolean`                                                      |      | `false`     |                                                                                                                             |
| `size`          | `"sm" \| "md" \| "lg"`                                         |      | `md`        | Tamaño de la casilla y del texto: sm, md (por defecto) o lg.                                                                |
| `value`         | `string`                                                       |      |             | Valor enviado con el formulario cuando está marcado.                                                                        |
| `variant`       | `"default" \| "primary" \| "success" \| "warning" \| "danger"` |      | `default`   | Color de la casilla marcada: default, primary, success, warning o danger.                                                   |

#### CheckboxGroup

Grupo de casillas con título (`fieldset`/`legend`), ayuda y error: para elegir varias
opciones de una lista corta (permisos, días, especialidades).

```tsx
import { CheckboxGroup } from "@rubenpazch/ui";
```

| Prop          | Tipo                                                           | Req. | Por defecto | Descripción                                                                                                                                   |
| ------------- | -------------------------------------------------------------- | ---- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`       | `string`                                                       | sí   |             | Título del grupo (se muestra como `<legend>` del `<fieldset>`).                                                                               |
| `onChange`    | `(value: string[]) => void`                                    | sí   |             | Recibe la nueva lista de valores marcados (en el orden de `options`).                                                                         |
| `options`     | `CheckboxOption[]`                                             | sí   |             | Opciones del grupo.                                                                                                                           |
| `value`       | `string[]`                                                     | sí   |             | Valores marcados.                                                                                                                             |
| `className`   | `string`                                                       |      |             | Clase extra del contenedor.                                                                                                                   |
| `columns`     | `2 \| 3 \| 4`                                                  |      |             | Columnas en pantallas desde 640px (en móvil siempre 1). Ignora `orientation`.                                                                 |
| `disabled`    | `boolean`                                                      |      | `false`     | Deshabilita todo el grupo.                                                                                                                    |
| `error`       | `string`                                                       |      |             | Mensaje de error del grupo.                                                                                                                   |
| `hideLabel`   | `boolean`                                                      |      | `false`     | Ocultar el título visualmente (sigue disponible para lectores de pantalla).                                                                   |
| `hint`        | `string`                                                       |      |             | Texto de ayuda bajo el título.                                                                                                                |
| `id`          | `string`                                                       |      |             | id del fieldset; si no se pasa se genera uno.                                                                                                 |
| `labels`      | `Partial<{ selectAll: string; }>`                              |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`.   |
| `maxSelected` | `number`                                                       |      |             | Máximo de opciones marcadas: al llegar, las demás se deshabilitan.                                                                            |
| `name`        | `string`                                                       |      |             | name de cada casilla (formularios nativos: se envía una vez por valor marcado).                                                               |
| `orientation` | `"horizontal" \| "vertical"`                                   |      | `vertical`  | `vertical` (por defecto) o `horizontal` (se ajusta a la siguiente línea).                                                                     |
| `required`    | `boolean`                                                      |      | `false`     | Marca el grupo como obligatorio (muestra *); la validación "al menos uno" va en `error`.                                                      |
| `selectAll`   | `boolean \| string`                                            |      | `false`     | Agrega una casilla "Seleccionar todos" (queda indeterminada si hay algunas marcadas). `true` usa el texto por defecto; un texto lo reemplaza. |
| `size`        | `"sm" \| "md" \| "lg"`                                         |      | `md`        | Tamaño de las casillas.                                                                                                                       |
| `variant`     | `"default" \| "primary" \| "success" \| "warning" \| "danger"` |      | `primary`   | Color de las casillas marcadas.                                                                                                               |

**Tipos de `@rubenpazch/checkbox-input`**

- `CheckboxInputNativeProps` = `Omit< React.InputHTMLAttributes<HTMLInputElement>, | "id" | "name" | "value" | "checked" | "defaultChecked" | "onChange" | "disabled" | "className" | "required" | "size" | "type" >`: Atributos nativos del <input> que se pasan tal cual (aria-_, data-_, autoFocus, form…).
- `CheckboxOption`: Una casilla de `CheckboxGroup`.
  - `label: string` — Texto visible de la casilla.
  - `value: string` — Valor que se agrega a la lista al marcarla.
  - `description?: string` — Texto secundario bajo la etiqueta.
  - `disabled?: boolean` — Deshabilita solo esta casilla.

### @rubenpazch/date-input

Campo de fecha con formato local, mínimo/máximo, ayuda y error.

- **Usar cuando:** Ingresar una fecha escribiéndola (fecha de nacimiento, fecha de documento).
- **Evitar cuando:** Un periodo desde/hasta: usa DateRangePicker.

#### DateInput

Campo de fecha con calendario desplegable. Se escribe en el formato del idioma
(DD/MM/AAAA en español) y devuelve siempre ISO `AAAA-MM-DD`, en hora local. El título del mes
abre la lista de años y meses, para llegar rápido a una fecha lejana. Si lo escrito no es una
fecha o está fuera de `minDate`/`maxDate`, vuelve la anterior y el campo lo dice.

```tsx
import { DateInput } from "@rubenpazch/ui";
```

| Prop               | Tipo                                                     | Req. | Por defecto | Descripción                                                                                                                        |
| ------------------ | -------------------------------------------------------- | ---- | ----------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `onChange`         | `(date: string) => void`                                 | sí   |             | Recibe la fecha en ISO `AAAA-MM-DD` (o "" al limpiar).                                                                             |
| `value`            | `string`                                                 | sí   |             | Fecha en formato ISO `AAAA-MM-DD`, o cadena vacía.                                                                                 |
| `className`        | `string`                                                 |      | ``          | Clase extra para el contenedor.                                                                                                    |
| `disabled`         | `boolean`                                                |      | `false`     | Campo deshabilitado.                                                                                                               |
| `error`            | `string`                                                 |      |             | Mensaje de error; marca el campo como inválido.                                                                                    |
| `hint`             | `string`                                                 |      |             | Texto de ayuda.                                                                                                                    |
| `id`               | `string`                                                 |      |             | id del input; si no se pasa se genera uno (la etiqueta se asocia sola).                                                            |
| `label`            | `string`                                                 |      |             | Etiqueta visible.                                                                                                                  |
| `labels`           | `Partial<DateInputLabels>`                               |      |             | Textos del calendario; por defecto en el idioma de `locale` o del proveedor.                                                       |
| `locale`           | `string`                                                 |      |             | Idioma y formato: `es` (día/mes) o `en` (mes/día). Por defecto, el de `UiLocaleProvider` (sin proveedor, `es-PE`).                 |
| `maxDate`          | `string`                                                 |      |             | Fecha máxima seleccionable (ISO).                                                                                                  |
| `minDate`          | `string`                                                 |      |             | Fecha mínima seleccionable (ISO).                                                                                                  |
| `mobileFullScreen` | `boolean`                                                |      | `true`      | En pantallas pequeñas (< 640 px) el calendario se abre a pantalla completa y vuelve al campo al elegir la fecha. Por defecto true. |
| `name`             | `string`                                                 |      |             | name del input (formularios nativos, react-hook-form…).                                                                            |
| `placeholder`      | `string`                                                 |      |             | Por defecto el formato del idioma: "DD/MM/AAAA" en español.                                                                        |
| `readOnly`         | `boolean`                                                |      | `false`     | Se ve la fecha, pero no se puede cambiar ni abrir el calendario.                                                                   |
| `required`         | `boolean`                                                |      | `false`     | Campo obligatorio.                                                                                                                 |
| `size`             | `"sm" \| "md" \| "lg" \| "small" \| "medium" \| "large"` |      |             | Tamaño: `sm` (filas compactas, tablas), `md` (por defecto) o `lg`. Mide lo mismo que TextInput y Select del mismo tamaño.          |

**Tipos de `@rubenpazch/date-input`**

- `DateInputLabels`: Textos del calendario (accesibilidad y botones). Claves: `openCalendar`, `previousMonth`, `nextMonth`, `today`, `clear`, `calendar`, `close`, `chooseMonth`, `previousYear`, `nextYear`, `previousYears`, `nextYears`, `invalid`, `outOfRange`, `belowMin`, `aboveMax`.

### @rubenpazch/date-picker

Selector de fecha con calendario desplegable.

- **Usar cuando:** Elegir una fecha cercana o explorando el calendario (citas, vencimientos).
- **Evitar cuando:** Fechas lejanas que el usuario conoce de memoria: usa DateInput.

#### DatePicker

Selector de fecha con calendario (días, meses y años). Devuelve ISO `AAAA-MM-DD` en hora local.

```tsx
import { DatePicker } from "@rubenpazch/ui";
```

| Prop                | Tipo                     | Req. | Por defecto | Descripción                                                                                                                        |
| ------------------- | ------------------------ | ---- | ----------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `onChange`          | `(date: string) => void` | sí   |             | Recibe la fecha en ISO "YYYY-MM-DD", o "" al borrarla.                                                                             |
| `value`             | `string`                 | sí   |             | Fecha en ISO "YYYY-MM-DD", o "" si está vacía.                                                                                     |
| `className`         | `string`                 |      | ``          |                                                                                                                                    |
| `disabled`          | `boolean`                |      | `false`     |                                                                                                                                    |
| `error`             | `string`                 |      |             |                                                                                                                                    |
| `hint`              | `string`                 |      |             |                                                                                                                                    |
| `id`                | `string`                 |      |             | id del input; si no se pasa se genera uno (la etiqueta se asocia sola).                                                            |
| `label`             | `string`                 |      |             |                                                                                                                                    |
| `labels`            | `enum`                   |      |             | Textos de la interfaz; por defecto en el idioma de `locale` o del proveedor.                                                       |
| `locale`            | `string`                 |      |             | Idioma y formato: `es` (día/mes) o `en` (mes/día). Por defecto, el de `UiLocaleProvider` (sin proveedor, `es-PE`).                 |
| `maxDate`           | `string`                 |      |             | Última fecha que se puede elegir ("YYYY-MM-DD"); las posteriores quedan deshabilitadas.                                            |
| `minDate`           | `string`                 |      |             | Primera fecha que se puede elegir ("YYYY-MM-DD"); las anteriores quedan deshabilitadas.                                            |
| `mobileFullScreen`  | `boolean`                |      | `true`      | En pantallas pequeñas (< 640 px) el calendario se abre a pantalla completa y vuelve al campo al elegir la fecha. Por defecto true. |
| `name`              | `string`                 |      |             | name del input.                                                                                                                    |
| `openCalendarLabel` | `string`                 |      |             | Texto del botón que abre el calendario (accesibilidad). @deprecated Usa `labels.openCalendar`.                                     |
| `placeholder`       | `string`                 |      |             |                                                                                                                                    |
| `readOnly`          | `boolean`                |      | `false`     |                                                                                                                                    |
| `required`          | `boolean`                |      | `false`     |                                                                                                                                    |

### @rubenpazch/date-range-picker

Dos fechas (desde y hasta) con validación del orden y atajos (este mes, mes anterior, últimos 30 días…). Valores ISO AAAA-MM-DD.

- **Usar cuando:** Filtrar reportes, listados o libros por un periodo.
- **Evitar cuando:** Una sola fecha: usa DateInput. Navegar mes a mes: usa MonthNavigator.

#### DateRangePicker

Periodo desde/hasta con dos `DateInput` y atajos. Valida que "hasta" no sea anterior a "desde"
y limita cada calendario según la otra fecha.

```tsx
import { DateRangePicker } from "@rubenpazch/ui";
```

| Prop        | Tipo                             | Req. | Por defecto                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Descripción                                                                                             |
| ----------- | -------------------------------- | ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `onChange`  | `(range: DateRange) => void`     | sí   |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Recibe el rango completo cada vez que cambia una de las dos fechas o se usa un atajo.                   |
| `value`     | `DateRange`                      | sí   |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Rango `{ from, to }` con fechas ISO "YYYY-MM-DD" ("" si falta alguna).                                  |
| `className` | `string`                         |      |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |                                                                                                         |
| `disabled`  | `boolean`                        |      | `false`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |                                                                                                         |
| `error`     | `string`                         |      |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Error externo; si no hay, se muestra el de orden cuando corresponde.                                    |
| `hint`      | `string`                         |      |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |                                                                                                         |
| `label`     | `string`                         |      |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Título del grupo (se usa como `<legend>`).                                                              |
| `labels`    | `Partial<DateRangePickerLabels>` |      |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Textos de la interfaz; por defecto, los del idioma activo (`UiLocaleProvider`).                         |
| `locale`    | `string`                         |      |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Idioma y formato de las fechas: `es` (día/mes) o `en` (mes/día). Por defecto, el de `UiLocaleProvider`. |
| `maxDate`   | `string`                         |      |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Última fecha que se puede elegir ("YYYY-MM-DD").                                                        |
| `minDate`   | `string`                         |      |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Primera fecha que se puede elegir ("YYYY-MM-DD").                                                       |
| `presets`   | `false \| DateRangePreset[]`     |      | `[   { id: "today", label: textos.today, range: (h) => rango(h, h) },   {     id: "last7Days",     label: textos.last7Days,     range: (h) => rango(menos(h, 6), h),   },   {     id: "last30Days",     label: textos.last30Days,     range: (h) => rango(menos(h, 29), h),   },   {     id: "thisMonth",     label: textos.thisMonth,     range: (h) =>       rango(         primerDia(h.getFullYear(), h.getMonth()),         ultimoDia(h.getFullYear(), h.getMonth()),       ),   },   {     id: "previousMonth",     label: textos.previousMonth,     range: (h) =>       rango(         primerDia(h.getFullYear(), h.getMonth() - 1),         ultimoDia(h.getFullYear(), h.getMonth() - 1),       ),   },   {     id: "thisYear",     label: textos.thisYear,     range: (h) =>       rango(new Date(h.getFullYear(), 0, 1), new Date(h.getFullYear(), 11, 31)),   }, ]` | Atajos; `false` los oculta. Por defecto: hoy, 7/30 días, este mes, mes anterior, este año.              |
| `required`  | `boolean`                        |      | `false`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |                                                                                                         |
| `today`     | `Date`                           |      |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Para pruebas: fecha que se toma como "hoy" en los atajos.                                               |

**Otras exportaciones de `@rubenpazch/date-range-picker`**

- `DEFAULT_DATE_RANGE_LABELS`: Textos en castellano (los del diccionario `es`). Con `UiLocaleProvider` cambian solos.
- `DEFAULT_DATE_RANGE_PRESETS`: Atajos habituales (fechas locales, sin corrimiento de zona horaria).
- `rangoValido(r: DateRange): boolean`: true si el rango está completo y "hasta" no es anterior a "desde".

**Tipos de `@rubenpazch/date-range-picker`**

- `DateRange`: Rango de fechas en ISO `AAAA-MM-DD` ("" = sin fecha).
  - `from: string` — Primer día (incluido).
  - `to: string` — Último día (incluido).
- `DateRangePickerLabels`: Textos de `DateRangePicker`. Claves: `from`, `to`, `order`, `presets`, `today`, `last7Days`, `last30Days`, `thisMonth`, `previousMonth`, `thisYear`.
- `DateRangePreset`: Un atajo de `DateRangePicker` ("Este mes").
  - `label: string` — Texto del atajo: "Este mes". En los atajos de la librería se traduce solo.
  - `id?: DateRangePresetId` — Atajo de la librería: su texto se toma del idioma activo en lugar de `label`.
  - `range: (today: Date) => DateRange` — Calcula el rango a partir de "hoy" (fecha local).
- `DateRangePresetId` = `"today" | "last7Days" | "last30Days" | "thisMonth" | "previousMonth" | "thisYear"`: Atajos que vienen con la librería (su texto sale del diccionario).

### @rubenpazch/file-upload

Zona para subir uno o varios archivos (arrastrar y soltar o elegir), con validación de tipo, tamaño y cantidad, y lista para quitarlos.

- **Usar cuando:** Adjuntar documentos o archivos en un formulario.
- **Evitar cuando:** Una sola imagen con vista previa (logo, foto): usa ImageUpload.

#### FileUpload

Zona para subir uno o varios archivos: arrastrar y soltar o "Elegir archivos" (teclado).
Valida tipo, tamaño, cantidad y duplicados; los rechazados se informan en la zona y por `onReject`.
No sube nada: entrega los `File` a la app, que decide cuándo y cómo enviarlos.

```tsx
import { FileUpload } from "@rubenpazch/ui";
```

| Prop           | Tipo                                    | Req. | Por defecto | Descripción                                                                                                                                                                             |
| -------------- | --------------------------------------- | ---- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `onChange`     | `(files: File[]) => void`               | sí   |             | Nueva lista de archivos (agregados o quitados).                                                                                                                                         |
| `value`        | `File[]`                                | sí   |             | Archivos elegidos (controlado).                                                                                                                                                         |
| `accept`       | `string`                                |      |             | Tipos aceptados como en `<input accept>`: ".pdf,.docx", "image/*", "application/pdf".                                                                                                   |
| `className`    | `string`                                |      |             |                                                                                                                                                                                         |
| `disabled`     | `boolean`                               |      | `false`     |                                                                                                                                                                                         |
| `error`        | `string`                                |      |             | Error externo (validación del formulario).                                                                                                                                              |
| `hint`         | `string`                                |      |             |                                                                                                                                                                                         |
| `id`           | `string`                                |      |             |                                                                                                                                                                                         |
| `label`        | `string`                                |      |             |                                                                                                                                                                                         |
| `labels`       | `Partial<FileUploadLabels>`             |      |             | Textos de la interfaz; por defecto, los del idioma activo (`UiLocaleProvider`).                                                                                                         |
| `maxFiles`     | `number`                                |      |             | Máximo de archivos (por defecto sin límite).                                                                                                                                            |
| `maxSizeMB`    | `number`                                |      |             | Tamaño máximo por archivo en MB.                                                                                                                                                        |
| `multiple`     | `boolean`                               |      | `true`      | Permitir varios archivos (por defecto sí).                                                                                                                                              |
| `name`         | `string`                                |      |             |                                                                                                                                                                                         |
| `onReject`     | `(rejections: FileRejection[]) => void` |      |             | Archivos que no se aceptaron y por qué (para avisar o registrar).                                                                                                                       |
| `required`     | `boolean`                               |      | `false`     |                                                                                                                                                                                         |
| `showFileList` | `boolean`                               |      | `true`      | Muestra la lista de archivos elegidos con su botón para quitarlos (por defecto sí). Apágala cuando la pantalla ya muestra cada archivo a su manera (con su propio botón para quitarlo). |

**Otras exportaciones de `@rubenpazch/file-upload`**

- `DEFAULT_FILE_UPLOAD_LABELS`: Textos en castellano (los del diccionario `es`). Con `UiLocaleProvider` cambian solos.
- `aceptaArchivo(file: File, accept?: string): boolean`: ¿El archivo cumple `accept`? (extensiones, tipos MIME exactos o con comodín).

**Tipos de `@rubenpazch/file-upload`**

- `FileRejection`: Un archivo que `FileUpload` no aceptó y por qué.
  - `file: File` — El archivo rechazado.
  - `reason: string` — Motivo legible, ya en español.
- `FileUploadLabels`: Textos de `FileUpload`. Claves: `drop`, `choose`, `dropActive`, `remove`, `invalidType`, `tooLarge`, `tooMany`, `duplicate`, `maxSize`, `list`, `listNamed`.

### @rubenpazch/form-field

FormField (etiqueta, ayuda y error asociados a cualquier control), FormRow (columnas que se apilan en móvil) y FormActions (pie con botones).

- **Usar cuando:** Armar formularios: FormRow para poner campos lado a lado, FormActions para Cancelar/Guardar, FormField para controles propios o de terceros.
- **Evitar cuando:** Con componentes de la librería (TextInput, Select…) no hace falta FormField: ya traen etiqueta y mensajes.

#### FormField

Envoltorio de campo: etiqueta, ayuda, advertencia y error asociados a cualquier control
(nativo o de terceros). Los componentes de la librería ya lo traen; úsalo para controles propios.

```tsx
import { FormField } from "@rubenpazch/ui";
```

| Prop        | Tipo        | Req. | Por defecto | Descripción                                                                                                                                                                   |
| ----------- | ----------- | ---- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`  | `ReactNode` | sí   |             | El control. Puede ser un elemento (`<input />`, `<select>`) al que se le agregan id y ARIA, o una función que recibe esos atributos: `{(props) => <MiControl {...props} />}`. |
| `className` | `string`    |      |             | Clase extra para el contenedor (márgenes, ancho).                                                                                                                             |
| `disabled`  | `boolean`   |      | `false`     | Campo deshabilitado.                                                                                                                                                          |
| `error`     | `string`    |      |             | Mensaje de error; marca el campo como inválido.                                                                                                                               |
| `hint`      | `string`    |      |             | Texto de ayuda bajo el campo.                                                                                                                                                 |
| `id`        | `string`    |      |             | id del control. Si no se pasa, se genera uno.                                                                                                                                 |
| `label`     | `string`    |      |             | Etiqueta visible del campo (se asocia al control para lectores de pantalla).                                                                                                  |
| `name`      | `string`    |      |             | name del control (formularios nativos y librerías de formularios).                                                                                                            |
| `required`  | `boolean`   |      | `false`     | Campo obligatorio: muestra * y marca el control como requerido.                                                                                                               |
| `warning`   | `string`    |      |             | Advertencia (no bloquea).                                                                                                                                                     |

#### FormRow

Fila de campos en columnas que se apilan en móvil.

```tsx
import { FormRow } from "@rubenpazch/ui";
```

| Prop      | Tipo               | Req. | Por defecto | Descripción                                                       |
| --------- | ------------------ | ---- | ----------- | ----------------------------------------------------------------- |
| `columns` | `1 \| 2 \| 3 \| 4` |      | `2`         | Columnas en pantallas anchas (en móvil siempre 1). Por defecto 2. |

#### FormActions

Pie de formulario con los botones (Cancelar / Guardar).

```tsx
import { FormActions } from "@rubenpazch/ui";
```

| Prop     | Tipo                                        | Req. | Por defecto | Descripción                                                            |
| -------- | ------------------------------------------- | ---- | ----------- | ---------------------------------------------------------------------- |
| `align`  | `"start" \| "end" \| "between" \| "center"` |      | `end`       | Alineación de los botones: end (por defecto), start, between o center. |
| `sticky` | `boolean`                                   |      | `false`     | Fija el pie al fondo de la pantalla en formularios largos.             |

**Tipos de `@rubenpazch/form-field`**

- `FormFieldControlProps`: Atributos que FormField pasa al control (id y ARIA).
  - `id: string`
  - `name?: string`
  - `required?: boolean`
  - `disabled?: boolean`
  - `aria-invalid?: true` — Presente solo si el campo tiene error.
  - `aria-describedby?: string`
  - `aria-required?: true` — Presente solo si el campo es obligatorio.

### @rubenpazch/image-upload

Subida de imagen o PDF con vista previa, arrastrar y soltar, validación de tipo y tamaño.

- **Usar cuando:** Fotos de perfil, comprobantes, documentos adjuntos (suele enviar a archivos-api).
- **Evitar cuando:** Muchos archivos a la vez sin vista previa.

#### ImageUpload

El `ref` apunta al `<input type="file">`.

```tsx
import { ImageUpload } from "@rubenpazch/ui";
```

| Prop                 | Tipo                                                                                    | Req. | Por defecto                                    | Descripción                                                                                                                                                                                                         |
| -------------------- | --------------------------------------------------------------------------------------- | ---- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `onUpload`           | `(file: File, onProgress?: ((fraction: number) => void) \| undefined) => Promise<void>` | sí   |                                                | Sube el archivo. Si quien llama puede seguir la petición (XHR, axios `onUploadProgress`…), informa la fracción enviada (0..1) con `onProgress` y se muestra una barra de avance; si no, solo un indicador de carga. |
| `acceptedFormats`    | `string[]`                                                                              |      | `["image/jpeg", "image/png", "image/svg+xml"]` | Tipos MIME aceptados (por defecto JPEG, PNG y SVG). Agrega "application/pdf" para aceptar PDF. Otro tipo se rechaza con un mensaje.                                                                                 |
| `allowCameraCapture` | `boolean`                                                                               |      | `false`                                        | Muestra "Tomar foto" para capturar con la cámara del equipo (getUserMedia). Solo en escritorio: en celulares y tablets el selector de archivos ya ofrece la cámara nativa. Requiere aceptar algún `image/*`.        |
| `className`          | `string`                                                                                |      | ``                                             |                                                                                                                                                                                                                     |
| `currentFileIsPdf`   | `boolean`                                                                               |      | `false`                                        | El archivo actual es un PDF aunque su URL no termine en `.pdf` (p. ej. una URL `blob:` sin extensión).                                                                                                              |
| `currentFileName`    | `string`                                                                                |      |                                                | Nombre sugerido al descargar el archivo actual.                                                                                                                                                                     |
| `currentImageUrl`    | `string`                                                                                |      |                                                | URL del archivo ya guardado: se muestra como vista previa (o enlace si es PDF).                                                                                                                                     |
| `disabled`           | `boolean`                                                                               |      | `false`                                        |                                                                                                                                                                                                                     |
| `error`              | `string`                                                                                |      |                                                | Error externo (validación del formulario).                                                                                                                                                                          |
| `hint`               | `string`                                                                                |      |                                                | Texto de ayuda bajo el campo.                                                                                                                                                                                       |
| `id`                 | `string`                                                                                |      |                                                |                                                                                                                                                                                                                     |
| `label`              | `string`                                                                                |      |                                                |                                                                                                                                                                                                                     |
| `labels`             | `Partial<ImageUploadLabels>`                                                            |      |                                                | Textos de la interfaz; por defecto en español.                                                                                                                                                                      |
| `maxSizeMB`          | `number`                                                                                |      | `5`                                            | Tamaño máximo en MB (por defecto 5); un archivo mayor se rechaza con un mensaje.                                                                                                                                    |
| `name`               | `string`                                                                                |      |                                                |                                                                                                                                                                                                                     |
| `onRemove`           | `() => Promise<void>`                                                                   |      |                                                | Borra el archivo actual. Si no se pasa, no se muestra el botón de quitar.                                                                                                                                           |
| `previewHeight`      | `number`                                                                                |      | `200`                                          | Alto máximo de la vista previa en px (por defecto 200).                                                                                                                                                             |
| `previewWidth`       | `number`                                                                                |      | `200`                                          | Ancho máximo de la vista previa en px (por defecto 200).                                                                                                                                                            |
| `required`           | `boolean`                                                                               |      | `false`                                        |                                                                                                                                                                                                                     |

**Otras exportaciones de `@rubenpazch/image-upload`**

- `DEFAULT_IMAGE_UPLOAD_LABELS`: Textos en castellano (los del diccionario `es`). Con `UiLocaleProvider` cambian solos.

**Tipos de `@rubenpazch/image-upload`**

- `ImageUploadLabels`: Textos de `ImageUpload`. Claves: `uploadImage`, `uploading`, `uploadingPercent`, `processing`, `progressLabel`, `invalidFileType`, `fileSizeExceeded`, `uploadFailed`, `removeFailed`, `viewDocument`, `downloadDocument`, `downloadImage`, `changeImage`, `remove`, `clickToUpload`, `dragAndDrop`, `upTo`, `maxSize`, `uploadError`, `pdfDocument`, `previewAltText`, `takePhoto`, `capturePhoto`, `cancelCamera`, `cameraInstructions`, `cameraError`, `cameraCaptureFailed`.

### @rubenpazch/money-input

Campo de monto en PEN (S/) o USD (US$) que devuelve un número; acepta punto o coma decimal y muestra 1,250.50 al salir. Incluye formatMoney().

- **Usar cuando:** Montos de dinero: cuotas, pagos, precios, presupuestos. Usa formatMoney() para mostrar montos en tablas y tarjetas.
- **Evitar cuando:** Cantidades sin moneda: usa NumericPicker. Valores con signo por pasos: usa NumericUpPicker.

#### MoneyInput

Campo de monto en soles o dólares. Mientras se escribe acepta "1250.5" o "1250,5"; al salir
muestra "1,250.50". Devuelve siempre un número (no texto).

```tsx
import { MoneyInput } from "@rubenpazch/ui";
```

| Prop            | Tipo                                                                                                                           | Req. | Por defecto | Descripción                                                                                                                                                                                                                                                                                                              |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------ | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `onChange`      | `(value: number \| null) => void`                                                                                              | sí   |             | Recibe el monto como número, o null si se borra.                                                                                                                                                                                                                                                                         |
| `value`         | `null \| number`                                                                                                               | sí   |             | Monto actual como número (o null si está vacío).                                                                                                                                                                                                                                                                         |
| `allowNegative` | `boolean`                                                                                                                      |      | `false`     | Permite montos negativos (por defecto no).                                                                                                                                                                                                                                                                               |
| `clampOnBlur`   | `boolean`                                                                                                                      |      | `true`      | Al salir del campo, ajustar a `min`/`max` lo que se escribió (por defecto true); el campo avisa qué se escribió y a cuánto se cambió. Con false el monto se queda como se escribió y el campo se marca con error y dice el límite: úsalo cuando el monto se cobra o se registra, para no guardar uno que nadie escribió. |
| `className`     | `string`                                                                                                                       |      |             | Clase extra para el contenedor (márgenes, ancho).                                                                                                                                                                                                                                                                        |
| `currency`      | `"PEN" \| "USD"`                                                                                                               |      | `PEN`       | PEN (por defecto, S/) o USD (US$).                                                                                                                                                                                                                                                                                       |
| `decimals`      | `number`                                                                                                                       |      | `2`         | Decimales (por defecto 2).                                                                                                                                                                                                                                                                                               |
| `disabled`      | `boolean`                                                                                                                      |      | `false`     | Campo deshabilitado.                                                                                                                                                                                                                                                                                                     |
| `error`         | `string`                                                                                                                       |      |             | Mensaje de error; marca el campo como inválido.                                                                                                                                                                                                                                                                          |
| `hint`          | `string`                                                                                                                       |      |             | Texto de ayuda bajo el campo.                                                                                                                                                                                                                                                                                            |
| `id`            | `string`                                                                                                                       |      |             | id del control. Si no se pasa, se genera uno.                                                                                                                                                                                                                                                                            |
| `label`         | `string`                                                                                                                       |      |             | Etiqueta visible del campo (se asocia al control para lectores de pantalla).                                                                                                                                                                                                                                             |
| `labels`        | `Partial<{ amountPEN: string; amountUSD: string; outOfRange: string; belowMin: string; aboveMax: string; adjusted: string; }>` |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`.                                                                                                                                                                              |
| `max`           | `number`                                                                                                                       |      |             | Máximo.                                                                                                                                                                                                                                                                                                                  |
| `min`           | `number`                                                                                                                       |      | `0`         | Mínimo (por defecto 0).                                                                                                                                                                                                                                                                                                  |
| `name`          | `string`                                                                                                                       |      |             | name del control (formularios nativos y librerías de formularios).                                                                                                                                                                                                                                                       |
| `placeholder`   | `string`                                                                                                                       |      | `0.00`      | Texto de ejemplo.                                                                                                                                                                                                                                                                                                        |
| `required`      | `boolean`                                                                                                                      |      | `false`     | Campo obligatorio: muestra * y marca el control como requerido.                                                                                                                                                                                                                                                          |
| `size`          | `"sm" \| "md" \| "lg" \| "small" \| "medium" \| "large"`                                                                       |      |             | Tamaño: `sm` (filas compactas, tablas), `md` (por defecto) o `lg`. Mide lo mismo que TextInput y Select del mismo tamaño.                                                                                                                                                                                                |
| `warning`       | `string`                                                                                                                       |      |             | Advertencia (no bloquea).                                                                                                                                                                                                                                                                                                |

**Otras exportaciones de `@rubenpazch/money-input`**

- `formatMoney(amount: number | null | undefined, currency?: Currency, decimals?: number, intlLocale?: string): string`: Formatea un monto: `formatMoney(1250.5, "PEN")` -> "S/ 1,250.50". El cuarto argumento es la etiqueta de `Intl` (por defecto la de Perú; dentro de un componente usa `useUiLocale()`). Usa coma de miles y punto decimal (es-PE).

**Tipos de `@rubenpazch/money-input`**

- `Currency` = `"PEN" | "USD"`

### @rubenpazch/numeric-picker

Campo numérico con mínimo, máximo, paso, decimales y moneda.

- **Usar cuando:** Montos, cantidades y precios.
- **Evitar cuando:** Valores con signo o graduaciones ópticas: usa NumericUpPicker.

#### NumericPicker

Campo numérico para montos, cantidades y precios. Mientras se escribe no se reformatea
(se puede escribir 12, 1250.5…); al salir del campo se aplican mínimo, máximo y decimales.

```tsx
import { NumericPicker } from "@rubenpazch/ui";
```

| Prop          | Tipo                                                 | Req. | Por defecto | Descripción                                                                        |
| ------------- | ---------------------------------------------------- | ---- | ----------- | ---------------------------------------------------------------------------------- |
| `onChange`    | `(value: string) => void`                            | sí   |             | Recibe el valor como texto con punto decimal (p. ej. "12.50"), o "" si está vacío. |
| `value`       | `string \| number`                                   | sí   |             | Valor actual (número o texto numérico con punto decimal).                          |
| `className`   | `string`                                             |      |             | Clase extra para el contenedor.                                                    |
| `currency`    | `string`                                             |      | `S/`        | Símbolo de moneda que se muestra delante. Usa "" para ocultarlo.                   |
| `decimals`    | `number`                                             |      | `2`         | Decimales con los que se formatea al salir del campo.                              |
| `disabled`    | `boolean`                                            |      | `false`     | Campo deshabilitado.                                                               |
| `error`       | `string`                                             |      |             | Mensaje de error; marca el campo como inválido.                                    |
| `hint`        | `string`                                             |      |             | Texto de ayuda.                                                                    |
| `id`          | `string`                                             |      |             | id del input; si no se pasa se genera uno.                                         |
| `label`       | `string`                                             |      |             | Etiqueta visible (se asocia al input).                                             |
| `labels`      | `Partial<{ increment: string; decrement: string; }>` |      |             | Textos (por defecto, los del idioma activo): `increment`, `decrement`.             |
| `max`         | `number`                                             |      | `999999`    | Máximo permitido.                                                                  |
| `min`         | `number`                                             |      | `0`         | Mínimo permitido.                                                                  |
| `name`        | `string`                                             |      |             | name del input.                                                                    |
| `placeholder` | `string`                                             |      | `0.00`      | Texto de ejemplo.                                                                  |
| `required`    | `boolean`                                            |      | `false`     | Campo obligatorio.                                                                 |
| `step`        | `number`                                             |      | `1`         | Paso de los botones + y −.                                                         |

### @rubenpazch/numeric-up-picker

Campo numérico con botones +/-, signo opcional, solo enteros, ayuda, advertencia y error.

- **Usar cuando:** Ajustar un valor por pasos (cantidades, graduaciones con signo).
- **Evitar cuando:** Montos de dinero: usa MoneyInput.

#### NumericUpPicker

Campo numérico con botones − y +, signo opcional, solo enteros, ayuda, advertencia y error.

```tsx
import { NumericUpPicker } from "@rubenpazch/ui";
```

| Prop              | Tipo                                                                                                                                        | Req. | Por defecto | Descripción                                                                                                                                                                                                                                                                                                                                         |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ---- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `onChange`        | `(value: string) => void`                                                                                                                   | sí   |             | Recibe el valor como texto. Los botones y las flechas entregan el número con 2 decimales ("12.50") o entero con `integerOnly`; al salir del campo se ajusta a `min`/`max`.                                                                                                                                                                          |
| `value`           | `string \| number`                                                                                                                          | sí   |             | Valor actual; "" si está vacío. Mientras se escribe puede ser parcial ("-", "1.").                                                                                                                                                                                                                                                                  |
| `alwaysNegative`  | `boolean`                                                                                                                                   |      | `false`     | El valor siempre es negativo: el "-" se pone solo y `min`/`max` se comparan por valor absoluto (p. ej. el cilindro de una receta).                                                                                                                                                                                                                  |
| `clampOnBlur`     | `boolean`                                                                                                                                   |      | `true`      | Al salir del campo, ajustar a `min`/`max` lo que se escribió (por defecto true); el campo avisa qué se escribió y a cuánto se cambió. Con false el número se queda como se escribió y, si está fuera del rango, el campo se marca con error y dice el límite: úsalo en montos y cantidades, donde cambiar el número en silencio es peor que avisar. |
| `className`       | `string`                                                                                                                                    |      | ``          |                                                                                                                                                                                                                                                                                                                                                     |
| `clearable`       | `boolean`                                                                                                                                   |      | `false`     | Muestra un botón × para vaciar el campo cuando tiene valor.                                                                                                                                                                                                                                                                                         |
| `defaultToZero`   | `boolean`                                                                                                                                   |      | `false`     | Con el campo vacío, + y − empiezan desde 0. Por defecto, + empieza en `min` y − en `max`.                                                                                                                                                                                                                                                           |
| `disabled`        | `boolean`                                                                                                                                   |      | `false`     |                                                                                                                                                                                                                                                                                                                                                     |
| `error`           | `string`                                                                                                                                    |      |             |                                                                                                                                                                                                                                                                                                                                                     |
| `hint`            | `string`                                                                                                                                    |      |             |                                                                                                                                                                                                                                                                                                                                                     |
| `id`              | `string`                                                                                                                                    |      |             | id del input; si no se pasa se genera uno.                                                                                                                                                                                                                                                                                                          |
| `integerOnly`     | `boolean`                                                                                                                                   |      | `false`     | Solo enteros, sin decimales (cantidades, unidades).                                                                                                                                                                                                                                                                                                 |
| `label`           | `string`                                                                                                                                    |      |             |                                                                                                                                                                                                                                                                                                                                                     |
| `labels`          | `Partial<{ increase: string; decrease: string; clear: string; outOfRange: string; belowMin: string; aboveMax: string; adjusted: string; }>` |      |             | Textos (por defecto, los del idioma activo): `decrease`, `increase`, `clear`.                                                                                                                                                                                                                                                                       |
| `max`             | `number`                                                                                                                                    |      |             | Valor máximo: los botones no suben de aquí y al salir del campo se ajusta.                                                                                                                                                                                                                                                                          |
| `min`             | `number`                                                                                                                                    |      |             | Valor mínimo: los botones no bajan de aquí y al salir del campo se ajusta.                                                                                                                                                                                                                                                                          |
| `name`            | `string`                                                                                                                                    |      |             | name del input.                                                                                                                                                                                                                                                                                                                                     |
| `onBlur`          | `() => void`                                                                                                                                |      |             |                                                                                                                                                                                                                                                                                                                                                     |
| `onClear`         | `() => void`                                                                                                                                |      |             | Se llama después de vaciar el campo con el botón × (además de `onChange("")`).                                                                                                                                                                                                                                                                      |
| `onFocus`         | `() => void`                                                                                                                                |      |             |                                                                                                                                                                                                                                                                                                                                                     |
| `placeholder`     | `string`                                                                                                                                    |      |             |                                                                                                                                                                                                                                                                                                                                                     |
| `required`        | `boolean`                                                                                                                                   |      | `false`     |                                                                                                                                                                                                                                                                                                                                                     |
| `showSign`        | `boolean`                                                                                                                                   |      | `false`     | Muestra siempre el signo: "+1.25" además de "-1.25" (p. ej. graduaciones).                                                                                                                                                                                                                                                                          |
| `size`            | `"sm" \| "md" \| "lg" \| "small" \| "medium" \| "large"`                                                                                    |      | `md`        | Tamaño: sm, md (por defecto) o lg.                                                                                                                                                                                                                                                                                                                  |
| `step`            | `number`                                                                                                                                    |      | `0.01`      | Cuánto suman o restan los botones y las flechas ↑ ↓ (por defecto 0.01).                                                                                                                                                                                                                                                                             |
| `useMinAsDefault` | `boolean`                                                                                                                                   |      | `false`     | Campo obligatorio que queda vacío al salir: con true se rellena con `min` solo si el usuario llegó a enfocarlo; con false (por defecto) se rellena con `min` siempre.                                                                                                                                                                               |
| `warning`         | `string`                                                                                                                                    |      |             |                                                                                                                                                                                                                                                                                                                                                     |

**Tipos de `@rubenpazch/numeric-up-picker`**

- `NumericUpPickerSize` = `SizeProp`: Tamaño: `sm`, `md`, `lg` (también acepta los nombres antiguos small, medium, large).

### @rubenpazch/phone-input

Teléfono con país: selector de prefijo (+51 por defecto) y número que se formatea al escribir con la máscara del país; valida los dígitos y muestra el número internacional.

- **Usar cuando:** Teléfonos de contacto de personas (pacientes, clientes, emergencias). Valida en el envío con isValidPhone.
- **Evitar cuando:** Números que no son teléfonos (DNI, RUC, códigos): usa TextInput o IdentificationInput.

#### PhoneInput

Teléfono con país: selector de país (prefijo) y número que se formatea
mientras se escribe con la máscara del país. Valida la cantidad de dígitos
y, si es válido, muestra el número internacional. En el celular el selector
va arriba del número.

```tsx
import { PhoneInput } from "@rubenpazch/ui";
```

| Prop                | Tipo                                                     | Req. | Por defecto                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Descripción                                                                                                                        |
| ------------------- | -------------------------------------------------------- | ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `country`           | `string`                                                 | sí   |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Código del país elegido (`"PE"`).                                                                                                  |
| `onChange`          | `(value: string) => void`                                | sí   |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Recibe el número formateado con la máscara del país.                                                                               |
| `onCountryChange`   | `(country: string) => void`                              | sí   |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Recibe el código del país elegido en el selector (`"PE"`, `"US"`…).                                                                |
| `value`             | `string`                                                 | sí   |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Número nacional ya formateado (lo que devuelve `onChange`).                                                                        |
| `className`         | `string`                                                 |      |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |                                                                                                                                    |
| `countries`         | `PhoneCountry[]`                                         |      | `[   {     code: "PE",     dialCode: "+51",     digits: 9,     mask: "### ### ###",     example: "912345678",   },   {     code: "MX",     dialCode: "+52",     digits: 10,     mask: "### ### ####",     example: "5551234567",   },   {     code: "CO",     dialCode: "+57",     digits: 10,     mask: "### ### ####",     example: "3001234567",   },   {     code: "CL",     dialCode: "+56",     digits: 9,     mask: "# #### ####",     example: "912345678",   },   {     code: "AR",     dialCode: "+54",     digits: 10,     mask: "### ### ####",     example: "9112345678",   },   {     code: "BR",     dialCode: "+55",     digits: 11,     mask: "(##) ##### ####",     example: "11999998888",   },   {     code: "ES",     dialCode: "+34",     digits: 9,     mask: "### ### ###",     example: "612345678",   },   {     code: "US",     dialCode: "+1",     digits: 10,     mask: "(###) ###-####",     example: "2015550123",   },   {     code: "CA",     dialCode: "+1",     digits: 10,     mask: "(###) ###-####",     example: "2015550123",   }, ]` | Países del selector; por defecto `PHONE_COUNTRIES`.                                                                                |
| `disabled`          | `boolean`                                                |      | `false`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |                                                                                                                                    |
| `error`             | `string`                                                 |      |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Error externo; tiene prioridad sobre el de formato.                                                                                |
| `hint`              | `string`                                                 |      |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Ayuda bajo el campo; por defecto, los dígitos que pide el país.                                                                    |
| `id`                | `string`                                                 |      |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |                                                                                                                                    |
| `label`             | `string`                                                 |      |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |                                                                                                                                    |
| `labels`            | `Partial<PhoneInputLabels>`                              |      |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Textos de la interfaz; por defecto en español.                                                                                     |
| `name`              | `string`                                                 |      |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | `name` del campo del número (el país va en `${name}-pais`).                                                                        |
| `onBlur`            | `() => void`                                             |      |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Al salir del número o del país (para marcarlo como "tocado").                                                                      |
| `onFocus`           | `() => void`                                             |      |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Al entrar al número o al país.                                                                                                     |
| `required`          | `boolean`                                                |      | `false`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |                                                                                                                                    |
| `showInternational` | `boolean`                                                |      | `true`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Muestra el número completo con prefijo ("+51 912 345 678") cuando es válido. Por defecto `true`.                                   |
| `size`              | `"sm" \| "md" \| "lg" \| "small" \| "medium" \| "large"` |      |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Tamaño del selector de país y del número: `sm`, `md` (por defecto) o `lg`. Miden lo mismo que TextInput y Select del mismo tamaño. |
| `warning`           | `string`                                                 |      |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Advertencia que no bloquea el envío.                                                                                               |

**Otras exportaciones de `@rubenpazch/phone-input`**

- `DEFAULT_PHONE_INPUT_LABELS`: Textos en castellano (los del diccionario `es`). Con `UiLocaleProvider` cambian solos.
- `PHONE_COUNTRIES`: Países disponibles por defecto. Perú primero.
- `formatPhone(value: string, countryCode: string, countries?: PhoneCountry[]): string`: Da formato a los dígitos con la máscara del país, sin pasar del largo permitido: `formatPhone("912345678", "PE")` → `"912 345 678"`.
- `isValidPhone(value: string, countryCode: string, countries?: PhoneCountry[]): boolean`: `true` si el número tiene exactamente los dígitos del país.
- `phoneDigits(value: string): string`: Solo los dígitos de un número escrito con espacios, guiones o paréntesis.
- `countryName(country: Pick<PhoneCountry, "code" | "name">, intlLocale?: string): string`: Nombre del país en el idioma indicado: `countryName({ code: "PE" }, "en-US")` → "Peru".

**Tipos de `@rubenpazch/phone-input`**

- `PhoneInputLabels`: Textos de `PhoneInput`. Claves: `label`, `country`, `invalid`, `digitsHint`.
- `PhoneCountry`: Un país del selector de `PhoneInput`.
  - `code: string` — Código ISO 3166-1 alfa-2: `PE`, `MX`…
  - `name?: string` — Nombre que se muestra. Por defecto sale de `Intl.DisplayNames` en el idioma activo ("Perú" / "Peru"); ponlo solo para cambiarlo.
  - `dialCode: string` — Prefijo internacional: `+51`.
  - `digits: number` — Dígitos del número nacional (sin prefijo).
  - `mask: string` — Máscara de presentación: cada `#` es un dígito.
  - `example?: string` — Número de ejemplo, solo dígitos (`"912345678"`): se muestra con la máscara como guía en el campo vacío. Sin él, la máscara con ceros.

### @rubenpazch/pin-input

PinInput: código de verificación (OTP) o PIN en casillas, con avance automático, pegar el código completo, autocompletado del SMS (one-time-code) y onComplete.

- **Usar cuando:** Códigos de verificación enviados por correo o SMS, segundo factor (2FA), PIN de pocos dígitos.
- **Evitar cuando:** Contraseñas o textos de largo variable: usa TextInput (type="password").

#### PinInput

Código de verificación (OTP) o PIN en casillas: avanza solo al escribir, retrocede con
borrar, acepta pegar el código completo y el autocompletado del SMS en móviles.

```tsx
import { PinInput } from "@rubenpazch/ui";
```

| Prop         | Tipo                                        | Req. | Por defecto | Descripción                                                                                                                                 |
| ------------ | ------------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `onChange`   | `(value: string) => void`                   | sí   |             | Recibe el código cada vez que cambia.                                                                                                       |
| `value`      | `string`                                    | sí   |             | Código escrito hasta ahora (sin huecos: "12" son las dos primeras casillas).                                                                |
| `autoFocus`  | `boolean`                                   |      | `false`     | Pone el foco en la primera casilla vacía al montar.                                                                                         |
| `boxLabel`   | `(index: number, length: number) => string` |      |             | Nombre accesible de cada casilla. Por defecto "Carácter 1 de 6".                                                                            |
| `className`  | `string`                                    |      |             | Clase extra del contenedor.                                                                                                                 |
| `disabled`   | `boolean`                                   |      | `false`     | Deshabilita las casillas.                                                                                                                   |
| `error`      | `string`                                    |      |             | Mensaje de error; marca las casillas en rojo.                                                                                               |
| `groupSize`  | `number`                                    |      |             | Separa las casillas en grupos de este tamaño (3 → `123 – 456`).                                                                             |
| `hint`       | `string`                                    |      |             | Texto de ayuda ("Te lo enviamos por correo").                                                                                               |
| `id`         | `string`                                    |      |             | id de la primera casilla (la etiqueta apunta a ella).                                                                                       |
| `label`      | `string`                                    |      |             | Etiqueta del grupo ("Código de verificación").                                                                                              |
| `labels`     | `Partial<{ box: string; }>`                 |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`. |
| `length`     | `number`                                    |      | `6`         | Número de casillas. Por defecto 6.                                                                                                          |
| `mask`       | `boolean`                                   |      | `false`     | Oculta lo escrito como en una contraseña (PIN).                                                                                             |
| `name`       | `string`                                    |      |             | name de un input oculto con el código completo (formularios nativos).                                                                       |
| `onComplete` | `(value: string) => void`                   |      |             | Se llama una vez cuando se completan todas las casillas (p. ej. para enviar).                                                               |
| `required`   | `boolean`                                   |      | `false`     | Campo obligatorio.                                                                                                                          |
| `size`       | `"sm" \| "md" \| "lg"`                      |      | `md`        | Tamaño de las casillas.                                                                                                                     |
| `type`       | `"numeric" \| "alphanumeric"`               |      | `numeric`   | `numeric` (solo dígitos, teclado numérico) o `alphanumeric` (letras y números, en mayúsculas).                                              |

### @rubenpazch/radio-button

RadioButton y RadioGroup accesibles con variantes y validación.

- **Usar cuando:** Elegir una sola opción entre pocas (2 a 6) visibles a la vez.
- **Evitar cuando:** Muchas opciones: usa Select o Autocomplete.

#### RadioButton

Una opción de radio con etiqueta y descripción. Para un grupo de opciones usa RadioGroup,
que arma las opciones, la etiqueta, el error y el rol radiogroup.

```tsx
import { RadioButton } from "@rubenpazch/ui";
```

| Prop          | Tipo                                                           | Req. | Por defecto | Descripción                                                              |
| ------------- | -------------------------------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------ |
| `label`       | `string`                                                       | sí   |             |                                                                          |
| `name`        | `string`                                                       | sí   |             |                                                                          |
| `value`       | `string`                                                       | sí   |             | Valor de esta opción; es lo que recibe `onChange` al elegirla.           |
| `checked`     | `boolean`                                                      |      | `false`     | Elegida o no (controlado).                                               |
| `className`   | `string`                                                       |      | ``          |                                                                          |
| `description` | `string`                                                       |      |             | Texto de ayuda bajo la etiqueta; se asocia con aria-describedby.         |
| `disabled`    | `boolean`                                                      |      | `false`     |                                                                          |
| `error`       | `string`                                                       |      |             |                                                                          |
| `id`          | `string`                                                       |      |             |                                                                          |
| `onChange`    | `(value: string) => void`                                      |      |             | Recibe el `value` de esta opción al elegirla, no el evento.              |
| `required`    | `boolean`                                                      |      | `false`     |                                                                          |
| `size`        | `"sm" \| "md" \| "lg"`                                         |      | `md`        | Tamaño del círculo y del texto: sm, md (por defecto) o lg.               |
| `variant`     | `"default" \| "primary" \| "success" \| "warning" \| "danger"` |      | `default`   | Color de la opción elegida: default, primary, success, warning o danger. |

#### RadioGroup

Grupo de opciones excluyentes (radiogroup accesible) con etiqueta, ayuda y error. Úsalo
para 2 a 5 opciones visibles; con más, usa Select o Autocomplete.

```tsx
import { RadioGroup } from "@rubenpazch/ui";
```

| Prop                | Tipo                                                           | Req. | Por defecto | Descripción                                                                                                                                 |
| ------------------- | -------------------------------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`              | `string`                                                       | sí   |             | `name` común de los radios del grupo.                                                                                                       |
| `onChange`          | `(value: string) => void`                                      | sí   |             | Recibe el `value` de la opción elegida.                                                                                                     |
| `options`           | `RadioOption[]`                                                | sí   |             | Opciones `{ label, value, description?, disabled? }`.                                                                                       |
| `bordered`          | `boolean`                                                      |      | `false`     | Encierra las opciones en un recuadro (fieldset), con `borderLabel` como leyenda.                                                            |
| `borderLabel`       | `string`                                                       |      |             | Leyenda del recuadro (con `bordered`); sin etiqueta de grupo, es su nombre accesible.                                                       |
| `className`         | `string`                                                       |      | ``          |                                                                                                                                             |
| `disabled`          | `boolean`                                                      |      | `false`     |                                                                                                                                             |
| `error`             | `string`                                                       |      |             |                                                                                                                                             |
| `groupLabel`        | `string`                                                       |      |             | Etiqueta del grupo, sobre las opciones (igual que `label`; tiene prioridad).                                                                |
| `hint`              | `string`                                                       |      |             | Texto de ayuda bajo el grupo.                                                                                                               |
| `id`                | `string`                                                       |      |             |                                                                                                                                             |
| `label`             | `string`                                                       |      |             | Etiqueta del grupo (alias de `groupLabel`).                                                                                                 |
| `labels`            | `Partial<{ selected: string; none: string; }>`                 |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`. |
| `orientation`       | `"horizontal" \| "vertical"`                                   |      | `vertical`  | Opciones una debajo de otra (vertical, por defecto) o en fila (horizontal).                                                                 |
| `required`          | `boolean`                                                      |      | `false`     |                                                                                                                                             |
| `selectedLabelText` | `string`                                                       |      |             | Texto antes de la opción elegida; equivale a `labels.selected`.                                                                             |
| `showSelectedLabel` | `boolean`                                                      |      | `false`     | Muestra bajo el grupo la opción elegida ("Seleccionado: Efectivo").                                                                         |
| `size`              | `"sm" \| "md" \| "lg"`                                         |      | `md`        | Tamaño de las opciones: sm, md (por defecto) o lg.                                                                                          |
| `value`             | `string`                                                       |      |             | `value` de la opción elegida (controlado); undefined si ninguna.                                                                            |
| `variant`           | `"default" \| "primary" \| "success" \| "warning" \| "danger"` |      | `default`   | Color de la opción elegida: default, primary, success, warning o danger.                                                                    |

**Tipos de `@rubenpazch/radio-button`**

- `RadioButtonNativeProps` = `Omit< React.InputHTMLAttributes<HTMLInputElement>, | "id" | "name" | "value" | "checked" | "defaultChecked" | "onChange" | "disabled" | "className" | "required" | "size" | "type" >`: Atributos nativos del <input> que se pasan tal cual (aria-_, data-_, autoFocus, form…).
- `RadioSize` = `"sm" | "md" | "lg"`
- `RadioVariant` = `"default" | "primary" | "success" | "warning" | "danger"`
- `RadioOption`: Una opción de `RadioGroup`.
  - `label: string`
  - `value: string` — Valor que recibe la app al elegirla.
  - `description?: string` — Segunda línea con más detalle.
  - `disabled?: boolean`
- `RadioGroupOrientation` = `"vertical" | "horizontal"`

### @rubenpazch/segmented-control

Botones unidos para elegir una opción entre pocas (radiogroup con flechas del teclado): Personal | Empresa, Mes | Año.

- **Usar cuando:** Cambiar la vista o un filtro con 2 a 5 opciones cortas, siempre visibles.
- **Evitar cuando:** Opciones largas o dentro de un formulario con etiqueta: usa RadioGroup. Muchas opciones: usa Select.

#### SegmentedControl

Selector de una opción entre pocas, como botones unidos (role="radiogroup"). Se mueve con
las flechas del teclado. Ej.: Personal | Empresa, Mes | Año.

```tsx
import { SegmentedControl } from "@rubenpazch/ui";
```

| Prop         | Tipo                   | Req. | Por defecto | Descripción                                    |
| ------------ | ---------------------- | ---- | ----------- | ---------------------------------------------- |
| `aria-label` | `string`               | sí   |             | Nombre accesible del grupo: "Ámbito", "Vista". |
| `onChange`   | `(value: T) => void`   | sí   |             | Recibe el valor elegido.                       |
| `options`    | `SegmentedOption<T>[]` | sí   |             | Opciones (2 a 5 funcionan mejor).              |
| `value`      | `string`               | sí   |             | Valor seleccionado.                            |
| `className`  | `string`               |      |             | Clase extra.                                   |
| `fullWidth`  | `boolean`              |      | `false`     | Ocupa todo el ancho.                           |
| `size`       | `"sm" \| "md"`         |      | `md`        | sm o md (por defecto).                         |

**Tipos de `@rubenpazch/segmented-control`**

- `SegmentedOption`: Una opción de `SegmentedControl`.
  - `value: T` — Valor que recibe `onChange` al elegirla.
  - `label: React.ReactNode`
  - `icon?: React.ReactNode` — Icono opcional antes del texto.
  - `disabled?: boolean`

### @rubenpazch/select

Lista desplegable simple con etiqueta, placeholder y error.

- **Usar cuando:** Elegir una opción entre una lista corta y conocida.
- **Evitar cuando:** Listas largas o con búsqueda: usa Autocomplete.

#### Select

Lista desplegable nativa (`<select>`) con etiqueta, ayuda, advertencia y error. Para
listas largas, con búsqueda o con datos del servidor, usa Autocomplete.

```tsx
import { Select } from "@rubenpazch/ui";
```

| Prop          | Tipo                                                      | Req. | Por defecto | Descripción                                                                                                                                      |
| ------------- | --------------------------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `onChange`    | `(value: string) => void`                                 | sí   |             | Recibe el `value` de la opción elegida, no el evento.                                                                                            |
| `options`     | `SelectOption[]`                                          | sí   |             | Opciones `{ value, label }`, en el orden en que se muestran.                                                                                     |
| `value`       | `string`                                                  | sí   |             | `value` de la opción elegida; "" muestra el `placeholder`.                                                                                       |
| `aria-label`  | `string`                                                  |      |             | Nombre accesible cuando no hay `label` visible (p. ej. en una fila o una celda donde la columna ya dice qué es). Con `label`, manda la etiqueta. |
| `className`   | `string`                                                  |      |             |                                                                                                                                                  |
| `disabled`    | `boolean`                                                 |      | `false`     |                                                                                                                                                  |
| `error`       | `string`                                                  |      |             |                                                                                                                                                  |
| `hint`        | `string`                                                  |      |             | Texto de ayuda bajo el campo.                                                                                                                    |
| `id`          | `string`                                                  |      |             |                                                                                                                                                  |
| `label`       | `string`                                                  |      |             |                                                                                                                                                  |
| `labelAction` | `ReactNode`                                               |      |             | Contenido junto a la etiqueta, a la derecha: un botón de ayuda ("?"), un enlace… No va dentro del `<label>`.                                     |
| `name`        | `string`                                                  |      |             |                                                                                                                                                  |
| `onBlur`      | `(event: FocusEvent<HTMLSelectElement, Element>) => void` |      |             |                                                                                                                                                  |
| `onFocus`     | `(event: FocusEvent<HTMLSelectElement, Element>) => void` |      |             |                                                                                                                                                  |
| `placeholder` | `string`                                                  |      |             |                                                                                                                                                  |
| `required`    | `boolean`                                                 |      | `false`     |                                                                                                                                                  |
| `size`        | `"sm" \| "md" \| "lg" \| "small" \| "medium" \| "large"`  |      |             | Tamaño: sm (en filas compactas, p. ej. dentro de un panel), md (por defecto) o lg; también small, medium, large.                                 |
| `warning`     | `string`                                                  |      |             | Advertencia que no bloquea el envío; no se muestra si hay `error`.                                                                               |

**Tipos de `@rubenpazch/select`**

- `SelectOption`: Una opción de `Select`.
  - `value: string` — Valor que recibe la app al elegirla.
  - `label: string`
- `SelectSize` = `SizeProp`

### @rubenpazch/switch

Interruptor encendido/apagado (role="switch") con etiqueta y descripción.

- **Usar cuando:** Opciones que se activan al instante: notificaciones, módulo activo, mostrar en el sitio.
- **Evitar cuando:** Opciones que se guardan con un botón Enviar o selección múltiple en una lista: usa CheckboxInput.

#### Switch

Interruptor encendido/apagado (role="switch") para opciones que se aplican al instante.

```tsx
import { Switch } from "@rubenpazch/ui";
```

| Prop          | Tipo                         | Req. | Por defecto | Descripción                      |
| ------------- | ---------------------------- | ---- | ----------- | -------------------------------- |
| `checked`     | `boolean`                    | sí   |             | Encendido o apagado.             |
| `label`       | `ReactNode`                  | sí   |             | Etiqueta visible a la derecha.   |
| `onChange`    | `(checked: boolean) => void` | sí   |             | Recibe el nuevo estado.          |
| `className`   | `string`                     |      |             | Clase extra.                     |
| `description` | `ReactNode`                  |      |             | Texto de ayuda bajo la etiqueta. |
| `disabled`    | `boolean`                    |      | `false`     | Deshabilitado.                   |
| `id`          | `string`                     |      |             | id del interruptor.              |
| `name`        | `string`                     |      |             | name, para formularios.          |
| `size`        | `"sm" \| "md"`               |      | `md`        | sm o md (por defecto).           |

### @rubenpazch/text-input

Campo de texto con etiqueta, ayuda, advertencia, error, iconos y variantes.

- **Usar cuando:** Cualquier entrada de texto (nombre, correo, búsqueda simple, contraseña).
- **Evitar cuando:** Números o fechas: usa NumericPicker, NumericUpPicker, DateInput o DatePicker.

#### TextInput

Campo de texto de una línea con etiqueta, ayuda, advertencia y error. Incluye validación
de correo con sugerencias, contraseña (ver/ocultar, reglas o medidor de fortaleza), icono y
bloques a los lados (`startAddon`, `endAddon`).

```tsx
import { TextInput } from "@rubenpazch/ui";
```

| Prop                     | Tipo                                                                                                                       | Req. | Por defecto | Descripción                                                                                                                                                                                                                                                                                                              |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `onChange`               | `(value: string) => void`                                                                                                  | sí   |             | Recibe el texto nuevo, no el evento.                                                                                                                                                                                                                                                                                     |
| `value`                  | `string`                                                                                                                   | sí   |             | Texto del campo (controlado).                                                                                                                                                                                                                                                                                            |
| `autoComplete`           | `string`                                                                                                                   |      |             | Atributo `autoComplete` del HTML ("email", "current-password", "off"…).                                                                                                                                                                                                                                                  |
| `className`              | `string`                                                                                                                   |      | ``          |                                                                                                                                                                                                                                                                                                                          |
| `disabled`               | `boolean`                                                                                                                  |      | `false`     |                                                                                                                                                                                                                                                                                                                          |
| `emailInvalidMessage`    | `string`                                                                                                                   |      |             | Con `validateEmail`: mensaje cuando el correo no tiene formato válido.                                                                                                                                                                                                                                                   |
| `emailSuggestionMessage` | `string`                                                                                                                   |      |             | Con `validateEmail`: mensaje de sugerencia; `{suggestion}` se reemplaza por el correo corregido.                                                                                                                                                                                                                         |
| `emailValidMessage`      | `string`                                                                                                                   |      |             | Con `validateEmail`: mensaje cuando el correo es válido.                                                                                                                                                                                                                                                                 |
| `endAddon`               | `ReactNode`                                                                                                                |      |             | Bloque pegado a la derecha del campo: un texto (".pe", "kg") o un botón ("Buscar").                                                                                                                                                                                                                                      |
| `error`                  | `string`                                                                                                                   |      |             |                                                                                                                                                                                                                                                                                                                          |
| `hint`                   | `string`                                                                                                                   |      |             |                                                                                                                                                                                                                                                                                                                          |
| `icon`                   | `ReactNode`                                                                                                                |      |             | Icono dentro del campo, a la izquierda.                                                                                                                                                                                                                                                                                  |
| `id`                     | `string`                                                                                                                   |      |             | id del input; si no se pasa se genera uno (la etiqueta se asocia sola).                                                                                                                                                                                                                                                  |
| `label`                  | `string`                                                                                                                   |      |             |                                                                                                                                                                                                                                                                                                                          |
| `labelAction`            | `ReactNode`                                                                                                                |      |             | Contenido junto a la etiqueta, a la derecha: un botón de ayuda ("?"), un enlace ("¿Olvidaste tu contraseña?")… No va dentro del `<label>`.                                                                                                                                                                               |
| `labels`                 | `Partial<{ showPassword: string; hidePassword: string; passwordRulesTitle: string; ruleMet: string; ruleUnmet: string; }>` |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`): `showPassword`, `hidePassword`, `passwordRulesTitle`, `ruleMet`, `ruleUnmet`.                                                                                                                                                            |
| `max`                    | `number`                                                                                                                   |      |             | Con `type="number"`: valor máximo (atributo del HTML).                                                                                                                                                                                                                                                                   |
| `maxLength`              | `number`                                                                                                                   |      |             | Largo máximo: el input no deja escribir más.                                                                                                                                                                                                                                                                             |
| `min`                    | `number`                                                                                                                   |      |             | Con `type="number"`: valor mínimo (atributo del HTML). Para números, NumericUpPicker suele ser mejor.                                                                                                                                                                                                                    |
| `minLength`              | `number`                                                                                                                   |      |             | Largo mínimo: con `minLengthMessage`, avisa si lo escrito es más corto.                                                                                                                                                                                                                                                  |
| `minLengthMessage`       | `string`                                                                                                                   |      |             | Error que se muestra si hay texto, pero más corto que `minLength`.                                                                                                                                                                                                                                                       |
| `name`                   | `string`                                                                                                                   |      |             | name del input (formularios nativos, react-hook-form…).                                                                                                                                                                                                                                                                  |
| `onBlur`                 | `() => void`                                                                                                               |      |             |                                                                                                                                                                                                                                                                                                                          |
| `onFocus`                | `() => void`                                                                                                               |      |             |                                                                                                                                                                                                                                                                                                                          |
| `onValidityChange`       | `(isValid: boolean) => void`                                                                                               |      |             | Se llama cuando el campo pasa a ser válido o deja de serlo (según `required`, `validateEmail`, `minLength`, `maxLength`, `pattern` y `error`). Sirve para habilitar el botón de enviar sin repetir las reglas.                                                                                                           |
| `passwordRules`          | `PasswordRule[]`                                                                                                           |      |             | Con `type="password"`, las reglas de tu backend para una contraseña nueva. Se muestran como lista bajo el campo desde el inicio, cada una se marca al cumplirse y todas cuentan para `onValidityChange`. Si las pasas, reemplazan al medidor por composición (`showPasswordStrength` y `requirementsLabels` se ignoran). |
| `passwordRulesLabels`    | `Partial<PasswordRulesLabels>`                                                                                             |      |             | Textos de la lista de reglas: título y estado de cada regla para lectores de pantalla.                                                                                                                                                                                                                                   |
| `passwordToggleLabels`   | `Partial<{ show: string; hide: string; }>`                                                                                 |      |             | Textos del botón de contraseña (accesibilidad). @deprecated Usa `labels.showPassword` y `labels.hidePassword` (se pueden pasar por separado).                                                                                                                                                                            |
| `pattern`                | `string`                                                                                                                   |      |             | Expresión regular que debe cumplir el valor (atributo `pattern` del HTML); cuenta para `onValidityChange`.                                                                                                                                                                                                               |
| `placeholder`            | `string`                                                                                                                   |      |             |                                                                                                                                                                                                                                                                                                                          |
| `required`               | `boolean`                                                                                                                  |      | `false`     |                                                                                                                                                                                                                                                                                                                          |
| `requiredMessage`        | `string`                                                                                                                   |      |             | Mensaje bajo un campo `required` que está vacío. Sin él no se muestra nada.                                                                                                                                                                                                                                              |
| `requirementsLabels`     | `Partial<PasswordRequirementsLabels>`                                                                                      |      |             | Con `showPasswordStrength`: lista de requisitos (lowercase, uppercase, number, special, minLength); se muestra solo cada requisito con texto.                                                                                                                                                                            |
| `showPasswordStrength`   | `boolean`                                                                                                                  |      | `false`     | Con `type="password"`: medidor de fortaleza bajo el campo. Sus textos vienen de `strengthLabels`, `strengthLabelPrefix` y `requirementsLabels`. Se ignora si hay `passwordRules`.                                                                                                                                        |
| `showPasswordToggle`     | `boolean`                                                                                                                  |      | `true`      | Con `type="password"`, botón para ver u ocultar lo escrito. Por defecto true.                                                                                                                                                                                                                                            |
| `size`                   | `"sm" \| "md" \| "lg" \| "small" \| "medium" \| "large"`                                                                   |      |             | Tamaño: sm (filas compactas: varios campos en una línea, tablas, paneles), md (por defecto) o lg; también small, medium, large. Con la misma altura que Select del mismo tamaño.                                                                                                                                         |
| `startAddon`             | `ReactNode`                                                                                                                |      |             | Bloque pegado a la izquierda del campo: un texto ("S/", "https://"), un icono o un botón. Si es texto, los lectores de pantalla lo leen como parte de la descripción del campo.                                                                                                                                          |
| `step`                   | `number`                                                                                                                   |      |             | Con `type="number"`: incremento (atributo del HTML).                                                                                                                                                                                                                                                                     |
| `strengthLabelPrefix`    | `string`                                                                                                                   |      |             | Con `showPasswordStrength`: texto antes del nivel ("Seguridad:").                                                                                                                                                                                                                                                        |
| `strengthLabels`         | `Partial<Record<PasswordStrengthKey, string>>`                                                                             |      |             | Con `showPasswordStrength`: texto de cada nivel (none, weak, fair, good, strong, very-strong).                                                                                                                                                                                                                           |
| `type`                   | `"number" \| "text" \| "email" \| "tel" \| "password" \| "url" \| "search"`                                                |      | `text`      | Tipo del input: text (por defecto), email, tel, password, number, url o search. Con "password" aparece el botón para ver lo escrito (`showPasswordToggle`).                                                                                                                                                              |
| `validateEmail`          | `boolean`                                                                                                                  |      | `false`     | Valida el formato de correo mientras se escribe y sugiere correcciones de dominios mal escritos ("gmial.com" → "gmail.com"). Los mensajes solo se ven si pasas `emailValidMessage`, `emailInvalidMessage` y `emailSuggestionMessage`.                                                                                    |
| `warning`                | `string`                                                                                                                   |      |             |                                                                                                                                                                                                                                                                                                                          |

**Tipos de `@rubenpazch/text-input`**

- `TextInputNativeProps` = `Omit< React.InputHTMLAttributes<HTMLInputElement>, | "value" | "onChange" | "onBlur" | "onFocus" | "type" | "size" | "className" | "id" | "name" | "required" | "disabled" | "placeholder" | "maxLength" | "minLength" | "pattern" | "autoComplete" | "min" | "max" | "step" >`: Atributos nativos del <input> que se pasan tal cual (autoFocus, inputMode, spellCheck, aria-_, data-_…).
- `PasswordRule`: Una regla de contraseña: el texto que se ve y la prueba que dice si se cumple.
  - `id: string` — Identificador estable (no se muestra).
  - `label: string` — Texto de la regla, p. ej. "12 caracteres o más".
  - `test: (value: string) => boolean` — true si el valor cumple la regla.
- `PasswordRulesLabels`: Textos de la lista de reglas de contraseña. Claves: `title`, `met`, `unmet`.

### @rubenpazch/textarea

Área de texto con etiqueta, ayuda, advertencia, error, contador de caracteres y crecimiento automático.

- **Usar cuando:** Textos de varias líneas: observaciones, motivos de anulación, descripciones.
- **Evitar cuando:** Una sola línea: usa TextInput. Texto con formato (negritas, enlaces, imágenes): usa RichTextEditor.

#### Textarea

Área de texto con etiqueta, ayuda, error, contador y crecimiento automático.

```tsx
import { Textarea } from "@rubenpazch/ui";
```

| Prop         | Tipo                                                     | Req. | Por defecto | Descripción                                                                                                                                              |
| ------------ | -------------------------------------------------------- | ---- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `onChange`   | `(value: string) => void`                                | sí   |             | Recibe el texto nuevo.                                                                                                                                   |
| `value`      | `string`                                                 | sí   |             | Texto actual.                                                                                                                                            |
| `autoResize` | `boolean`                                                |      | `true`      | Crece con el contenido para que el texto se lea siempre completo, sin barra de desplazamiento (por defecto). `false` vuelve al área nativa de alto fijo. |
| `className`  | `string`                                                 |      |             | Clase extra para el contenedor (márgenes, ancho).                                                                                                        |
| `disabled`   | `boolean`                                                |      | `false`     | Campo deshabilitado.                                                                                                                                     |
| `error`      | `string`                                                 |      |             | Mensaje de error; marca el campo como inválido.                                                                                                          |
| `hint`       | `string`                                                 |      |             | Texto de ayuda bajo el campo.                                                                                                                            |
| `id`         | `string`                                                 |      |             | id del control. Si no se pasa, se genera uno.                                                                                                            |
| `label`      | `string`                                                 |      |             | Etiqueta visible del campo (se asocia al control para lectores de pantalla).                                                                             |
| `maxRows`    | `number`                                                 |      |             | Tope de filas al crecer: pasado el tope aparece la barra de desplazamiento. Sin valor (por defecto) no hay tope.                                         |
| `name`       | `string`                                                 |      |             | name del control (formularios nativos y librerías de formularios).                                                                                       |
| `required`   | `boolean`                                                |      | `false`     | Campo obligatorio: muestra * y marca el control como requerido.                                                                                          |
| `rows`       | `number`                                                 |      | `4`         | Filas visibles al inicio (por defecto 4).                                                                                                                |
| `showCount`  | `boolean`                                                |      | `true`      | Muestra el contador "120/500" cuando hay maxLength.                                                                                                      |
| `size`       | `"sm" \| "md" \| "lg" \| "small" \| "medium" \| "large"` |      |             | Tamaño del texto y del relleno: `sm` (paneles compactos), `md` (por defecto) o `lg`, como los demás campos. La etiqueta no cambia.                       |
| `warning`    | `string`                                                 |      |             | Advertencia (no bloquea).                                                                                                                                |

### @rubenpazch/time-input

Hora (HH:MM) con lista desplegable de horas cada pocos minutos, filtrada mientras se escribe.

- **Usar cuando:** Pedir una hora del día: la de un servicio, una cita, una salida. Acepta también valores fijos que no son hora ("Several").
- **Evitar cuando:** Fecha con hora o rangos: usa DateInput o DateRangePicker; una duración: usa NumericUpPicker.

#### TimeInput

Hora con lista desplegable: se escribe ("830", "17:45") o se elige de la lista de horas cada
`step` minutos, que se filtra mientras se escribe. Acepta también valores que no son una hora
(`extraOptions`, como "Several"). Al salir del campo deja la hora como "HH:MM".

```tsx
import { TimeInput } from "@rubenpazch/ui";
```

| Prop           | Tipo                                                     | Req. | Por defecto | Descripción                                                                                                         |
| -------------- | -------------------------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------- |
| `onChange`     | `(value: string) => void`                                | sí   |             | Recibe lo escrito o elegido; al salir del campo, la hora ya normalizada ("830" → "08:30").                          |
| `value`        | `string`                                                 | sí   |             | Hora "HH:MM" (24 h), uno de `extraOptions` o "" (vacío). Lo escrito se respeta tal cual.                            |
| `aria-label`   | `string`                                                 |      |             | Nombre accesible cuando no hay `label` visible (una celda de tabla).                                                |
| `className`    | `string`                                                 |      |             |                                                                                                                     |
| `disabled`     | `boolean`                                                |      | `false`     |                                                                                                                     |
| `error`        | `string`                                                 |      |             |                                                                                                                     |
| `extraOptions` | `string[]`                                               |      | `[]`        | Valores que no son una hora y también se aceptan ("Several", "Varios"): van primero en la lista y no se normalizan. |
| `hint`         | `string`                                                 |      |             |                                                                                                                     |
| `id`           | `string`                                                 |      |             |                                                                                                                     |
| `label`        | `string`                                                 |      |             |                                                                                                                     |
| `labels`       | `Partial<{ placeholder: string; }>`                      |      |             | Textos de la interfaz; por defecto, los del idioma activo (`UiLocaleProvider`).                                     |
| `max`          | `string`                                                 |      | `23:59`     | Última hora de la lista (por defecto "23:59").                                                                      |
| `min`          | `string`                                                 |      | `00:00`     | Primera hora de la lista (por defecto "00:00").                                                                     |
| `name`         | `string`                                                 |      |             |                                                                                                                     |
| `onBlur`       | `() => void`                                             |      |             | Al salir del campo, después de normalizar.                                                                          |
| `readOnly`     | `boolean`                                                |      | `false`     |                                                                                                                     |
| `required`     | `boolean`                                                |      | `false`     |                                                                                                                     |
| `size`         | `"sm" \| "md" \| "lg" \| "small" \| "medium" \| "large"` |      |             | `sm` (filas compactas, tablas), `md` (por defecto) o `lg`: mide lo mismo que los demás campos.                      |
| `step`         | `number`                                                 |      | `15`        | Minutos entre las horas de la lista (por defecto 15).                                                               |
| `warning`      | `string`                                                 |      |             |                                                                                                                     |

**Otras exportaciones de `@rubenpazch/time-input`**

- `normalizeTime(text: string): string`: Lo escrito como hora "HH:MM" cuando no hay duda: "8" → "08:00", "830" → "08:30", "8:30", "8.30" y "8h30" → "08:30", "1745" → "17:45". Lo demás se devuelve tal cual (la app decide si es un error).

### @rubenpazch/turnstile

Widget de Cloudflare Turnstile (anti-robots) para formularios públicos: carga el script una sola vez, entrega el token y se reinicia tras cada envío.

- **Usar cuando:** Login, registro, recuperación o cualquier formulario público que la API protege con Turnstile.
- **Evitar cuando:** Pantallas detrás de la sesión (el usuario ya está autenticado).

#### Turnstile

Verificación anti-robots de Cloudflare Turnstile para formularios públicos.
Requiere que la CSP permita `https://challenges.cloudflare.com` en script-src y frame-src.

```tsx
import { Turnstile } from "@rubenpazch/ui";
```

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

## Navegación

### @rubenpazch/app-shell

Estructura completa de un panel: Sidebar colapsable, cabecera fija con botón ☰ en móvil, título y acciones, enlace "Saltar al contenido" y área principal con ancho máximo.

- **Usar cuando:** Layout raíz de toda app de administración (app/(panel)/layout.tsx en Next.js), con usePathname() como currentPath.
- **Evitar cuando:** Sitios públicos: arma tu propia cabecera. Solo necesitas el menú lateral: usa Sidebar.

#### AppShell

Estructura de un panel: barra lateral (Sidebar), cabecera con ☰ en móvil y contenido.
Es la base de todas las pantallas de administración.

```tsx
import { AppShell } from "@rubenpazch/ui";
```

| Prop                | Tipo                                                                                                      | Req. | Por defecto | Descripción                                                                                                                                                                                                                                                                                                                              |
| ------------------- | --------------------------------------------------------------------------------------------------------- | ---- | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`          | `ReactNode`                                                                                               | sí   |             | Contenido de la página.                                                                                                                                                                                                                                                                                                                  |
| `sections`          | `SidebarSection[]`                                                                                        | sí   |             | Secciones del menú.                                                                                                                                                                                                                                                                                                                      |
| `bottomNav`         | `{ items: BottomNavigationItem[]; moreLabel?: string \| undefined; }`                                     |      |             | Barra inferior en el celular con las secciones principales (3 o 4; si pasas más, solo entran las 4 primeras, y las demás se encuentran en "Más"). AppShell agrega al final "Más", que abre el menú lateral con todas las opciones; con ella la cabecera no muestra ☰. Lleva el mismo fondo que el menú (`sidebarTone`, `sidebarColor`). |
| `bottomSections`    | `SidebarSection[]`                                                                                        |      |             | Secciones al fondo de la barra, separadas por una línea y siempre a la vista: las opciones de la persona (Configuración, Ayuda). Se ven y se marcan igual que `sections`, y forman un solo grupo con el pie (`footer`), sin línea entre los dos.                                                                                         |
| `brand`             | `ReactNode`                                                                                               |      |             | Logo o nombre de la app arriba.                                                                                                                                                                                                                                                                                                          |
| `brandCollapsed`    | `ReactNode`                                                                                               |      |             | Versión compacta del logo para el modo colapsado (por defecto se oculta `brand`).                                                                                                                                                                                                                                                        |
| `collapsed`         | `boolean`                                                                                                 |      |             | Colapsado (controlado).                                                                                                                                                                                                                                                                                                                  |
| `collapsePosition`  | `"top" \| "bottom"`                                                                                       |      |             | Dónde va el botón para colapsar: `bottom` (por defecto), al pie junto al usuario; `top`, arriba junto al logo, donde se busca primero y lejos de "Cerrar sesión". Con la barra colapsada, en `top` queda a la altura del logo compacto, sobre el borde de la barra.                                                                      |
| `currentPath`       | `string`                                                                                                  |      |             | Ruta actual (p. ej. usePathname() de Next) para marcar la opción activa.                                                                                                                                                                                                                                                                 |
| `defaultCollapsed`  | `boolean`                                                                                                 |      |             | Colapsado inicial (no controlado).                                                                                                                                                                                                                                                                                                       |
| `headerActions`     | `ReactNode`                                                                                               |      |             | Acciones a la derecha de la cabecera: notificaciones, usuario. Para "Cerrar sesión" basta `sidebarFooter` con `SidebarUser`, sin cabecera.                                                                                                                                                                                               |
| `labels`            | `Partial<{ openMenu: string; skipToContent: string; bottomNav: string; loading: string; more: string; }>` |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`): `openMenu`, `skipToContent`, `bottomNav`, `loading` y `more`.                                                                                                                                                                                            |
| `linkComponent`     | `ElementType<any, keyof IntrinsicElements>`                                                               |      |             | Componente de enlace (Link de Next.js). Por defecto <a>.                                                                                                                                                                                                                                                                                 |
| `loading`           | `boolean`                                                                                                 |      | `false`     | Carga del contenido al cambiar de pantalla: solo el área de contenido muestra el indicador (el menú y la cabecera no cambian). Los hijos siguen montados, atenuados y sin interacción.                                                                                                                                                   |
| `loadingLabel`      | `string`                                                                                                  |      |             | Texto accesible de la carga.                                                                                                                                                                                                                                                                                                             |
| `maxWidth`          | `"none" \| "md" \| "lg"`                                                                                  |      | `lg`        | Ancho máximo del contenido: none, lg (72rem, por defecto) o md (56rem).                                                                                                                                                                                                                                                                  |
| `onCollapsedChange` | `(collapsed: boolean) => void`                                                                            |      |             | Al colapsar o expandir.                                                                                                                                                                                                                                                                                                                  |
| `sidebarColor`      | `string`                                                                                                  |      |             | Color para `sidebarTone`, en hex de 6 dígitos (el de la marca). Por defecto, el primario oscuro.                                                                                                                                                                                                                                         |
| `sidebarFooter`     | `ReactNode`                                                                                               |      |             | Contenido al pie de la barra lateral (usuario, "Cerrar sesión"). Si es una función, recibe `{ collapsed }` para acomodarse a la barra colapsada: `sidebarFooter={({ collapsed }) => <SidebarUser name="Ana" collapsed={collapsed} onSignOut={salir} />}`.                                                                                |
| `sidebarLabels`     | `Partial<SidebarLabels>`                                                                                  |      |             | Textos del menú lateral (contraer, expandir, cerrar, navegación).                                                                                                                                                                                                                                                                        |
| `sidebarTone`       | `"default" \| "subtle" \| "solid"`                                                                        |      |             | Fondo de la barra lateral: `default`, el de la página; `subtle`, con un tinte de `sidebarColor`; `solid`, de ese color entero, con el texto que contraste.                                                                                                                                                                               |
| `storageKey`        | `string`                                                                                                  |      |             | Clave de localStorage para recordar si estaba colapsado.                                                                                                                                                                                                                                                                                 |
| `subheader`         | `ReactNode`                                                                                               |      |             | Barra bajo la cabecera que sigue fija al bajar (migas de pan, datos del registro abierto). Ocupa el ancho de la columna del contenido; los mensajes de `useToast()` salen encima.                                                                                                                                                        |
| `title`             | `ReactNode`                                                                                               |      |             | Título en la cabecera (en móvil se ve junto al botón ☰). Sin `title` ni `headerActions` la cabecera se oculta en tablet y escritorio, y en celular queda solo el ☰.                                                                                                                                                                    |
| `toasts`            | `boolean`                                                                                                 |      | `true`      | Incluye `ToastProvider`: dentro del panel, `useToast()` muestra los mensajes del servidor como una franja sobre la cabecera, los paneles y los diálogos, sin empujar el contenido. Pon `false` solo si la app ya tiene su propio proveedor más arriba.                                                                                   |

### @rubenpazch/auth-gate

Puerta de sesión: comprueba el token, confirma con el servidor (/me) y solo entonces pinta la app; mientras, una pantalla neutra. Sin sesión, va al login sin mostrar nada.

- **Usar cuando:** Raíz de toda app con sesión (paneles, módulos), envolviendo AppShell.
- **Evitar cuando:** Pantallas públicas (login, registro, landing).

#### AuthGate

Puerta de sesión para la raíz de toda app con sesión (decisión 0006 de lbyte-contexto):

1. sin token → al login sin pintar nada de la app;
2. con token → pantalla neutra mientras `verify()` (/me) confirma;
3. confirmada → pinta la app; rechazada → al login.
   Un 401 posterior (`logoutEvent`) oculta la app y va al login.

Es experiencia de usuario, no seguridad: la API sigue respondiendo 401.

```tsx
import { AuthGate } from "@rubenpazch/ui";
```

| Prop                | Tipo                      | Req. | Por defecto   | Descripción                                                                                                                                                                |
| ------------------- | ------------------------- | ---- | ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`          | `ReactNode`               | sí   |               | La app; recibe lo que devolvió `verify` (usuario, permisos…).                                                                                                              |
| `hasSession`        | `() => boolean`           | sí   |               | Comprobación local inmediata (sin red): ¿hay token o cookie de sesión y no está vencido? Si devuelve false se va al login sin pintar nada de la app.                       |
| `onUnauthenticated` | `() => void`              | sí   |               | Ir al login (p. ej. `window.location.href = AUTH_URL`).                                                                                                                    |
| `verify`            | `() => Promise<T>`        | sí   |               | Confirma la sesión con el servidor (p. ej. `GET /me`). Si rechaza, se va al login.                                                                                         |
| `brand`             | `ReactNode`               |      |               | Marca de la organización sobre el texto (logo o nombre).                                                                                                                   |
| `labels`            | `Partial<AuthGateLabels>` |      |               | Textos; por defecto en español.                                                                                                                                            |
| `logoutEvent`       | `string \| false`         |      | `auth:logout` | Evento global que indica que la sesión terminó (un 401 a mitad de uso). Al recibirlo se oculta la app tras la pantalla neutra y se va al login. Por defecto "auth:logout". |

#### AuthScreen

Pantalla completa y neutra de la sesión: espera ("Verificando sesión…") o mensaje con acción
("Cerraste sesión", un error del login único). Decisiones 0006 y 0011 de lbyte-contexto.

```tsx
import { AuthScreen } from "@rubenpazch/ui";
```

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

### @rubenpazch/bottom-navigation

Barra fija abajo en el celular con 3 a 5 secciones principales (icono y texto); se oculta en pantallas anchas.

- **Usar cuando:** Paneles que se usan sobre todo en el celular y con una mano: las secciones principales al alcance del pulgar. En un panel, pásala a AppShell con bottomNav.
- **Evitar cuando:** Más de 5 secciones o apps de escritorio: usa AppShell/Sidebar. Pestañas dentro de una página: usa Tabs.

#### BottomNavigation

Barra de navegación fija abajo para el celular: 3 a 5 secciones principales con icono y texto,
al alcance del pulgar. Se ve como el menú lateral: mismo fondo, opción activa e insignia. En pantallas anchas se oculta (la navegación va en el menú lateral).

```tsx
import { BottomNavigation } from "@rubenpazch/ui";
```

| Prop            | Tipo                                        | Req. | Por defecto | Descripción                                                                                                                                                   |
| --------------- | ------------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `items`         | `BottomNavigationItem[]`                    | sí   |             | Opciones (3 a 5).                                                                                                                                             |
| `aria-label`    | `string`                                    |      |             | Nombre accesible de la navegación.                                                                                                                            |
| `className`     | `string`                                    |      |             | Clase extra.                                                                                                                                                  |
| `currentPath`   | `string`                                    |      |             | Ruta actual, para marcar la opción activa.                                                                                                                    |
| `hideFrom`      | `"md" \| "lg" \| "never"`                   |      | `md`        | Desde qué ancho se oculta: md (768 px, por defecto), lg (1024 px) o never (siempre visible).                                                                  |
| `labels`        | `Partial<{ label: string; }>`               |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`.                   |
| `linkComponent` | `ElementType<any, keyof IntrinsicElements>` |      | `a`         | Componente de enlace (p. ej. Link de Next.js). Por defecto <a>.                                                                                               |
| `tone`          | `"default" \| "subtle" \| "solid"`          |      |             | Fondo, igual que en Sidebar: `default`, el de la página; `subtle`, con un tinte de `toneColor`; `solid`, de ese color entero. AppShell le pasa el de su menú. |
| `toneColor`     | `string`                                    |      |             | Color para `tone`, en hex de 6 dígitos (el de la marca). Por defecto, el primario oscuro.                                                                     |

**Tipos de `@rubenpazch/bottom-navigation`**

- `BottomNavigationItem`: Una opción de `BottomNavigation`.
  - `label: string` — Texto bajo el icono (corto: "Partidos").
  - `icon: React.ReactNode` — Icono (obligatorio: es lo que se reconoce de un vistazo).
  - `href?: string` — Enlace. Si coincide con `currentPath` la opción se marca activa.
  - `onClick?: () => void` — Acción en lugar de enlace (p. ej. "Más" abre el menú).
  - `active?: boolean` — Fuerza el estado activo.
  - `badge?: React.ReactNode` — Insignia sobre el icono: "3".

### @rubenpazch/breadcrumbs

Migas de pan sueltas (nav + ol, página actual con aria-current): en el teléfono quedan en una línea (casa › … › padre › actual) y los niveles del medio se abren desde «…»; acepta el Link del router.

- **Usar cuando:** La ruta global de la app, p. ej. en el subheader de AppShell, o cuando no hay un título h1 junto a las migas.
- **Evitar cuando:** Arriba de una página con su título: usa PageHeader (trae sus propias migas). Para pasos de un proceso: usa Stepper.

#### Breadcrumbs

Migas de pan (`nav` + `ol`): Inicio › Pacientes › María › Receta #218. La página actual lleva
`aria-current="page"` y no es enlace. En tablet y escritorio se ve la ruta completa; en el
teléfono, una sola línea: casa › «…» › padre › actual, con los niveles del medio en un menú.
No se muestra si solo hay un nivel.

```tsx
import { Breadcrumbs } from "@rubenpazch/ui";
```

| Prop            | Tipo                                                 | Req. | Por defecto | Descripción                                                                                                                                                 |
| --------------- | ---------------------------------------------------- | ---- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `items`         | `BreadcrumbItem[]`                                   | sí   |             | Niveles de la ruta: el primero es el inicio y el último la página actual.                                                                                   |
| `className`     | `string`                                             |      |             | Clase extra para márgenes o posición.                                                                                                                       |
| `collapse`      | `boolean`                                            |      | `true`      | En el teléfono (< 768 px), deja la ruta en una línea y pliega los niveles del medio en «…». Con `false` se muestra la ruta completa también en el teléfono. |
| `homeIcon`      | `ReactNode`                                          |      |             | Icono del inicio en el teléfono, donde el primer nivel muestra solo el icono. Por defecto una casa.                                                         |
| `labels`        | `Partial<{ navigation: string; showMore: string; }>` |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`.                 |
| `linkComponent` | `ElementType<any, keyof IntrinsicElements>`          |      | `a`         | Componente de enlace (p. ej. Link de Next.js o de React Router); recibe `href`. Por defecto <a>.                                                            |

**Tipos de `@rubenpazch/breadcrumbs`**

- `BreadcrumbItem`: Un nivel de `Breadcrumbs`.
  - `label: string` — Texto del nivel (también es su `title` cuando se corta con «…»).
  - `href?: string` — Enlace del nivel. Sin `href` se muestra como texto, sin navegar (p. ej. un registro que todavía no se puede abrir). En el último (página actual) se ignora.

### @rubenpazch/drawer

Panel lateral (izquierda/derecha/arriba/abajo) con animación y fondo.

- **Usar cuando:** Menús laterales, filtros o formularios de edición que no requieren cambiar de página.
- **Evitar cuando:** Confirmaciones breves: usa ConfirmationDialog.

#### Drawer

Panel lateral (o superior/inferior) que se desliza sobre la página: un formulario, un
detalle o filtros sin salir de la vista. Es un diálogo modal (aria-modal): toma el foco y
se cierra con Escape o el fondo, según `closeOnEscape` y `closeOnOverlayClick`.

```tsx
import { Drawer } from "@rubenpazch/ui";
```

| Prop                  | Tipo                                               | Req. | Por defecto     | Descripción                                                                                                                                                                                                                   |
| --------------------- | -------------------------------------------------- | ---- | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`            | `ReactNode`                                        | sí   |                 | Contenido del panel.                                                                                                                                                                                                          |
| `onClose`             | `() => void`                                       | sí   |                 | Se llama al cerrar (×, Escape o clic fuera).                                                                                                                                                                                  |
| `className`           | `string`                                           |      | ``              | Clase extra para el contenido del panel.                                                                                                                                                                                      |
| `closeLabel`          | `string`                                           |      |                 | Texto accesible del botón de cerrar. @deprecated Usa `labels.close`.                                                                                                                                                          |
| `closeOnEscape`       | `boolean`                                          |      | `true`          | Escape cierra el panel.                                                                                                                                                                                                       |
| `closeOnOverlayClick` | `boolean`                                          |      | `true`          | Un clic fuera cierra el panel.                                                                                                                                                                                                |
| `contentContained`    | `boolean`                                          |      | `false`         | Limita el ancho de la cabecera, el cuerpo y el pie.                                                                                                                                                                           |
| `footer`              | `ReactNode`                                        |      |                 | Footer content (typically action buttons)                                                                                                                                                                                     |
| `footerAlign`         | `"left" \| "right" \| "center" \| "space-between"` |      | `right`         | Footer alignment                                                                                                                                                                                                              |
| `headerActions`       | `ReactNode`                                        |      |                 | Acciones en la cabecera, en la misma fila que el título y antes del botón de cerrar (p. ej. «Guardar» de un formulario largo: siempre a la vista, sin bajar hasta el final).                                                  |
| `headerAlign`         | `"left" \| "right" \| "center" \| "space-between"` |      | `space-between` | Cómo se ubican el título y el botón de cerrar.                                                                                                                                                                                |
| `isOpen`              | `boolean`                                          |      |                 | Nombre anterior de `open`; sigue funcionando. @deprecated Usa `open`.                                                                                                                                                         |
| `keepMounted`         | `boolean`                                          |      | `false`         | Mantiene el contenido en la página mientras está cerrado (oculto, fuera del teclado y de los lectores de pantalla): lo que el usuario escribió o eligió dentro sigue ahí al volver a abrirlo. Por defecto se quita al cerrar. |
| `labels`              | `Partial<{ close: string; }>`                      |      |                 | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`.                                                                                   |
| `open`                | `boolean`                                          |      |                 | Si está abierto (el mismo nombre que en `Modal`).                                                                                                                                                                             |
| `position`            | `"left" \| "right" \| "top" \| "bottom"`           |      | `right`         | Lado desde el que entra el panel.                                                                                                                                                                                             |
| `showOverlay`         | `boolean`                                          |      | `true`          | Oscurece el fondo mientras está abierto.                                                                                                                                                                                      |
| `size`                | `"sm" \| "md" \| "lg" \| "xl" \| "full"`           |      | `md`            | Ancho del panel (o alto, si entra por arriba o por abajo).                                                                                                                                                                    |
| `title`               | `string`                                           |      |                 | Título de la cabecera.                                                                                                                                                                                                        |

**Tipos de `@rubenpazch/drawer`**

- `DrawerPosition` = `"left" | "right" | "top" | "bottom"`
- `DrawerSize` = `"sm" | "md" | "lg" | "xl" | "full"`
- `DrawerAlign` = `"left" | "center" | "right" | "space-between"`

### @rubenpazch/month-navigator

Navegador de periodos ‹ noviembre de 2026 › con valor "AAAA-MM", mínimo, máximo y botón Hoy; incluye addMonths() y currentMonth().

- **Usar cuando:** Elegir el mes de trabajo: obligaciones, cierres contables, cronogramas, reportes mensuales.
- **Evitar cuando:** Elegir un día: usa DateInput o DatePicker. Un rango libre de fechas: usa DateRangePicker.

#### MonthNavigator

Navegador de periodos: ‹ noviembre de 2026 › para finanzas, contabilidad y cronogramas.

```tsx
import { MonthNavigator } from "@rubenpazch/ui";
```

| Prop        | Tipo                                                                          | Req. | Por defecto | Descripción                                                                         |
| ----------- | ----------------------------------------------------------------------------- | ---- | ----------- | ----------------------------------------------------------------------------------- |
| `onChange`  | `(value: string) => void`                                                     | sí   |             | Recibe el nuevo mes "AAAA-MM".                                                      |
| `value`     | `string`                                                                      | sí   |             | Mes actual en formato "AAAA-MM" (p. ej. "2026-11").                                 |
| `className` | `string`                                                                      |      |             | Clase extra.                                                                        |
| `labels`    | `Partial<{ period: string; previous: string; next: string; today: string; }>` |      |             | Textos (por defecto, los del idioma activo): `period`, `previous`, `next`, `today`. |
| `locale`    | `string`                                                                      |      |             | Idioma del nombre del mes (por defecto "es").                                       |
| `max`       | `string`                                                                      |      |             | Último mes permitido "AAAA-MM".                                                     |
| `min`       | `string`                                                                      |      |             | Primer mes permitido "AAAA-MM".                                                     |
| `showToday` | `boolean`                                                                     |      | `false`     | Muestra el botón "Hoy" para volver al mes actual.                                   |

**Otras exportaciones de `@rubenpazch/month-navigator`**

- `addMonths(value: string, delta: number): string`: Suma meses a "AAAA-MM": addMonths("2026-12", 1) === "2027-01".
- `currentMonth(): string`: Mes actual "AAAA-MM" en hora local.

### @rubenpazch/page-header

Cabecera de página: migas de pan, volver, título h1, subtítulo, acciones y contenido extra (filtros); acepta el Link de Next.js.

- **Usar cuando:** Arriba de cada página del panel, dentro de AppShell.
- **Evitar cuando:** Títulos de secciones dentro de una página: usa un h2 o CardHeader.

#### PageHeader

Cabecera de página: migas, volver, título h1, subtítulo y acciones.

```tsx
import { PageHeader } from "@rubenpazch/ui";
```

| Prop            | Tipo                                                                                                | Req. | Por defecto | Descripción                                                                                                                                 |
| --------------- | --------------------------------------------------------------------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `title`         | `ReactNode`                                                                                         | sí   |             | Título de la página (se renderiza como h1).                                                                                                 |
| `actions`       | `ReactNode`                                                                                         |      |             | Acciones a la derecha (botones). En móvil pasan abajo.                                                                                      |
| `back`          | `{ label?: string \| undefined; href?: string \| undefined; onClick?: (() => void) \| undefined; }` |      |             | Enlace o acción "Volver".                                                                                                                   |
| `breadcrumbs`   | `Breadcrumb[]`                                                                                      |      |             | Migas de pan: Inicio / Convocatorias / Editar.                                                                                              |
| `children`      | `ReactNode`                                                                                         |      |             | Contenido extra bajo el título (filtros, pestañas).                                                                                         |
| `className`     | `string`                                                                                            |      |             | Clase extra.                                                                                                                                |
| `labels`        | `Partial<{ breadcrumbs: string; back: string; }>`                                                   |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`. |
| `linkComponent` | `ElementType<any, keyof IntrinsicElements>`                                                         |      | `a`         | Componente de enlace (p. ej. Link de Next.js). Por defecto <a>.                                                                             |
| `subtitle`      | `ReactNode`                                                                                         |      |             | Texto secundario bajo el título.                                                                                                            |

**Tipos de `@rubenpazch/page-header`**

- `Breadcrumb`: Una miga de `PageHeader`.
  - `label: React.ReactNode`
  - `href?: string` — Enlace; el último (página actual) normalmente no lo lleva.

### @rubenpazch/pagination

Paginación con variantes, tamaños y formas; incluye PaginationItem.

- **Usar cuando:** Listados paginados en el servidor (tablas, resultados de búsqueda).
- **Evitar cuando:** Pocas páginas que caben en una sola vista.

#### Pagination

Navegación entre páginas de una lista o tabla: anterior/siguiente, números con "…" y,
opcionalmente, primera/última. Controlada (`page` + `onPageChange`) o no (`defaultPage`).

```tsx
import { Pagination } from "@rubenpazch/ui";
```

| Prop                 | Tipo                                                           | Req. | Por defecto | Descripción                                                                                                                      |
| -------------------- | -------------------------------------------------------------- | ---- | ----------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `aria-label`         | `string`                                                       |      |             | Nombre accesible de la navegación (por defecto "Paginación").                                                                    |
| `boundaryCount`      | `number`                                                       |      | `1`         | Páginas siempre visibles al inicio y al final.                                                                                   |
| `compactOnMobile`    | `boolean`                                                      |      | `false`     | En pantallas angostas (< 640 px) oculta los números y muestra solo anterior/siguiente con el indicador "3 / 10".                 |
| `count`              | `number`                                                       |      | `1`         | Total de páginas.                                                                                                                |
| `defaultPage`        | `number`                                                       |      | `1`         | Página inicial si no se controla con `page`.                                                                                     |
| `disabled`           | `boolean`                                                      |      | `false`     | Deshabilita la paginación.                                                                                                       |
| `hideNextButton`     | `boolean`                                                      |      | `false`     | Oculta el botón de página siguiente.                                                                                             |
| `hidePrevButton`     | `boolean`                                                      |      | `false`     | Oculta el botón de página anterior.                                                                                              |
| `hideWhenSinglePage` | `boolean`                                                      |      | `false`     | No muestra nada cuando hay una sola página (o ninguna).                                                                          |
| `labels`             | `Partial<PaginationLabels>`                                    |      |             | Textos de la interfaz; por defecto en español.                                                                                   |
| `onChange`           | `(event: ChangeEvent<unknown, Element>, page: number) => void` |      |             | Al cambiar de página, estilo MUI: (evento, página). Se mantiene por compatibilidad.                                              |
| `onPageChange`       | `(page: number) => void`                                       |      |             | Al cambiar de página (recibe solo el número). Preferido sobre onChange.                                                          |
| `page`               | `number`                                                       |      |             | Página actual (empieza en 1).                                                                                                    |
| `pageSize`           | `number`                                                       |      |             | Registros por página, para calcular el rango del resumen.                                                                        |
| `renderItem`         | `(item: PaginationItemType) => ReactNode`                      |      |             | Dibuja cada elemento a tu manera.                                                                                                |
| `shape`              | `"rounded" \| "circular"`                                      |      | `rounded`   | Forma de los botones.                                                                                                            |
| `showFirstButton`    | `boolean`                                                      |      | `false`     | Muestra el botón de primera página.                                                                                              |
| `showLastButton`     | `boolean`                                                      |      | `false`     | Muestra el botón de última página.                                                                                               |
| `siblingCount`       | `number`                                                       |      | `1`         | Páginas visibles a cada lado de la actual.                                                                                       |
| `size`               | `"small" \| "medium" \| "large" \| "sm" \| "md" \| "lg"`       |      | `medium`    | Tamaño de los botones.                                                                                                           |
| `totalCount`         | `number`                                                       |      |             | Total de registros. Muestra un resumen junto a la paginación: "Mostrando 1–50 de 230" si se indica `pageSize`, o "230 en total". |
| `variant`            | `"text" \| "outlined"`                                         |      | `text`      | Aspecto: texto, borde o relleno.                                                                                                 |

#### PaginationItem

Un botón de Pagination (número, "…", anterior, siguiente, primera o última). Pagination
los arma sola; úsalo directo solo para armar una paginación a medida.

```tsx
import { PaginationItem } from "@rubenpazch/ui";
```

| Prop       | Tipo                                                                                                                                                                     | Req. | Por defecto | Descripción                                                                               |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---- | ----------- | ----------------------------------------------------------------------------------------- |
| `page`     | `number`                                                                                                                                                                 | sí   |             | Número de página.                                                                         |
| `type`     | `"page" \| "next" \| "previous" \| "first" \| "last" \| "start-ellipsis" \| "end-ellipsis"`                                                                              | sí   |             | Qué es el elemento: página, flecha o puntos suspensivos.                                  |
| `labels`   | `Partial<{ label: string; first: string; last: string; next: string; previous: string; page: string; summaryRange: string; summaryTotal: string; mobilePage: string; }>` |      |             | Textos (por defecto, los del idioma activo): `first`, `last`, `next`, `previous`, `page`. |
| `selected` | `boolean`                                                                                                                                                                |      | `false`     | Es la página actual.                                                                      |
| `shape`    | `"rounded" \| "circular"`                                                                                                                                                |      | `rounded`   | Forma de los botones.                                                                     |
| `size`     | `"small" \| "medium" \| "large" \| "sm" \| "md" \| "lg"`                                                                                                                 |      | `medium`    | Tamaño del botón.                                                                         |
| `variant`  | `"text" \| "outlined"`                                                                                                                                                   |      | `text`      | Aspecto: texto, borde o relleno.                                                          |

**Tipos de `@rubenpazch/pagination`**

- `PaginationShape` = `"rounded" | "circular"`
- `PaginationSize` = `"small" | "medium" | "large" | "sm" | "md" | "lg"`: Tamaño: sm, md, lg (estándar) o small, medium, large.
- `PaginationVariant` = `"text" | "outlined"`
- `PaginationItemType`: Datos de un botón de la paginación.
  - `page: number` — Página a la que lleva.
  - `type: "page" | "first" | "last" | "next" | "previous" | "start-ellipsis" | "end-ellipsis"` — Qué botón es: un número (`page`), un salto o los puntos suspensivos.
  - `selected: boolean` — Es la página actual.
  - `disabled: boolean`
  - `onClick: (event: React.MouseEvent<HTMLButtonElement>) => void` — Al hacer clic.
- `PaginationLabels`: Textos de `Pagination`. Claves: `label`, `first`, `last`, `next`, `previous`, `page`, `summaryRange`, `summaryTotal`, `mobilePage`.

### @rubenpazch/sidebar

Barra de navegación vertical: secciones (y `bottomSections`, fijas abajo para las opciones de la persona), subniveles plegables, insignias y página activa (también subrutas); en escritorio se colapsa a iconos y lo recuerda (storageKey); en móvil es un cajón con foco retenido y Escape. Acepta el Link de Next.js. El pie puede ser una función que recibe { collapsed } para acomodarse a la barra colapsada; el pie listo es SidebarUser (@rubenpazch/sidebar-user).

- **Usar cuando:** Menú principal de un panel de administración. Normalmente a través de AppShell; úsala sola si ya tienes tu propia cabecera. SidebarUser en el pie (sidebarFooter de AppShell) para el usuario y «Cerrar sesión».
- **Evitar cuando:** Pestañas dentro de una página: usa Tabs. Acciones de un registro: usa Menu.

#### Sidebar

Barra de navegación vertical: secciones, subniveles, insignias y estado activo. En escritorio
se colapsa a iconos (y lo recuerda); en móvil es un cajón con foco retenido y Escape.

```tsx
import { Sidebar } from "@rubenpazch/ui";
```

| Prop                 | Tipo                                        | Req. | Por defecto | Descripción                                                                                                                                                                                                                                                             |
| -------------------- | ------------------------------------------- | ---- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `sections`           | `SidebarSection[]`                          | sí   |             | Secciones del menú.                                                                                                                                                                                                                                                     |
| `bottomSections`     | `SidebarSection[]`                          |      |             | Secciones al fondo de la barra, separadas por una línea y siempre a la vista: las opciones de la persona (Configuración, Ayuda). Se ven y se marcan igual que `sections`, y forman un solo grupo con el pie (`footer`), sin línea entre los dos.                        |
| `brand`              | `ReactNode`                                 |      |             | Logo o nombre de la app arriba.                                                                                                                                                                                                                                         |
| `brandCollapsed`     | `ReactNode`                                 |      |             | Versión compacta del logo para el modo colapsado (por defecto se oculta `brand`).                                                                                                                                                                                       |
| `className`          | `string`                                    |      |             | Clase extra.                                                                                                                                                                                                                                                            |
| `collapsed`          | `boolean`                                   |      |             | Colapsado (controlado).                                                                                                                                                                                                                                                 |
| `collapsePosition`   | `"top" \| "bottom"`                         |      | `bottom`    | Dónde va el botón para colapsar: `bottom` (por defecto), al pie junto al usuario; `top`, arriba junto al logo, donde se busca primero y lejos de "Cerrar sesión". Con la barra colapsada, en `top` queda a la altura del logo compacto, sobre el borde de la barra.     |
| `collapsible`        | `boolean`                                   |      | `true`      | Muestra el botón para colapsar (por defecto sí).                                                                                                                                                                                                                        |
| `currentPath`        | `string`                                    |      |             | Ruta actual (p. ej. usePathname() de Next) para marcar la opción activa.                                                                                                                                                                                                |
| `defaultCollapsed`   | `boolean`                                   |      | `false`     | Colapsado inicial (no controlado).                                                                                                                                                                                                                                      |
| `footer`             | `ReactNode`                                 |      |             | Contenido al pie: usuario, "Cerrar sesión". Si es una función, recibe `{ collapsed }` para mostrar una versión compacta con la barra colapsada (p. ej. `SidebarUser`): `footer={({ collapsed }) => <SidebarUser name="Ana" collapsed={collapsed} />}`.                  |
| `labels`             | `Partial<SidebarLabels>`                    |      |             | Textos accesibles.                                                                                                                                                                                                                                                      |
| `linkComponent`      | `ElementType<any, keyof IntrinsicElements>` |      | `a`         | Componente de enlace (Link de Next.js). Por defecto <a>.                                                                                                                                                                                                                |
| `mobileOpen`         | `boolean`                                   |      | `false`     | Abierto en móvil (lo controla el botón ☰ de AppShell o de tu cabecera).                                                                                                                                                                                                |
| `onCollapsedChange`  | `(collapsed: boolean) => void`              |      |             | Al colapsar o expandir.                                                                                                                                                                                                                                                 |
| `onMobileOpenChange` | `(open: boolean) => void`                   |      |             | Al cerrar en móvil (Escape, fondo, elegir una opción).                                                                                                                                                                                                                  |
| `storageKey`         | `string`                                    |      |             | Clave de localStorage para recordar si estaba colapsado.                                                                                                                                                                                                                |
| `tone`               | `"default" \| "subtle" \| "solid"`          |      | `default`   | Fondo de la barra: `default`, el de la página; `subtle`, con un tinte de `toneColor`, para tenerla a la vista todo el día; `solid`, de ese color entero. Textos, iconos, opción activa y pie se ajustan solos.                                                          |
| `toneColor`          | `string`                                    |      |             | Color para `tone`, en hex de 6 dígitos (el de la marca). Por defecto, el primario oscuro. En `solid` el texto es blanco si contrasta al menos 3:1 con él, y oscuro si no. Con el tema oscuro, el color se apaga solo hacia el de la página y el texto es siempre claro. |

**Otras exportaciones de `@rubenpazch/sidebar`**

- `sidebarToneProps(tone?: SidebarTone, toneColor?: string): { className: string; style: React.CSSProperties | undefined; "data-tone": SidebarTone; }`: Lo que pinta un fondo como el de la barra lateral (`tone`, `toneColor`): para que otra navegación del mismo panel, como BottomNavigation, se vea igual. Su fondo es `var(--sb-fill)`.

**Tipos de `@rubenpazch/sidebar`**

- `SidebarItem`: Una opción del menú de `Sidebar` o `AppShell`.
  - `label: string` — Texto de la opción.
  - `href?: string` — Enlace. Si coincide con `currentPath` la opción se marca activa.
  - `icon?: React.ReactNode` — Icono (recomendado: en modo colapsado solo se ve el icono).
  - `active?: boolean` — Fuerza el estado activo.
  - `badge?: React.ReactNode` — Insignia a la derecha: "3", "Nuevo".
  - `onClick?: () => void` — Acción en lugar de enlace.
  - `children?: SidebarItem[]` — Subopciones (un nivel). El grupo se abre solo si una subopción está activa. Nunca hay dos abiertos: abrir uno cierra el anterior.
- `SidebarSection`: Un grupo de opciones del menú.
  - `title?: string` — Título de la sección ("Gestión"). Se oculta en modo colapsado.
  - `items: SidebarItem[]` — Opciones de la sección, en orden.
- `SidebarLabels`: Textos de `Sidebar`. Claves: `collapse`, `expand`, `close`, `navigation`, `signOut`.
- `SidebarFooterState`: Lo que el pie necesita saber para acomodarse.
  - `collapsed: boolean` — La barra se ve colapsada (solo iconos). En el celular el cajón siempre se abre ancho, así que ahí es `false` aunque la preferencia guardada sea colapsada.
- `SidebarTone` = `"default" | "subtle" | "solid"`: Fondo de la barra: el de la página, con un tinte del color o del color entero.

### @rubenpazch/sidebar-user

SidebarUser: quién tiene la sesión (avatar o iniciales, nombre y rol) para el pie de Sidebar o AppShell. Con `panel`, la fila abre al lado el panel «Mi cuenta»: perfil, tema y alto contraste (si la app usa UiThemeProvider), opciones propias y «Cerrar sesión»; el pie queda en una sola fila, también con la barra colapsada. Sin `panel`, un botón «Cerrar sesión» o, con `menuItems`, un menú.

- **Usar cuando:** Pie del menú lateral de un panel: sidebarFooter={({ collapsed }) => <SidebarUser panel collapsed={collapsed} … />} en AppShell (o footer en Sidebar). Es el lugar del selector de tema: no lo pongas suelto en el pie.
- **Evitar cuando:** Personas en una lista o cuadrícula: usa UserCard. Solo la foto o las iniciales: usa Avatar.

#### SidebarUser

Quién tiene la sesión y "Cerrar sesión", para el pie de Sidebar o AppShell. Con la barra
colapsada se reduce al avatar y un botón con icono, sin desbordar la barra. "Cerrar sesión" va
separado por una línea, para no tocarlo por accidente al ir al perfil.

```tsx
import { SidebarUser } from "@rubenpazch/ui";
```

| Prop            | Tipo         | Req. | Por defecto | Descripción                                                                                                                                                                                                                                                                            |
| --------------- | ------------ | ---- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`          | `string`     | sí   |             | Nombre de la persona con sesión.                                                                                                                                                                                                                                                       |
| `avatar`        | `ReactNode`  |      |             | Imagen propia (p. ej. `<img>` o `Avatar`). Por defecto, las iniciales del nombre.                                                                                                                                                                                                      |
| `className`     | `string`     |      |             | Clase extra.                                                                                                                                                                                                                                                                           |
| `collapsed`     | `boolean`    |      | `false`     | Versión compacta para la barra colapsada: solo el avatar y el botón con icono. Llega del pie de Sidebar o AppShell: `footer={({ collapsed }) => <SidebarUser collapsed={collapsed} … />}`.                                                                                             |
| `detail`        | `ReactNode`  |      |             | Dato secundario bajo el nombre: rol, correo, organización.                                                                                                                                                                                                                             |
| `labels`        | `enum`       |      |             | Textos de la interfaz (sección `sidebar`). Por defecto, los del idioma activo (`UiLocaleProvider`): `signOut`, `profile`, `account`, `theme`…                                                                                                                                          |
| `menuItems`     | `MenuItem[]` |      |             | Opciones de la persona (Mi perfil, Configuración, Ayuda…). Con ellas, toda la fila (avatar, nombre y dato) es un botón que abre un menú, hacia arriba si está al pie; "Cerrar sesión" (`onSignOut`) va al final, en rojo, y ya no hay botón aparte. Contraído, abre el menú el avatar. |
| `onOpenProfile` | `() => void` |      |             | Abrir el perfil de la persona. Con esta función, el avatar y el nombre son un botón (título "Ver mi perfil"). Sin ella, son solo texto.                                                                                                                                                |
| `onSignOut`     | `() => void` |      |             | Cerrar sesión. Sin esta función no se muestra el botón.                                                                                                                                                                                                                                |
| `panel`         | `boolean`    |      | `false`     | La fila abre al lado del menú el panel "Mi cuenta": quién es, "Ver mi perfil" (`onOpenProfile`), tema y alto contraste (solo si la app usa `UiThemeProvider`), las opciones de `menuItems` y "Cerrar sesión" al final. Contraído, lo abre el avatar.                                   |
| `panelContent`  | `ReactNode`  |      |             | Contenido propio dentro del panel, bajo el tema (p. ej. el idioma o la sede). Necesita `panel`.                                                                                                                                                                                        |

### @rubenpazch/stepper

Indicador de pasos numerados (opcionalmente clicables) para procesos en etapas.

- **Usar cuando:** Asistentes y formularios de varios pasos.
- **Evitar cuando:** Navegación entre secciones independientes: usa Tabs.

#### Stepper

Progreso de un proceso en pasos numerados (asistente, formulario largo): marca los pasos
hechos, el actual y los que faltan. Con `stepClickable` se puede saltar entre pasos.

```tsx
import { Stepper } from "@rubenpazch/ui";
```

| Prop            | Tipo                                                     | Req. | Por defecto | Descripción                                                                                                                                 |
| --------------- | -------------------------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `currentStep`   | `number`                                                 | sí   |             | `number` del paso actual: los anteriores se marcan como completos.                                                                          |
| `steps`         | `Step[]`                                                 | sí   |             | Pasos `{ number, title, link?, onClick? }`, en orden.                                                                                       |
| `ariaLabel`     | `string`                                                 |      |             | Nombre accesible de la navegación de pasos (por defecto "Progreso").                                                                        |
| `className`     | `string`                                                 |      | ``          |                                                                                                                                             |
| `labels`        | `Partial<{ label: string; }>`                            |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`. |
| `onStepChange`  | `(step: number) => void`                                 |      |             | Con `stepClickable`: recibe el `number` del paso elegido.                                                                                   |
| `size`          | `"small" \| "medium" \| "large" \| "sm" \| "md" \| "lg"` |      | `medium`    | Tamaño: sm/small, md/medium (por defecto) o lg/large.                                                                                       |
| `stepClickable` | `boolean`                                                |      | `false`     | Permite ir a otro paso con un clic (los que tengan `link` u `onClick`, o todos si hay `onStepChange`). Por defecto solo se muestran.        |

### @rubenpazch/tabs

Pestañas para alternar entre secciones de una misma vista.

- **Usar cuando:** Separar contenido relacionado en la misma página (datos, historial, archivos).
- **Evitar cuando:** Procesos secuenciales: usa Stepper.

#### Tabs

Pestañas accesibles (tablist, flechas del teclado) para dividir una vista en secciones.
Horizontales o verticales, con icono y contador por pestaña. Pueden cargar el contenido
al visitarlas (`onLoad`, `lazy`).

```tsx
import { Tabs } from "@rubenpazch/ui";
```

| Prop               | Tipo                                       | Req. | Por defecto  | Descripción                                                                                                                                                                                |
| ------------------ | ------------------------------------------ | ---- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `tabs`             | `Tab[]`                                    | sí   |              | Pestañas `{ id, label, icon?, content?, disabled?, badge? }`, en orden.                                                                                                                    |
| `ariaLabel`        | `string`                                   |      |              | Nombre accesible del grupo de pestañas (por defecto "Pestañas").                                                                                                                           |
| `className`        | `string`                                   |      |              |                                                                                                                                                                                            |
| `defaultTab`       | `string`                                   |      |              | `id` de la pestaña activa al inicio (modo no controlado). Por defecto, la primera.                                                                                                         |
| `labels`           | `Partial<{ label: string; }>`              |      |              | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`.                                                |
| `lazy`             | `boolean`                                  |      | `false`      | Llama a `onLoad` solo la primera vez que se abre cada pestaña.                                                                                                                             |
| `loading`          | `boolean`                                  |      | `false`      | Muestra que el contenido de la pestaña activa está cargando.                                                                                                                               |
| `loadingComponent` | `ReactNode`                                |      |              | Lo que se ve mientras carga, en vez del indicador de la librería.                                                                                                                          |
| `onChange`         | `(tabId: string) => void`                  |      |              | Recibe el `id` de la pestaña elegida.                                                                                                                                                      |
| `onLoad`           | `(tabId: string) => void \| Promise<void>` |      |              | Se llama al abrir una pestaña; sirve para cargar sus datos.                                                                                                                                |
| `orientation`      | `"horizontal" \| "vertical"`               |      | `horizontal` | `horizontal` (por defecto) o `vertical` (a la izquierda).                                                                                                                                  |
| `renderContent`    | `(tabId: string) => ReactNode`             |      |              | Dibuja el contenido de la pestaña, en vez de `content` en cada una.                                                                                                                        |
| `value`            | `string`                                   |      |              | Pestaña activa (modo controlado). Úsalo cuando la pestaña vive en la URL o en el estado de la app: el componente no la cambia solo, avisa con `onChange`. Sin `value` funciona como antes. |

**Tipos de `@rubenpazch/tabs`**

- `Tab`: Una pestaña de `Tabs`.
  - `id: string`
  - `label: string`
  - `icon?: React.ReactNode` — Icono antes del texto.
  - `content?: React.ReactNode` — Contenido de la pestaña; o usa `renderContent` en `Tabs`.
  - `disabled?: boolean`
  - `badge?: string | number` — Contador o texto corto junto al nombre.
- `TabOrientation` = `"horizontal" | "vertical"`

## Retroalimentación

### @rubenpazch/alert

Aviso dentro de la página (info, success, warning, danger) con título, acción y cierre opcional.

- **Usar cuando:** Mensajes que deben quedar visibles en la página: errores de carga, advertencias de un formulario, avisos de estado.
- **Evitar cuando:** Confirmaciones pasajeras ("Guardado"): usa Toast. Pedir una decisión: usa ConfirmationDialog.

#### Alert

Aviso dentro de la página (no flotante): información, éxito, advertencia o error.
`warning` y `danger` se anuncian de inmediato (role="alert"); el resto como estado.

```tsx
import { Alert } from "@rubenpazch/ui";
```

| Prop         | Tipo                                           | Req. | Por defecto | Descripción                                                                                                                                                                 |
| ------------ | ---------------------------------------------- | ---- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `action`     | `ReactNode`                                    |      |             | Acción a la derecha o abajo (p. ej. un Button "Reintentar").                                                                                                                |
| `children`   | `ReactNode`                                    |      |             | Texto del aviso.                                                                                                                                                            |
| `className`  | `string`                                       |      |             | Clase extra.                                                                                                                                                                |
| `closeLabel` | `string`                                       |      |             | Texto accesible del botón ×. @deprecated Usa `labels.close`.                                                                                                                |
| `icon`       | `ReactNode`                                    |      |             | Icono propio; `false` para ocultarlo. Por defecto uno según el tipo.                                                                                                        |
| `labels`     | `Partial<{ close: string; }>`                  |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`.                                 |
| `onClose`    | `() => void`                                   |      |             | Si se pasa, muestra el botón × y se llama al cerrarlo.                                                                                                                      |
| `role`       | `"alert" \| "status" \| "note"`                |      |             | Rol ARIA. Por defecto `alert` (warning/danger) o `status` (info/success), que se anuncian al aparecer. Para un aviso fijo que ya está en la página al cargar, usa `"note"`. |
| `title`      | `ReactNode`                                    |      |             | Título en negrita (opcional).                                                                                                                                               |
| `variant`    | `"info" \| "success" \| "warning" \| "danger"` |      | `info`      | Tipo de mensaje: info (por defecto), success, warning o danger.                                                                                                             |

**Tipos de `@rubenpazch/alert`**

- `AlertVariant` = `"info" | "success" | "warning" | "danger"`

### @rubenpazch/confirmation-dialog

Diálogo modal de confirmación (aceptar/cancelar).

- **Usar cuando:** Confirmar acciones destructivas o irreversibles (eliminar, anular, cerrar periodo).
- **Evitar cuando:** Mostrar formularios o contenido largo: usa Drawer.

#### ConfirmationDialog

Diálogo de confirmación (alertdialog) sobre Modal: foco retenido, Escape para cancelar y
el foco inicial en "Cancelar", la opción segura.

```tsx
import { ConfirmationDialog } from "@rubenpazch/ui";
```

| Prop          | Tipo                                            | Req. | Por defecto | Descripción                                                                                                                                 |
| ------------- | ----------------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `message`     | `ReactNode`                                     | sí   |             | Explicación de la consecuencia.                                                                                                             |
| `onCancel`    | `() => void`                                    | sí   |             | Al cancelar, pulsar Escape o hacer clic fuera (si no está cargando).                                                                        |
| `onConfirm`   | `() => void`                                    | sí   |             | Al confirmar.                                                                                                                               |
| `title`       | `string`                                        | sí   |             | Pregunta o título: "¿Eliminar la convocatoria?".                                                                                            |
| `cancelText`  | `string`                                        |      |             | Texto del botón de cancelar (por defecto "Cancelar").                                                                                       |
| `children`    | `ReactNode`                                     |      |             | Contenido extra bajo el mensaje (p. ej. un campo "motivo").                                                                                 |
| `confirmText` | `string`                                        |      |             | Texto del botón de confirmar (por defecto "Confirmar").                                                                                     |
| `isDangerous` | `boolean`                                       |      | `false`     | Acción destructiva: botón rojo.                                                                                                             |
| `isLoading`   | `boolean`                                       |      | `false`     | Muestra el botón de confirmar cargando y bloquea los botones.                                                                               |
| `isOpen`      | `boolean`                                       |      |             | Nombre anterior de `open`; sigue funcionando. @deprecated Usa `open`.                                                                       |
| `labels`      | `Partial<{ confirm: string; cancel: string; }>` |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`. |
| `open`        | `boolean`                                       |      |             | Si está abierto (el mismo nombre que en `Modal`).                                                                                           |

### @rubenpazch/empty-state

Estado vacío con icono, título, descripción y acciones ("No hay convocatorias · Crear").

- **Usar cuando:** Listas, tablas o búsquedas sin resultados; primera vez que se usa una sección.
- **Evitar cuando:** Errores de carga: usa Alert variant="danger".

#### EmptyState

Estado vacío: lo que se muestra cuando una lista o búsqueda no tiene resultados.

```tsx
import { EmptyState } from "@rubenpazch/ui";
```

| Prop              | Tipo           | Req. | Por defecto | Descripción                                                             |
| ----------------- | -------------- | ---- | ----------- | ----------------------------------------------------------------------- |
| `title`           | `ReactNode`    | sí   |             | Título: "No hay convocatorias".                                         |
| `action`          | `ReactNode`    |      |             | Acción principal: normalmente un Button "Crear…".                       |
| `className`       | `string`       |      |             | Clase extra.                                                            |
| `description`     | `ReactNode`    |      |             | Explicación o siguiente paso.                                           |
| `icon`            | `ReactNode`    |      |             | Icono o ilustración (por defecto una bandeja vacía). `false` lo oculta. |
| `secondaryAction` | `ReactNode`    |      |             | Acción secundaria (enlace o botón de texto).                            |
| `size`            | `"sm" \| "md"` |      | `md`        | sm para dentro de tablas o tarjetas; md (por defecto) para una página.  |

### @rubenpazch/info-tip

Icono ⓘ o ⚠ junto a un campo o título que muestra su explicación en un tooltip al pasar el mouse o enfocarlo; el texto es su nombre accesible.

- **Usar cuando:** Explicar qué significa un campo o qué le falta sin agregar líneas bajo cada control, sobre todo en filas compactas.
- **Evitar cuando:** Si la ayuda debe leerse siempre usa el hint del campo; para un error que impide guardar, el error del campo o un Alert.

#### InfoTip

Icono junto a un campo o un título que dice, al pasar el mouse o al enfocarlo, qué significa
(ⓘ) o qué le falta (⚠): la explicación no ocupa líneas bajo cada control. Se alcanza con Tab y
su texto es su nombre accesible.

```tsx
import { InfoTip } from "@rubenpazch/ui";
```

| Prop        | Tipo                                     | Req. | Por defecto | Descripción                                                                                        |
| ----------- | ---------------------------------------- | ---- | ----------- | -------------------------------------------------------------------------------------------------- |
| `text`      | `string`                                 | sí   |             | Lo que se explica. Es también el nombre accesible del icono.                                       |
| `className` | `string`                                 |      |             | Clase extra para márgenes o posición.                                                              |
| `placement` | `"top" \| "bottom" \| "left" \| "right"` |      | `top`       | Posición del tooltip: top (por defecto), bottom, left o right.                                     |
| `tone`      | `"info" \| "warning"`                    |      | `info`      | info (ⓘ, qué significa el campo) o warning (⚠, qué le falta o no cuadra, en color de advertencia). |

### @rubenpazch/loading-spinner

Indicador de carga circular con tamaños y colores.

- **Usar cuando:** Esperas cortas dentro de un botón, tarjeta o sección.
- **Evitar cuando:** Bloquear toda la pantalla: usa OverlayLoader.

#### LoadingSpinner

Indicador de carga (spinner, puntos, pulso o anillo) con mensaje opcional. Centrado por
defecto; con `inline` va dentro de un botón o de un texto.

```tsx
import { LoadingSpinner } from "@rubenpazch/ui";
```

| Prop        | Tipo                                       | Req. | Por defecto | Descripción                                                                                                                                                              |
| ----------- | ------------------------------------------ | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `className` | `string`                                   |      | ``          |                                                                                                                                                                          |
| `color`     | `"primary" \| "gray" \| "white" \| "blue"` |      | `primary`   | primary (por defecto): color de la marca (--lb-color-primary). gray: neutro. white: sobre fondos de color. "blue" es el nombre antiguo de "primary" (sigue funcionando). |
| `inline`    | `boolean`                                  |      | `false`     | Sin centrado ni márgenes, para usarlo en línea (dentro de un botón o un campo).                                                                                          |
| `message`   | `string`                                   |      |             | Texto bajo el indicador ("Cargando pacientes…").                                                                                                                         |
| `size`      | `"sm" \| "md" \| "lg"`                     |      | `md`        | Tamaño: sm, md (por defecto) o lg.                                                                                                                                       |
| `variant`   | `"spinner" \| "dots" \| "pulse" \| "ring"` |      | `spinner`   | Forma: spinner (círculo, por defecto), dots (tres puntos), pulse (círculo que late) o ring (anillo).                                                                     |

### @rubenpazch/modal

Ventana modal accesible: portal, foco retenido, Escape y clic fuera para cerrar, bloqueo del scroll, título y descripción anunciados.

- **Usar cuando:** Formularios cortos o detalles que requieren atención sin cambiar de página (editar un registro, ver un detalle).
- **Evitar cuando:** Confirmar una acción: usa ConfirmationDialog. Formularios largos o navegación lateral: usa Drawer.

#### Modal

Ventana modal accesible: se monta en un portal, retiene el foco, bloquea el scroll de la
página y se cierra con Escape. Para confirmar acciones usa ConfirmationDialog.

```tsx
import { Modal } from "@rubenpazch/ui";
```

| Prop                  | Tipo                                     | Req. | Por defecto | Descripción                                                                                                                                 |
| --------------------- | ---------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `onClose`             | `() => void`                             | sí   |             | Se llama al pedir cierre: botón ×, Escape o clic en el fondo.                                                                               |
| `open`                | `boolean`                                | sí   |             | Si el modal está abierto.                                                                                                                   |
| `children`            | `ReactNode`                              |      |             | Contenido del modal.                                                                                                                        |
| `className`           | `string`                                 |      |             | Clase extra para la caja del modal.                                                                                                         |
| `closeLabel`          | `string`                                 |      |             | Texto accesible del botón ×. @deprecated Usa `labels.close`.                                                                                |
| `closeOnEscape`       | `boolean`                                |      | `true`      | Cerrar con Escape (por defecto sí).                                                                                                         |
| `closeOnOverlayClick` | `boolean`                                |      | `true`      | Cerrar al hacer clic en el fondo (por defecto sí).                                                                                          |
| `description`         | `ReactNode`                              |      |             | Texto bajo el título (se anuncia como descripción).                                                                                         |
| `footer`              | `ReactNode`                              |      |             | Pie: normalmente los botones de acción.                                                                                                     |
| `labels`              | `Partial<{ close: string; }>`            |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`. |
| `role`                | `"dialog" \| "alertdialog"`              |      | `dialog`    | Rol del diálogo: `alertdialog` para confirmaciones que exigen respuesta.                                                                    |
| `showCloseButton`     | `boolean`                                |      | `true`      | Mostrar el botón × (por defecto sí).                                                                                                        |
| `size`                | `"sm" \| "md" \| "lg" \| "xl" \| "full"` |      | `md`        | Ancho máximo: sm (400px), md (520px, por defecto), lg (720px), xl (960px) o full.                                                           |
| `title`               | `ReactNode`                              |      |             | Título (se anuncia como nombre del diálogo).                                                                                                |

**Tipos de `@rubenpazch/modal`**

- `ModalSize` = `"sm" | "md" | "lg" | "xl" | "full"`

### @rubenpazch/overlay-loader

OverlayLoader (pantalla completa, controlado por visible) e InlineLoader (dentro de un contenedor).

- **Usar cuando:** Carga inicial de la app, inicio/cierre de sesión u operaciones que bloquean la pantalla.
- **Evitar cuando:** Esperas pequeñas dentro de un elemento: usa LoadingSpinner.

#### OverlayLoader

Carga a pantalla completa. La app decide cuándo está abierta (`open`) y qué dice
(`message`), así sirve para arrancar, entrar o salir. No guarda estado: aparece y desaparece
solo con CSS.

```tsx
import { OverlayLoader } from "@rubenpazch/ui";
```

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

#### InlineLoader

Carga dentro de una zona, sin bloquear el resto. A diferencia de `OverlayLoader`, se queda
en su contenedor (p. ej. donde va un microfrontend mientras carga) y el menú se puede seguir
usando.

```tsx
import { InlineLoader } from "@rubenpazch/ui";
```

| Prop           | Tipo                                 | Req. | Por defecto | Descripción                                                                                                                                                                     |
| -------------- | ------------------------------------ | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `className`    | `string`                             |      |             | Clase extra para el elemento raíz.                                                                                                                                              |
| `fill`         | `boolean`                            |      | `false`     | Ocupa todo el ancho y alto del contenedor y centra el contenido, en vez de una tarjeta compacta. Úsalo cuando la carga ocupa una zona entera (p. ej. el contenido de una ruta). |
| `labels`       | `Partial<{ loading: string; }>`      |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`.                                     |
| `message`      | `string`                             |      |             | Qué se está cargando (p. ej. "Cargando módulo…").                                                                                                                               |
| `spinnerLabel` | `string`                             |      |             | Texto accesible del indicador. Por defecto, el mensaje o "Cargando".                                                                                                            |
| `variant`      | `"default" \| "success" \| "danger"` |      | `default`   | Color del indicador.                                                                                                                                                            |

**Tipos de `@rubenpazch/overlay-loader`**

- `OverlayLoaderVariant` = `"default" | "success" | "danger"`
- `InlineLoaderVariant` = `"default" | "success" | "danger"`

### @rubenpazch/progress-bar

Barra de progreso (role="progressbar") con etiqueta y porcentaje, determinada o indeterminada.

- **Usar cuando:** Subidas de archivos, importaciones, avance de un proceso o de una meta (presupuesto usado).
- **Evitar cuando:** Pasos con nombre: usa Stepper. Esperas sin avance medible y cortas: usa LoadingSpinner.

#### ProgressBar

Barra de progreso accesible (role="progressbar"), determinada o indeterminada.

```tsx
import { ProgressBar } from "@rubenpazch/ui";
```

| Prop        | Tipo                                              | Req. | Por defecto | Descripción                                                             |
| ----------- | ------------------------------------------------- | ---- | ----------- | ----------------------------------------------------------------------- |
| `className` | `string`                                          |      |             | Clase extra.                                                            |
| `color`     | `"primary" \| "success" \| "warning" \| "danger"` |      | `primary`   | primary (por defecto), success, warning o danger.                       |
| `label`     | `string`                                          |      |             | Etiqueta visible: "Subiendo archivos". También es el nombre accesible.  |
| `max`       | `number`                                          |      | `100`       | Máximo (por defecto 100).                                               |
| `showValue` | `boolean`                                         |      | `false`     | Muestra el porcentaje a la derecha de la etiqueta.                      |
| `size`      | `"sm" \| "md" \| "lg"`                            |      | `md`        | sm (4px), md (8px, por defecto) o lg (12px).                            |
| `value`     | `number`                                          |      |             | Valor actual (0 a max). Sin valor = indeterminado (animación continua). |
| `valueText` | `string`                                          |      |             | Texto del valor (por defecto "45 %").                                   |

### @rubenpazch/skeleton

Marcador de carga (texto, bloque o círculo) con la forma del contenido; respeta reducir movimiento.

- **Usar cuando:** Mientras cargan tarjetas, filas o perfiles, para que la página no salte al llegar los datos.
- **Evitar cuando:** Operaciones que bloquean la pantalla: usa OverlayLoader. Esperas dentro de un botón: usa LoadingSpinner.

#### Skeleton

Marcador de carga con la forma del contenido. Es decorativo (aria-hidden): anuncia la carga
en el contenedor con aria-busy o un texto oculto.

```tsx
import { Skeleton } from "@rubenpazch/ui";
```

| Prop        | Tipo                           | Req. | Por defecto | Descripción                                                                          |
| ----------- | ------------------------------ | ---- | ----------- | ------------------------------------------------------------------------------------ |
| `className` | `string`                       |      |             | Clase extra.                                                                         |
| `height`    | `string \| number`             |      |             | Alto (número = px o valor CSS). Por defecto según la variante.                       |
| `lines`     | `number`                       |      | `1`         | Con variant="text": cuántas líneas (la última más corta).                            |
| `variant`   | `"text" \| "rect" \| "circle"` |      | `text`      | text (línea de texto, por defecto), rect (bloque) o circle (avatar).                 |
| `width`     | `string \| number`             |      |             | Ancho (número = px o cualquier valor CSS). Por defecto 100% (circle: igual al alto). |

### @rubenpazch/toast

Notificaciones temporales (Toast) y avisos fijos (ToastBanner) con tipos y acciones.

- **Usar cuando:** Confirmar que algo se guardó o avisar un error sin interrumpir.
- **Evitar cuando:** Pedir una decisión: usa ConfirmationDialog.

#### ToastBanner

Pila de avisos pasajeros que la app controla (`toasts` + `onClose`). En la mayoría de las
apps es más simple `ToastProvider` con `useToast()`, que maneja la lista por ti.

```tsx
import { ToastBanner } from "@rubenpazch/ui";
```

| Prop             | Tipo                          | Req. | Por defecto | Descripción                                                                                                                                 |
| ---------------- | ----------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `onClose`        | `(id: string) => void`        | sí   |             | Recibe el `id` del aviso cerrado (por el botón × o al vencer `duration`); quítalo de `toasts`.                                              |
| `toasts`         | `ToastItem[]`                 | sí   |             | Avisos visibles `{ id, type, title?, message, duration?, action? }`; con `duration` (ms) se cierran solos.                                  |
| `className`      | `string`                      |      |             |                                                                                                                                             |
| `closeAriaLabel` | `string`                      |      |             | @deprecated Usa `labels.close` (o `UiLocaleProvider`).                                                                                      |
| `labels`         | `Partial<{ close: string; }>` |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`. |

#### ToastProvider

Mensajes del servidor dentro de la app (usuario con sesión). `AppShell` ya lo incluye y los
muestra como una franja sobre su cabecera; úsalo directamente solo en un layout propio.

En pantallas públicas (login, registro, recuperación) NO se usa: ahí el mensaje va junto al
formulario. Por eso `useToast()` falla fuera de un proveedor.

```tsx
import { ToastProvider } from "@rubenpazch/ui";
```

| Prop             | Tipo                          | Req. | Por defecto | Descripción                                                                                                                                                                                                                      |
| ---------------- | ----------------------------- | ---- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `closeAriaLabel` | `string`                      |      |             | Texto accesible del botón ×. @deprecated Usa `labels.close`.                                                                                                                                                                     |
| `labels`         | `Partial<{ close: string; }>` |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`.                                                                                      |
| `offsetTop`      | `string`                      |      |             | Distancia desde arriba en modo `floating`.                                                                                                                                                                                       |
| `placement`      | `"floating" \| "inline"`      |      | `floating`  | `floating` (por defecto): flotan arriba a la derecha. `inline`: no se pintan aquí; el layout pone `<ToastRegion />` en su sitio (AppShell lo hace como una franja sobre su cabecera, sin tapar el menú ni empujar el contenido). |

#### ToastRegion

Pinta los toasts de un `ToastProvider placement="inline"` en el lugar del layout donde se ponga.

```tsx
import { ToastRegion } from "@rubenpazch/ui";
```

| Prop        | Tipo               | Req. | Por defecto | Descripción                                                                                                                                                                                                                                                                             |
| ----------- | ------------------ | ---- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `className` | `string`           |      |             |                                                                                                                                                                                                                                                                                         |
| `variant`   | `"flow" \| "band"` |      | `flow`      | `flow` (por defecto): en el flujo del layout, donde se ponga. `band`: una franja de borde a borde arriba de todo (cabecera, paneles y diálogos) que no empuja el contenido. Es la de AppShell. Fuera de él, `--lb-page-left` le dice dónde empieza el contenido, para no tapar el menú. |

**Otras exportaciones de `@rubenpazch/toast`**

- `useToast(): ToastApi`: `const toast = useToast(); toast.exito("Guardado"); toast.error(err.message);` Solo dentro de la app (AppShell o ToastProvider). En el login usa un mensaje en el formulario.

**Tipos de `@rubenpazch/toast`**

- `ToastAction`: Botón dentro de un aviso ("Deshacer").
  - `label: string`
  - `onClick: () => void` — Al pulsar el botón.
- `ToastItem`: Un aviso de `ToastBanner`.
  - `id: string`
  - `type: ToastType` — Tipo: define el color y el icono.
  - `title?: string` — Título en negrita.
  - `message: string` — Texto del aviso.
  - `duration?: number` — Milisegundos antes de cerrarse solo; sin valor, se queda hasta que lo cierran.
  - `action?: ToastAction` — Botón de acción.
- `ToastType` = `"success" | "error" | "warning" | "info" | "default"`
- `ToastApi`: Lo que devuelve `useToast()`.
  - `exito: (mensaje: string, opciones?: ToastOptions) => string` — Resultado correcto de una acción ("Usuario guardado").
  - `error: (mensaje: string, opciones?: ToastOptions) => string` — Error devuelto por el servidor o de red.
  - `aviso: (mensaje: string, opciones?: ToastOptions) => string` — Algo salió, pero con un detalle a revisar.
  - `info: (mensaje: string, opciones?: ToastOptions) => string` — Información neutra.
  - `mostrar: ( toast: { type: ToastType; message: string } & ToastOptions, ) => string` — Forma general; devuelve el id del toast.
  - `cerrar: (id: string) => void` — Cierra un toast por id.
- `ToastOptions`: Opciones de cada aviso de `useToast()`.
  - `title?: string` — Título opcional en negrita.
  - `duration?: number` — Milisegundos hasta cerrarse solo (0 = no se cierra solo). Por defecto según el tipo.
  - `action?: ToastAction` — Botón de acción (p. ej. "Deshacer").

## Presentación de datos

### @rubenpazch/avatar

Avatar de persona (imagen, iniciales o icono) y AvatarGroup para varios.

- **Usar cuando:** Mostrar quién es un usuario, autor o responsable.
- **Evitar cuando:** Logos o imágenes de contenido: usa <img>.

#### Avatar

Foto o iniciales de una persona. Si no hay `src` o la imagen falla, muestra `children`,
luego las iniciales de `alt` y, al final, un icono genérico.

```tsx
import { Avatar } from "@rubenpazch/ui";
```

| Prop        | Tipo                                        | Req. | Por defecto | Descripción                                                       |
| ----------- | ------------------------------------------- | ---- | ----------- | ----------------------------------------------------------------- |
| `alt`       | `string`                                    |      | ``          | Texto alternativo de la imagen.                                   |
| `children`  | `ReactNode`                                 |      |             | Texto, icono o contenido que se ve si no hay imagen.              |
| `component` | `ElementType<any, keyof IntrinsicElements>` |      | `div`       | Elemento o componente raíz, en vez de `div`.                      |
| `loading`   | `"eager" \| "lazy"`                         |      |             | Image loading strategy                                            |
| `onError`   | `ReactEventHandler<HTMLImageElement>`       |      |             | Se llama si la imagen no carga.                                   |
| `onLoad`    | `ReactEventHandler<HTMLImageElement>`       |      |             | Se llama cuando la imagen termina de cargar.                      |
| `size`      | `"xs" \| "sm" \| "md" \| "lg" \| "xl"`      |      | `md`        | Tamaño del avatar.                                                |
| `sizes`     | `string`                                    |      |             | Atributo `sizes` de la imagen (qué ancho ocupa en cada pantalla). |
| `src`       | `string`                                    |      |             | Image source URL                                                  |
| `srcSet`    | `string`                                    |      |             | Atributo `srcset` de la imagen, para pantallas distintas.         |
| `variant`   | `"circular" \| "rounded" \| "square"`       |      | `circular`  | Forma del avatar.                                                 |

#### AvatarGroup

Fila de Avatar superpuestos. Con `max` muestra solo los primeros y un "+N" con el resto
(o lo que devuelva `renderSurplus`).

```tsx
import { AvatarGroup } from "@rubenpazch/ui";
```

| Prop            | Tipo                             | Req. | Por defecto | Descripción                                                     |
| --------------- | -------------------------------- | ---- | ----------- | --------------------------------------------------------------- |
| `children`      | `ReactNode`                      | sí   |             | Los avatares del grupo.                                         |
| `max`           | `number`                         |      |             | Cuántos avatares se ven antes de mostrar +X.                    |
| `renderSurplus` | `(surplus: number) => ReactNode` |      |             | Dibuja a tu manera el contador de los que no se ven.            |
| `spacing`       | `number \| "small" \| "medium"`  |      | `medium`    | Spacing between avatars                                         |
| `total`         | `number`                         |      |             | Total de avatares, si hay más de los que se pasan (para el +X). |

**Tipos de `@rubenpazch/avatar`**

- `AvatarSize` = `"xs" | "sm" | "md" | "lg" | "xl"`
- `AvatarVariant` = `"circular" | "rounded" | "square"`
- `AvatarGroupSpacing` = `"small" | "medium" | number`

### @rubenpazch/badge

Insignia de estado o categoría (Pagado, Vencido, Borrador) con colores semánticos, variantes soft/solid/outline y punto.

- **Usar cuando:** Mostrar el estado de un registro en tablas, tarjetas o detalles; contadores pequeños.
- **Evitar cuando:** Algo que se puede quitar o filtrar: usa Chip.

#### Badge

Insignia de estado o categoría: "Pagado", "Vencido", "Borrador", "3 nuevos".

```tsx
import { Badge } from "@rubenpazch/ui";
```

| Prop         | Tipo                                                                                                       | Req. | Por defecto | Descripción                                                                           |
| ------------ | ---------------------------------------------------------------------------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------- |
| `children`   | `ReactNode`                                                                                                | sí   |             | Texto del badge.                                                                      |
| `aria-label` | `string`                                                                                                   |      |             | Texto para lectores de pantalla si el visible no basta (p. ej. "Estado: vencido").    |
| `className`  | `string`                                                                                                   |      |             | Clase extra.                                                                          |
| `color`      | `"neutral" \| "primary" \| "success" \| "warning" \| "danger" \| "info" \| "violet" \| "orange" \| "pink"` |      | `neutral`   | Color según el significado: success (pagado), warning (por vencer), danger (vencido)… |
| `dot`        | `boolean`                                                                                                  |      | `false`     | Muestra un punto de color antes del texto.                                            |
| `size`       | `"sm" \| "md"`                                                                                             |      | `sm`        | sm (por defecto) o md.                                                                |
| `variant`    | `"soft" \| "solid" \| "outline"`                                                                           |      | `soft`      | soft (fondo suave, por defecto), solid o outline.                                     |

**Tipos de `@rubenpazch/badge`**

- `BadgeColor` = `"neutral" | "primary" | "success" | "warning" | "danger" | "info" | "violet" | "orange" | "pink"`
- `BadgeVariant` = `"soft" | "solid" | "outline"`

### @rubenpazch/card

Tarjeta (outlined o elevated) con CardHeader (título, subtítulo, acciones), CardBody y CardFooter; puede ser clicable.

- **Usar cuando:** Agrupar la información de un registro o una sección del panel: resúmenes, KPIs, fichas.
- **Evitar cuando:** Listas largas de registros comparables: usa DataTable.

#### Card

Contenedor con borde o sombra para agrupar información. Usa CardHeader, CardBody y CardFooter.

```tsx
import { Card } from "@rubenpazch/ui";
```

| Prop       | Tipo                                      | Req. | Por defecto | Descripción                                                                                                                                                         |
| ---------- | ----------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `as`       | `"div" \| "section" \| "article" \| "li"` |      | `div`       | Etiqueta HTML: div (por defecto), section, article o li.                                                                                                            |
| `onClick`  | `MouseEventHandler<HTMLElement>`          |      |             | Si se pasa, la tarjeta es clicable (sombra al pasar y foco con teclado).                                                                                            |
| `overflow` | `"hidden" \| "visible"`                   |      | `hidden`    | hidden (por defecto) recorta el contenido en las esquinas redondeadas; visible deja salir lo que se despliega dentro (calendario de un DateInput, tooltips, menús). |
| `padding`  | `"none" \| "sm" \| "md" \| "lg"`          |      | `none`      | Relleno interno cuando no se usan CardHeader/CardBody: none, sm, md (por defecto) o lg.                                                                             |
| `variant`  | `"outlined" \| "elevated"`                |      | `outlined`  | outlined (borde, por defecto) o elevated (sombra).                                                                                                                  |

#### CardHeader

Cabecera de Card con título, subtítulo y acciones.

```tsx
import { CardHeader } from "@rubenpazch/ui";
```

| Prop       | Tipo        | Req. | Por defecto | Descripción                            |
| ---------- | ----------- | ---- | ----------- | -------------------------------------- |
| `actions`  | `ReactNode` |      |             | Acciones a la derecha (botones, menú). |
| `subtitle` | `ReactNode` |      |             | Texto secundario bajo el título.       |
| `title`    | `ReactNode` |      |             | Título de la tarjeta.                  |

#### CardBody

Cuerpo de Card.

```tsx
import { CardBody } from "@rubenpazch/ui";
```

_Sin props documentadas._

#### CardFooter

Pie de Card (botones o totales).

```tsx
import { CardFooter } from "@rubenpazch/ui";
```

_Sin props documentadas._

### @rubenpazch/chip

Chip/etiqueta con variantes, icono y acción de borrar.

- **Usar cuando:** Estados, etiquetas, filtros activos o valores seleccionados que se pueden quitar.
- **Evitar cuando:** Acciones principales: usa Button.

#### Chip

Etiqueta compacta: un estado, un filtro o un valor elegido. Puede ser clicable (`clickable`,
`selected` para alternar) y eliminable (`onDelete` muestra el botón ×).

```tsx
import { Chip } from "@rubenpazch/ui";
```

| Prop              | Tipo                                                                    | Req. | Por defecto | Descripción                                                                                                                                 |
| ----------------- | ----------------------------------------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `avatar`          | `ReactNode`                                                             |      |             | Avatar u otro elemento al inicio.                                                                                                           |
| `clickable`       | `boolean`                                                               |      | `false`     | El chip se puede pulsar, como un botón.                                                                                                     |
| `color`           | `"default" \| "primary" \| "success" \| "warning" \| "error" \| "info"` |      | `default`   | Color del chip.                                                                                                                             |
| `component`       | `ElementType<any, keyof IntrinsicElements>`                             |      |             | Elemento o componente raíz.                                                                                                                 |
| `deleteAriaLabel` | `string`                                                                |      |             | Texto accesible del botón de quitar. @deprecated Usa `labels.delete`.                                                                       |
| `deleteIcon`      | `ReactNode`                                                             |      |             | Custom delete icon element                                                                                                                  |
| `disabled`        | `boolean`                                                               |      | `false`     | Disabled state                                                                                                                              |
| `icon`            | `ReactNode`                                                             |      |             | Icono antes del texto.                                                                                                                      |
| `label`           | `ReactNode`                                                             |      |             | Contenido del chip.                                                                                                                         |
| `labels`          | `Partial<{ delete: string; }>`                                          |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`. |
| `onDelete`        | `(event: MouseEvent<HTMLButtonElement, MouseEvent>) => void`            |      |             | Se llama al pulsar el botón de quitar; si se pasa, el botón aparece.                                                                        |
| `selected`        | `boolean`                                                               |      | `false`     | Marca el chip como elegido.                                                                                                                 |
| `size`            | `"sm" \| "md"`                                                          |      | `md`        | Chip size                                                                                                                                   |
| `variant`         | `"filled" \| "outlined" \| "soft"`                                      |      | `filled`    | Aspecto: relleno, borde o tono suave.                                                                                                       |

**Tipos de `@rubenpazch/chip`**

- `ChipVariant` = `"filled" | "outlined" | "soft"`
- `ChipColor` = `"default" | "primary" | "success" | "warning" | "error" | "info"`
- `ChipSize` = `"sm" | "md"`

### @rubenpazch/code-parts

Código (de producto, de reserva, de serie) como etiqueta monoespaciada con cada parte en su color: se lee y se copia entero.

- **Usar cuando:** Códigos compuestos cuyas partes significan algo (duración, día, año) y conviene distinguirlas de un vistazo; con un Tooltip que explique las partes.
- **Evitar cuando:** Para un estado o una categoría usa Badge o Chip; para un código sin partes, texto monoespaciado.

#### CodeParts

Un código mostrado como etiqueta, con cada parte en su color (PE-10DAFFPEW-27): se lee y se
copia como el código mismo, y un lector de pantalla lo lee entero. Acepta ref y eventos, así que
puede ir dentro de un Tooltip que explique sus partes.

```tsx
import { CodeParts } from "@rubenpazch/ui";
```

| Prop    | Tipo         | Req. | Por defecto | Descripción                                                    |
| ------- | ------------ | ---- | ----------- | -------------------------------------------------------------- |
| `parts` | `CodePart[]` | sí   |             | Partes del código, en orden: juntas forman el código completo. |

**Tipos de `@rubenpazch/code-parts`**

- `CodePart`: Una parte del código: su texto y su color.
  - `text: string` — Texto de la parte, tal como va en el código (con sus guiones).
  - `tone: CodePartTone` — Color de la parte: uno por tipo de parte (serie, duración, día…).
- `CodePartTone` = `"red" | "violet" | "emerald" | "blue" | "amber" | "indigo" | "plain" | "muted"`: El aspecto de cada tipo de parte de un código; colores de los tokens `--lb-color-*`.

### @rubenpazch/collapsible

Sección plegable con título: deja lo opcional oculto para acortar formularios y páginas.

- **Usar cuando:** Campos opcionales o avanzados de un formulario ("Más opciones"), detalles que no todos necesitan ver.
- **Evitar cuando:** Secciones del mismo nivel entre las que se elige una: usa Tabs. Información que no debe ocultarse: muéstrala directamente.

#### Collapsible

Sección plegable (`<details>`): deja lo opcional oculto para que un formulario o una página
sean cortos en el celular. Funciona sin JavaScript y con teclado.

```tsx
import { Collapsible } from "@rubenpazch/ui";
```

| Prop           | Tipo                      | Req. | Por defecto | Descripción                                                         |
| -------------- | ------------------------- | ---- | ----------- | ------------------------------------------------------------------- |
| `children`     | `ReactNode`               | sí   |             | Contenido plegable.                                                 |
| `title`        | `ReactNode`               | sí   |             | Texto del encabezado que abre y cierra la sección ("Más opciones"). |
| `className`    | `string`                  |      |             | Clase extra para márgenes o posición.                               |
| `defaultOpen`  | `boolean`                 |      | `false`     | Abierta al montar (por defecto cerrada).                            |
| `onOpenChange` | `(open: boolean) => void` |      |             | Se llama al abrir o cerrar.                                         |

### @rubenpazch/description-list

Pares etiqueta/valor en columnas: resumen de un registro (datos de un trámite, de un cliente, de un pago).

- **Usar cuando:** Mostrar varios datos de solo lectura de un registro, con etiquetas.
- **Evitar cuando:** Datos tabulares de muchos registros: usa DataTable. Una sola fila con icono: usa InfoRow.

#### DescriptionList

Pares etiqueta/valor de solo lectura (`<dl>`): resumen de un registro.

```tsx
import { DescriptionList } from "@rubenpazch/ui";
```

| Prop         | Tipo                          | Req. | Por defecto | Descripción                                                                                                                                 |
| ------------ | ----------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `items`      | `DescriptionItem[]`           | sí   |             | Pares etiqueta/valor: `{ label, value?, highlight?, fullWidth? }`.                                                                          |
| `className`  | `string`                      |      |             |                                                                                                                                             |
| `columns`    | `1 \| 2 \| 3`                 |      | `2`         | Columnas en pantallas anchas (en móvil siempre 1). Por defecto 2.                                                                           |
| `emptyText`  | `ReactNode`                   |      |             | Texto si no hay ningún dato.                                                                                                                |
| `emptyValue` | `ReactNode`                   |      | `—`         | Qué mostrar si un valor está vacío.                                                                                                         |
| `footnote`   | `ReactNode`                   |      |             | Nota al pie (fuente de los datos, aclaraciones).                                                                                            |
| `labels`     | `Partial<{ empty: string; }>` |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`. |
| `title`      | `ReactNode`                   |      |             | Título opcional sobre la lista.                                                                                                             |

**Tipos de `@rubenpazch/description-list`**

- `DescriptionItem`: Un par etiqueta–valor de `DescriptionList`.
  - `label: React.ReactNode` — Etiqueta: "Remitente", "Fecha de ingreso".
  - `value?: React.ReactNode` — Valor. Vacío (null, undefined o "") muestra `emptyValue`.
  - `highlight?: boolean` — Resalta el valor (p. ej. un dato importante o inferido).
  - `fullWidth?: boolean` — Ocupa toda la fila (textos largos: asunto, observaciones).

### @rubenpazch/image-viewer

Visor de imágenes a pantalla completa con zoom (botones, rueda, pellizco, doble toque), arrastre y paso entre imágenes por flechas, teclado o deslizando.

- **Usar cuando:** Ver fotos o documentos escaneados en grande: galerías de un registro, adjuntos, fotos tomadas con la cámara.
- **Evitar cuando:** Una miniatura o vista previa dentro de la página: usa <img> o ImageUpload. PDF: ábrelo en una pestaña o con el visor del navegador.

#### ImageViewer

Visor de imágenes a pantalla completa con zoom, para mouse y pantalla táctil:
botones (+, −, 100 %), rueda del mouse, pellizco con dos dedos, doble clic o
doble toque, arrastrar para moverse cuando está ampliada y deslizar para
cambiar de imagen. Teclado: ← → cambian de imagen, + − hacen zoom, 0
restablece y Escape cierra (sin llegar a lo que está debajo, como un Drawer).

```tsx
import { ImageViewer } from "@rubenpazch/ui";
```

| Prop             | Tipo                                              | Req. | Por defecto | Descripción                                                      |
| ---------------- | ------------------------------------------------- | ---- | ----------- | ---------------------------------------------------------------- |
| `images`         | `ImageViewerItem[]`                               | sí   |             | Imágenes que se pueden recorrer.                                 |
| `onClose`        | `() => void`                                      | sí   |             | Cierra el visor (botón, Escape).                                 |
| `index`          | `number`                                          |      |             | Imagen visible (controlado). Úsalo junto con `onIndexChange`.    |
| `initialIndex`   | `number`                                          |      | `0`         | Imagen con la que abre (no controlado).                          |
| `labels`         | `Partial<ImageViewerLabels>`                      |      |             | Textos de la interfaz; por defecto en español.                   |
| `onDownload`     | `(image: ImageViewerItem, index: number) => void` |      |             | Muestra "Descargar" y recibe la imagen visible.                  |
| `onIndexChange`  | `(index: number) => void`                         |      |             | Se llama al cambiar de imagen (flechas, teclado o deslizar).     |
| `onOpenInNewTab` | `(image: ImageViewerItem, index: number) => void` |      |             | Muestra "Abrir en una pestaña nueva" (solo en pantallas anchas). |

**Otras exportaciones de `@rubenpazch/image-viewer`**

- `DEFAULT_IMAGE_VIEWER_LABELS`: Textos en castellano (los del diccionario `es`). Con `UiLocaleProvider` cambian solos.

**Tipos de `@rubenpazch/image-viewer`**

- `ImageViewerItem`: Una imagen de `ImageViewer`.
  - `id?: string | number` — Identificador estable (clave de React). Si falta, se usa la posición.
  - `src?: string` — URL de la imagen. Si todavía no está (p. ej. se pide con la sesión y se convierte en `blob:`), se muestra "Cargando…" hasta que llegue.
  - `caption: string` — Texto de la imagen: título en la barra y texto alternativo.
  - `status?: "loading" | "error"` — `"error"` muestra el aviso de que no se pudo cargar.
- `ImageViewerLabels`: Textos de `ImageViewer`. Claves: `title`, `counter`, `close`, `download`, `openInNewTab`, `zoomIn`, `zoomOut`, `reset`, `previous`, `next`, `loading`, `loadFailed`, `hintTouch`, `hintMouse`.

### @rubenpazch/info-row

Fila de dato con icono, etiqueta y valor (variantes de color, tamaños, acción opcional).

- **Usar cuando:** Vistas de detalle de un registro (contacto, dirección, datos del documento).
- **Evitar cuando:** Tablas con muchas filas comparables.

#### InfoRow

Fila de dato con icono, etiqueta y valor, para vistas de detalle (ficha de un paciente,
de un pedido). Con `action` muestra un enlace o botón a la derecha.

```tsx
import { InfoRow } from "@rubenpazch/ui";
```

| Prop                     | Tipo                                                                                    | Req. | Por defecto | Descripción                                                                                                                                                                 |
| ------------------------ | --------------------------------------------------------------------------------------- | ---- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `icon`                   | `ReactNode`                                                                             | sí   |             | Icono del dato (de @rubenpazch /icons).                                                                                                                                     |
| `label`                  | `string`                                                                                | sí   |             |                                                                                                                                                                             |
| `value`                  | `string`                                                                                | sí   |             | Valor que se muestra.                                                                                                                                                       |
| `action`                 | `ReactNode`                                                                             |      |             | Elemento accionable a la derecha: enlace, Button o IconButton.                                                                                                              |
| `className`              | `string`                                                                                |      | ``          |                                                                                                                                                                             |
| `compactVerticalPadding` | `boolean`                                                                               |      | `false`     | Reduce el relleno vertical y conserva el horizontal (filas densas). En `layout="horizontal"` se aplica siempre.                                                             |
| `hideIcon`               | `boolean`                                                                               |      | `false`     | Oculta el icono (p. ej. en pantallas chicas).                                                                                                                               |
| `hideLabel`              | `boolean`                                                                               |      | `false`     | Oculta la etiqueta y deja solo el valor (p. ej. en celular).                                                                                                                |
| `layout`                 | `"vertical" \| "horizontal" \| "inline" \| "compact"`                                   |      | `vertical`  | Disposición: vertical (icono y texto apilados, por defecto), horizontal (todo en una línea), inline (una línea con poco espacio) o compact (mínimo espacio, listas densas). |
| `size`                   | `"xs" \| "sm" \| "md" \| "lg" \| "responsive"`                                          |      | `md`        | Tamaño: xs, sm, md (por defecto), lg o responsive (chico en celular, md desde 768 px).                                                                                      |
| `variant`                | `"default" \| "blue" \| "yellow" \| "purple" \| "green" \| "red" \| "indigo" \| "gray"` |      | `default`   | Color de fondo: default (sin fondo), blue, yellow, purple, green, red, indigo o gray. En óptica: blue = visión lejana, yellow = cercana, purple = ambas.                    |

### @rubenpazch/list

Lista vertical de filas (icono, título, detalle y estado a la derecha), clicables o enlaces.

- **Usar cuando:** Listados cortos o en el celular: partidos, socios, registros de un catálogo, resultados de una búsqueda.
- **Evitar cuando:** Datos con varias columnas para comparar u ordenar: usa DataTable. Pares etiqueta/valor de un registro: usa DescriptionList.

#### List

Lista vertical de filas con separadores (`<ul>`): partidos, socios, registros de un catálogo.
Cada fila es un `ListItem`.

```tsx
import { List } from "@rubenpazch/ui";
```

| Prop         | Tipo                    | Req. | Por defecto | Descripción                                                                            |
| ------------ | ----------------------- | ---- | ----------- | -------------------------------------------------------------------------------------- |
| `children`   | `ReactNode`             | sí   |             | Filas: componentes `ListItem`.                                                         |
| `aria-label` | `string`                |      |             | Nombre accesible de la lista ("Próximos partidos").                                    |
| `className`  | `string`                |      |             | Clase extra para márgenes o posición.                                                  |
| `variant`    | `"outlined" \| "plain"` |      | `outlined`  | outlined (tarjeta con borde, por defecto) o plain (sin borde, dentro de otra tarjeta). |

#### ListItem

Fila de una `List`: icono, título y detalle a la izquierda; estado o acciones a la derecha.

```tsx
import { ListItem } from "@rubenpazch/ui";
```

| Prop            | Tipo                                        | Req. | Por defecto | Descripción                                                                                                                   |
| --------------- | ------------------------------------------- | ---- | ----------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `title`         | `ReactNode`                                 | sí   |             | Texto principal de la fila.                                                                                                   |
| `aria-label`    | `string`                                    |      |             | Nombre accesible si el título no basta.                                                                                       |
| `children`      | `ReactNode`                                 |      |             | Contenido extra bajo el detalle (chips, barra de avance).                                                                     |
| `className`     | `string`                                    |      |             | Clase extra.                                                                                                                  |
| `description`   | `ReactNode`                                 |      |             | Detalle bajo el título (fecha, correo, resumen).                                                                              |
| `href`          | `string`                                    |      |             | Hace la fila un enlace.                                                                                                       |
| `leading`       | `ReactNode`                                 |      |             | Icono, avatar o imagen a la izquierda.                                                                                        |
| `linkComponent` | `ElementType<any, keyof IntrinsicElements>` |      | `a`         | Componente de enlace (p. ej. Link de Next.js). Por defecto <a>.                                                               |
| `muted`         | `boolean`                                   |      | `false`     | Atenúa la fila (registro inactivo u oculto).                                                                                  |
| `onClick`       | `() => void`                                |      |             | Hace la fila clicable (botón). Si la fila lleva botones propios, no la hagas clicable: pon un `<li>` propio dentro de `List`. |
| `trailing`      | `ReactNode`                                 |      |             | Contenido a la derecha: estado (Badge), monto, acciones.                                                                      |
| `wrap`          | `boolean`                                   |      | `false`     | Muestra el título completo en varias líneas en vez de recortarlo con "…" (mensajes, descripciones largas).                    |

### @rubenpazch/text

Text (párrafos, rótulos, montos) y Heading (h1…h6) con tamaño, peso, color según su papel (muted, danger, link…), mayúsculas de rótulo, truncado y cortes de línea, solo con props y sin márgenes; VisuallyHidden para texto que solo leen los lectores de pantalla.

- **Usar cuando:** Todo texto de una pantalla que necesite un tamaño, peso o color distinto del heredado: títulos de página y sección, descripciones secundarias, rótulos en mayúsculas, montos con cifras alineadas, textos que se cortan con «…».
- **Evitar cuando:** Para estados o categorías usa Badge; para un par rótulo–valor usa InfoRow o DescriptionList; para avisos usa Alert; para enlaces de navegación usa el Link del router con tono link.

#### Text

Texto con la tipografía de la librería: tamaño, peso, color según su papel y
cortes de línea, sin escribir clases. No agrega márgenes: el espacio entre
bloques lo dan Stack, Inline o Grid.

```tsx
import { Text } from "@rubenpazch/ui";
```

| Prop        | Tipo                                                                                                                                                 | Req. | Por defecto | Descripción                                                                                                            |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---- | ----------- | ---------------------------------------------------------------------------------------------------------------------- |
| `align`     | `"start" \| "center" \| "end"`                                                                                                                       |      |             | Alineación horizontal.                                                                                                 |
| `as`        | `"p" \| "span" \| "div" \| "label" \| "strong" \| "em" \| "small" \| "dt" \| "dd" \| "li" \| "legend" \| "figcaption" \| "time" \| "code" \| "abbr"` |      | `p`         | Etiqueta HTML: `p` (por defecto), `span`, `div`, `label`, `dt`, `dd`…                                                  |
| `caps`      | `boolean`                                                                                                                                            |      |             | Mayúsculas con un poco más de espacio entre letras (rótulos como «ESFERA»).                                            |
| `children`  | `ReactNode`                                                                                                                                          |      |             | Texto.                                                                                                                 |
| `className` | `string`                                                                                                                                             |      |             | Clase extra (para márgenes o posición, no para el estilo del texto).                                                   |
| `dateTime`  | `string`                                                                                                                                             |      |             | Para `as="time"`: fecha en formato de máquina.                                                                         |
| `htmlFor`   | `string`                                                                                                                                             |      |             | Para `as="label"`: id del campo que describe.                                                                          |
| `italic`    | `boolean`                                                                                                                                            |      |             | Cursiva.                                                                                                               |
| `leading`   | `"normal" \| "none" \| "tight" \| "snug" \| "relaxed"`                                                                                               |      |             | Interlineado. Sin valor, el que corresponde al tamaño.                                                                 |
| `lineClamp` | `1 \| 2 \| 3 \| 4`                                                                                                                                   |      |             | Muestra a lo más este número de líneas y corta el resto con «…».                                                       |
| `mono`      | `boolean`                                                                                                                                            |      |             | Letra monoespaciada (códigos, montos alineados).                                                                       |
| `numeric`   | `boolean`                                                                                                                                            |      |             | Cifras del mismo ancho, para columnas de números.                                                                      |
| `ref`       | `null \| (instance: HTMLElement \| null) => void \| (() => VoidOrUndefinedOnly) \| RefObject<HTMLElement \| null>`                                   |      |             | Referencia al elemento del DOM.                                                                                        |
| `size`      | `"sm" \| "md" \| "lg" \| "xl" \| "2xs" \| "xs" \| "2xl" \| "3xl" \| "4xl" \| "5xl" \| Partial<Record<TextBreakpoint, TextSize>>`                     |      |             | Tamaño de letra; acepta valores por punto de quiebre (`{ base: "sm", md: "md" }`). Sin valor hereda el del contenedor. |
| `tone`      | `"inherit" \| "default" \| "muted" \| "primary" \| "link" \| "danger" \| "warning" \| "success" \| "info" \| "violet" \| "indigo" \| "onColor"`      |      | `inherit`   | Color según su papel: `muted` (secundario), `danger`, `link`…                                                          |
| `truncate`  | `boolean`                                                                                                                                            |      |             | Corta con «…» lo que no entra en una línea.                                                                            |
| `weight`    | `"regular" \| "medium" \| "semibold" \| "bold"`                                                                                                      |      |             | Peso de la letra. Sin valor hereda el del contenedor.                                                                  |
| `wrap`      | `"normal" \| "nowrap" \| "break" \| "preLine"`                                                                                                       |      |             | Cómo se cortan las líneas.                                                                                             |

#### Heading

Título de una página, sección o tarjeta (`h1`…`h6`) con la tipografía de la
librería: el tamaño sale del nivel y se puede cambiar con `size`. Sin márgenes.

```tsx
import { Heading } from "@rubenpazch/ui";
```

| Prop        | Tipo                                                                                                                                            | Req. | Por defecto                | Descripción                                                                                                            |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ---- | -------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `align`     | `"start" \| "center" \| "end"`                                                                                                                  |      |                            | Alineación horizontal.                                                                                                 |
| `as`        | `"p" \| "span" \| "div" \| "legend" \| "caption"`                                                                                               |      |                            | Otra etiqueta con el aspecto de título (`div`, `legend`, `p`…), cuando no corresponde un `h*` en el documento.         |
| `caps`      | `boolean`                                                                                                                                       |      |                            | Mayúsculas con un poco más de espacio entre letras (rótulos como «ESFERA»).                                            |
| `children`  | `ReactNode`                                                                                                                                     |      |                            | Texto del título.                                                                                                      |
| `className` | `string`                                                                                                                                        |      |                            | Clase extra (para márgenes o posición, no para el estilo del texto).                                                   |
| `italic`    | `boolean`                                                                                                                                       |      |                            | Cursiva.                                                                                                               |
| `leading`   | `"normal" \| "none" \| "tight" \| "snug" \| "relaxed"`                                                                                          |      |                            | Interlineado. Sin valor, el que corresponde al tamaño.                                                                 |
| `level`     | `1 \| 2 \| 3 \| 4 \| 5 \| 6`                                                                                                                    |      | `2`                        | Nivel del título en el documento (`h1`…`h6`): ordénalos sin saltos. Define también el tamaño por defecto.              |
| `lineClamp` | `1 \| 2 \| 3 \| 4`                                                                                                                              |      |                            | Muestra a lo más este número de líneas y corta el resto con «…».                                                       |
| `mono`      | `boolean`                                                                                                                                       |      |                            | Letra monoespaciada (códigos, montos alineados).                                                                       |
| `numeric`   | `boolean`                                                                                                                                       |      |                            | Cifras del mismo ancho, para columnas de números.                                                                      |
| `ref`       | `null \| (instance: HTMLElement \| null) => void \| (() => VoidOrUndefinedOnly) \| RefObject<HTMLElement \| null>`                              |      |                            | Referencia al elemento del DOM.                                                                                        |
| `size`      | `"sm" \| "md" \| "lg" \| "xl" \| "2xs" \| "xs" \| "2xl" \| "3xl" \| "4xl" \| "5xl" \| Partial<Record<TextBreakpoint, TextSize>>`                |      |                            | Tamaño de letra; acepta valores por punto de quiebre (`{ base: "sm", md: "md" }`). Sin valor hereda el del contenedor. |
| `tone`      | `"inherit" \| "default" \| "muted" \| "primary" \| "link" \| "danger" \| "warning" \| "success" \| "info" \| "violet" \| "indigo" \| "onColor"` |      | `"default" as TextTone`    | Color según su papel: `muted` (secundario), `danger`, `link`…                                                          |
| `truncate`  | `boolean`                                                                                                                                       |      |                            | Corta con «…» lo que no entra en una línea.                                                                            |
| `weight`    | `"regular" \| "medium" \| "semibold" \| "bold"`                                                                                                 |      | `"semibold" as TextWeight` | Peso de la letra. Sin valor hereda el del contenedor.                                                                  |
| `wrap`      | `"normal" \| "nowrap" \| "break" \| "preLine"`                                                                                                  |      |                            | Cómo se cortan las líneas.                                                                                             |

#### VisuallyHidden

Texto que no se ve pero sí leen los lectores de pantalla: el nombre de un
botón que solo tiene icono, un título de sección implícito o un dato que la
pantalla muestra con color.

```tsx
import { VisuallyHidden } from "@rubenpazch/ui";
```

| Prop       | Tipo                                                                    | Req. | Por defecto | Descripción                                                |
| ---------- | ----------------------------------------------------------------------- | ---- | ----------- | ---------------------------------------------------------- |
| `as`       | `"p" \| "span" \| "div" \| "label" \| "legend" \| "h1" \| "h2" \| "h3"` |      | `span`      | Etiqueta HTML: `span` (por defecto), `div`, `h2`, `label`… |
| `children` | `ReactNode`                                                             |      |             | Texto que solo leen los lectores de pantalla.              |
| `htmlFor`  | `string`                                                                |      |             | Para `as="label"`: id del campo que describe.              |

**Tipos de `@rubenpazch/text`**

- `TextStyleProps`: Props de estilo comunes a `Text` y `Heading`.
  - `size?: TextResponsive<TextSize>` — Tamaño de letra; acepta valores por punto de quiebre (`{ base: "sm", md: "md" }`). Sin valor hereda el del contenedor.
  - `weight?: TextWeight` — Peso de la letra. Sin valor hereda el del contenedor.
  - `tone?: TextTone` — Color según su papel: `muted` (secundario), `danger`, `link`…
  - `align?: TextAlign` — Alineación horizontal.
  - `caps?: boolean` — Mayúsculas con un poco más de espacio entre letras (rótulos como «ESFERA»).
  - `truncate?: boolean` — Corta con «…» lo que no entra en una línea.
  - `lineClamp?: 1 | 2 | 3 | 4` — Muestra a lo más este número de líneas y corta el resto con «…».
  - `wrap?: TextWrap` — Cómo se cortan las líneas.
  - `leading?: TextLeading` — Interlineado. Sin valor, el que corresponde al tamaño.
  - `mono?: boolean` — Letra monoespaciada (códigos, montos alineados).
  - `numeric?: boolean` — Cifras del mismo ancho, para columnas de números.
  - `italic?: boolean` — Cursiva.
- `TextSize` = `"2xs" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl"`: Tamaños de la escala `--lb-font-size-*` (md = 16 px, el del cuerpo; 2xs, solo rótulos de una palabra).
- `TextWeight` = `"regular" | "medium" | "semibold" | "bold"`: Pesos de la escala `--lb-font-weight-*`.
- `TextTone` = `"inherit" | "default" | "muted" | "primary" | "link" | "danger" | "warning" | "success" | "info" | "violet" | "indigo" | "onColor"`: Color del texto según su papel. `inherit` (por defecto en Text) toma el color del contenedor, p. ej. dentro de un Alert o un botón.
- `TextAlign` = `"start" | "center" | "end"`
- `TextWrap` = `"normal" | "nowrap" | "break" | "preLine"`: Cómo se cortan las líneas: `nowrap` (una sola línea), `break` (parte palabras largas) o `preLine` (respeta los saltos de línea del texto).
- `TextLeading` = `"none" | "tight" | "snug" | "normal" | "relaxed"`
- `TextElement` = `"p" | "span" | "div" | "label" | "strong" | "em" | "small" | "dt" | "dd" | "li" | "legend" | "figcaption" | "time" | "code" | "abbr"`: Etiquetas de texto que puede renderizar Text.
- `TextBreakpoint` = `"base" | "sm" | "md" | "lg" | "xl"`: Puntos de quiebre (ancho mínimo): sm 640px, md 768px, lg 1024px, xl 1280px.
- `TextResponsive` = `T | Partial<Record<TextBreakpoint, T>>`: Un valor fijo o uno por punto de quiebre: `{ base: "xl", md: "2xl" }`.
- `HeadingLevel` = `1 | 2 | 3 | 4 | 5 | 6`

### @rubenpazch/timeline

Línea de tiempo vertical: historial de un trámite, pedido o expediente (eventos con estado, fecha y descripción).

- **Usar cuando:** Mostrar el historial o seguimiento de algo en orden cronológico.
- **Evitar cuando:** Pasos de un proceso que el usuario recorre ahora: usa Stepper.

#### Timeline

Línea de tiempo vertical: historial de un trámite, pedido o expediente, en orden.
Genérica: el significado de cada estado lo decide la app (p. ej. un envoltorio local que
convierte los estados del trámite en `items`).

```tsx
import { Timeline } from "@rubenpazch/ui";
```

| Prop            | Tipo                          | Req. | Por defecto | Descripción                                                                                                                                 |
| --------------- | ----------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `items`         | `TimelineItem[]`              | sí   |             | Eventos en orden `{ id?, title, description?, date?, dateTime?, status? }`.                                                                 |
| `aria-label`    | `string`                      |      |             | Nombre accesible de la lista, p. ej. "Historial del trámite".                                                                               |
| `className`     | `string`                      |      |             |                                                                                                                                             |
| `dense`         | `boolean`                     |      | `false`     | Más compacto (menos espacio entre eventos).                                                                                                 |
| `emptyText`     | `ReactNode`                   |      |             | Texto cuando no hay eventos.                                                                                                                |
| `highlightLast` | `boolean`                     |      | `false`     | El último evento se marca como el estado actual (anillo y negrita).                                                                         |
| `labels`        | `Partial<{ empty: string; }>` |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`. |

**Tipos de `@rubenpazch/timeline`**

- `TimelineItem`: Un hito de `Timeline`.
  - `id?: string | number` — Clave estable (por defecto, la posición).
  - `title: React.ReactNode` — Qué pasó: "Documento derivado", "Pago registrado".
  - `description?: React.ReactNode` — Detalle opcional: quién, a dónde, observaciones.
  - `date?: string` — Cuándo. Texto ya formateado o fecha ISO (se muestra tal cual en `<time>`).
  - `dateTime?: string` — Valor ISO para `<time dateTime>` si `date` es texto ya formateado.
  - `status?: TimelineStatus` — Color del punto según el significado del evento.
  - `icon?: React.ReactNode` — Icono dentro del punto (en lugar del punto simple).
- `TimelineStatus` = `"default" | "primary" | "success" | "warning" | "danger" | "info"`

### @rubenpazch/tooltip

Texto de ayuda breve al pasar el mouse o enfocar con teclado (role="tooltip", aria-describedby), se cierra con Escape.

- **Usar cuando:** Explicar un botón de solo icono o un dato abreviado.
- **Evitar cuando:** Información importante o acciones: muéstrala en la página o usa Menu/Modal. En móvil no hay hover: no ocultes ahí lo esencial.

#### Tooltip

Texto de ayuda al pasar el mouse o enfocar con el teclado; se cierra con Escape. Se asocia al
elemento con aria-describedby. No pongas acciones dentro: usa Menu o Modal.

```tsx
import { Tooltip } from "@rubenpazch/ui";
```

| Prop        | Tipo                                                          | Req. | Por defecto | Descripción                                                                              |
| ----------- | ------------------------------------------------------------- | ---- | ----------- | ---------------------------------------------------------------------------------------- |
| `children`  | `ReactElement<unknown, string \| JSXElementConstructor<any>>` | sí   |             | Elemento que lo dispara (un botón, un icono con foco). Debe aceptar ref y eventos.       |
| `content`   | `ReactNode`                                                   | sí   |             | Texto del tooltip (breve, sin elementos interactivos).                                   |
| `delay`     | `number`                                                      |      | `300`       | Espera en ms antes de mostrarse al pasar el mouse (por defecto 300).                     |
| `placement` | `"top" \| "bottom" \| "left" \| "right"`                      |      | `top`       | Posición: top (por defecto), bottom, left o right. Si ahí no cabe, pasa al lado opuesto. |
| `tone`      | `"default" \| "warning"`                                      |      | `default`   | default (oscuro) o warning (color de advertencia, para lo que aún falta o no cuadra).    |

### @rubenpazch/user-card

Tarjeta de una persona (usuario, socio, cliente): avatar, nombre, correo u otro dato, etiquetas y acciones; las secundarias van en un menú ⋮.

- **Usar cuando:** Listas de personas en cuadrícula: usuarios de un panel, socios, clientes, pacientes.
- **Evitar cuando:** Listas largas o con muchas columnas para comparar: usa DataTable.

#### UserCard

Tarjeta de una persona: avatar, nombre, dato secundario, etiquetas y acciones.
Las acciones principales se ven en el pie; las secundarias van en un menú ⋮ para que la
tarjeta no se llene de botones.

```tsx
import { UserCard } from "@rubenpazch/ui";
```

| Prop        | Tipo                         | Req. | Por defecto | Descripción                                                                                                                                 |
| ----------- | ---------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`      | `string`                     | sí   |             | Nombre visible.                                                                                                                             |
| `actions`   | `ReactNode`                  |      |             | Acciones principales visibles en el pie (una o dos `Button`).                                                                               |
| `as`        | `"article" \| "li" \| "div"` |      | `article`   | Elemento raíz: article (por defecto), li (dentro de una lista `<ul>`) o div.                                                                |
| `avatarSrc` | `string`                     |      |             | Foto. Sin ella se muestran las iniciales del nombre.                                                                                        |
| `badges`    | `ReactNode`                  |      |             | Etiquetas (normalmente `Badge`): rol, estado, módulos…                                                                                      |
| `children`  | `ReactNode`                  |      |             | Contenido extra entre las etiquetas y el pie.                                                                                               |
| `className` | `string`                     |      |             |                                                                                                                                             |
| `labels`    | `Partial<{ menu: string; }>` |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`. |
| `menuItems` | `MenuItem[]`                 |      |             | Acciones secundarias en el menú ⋮ (editar contraseña, eliminar…).                                                                           |
| `menuLabel` | `string`                     |      |             | Texto accesible del botón ⋮. Por defecto "Más acciones para <nombre>".                                                                      |
| `muted`     | `boolean`                    |      | `false`     | Atenúa la tarjeta (p. ej. usuario inactivo).                                                                                                |
| `subtitle`  | `ReactNode`                  |      |             | Dato secundario bajo el nombre: correo, documento, cargo…                                                                                   |

**Otras exportaciones de `@rubenpazch/user-card`**

- `initials(name: string): string`: Iniciales para el avatar: "Ana María Pérez" → "AP".

## Datos

### @rubenpazch/data-table

Tabla de datos accesible: columnas con render, orden (aria-sort) en el navegador o en el servidor, carga con Skeleton, estado vacío, filas clicables, encabezado fijo y scroll horizontal en móvil.

- **Usar cuando:** Listados de registros comparables: obligaciones, cobros, convocatorias, usuarios. Combínala con Pagination y filtros.
- **Evitar cuando:** Pocos datos de un solo registro: usa InfoRow o Card. Listas reordenables: usa DraggableList.

#### DataTable

Tabla de datos accesible: orden por columnas (aria-sort), carga, estado vacío, filas
clicables y scroll horizontal en móvil. Pagina con Pagination debajo.

```tsx
import { DataTable } from "@rubenpazch/ui";
```

| Prop               | Tipo                                           | Req. | Por defecto | Descripción                                                                                                                                 |
| ------------------ | ---------------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `caption`          | `string`                                       | sí   |             | Título accesible de la tabla (se lee al entrar). Visible si `showCaption`.                                                                  |
| `columns`          | `DataTableColumn<T>[]`                         | sí   |             | Columnas.                                                                                                                                   |
| `getRowId`         | `(row: T) => string \| number`                 | sí   |             | id único de cada fila.                                                                                                                      |
| `rows`             | `T[]`                                          | sí   |             | Filas.                                                                                                                                      |
| `className`        | `string`                                       |      |             | Clase extra del contenedor.                                                                                                                 |
| `dense`            | `boolean`                                      |      | `false`     | Filas más compactas.                                                                                                                        |
| `emptyAction`      | `ReactNode`                                    |      |             | Acción del estado vacío (Button "Crear…").                                                                                                  |
| `emptyDescription` | `ReactNode`                                    |      |             | Explicación del estado vacío.                                                                                                               |
| `emptyTitle`       | `ReactNode`                                    |      |             | Texto del estado vacío.                                                                                                                     |
| `labels`           | `Partial<{ empty: string; loading: string; }>` |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`. |
| `loading`          | `boolean`                                      |      | `false`     | Muestra filas de carga.                                                                                                                     |
| `loadingRows`      | `number`                                       |      | `5`         | Filas de carga a mostrar (por defecto 5).                                                                                                   |
| `nowrap`           | `boolean`                                      |      | `false`     | Celdas en una sola línea: los textos no se parten y, si no caben, la tabla se desplaza en horizontal.                                       |
| `onRowClick`       | `(row: T) => void`                             |      |             | Al hacer clic (o Enter) en una fila.                                                                                                        |
| `onSortChange`     | `(sort: SortState \| null) => void`            |      |             | Al cambiar el orden (para ordenar en el servidor).                                                                                          |
| `showCaption`      | `boolean`                                      |      | `false`     | Muestra el caption encima de la tabla.                                                                                                      |
| `sort`             | `null \| SortState`                            |      |             | Orden controlado. Sin él, la tabla ordena sola en el navegador.                                                                             |
| `stickyHeader`     | `boolean`                                      |      | `false`     | Encabezado fijo al hacer scroll vertical.                                                                                                   |

**Tipos de `@rubenpazch/data-table`**

- `DataTableColumn`: Una columna de `DataTable`.
  - `key: string` — Identificador de la columna (y propiedad de la fila si no hay render/accessor).
  - `header: React.ReactNode` — Encabezado.
  - `render?: (row: T) => React.ReactNode` — Contenido de la celda. Por defecto `row[key]`.
  - `accessor?: (row: T) => string | number | null | undefined` — Valor para ordenar (número, texto o fecha ISO). Por defecto `row[key]`.
  - `sortable?: boolean` — Se puede ordenar haciendo clic en el encabezado.
  - `align?: "left" | "center" | "right"` — Alineación: left (por defecto), center o right (montos).
  - `width?: string` — Ancho CSS ("8rem", "20%").
  - `hideBelow?: "sm" | "md"` — Ocultar en pantallas pequeñas: sm (<640px) o md (<768px).
- `SortState`: Orden actual de `DataTable`.
  - `key: string` — `key` de la columna por la que se ordena.
  - `direction: SortDirection` — Ascendente (`asc`) o descendente (`desc`).
- `SortDirection` = `"asc" | "desc"`

### @rubenpazch/density-toggle

Dos botones unidos (Cómoda | Compacta) con icono y texto para elegir la densidad de una tabla o lista; la opción activa queda resaltada.

- **Usar cuando:** Tablas largas donde unos quieren ver más filas a la vez (compacta: DataTable con `dense` y `nowrap`) y otros leer con aire.
- **Evitar cuando:** Para elegir entre vistas distintas de los datos (Hoy | Línea de tiempo) usa SegmentedControl.

#### DensityToggle

Elige la densidad de una tabla o lista: cómoda o compacta. Dos botones unidos con icono y
texto; la opción activa queda resaltada (radiogroup, flechas del teclado).

```tsx
import { DensityToggle } from "@rubenpazch/ui";
```

| Prop        | Tipo                                                                | Req. | Por defecto | Descripción                                                                                                                                 |
| ----------- | ------------------------------------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `onChange`  | `(value: Density) => void`                                          | sí   |             | Recibe la densidad elegida.                                                                                                                 |
| `value`     | `"comfortable" \| "compact"`                                        | sí   |             | Densidad elegida: comfortable (filas holgadas) o compact (una línea por fila).                                                              |
| `className` | `string`                                                            |      |             | Clase extra.                                                                                                                                |
| `labels`    | `Partial<{ label: string; comfortable: string; compact: string; }>` |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`); también se cambian para toda la app con su prop `messages`. |
| `size`      | `"sm" \| "md"`                                                      |      | `sm`        | sm (por defecto, junto a filtros y tablas) o md.                                                                                            |

**Tipos de `@rubenpazch/density-toggle`**

- `Density` = `"comfortable" | "compact"`: `comfortable` (filas holgadas) o `compact` (una línea por fila).

### @rubenpazch/draggable-list

Lista reordenable arrastrando (también con teclado), basada en dnd-kit.

- **Usar cuando:** Que el usuario defina el orden de elementos (prioridades, orden de servicios o menús).
- **Evitar cuando:** Listas de solo lectura: usa una lista normal.

#### DraggableList

Lista vertical que se reordena arrastrando (ratón, toque o teclado). Es controlada: muestra
`items` y entrega el nuevo orden en `onReorder`. Con `handle`, solo el asa mueve cada elemento.

```tsx
import { DraggableList } from "@rubenpazch/ui";
```

| Prop            | Tipo                                                | Req. | Por defecto | Descripción                                                                                                                                                        |
| --------------- | --------------------------------------------------- | ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `getItemId`     | `(item: T) => string \| number`                     | sí   |             | Id único y estable de cada elemento (no uses el índice).                                                                                                           |
| `items`         | `T[]`                                               | sí   |             | Elementos en el orden actual (controlado).                                                                                                                         |
| `onReorder`     | `(newItems: T[]) => void`                           | sí   |             | Recibe la lista ya reordenada al soltar un elemento en otra posición.                                                                                              |
| `renderItem`    | `(item: T) => ReactNode`                            | sí   |             | Contenido de cada elemento; la lista pone el marco y el arrastre.                                                                                                  |
| `className`     | `string`                                            |      | ``          |                                                                                                                                                                    |
| `gap`           | `"sm" \| "md" \| "lg"`                              |      | `md`        | Espacio entre elementos: sm, md (por defecto) o lg.                                                                                                                |
| `getItemLabel`  | `(item: T) => string`                               |      |             | Con `handle`: el nombre de cada elemento, para el de su asa ("Mover «Visita a Pisac»").                                                                            |
| `handle`        | `boolean`                                           |      | `false`     | Asa para arrastrar al inicio de cada elemento: solo ella lo mueve (con el ratón, o con Espacio y las flechas). Úsala cuando los elementos tienen campos o botones. |
| `itemClassName` | `string`                                            |      | ``          | Clase extra para el marco de cada elemento.                                                                                                                        |
| `labels`        | `Partial<{ handle: string; handleNamed: string; }>` |      |             | Textos de la interfaz; por defecto, los del idioma activo (`UiLocaleProvider`).                                                                                    |
| `size`          | `"sm" \| "md" \| "lg"`                              |      | `md`        | Relleno y tamaño de letra de cada elemento: sm, md (por defecto) o lg.                                                                                             |
| `variant`       | `"default" \| "outline" \| "subtle"`                |      | `default`   | Marco de cada elemento: default (con sombra), outline (solo borde) o subtle (fondo gris).                                                                          |

### @rubenpazch/filters

Filtros de una lista: botón «Filtros (n)» que abre un cajón a la derecha con los campos, y en la vista solo los filtros aplicados como chips que se quitan uno por uno y «Quitar todos los filtros».

- **Usar cuando:** Listas o tablas con varios filtros que no deben llenar la pantalla; con la búsqueda o el agrupar a la vista en `leading`.
- **Evitar cuando:** Uno o dos filtros que se cambian a cada rato: ponlos a la vista con Select o SegmentedControl.

#### Filters

Filtros de una lista: los campos van en un cajón que se abre desde la derecha y la vista
solo muestra los filtros aplicados (chips que se quitan uno por uno) y "Quitar todos".

```tsx
import { Filters } from "@rubenpazch/ui";
```

| Prop           | Tipo                                                                                                                            | Req. | Por defecto | Descripción                                                                                                                                                 |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------- | ---- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `applied`      | `AppliedFilter[]`                                                                                                               | sí   |             | Filtros aplicados: la vista solo muestra estos, como chips que se quitan uno por uno.                                                                       |
| `children`     | `ReactNode`                                                                                                                     | sí   |             | Los campos de los filtros (Select, DateInput…). Se muestran en el cajón de la derecha.                                                                      |
| `onClearAll`   | `() => void`                                                                                                                    | sí   |             | Quita todos los filtros (botón en la vista y en el cajón).                                                                                                  |
| `className`    | `string`                                                                                                                        |      |             | Clase extra para márgenes o posición.                                                                                                                       |
| `defaultOpen`  | `boolean`                                                                                                                       |      | `false`     | Abierto al inicio (no controlado).                                                                                                                          |
| `labels`       | `Partial<{ open: string; openCount: string; title: string; applied: string; remove: string; clearAll: string; done: string; }>` |      |             | Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`): `open`, `openCount`, `title`, `applied`, `remove`, `clearAll` y `done`.     |
| `leading`      | `ReactNode`                                                                                                                     |      |             | Controles que van antes del botón "Filtros" en la misma fila (búsqueda, agrupar). Lo que se escribe a cada rato queda a la vista; los filtros, en el cajón. |
| `onOpenChange` | `(open: boolean) => void`                                                                                                       |      |             | Al abrir o cerrar el cajón.                                                                                                                                 |
| `open`         | `boolean`                                                                                                                       |      |             | Cajón abierto (controlado, p. ej. desde la URL).                                                                                                            |
| `title`        | `string`                                                                                                                        |      |             | Título del cajón (por defecto "Filtros").                                                                                                                   |
| `trailing`     | `ReactNode`                                                                                                                     |      |             | Controles al final de la misma fila, a la derecha (densidad de la tabla, exportar).                                                                         |

**Tipos de `@rubenpazch/filters`**

- `AppliedFilter`: Un filtro aplicado, como se muestra en la vista.
  - `id: string` — Identificador estable (la clave del filtro).
  - `label: string` — Qué filtra, en palabras: "Estado: Activo".
  - `onRemove: () => void` — Quita solo este filtro.

### @rubenpazch/tree-view

Árbol como un explorador de archivos: cada nodo abre y cierra a sus hijos, con líneas guía, un icono, una nota (un conteo) y sus propias acciones.

- **Usar cuando:** Datos jerárquicos que se recorren y editan por niveles: ciudad → provincias → distritos, carpetas, categorías y subcategorías.
- **Evitar cuando:** Para una lista plana usa List o DataTable; para secciones que se abren de a una, Collapsible.

#### TreeView

Árbol como un explorador de archivos: cada nodo abre y cierra a sus hijos, con líneas guía en la
sangría. Listas anidadas con botones de abrir y cerrar (`aria-expanded`): Tab recorre esos
botones y las acciones de cada nodo.

```tsx
import { TreeView } from "@rubenpazch/ui";
```

| Prop            | Tipo                                             | Req. | Por defecto | Descripción                                                                                                           |
| --------------- | ------------------------------------------------ | ---- | ----------- | --------------------------------------------------------------------------------------------------------------------- |
| `label`         | `string`                                         | sí   |             | Nombre accesible del árbol.                                                                                           |
| `nodes`         | `TreeNode[]`                                     | sí   |             | Nodos de primer nivel.                                                                                                |
| `className`     | `string`                                         |      |             | Clase extra para márgenes o posición.                                                                                 |
| `defaultClosed` | `string[]`                                       |      |             | Ids de los nodos que empiezan cerrados; todos los demás, también los que se agreguen después, empiezan abiertos.      |
| `labels`        | `Partial<{ expand: string; collapse: string; }>` |      |             | Textos de la interfaz (`expand`, `collapse`, con `{label}`). Por defecto, los del idioma activo (`UiLocaleProvider`). |

**Tipos de `@rubenpazch/tree-view`**

- `TreeNode`: Un nodo del árbol: su nombre, un icono, una nota tras el nombre (un conteo) y sus acciones.
  - `id: string` — Identificador único en todo el árbol.
  - `label: string` — Nombre que se ve y que nombra al botón de abrir o cerrar.
  - `icon?: React.ReactNode` — Icono decorativo antes del nombre.
  - `meta?: React.ReactNode` — Nota tras el nombre, más tenue (p. ej. «3 distritos»).
  - `actions?: React.ReactNode` — Acciones del nodo (IconButton): aparecen al pasar el mouse o al enfocar; siempre en pantallas táctiles.
  - `children?: TreeNode[]` — Hijos del nodo.

## Iconos

### @rubenpazch/icons

Iconos SVG como componentes React, con su uso y palabras clave en docs/ICONOS.md.

- **Usar cuando:** Cualquier icono de la interfaz; combínalos con Button, IconButton, Chip o InfoRow.
- **Evitar cuando:** Ilustraciones grandes o logos de marca.

Iconos disponibles (141): `ArrowDetailsIcon`, `ArchiveIcon`, `BrandingIcon`, `BusinessPlanIcon`, `CalendarIcon`, `CheckIcon`, `CheckOutIcon`, `CheckmarkIcon`, `ChecksIcon`, `ChevronBarIcon`, `ChevronIcon`, `ClinicalNotesIcon`, `CityIcon`, `ClockIcon`, `CloseIcon`, `CopyIcon`, `CoinsHandIcon`, `CoinsAcceptedIcon`, `MenuGridIcon`, `DocumentIcon`, `DownloadIcon`, `DragHandleIcon`, `EditIcon`, `EmailIcon`, `ErrorIcon`, `ExclamationTriangleIcon`, `EyeIcon`, `EyeCheckIcon`, `FilterIcon`, `FoldersIcon`, `GalleryPhotoIcon`, `GlassesIcon`, `HomeIcon`, `InfoIcon`, `LinkIcon`, `LocationIcon`, `ManualIdentifierIcon`, `MapIcon`, `MenuIcon`, `MinusIcon`, `MoreIcon`, `NotificationIcon`, `PatientIcon`, `PatientListIcon`, `PatientsIcon`, `PhoneIcon`, `WhatsAppIcon`, `PlusIcon`, `PrescriptionIcon`, `PresentationChartIcon`, `PrintIcon`, `RefreshIcon`, `SearchIcon`, `SettingsIcon`, `SortIcon`, `SpinnerIcon`, `SystemIdentifierIcon`, `TrashIcon`, `ArrowLeftIcon`, `ArrowRightIcon`, `RobotOffIcon`, `UploadIcon`, `UserManagementIcon`, `UserPlusIcon`, `UserSelectIcon`, `UsersIcon`, `WalletOpenIcon`, `ZoomInIcon`, `ZoomOutIcon`, `RobotIcon`, `TargetIcon`, `ReceiptIcon`, `LockIcon`, `LockOpenIcon`, `KeyIcon`, `LogInIcon`, `LogOutIcon`, `ShieldCheckIcon`, `FingerprintIcon`, `EyeOffIcon`, `UserCogIcon`, `BankIcon`, `CreditCardIcon`, `BanknoteIcon`, `CalculatorIcon`, `PiggyBankIcon`, `TrendingUpIcon`, `TrendingDownIcon`, `ChartBarIcon`, `ChartPieIcon`, `CircleXIcon`, `HelpIcon`, `ExternalLinkIcon`, `BuildingIcon`, `BriefcaseIcon`, `TagIcon`, `ListIcon`, `DashboardIcon`, `SendIcon`, `SaveIcon`, `StarIcon`, `SunIcon`, `MoonIcon`, `GlobeIcon`, `QrCodeIcon`, `SmartphoneIcon`, `ClipboardListIcon`, `FileTextIcon`, `FileSpreadsheetIcon`, `HistoryIcon`, `PowerIcon`, `PaletteIcon`, `TrophyIcon`, `NewspaperIcon`, `VideoIcon`, `RadioIcon`, `UndoIcon`, `ArrowLeftRightIcon`, `IdCardIcon`, `ArrowUpIcon`, `ArrowDownIcon`, `FootballIcon`, `UserIcon`, `RectangleVerticalIcon`, `CameraIcon`, `UtensilsIcon`, `PurchaseOrderIcon`, `WorkOrderIcon`, `PrintedTicketIcon`, `BusIcon`, `TrainIcon`, `LuggageIcon`, `SkylineIcon`, `ServiceBellIcon`, `HandshakeIcon`, `TeamIcon`, `CircleUserIcon`, `TemplateIcon`, `FileUpIcon`, `StepsIcon`, `SadFaceIcon`.

Props habituales: `size`, `className` (y en algunos `color`, `width`, `height`). Ver el tipo de cada icono en su archivo.

## Salud (pacientes y óptica)

### @rubenpazch/identification-input

Tipo y número de documento peruano (DNI, CE, pasaporte) con validación de longitud y formato.

- **Usar cuando:** Registrar el documento de identidad de una persona en Perú.
- **Evitar cuando:** Otros países o identificadores que no son documentos de identidad.

#### IdentificationInput

Tipo y número de documento peruano (DNI, CE, RUC o pasaporte), con la longitud y el formato de cada uno.
El `ref` apunta al campo del número de documento.

```tsx
import { IdentificationInput } from "@rubenpazch/ui";
```

| Prop                           | Tipo                                             | Req. | Por defecto | Descripción                                                                                                                             |
| ------------------------------ | ------------------------------------------------ | ---- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `documentType`                 | `null \| "dni" \| "ce" \| "passport"`            | sí   |             | Tipo de documento elegido: "dni", "ce" (carné de extranjería), "passport" o null.                                                       |
| `identificationNumber`         | `string`                                         | sí   |             | Número del documento.                                                                                                                   |
| `onDocumentTypeChange`         | `(type: PeruIdentificationType \| null) => void` | sí   |             | Recibe el nuevo tipo. Al cambiarlo, el número se vacía (llama a `onIdentificationNumberChange("")`).                                    |
| `onIdentificationNumberChange` | `(value: string) => void`                        | sí   |             | Recibe el número ya limpio según el tipo: solo dígitos (DNI) o letras y dígitos en mayúsculas, recortado al largo máximo del documento. |
| `className`                    | `string`                                         |      | ``          |                                                                                                                                         |
| `disabled`                     | `boolean`                                        |      | `false`     |                                                                                                                                         |
| `documentTypeError`            | `string`                                         |      |             | Error del campo de tipo de documento.                                                                                                   |
| `id`                           | `string`                                         |      |             | Prefijo de los ids de ambos campos.                                                                                                     |
| `identificationNumberError`    | `string`                                         |      |             | Error del campo de número (p. ej. "El DNI debe tener 8 dígitos").                                                                       |
| `labels`                       | `Partial<IdentificationInputLabels>`             |      |             | Textos de la interfaz; por defecto en español.                                                                                          |
| `name`                         | `string`                                         |      |             | `name` del campo de número (el tipo usa `${name}-tipo`).                                                                                |
| `required`                     | `boolean`                                        |      | `false`     |                                                                                                                                         |

**Otras exportaciones de `@rubenpazch/identification-input`**

- `DEFAULT_IDENTIFICATION_LABELS`: Textos en castellano (los del diccionario `es`). Con `UiLocaleProvider` cambian solos.
